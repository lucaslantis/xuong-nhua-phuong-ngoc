#!/usr/bin/env python3
"""Audit all 7 static HTML routes, robots.txt, and sitemap.xml for SEO, schema, link, and copy integrity."""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_DIR = ROOT / "public"
CONFIG_PATH = ROOT / "site.config.json"

COMMENT_RE = re.compile(r"<!--.*?-->", re.DOTALL)
SPECS_TBODY_RE = re.compile(r'<tbody\s+id="specsTableBody"[^>]*>(.*?)</tbody>', re.DOTALL | re.IGNORECASE)


class PageAuditParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.in_title = False
        self.title_parts: list[str] = []
        self.h1_count = 0
        self.meta_desc: str | None = None
        self.meta_robots: str | None = None
        self.canonical: str | None = None
        self.og_url: str | None = None
        self.in_jsonld = False
        self.jsonld_buf: list[str] = []
        self.jsonld_blocks: list[str] = []
        self.root_links: list[str] = []
        self.ids: set[str] = set()
        self.missing_alt_imgs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k.lower(): (v or "") for k, v in attrs}
        if "id" in attr_map and attr_map["id"]:
            self.ids.add(attr_map["id"])

        t = tag.lower()
        if t == "title":
            self.in_title = True
        elif t == "h1":
            self.h1_count += 1
        elif t == "meta":
            name = attr_map.get("name", "").lower()
            prop = attr_map.get("property", "").lower()
            content = attr_map.get("content", "")
            if name == "description":
                self.meta_desc = content
            elif name == "robots":
                self.meta_robots = content
            elif prop == "og:url":
                self.og_url = content
        elif t == "link":
            rel = attr_map.get("rel", "").lower()
            href = attr_map.get("href", "")
            if rel == "canonical":
                self.canonical = href
            if href.startswith("/") and not href.startswith("//"):
                self.root_links.append(href)
        elif t == "script":
            if attr_map.get("type", "").lower() == "application/ld+json":
                self.in_jsonld = True
                self.jsonld_buf = []
            src = attr_map.get("src", "")
            if src.startswith("/") and not src.startswith("//"):
                self.root_links.append(src)
        elif t in ("a", "img", "source"):
            ref = attr_map.get("href" if t == "a" else "src", "")
            if ref.startswith("/") and not ref.startswith("//"):
                self.root_links.append(ref)
            if t == "img":
                src = attr_map.get("src", "")
                alt = attr_map.get("alt", "").strip()
                if not src.startswith("data:") and not alt:
                    self.missing_alt_imgs.append(src)

    def handle_endtag(self, tag: str) -> None:
        t = tag.lower()
        if t == "title":
            self.in_title = False
        elif t == "script" and self.in_jsonld:
            self.in_jsonld = False
            self.jsonld_blocks.append("".join(self.jsonld_buf).strip())

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)
        if self.in_jsonld:
            self.jsonld_buf.append(data)

    @property
    def title(self) -> str:
        return "".join(self.title_parts).strip()


def resolve_root_relative(ref: str) -> bool:
    clean = ref.split("#", 1)[0].split("?", 1)[0]
    if not clean or clean == "/":
        return (PUBLIC_DIR / "index.html").is_file()
    rel = clean.lstrip("/")
    candidate = PUBLIC_DIR / rel
    if candidate.is_file():
        return True
    if candidate.is_dir() and (candidate / "index.html").is_file():
        return True
    return False


def main() -> int:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    base_url = config["SITE_URL"].rstrip("/")
    indexable = bool(config.get("INDEXABLE", True))
    routes = config["ROUTES"]

    errors: list[str] = []
    seen_titles: dict[str, str] = {}
    seen_descs: dict[str, str] = {}
    total_jsonld = 0
    total_links = 0

    for route in routes:
        rel_file = route["file"]
        path = route["path"]
        html_path = ROOT / rel_file
        if not html_path.is_file():
            errors.append(f"[{rel_file}] Missing HTML file")
            continue

        raw_html = html_path.read_text(encoding="utf-8")
        visible_html = COMMENT_RE.sub("", raw_html)

        parser = PageAuditParser()
        parser.feed(raw_html)

        if parser.h1_count != 1:
            errors.append(f"[{rel_file}] Expected exactly 1 <h1>, found {parser.h1_count}")

        title = parser.title
        if not title:
            errors.append(f"[{rel_file}] Missing <title>")
        elif len(title) > 65:
            errors.append(f"[{rel_file}] <title> too long ({len(title)} > 65 chars): {title}")
        if title in seen_titles:
            errors.append(f"[{rel_file}] Duplicate <title> also used by {seen_titles[title]}: {title}")
        else:
            seen_titles[title] = rel_file

        desc = (parser.meta_desc or "").strip()
        if not desc:
            errors.append(f"[{rel_file}] Missing meta description")
        elif desc in seen_descs:
            errors.append(f"[{rel_file}] Duplicate meta description also used by {seen_descs[desc]}")
        else:
            seen_descs[desc] = rel_file

        expected_robots = "index, follow" if indexable else "noindex, nofollow"
        if (parser.meta_robots or "").strip().lower() != expected_robots:
            errors.append(f"[{rel_file}] Expected robots='{expected_robots}', got '{parser.meta_robots}'")

        expected_url = f"{base_url}{path}"
        if parser.canonical != expected_url:
            errors.append(f"[{rel_file}] Expected canonical='{expected_url}', got '{parser.canonical}'")
        if parser.og_url != expected_url:
            errors.append(f"[{rel_file}] Expected og:url='{expected_url}', got '{parser.og_url}'")

        if not parser.jsonld_blocks:
            errors.append(f"[{rel_file}] No JSON-LD script blocks found")
        for idx, block in enumerate(parser.jsonld_blocks, start=1):
            total_jsonld += 1
            try:
                json.loads(block)
            except json.JSONDecodeError as exc:
                errors.append(f"[{rel_file}] Invalid JSON-LD block #{idx}: {exc}")

        for ref in parser.root_links:
            total_links += 1
            if not resolve_root_relative(ref):
                errors.append(f"[{rel_file}] Broken root-relative link/asset: {ref}")

        if "YOUR-DOMAIN.com" in raw_html:
            errors.append(f"[{rel_file}] Contains leftover 'YOUR-DOMAIN.com'")
        if indexable and "noindex" in raw_html.lower():
            errors.append(f"[{rel_file}] Contains 'noindex' while INDEXABLE=true")
        if "bình tân" in raw_html.lower():
            errors.append(f"[{rel_file}] Contains forbidden district mention 'Bình Tân'")
        if "TODO_VERIFY" in visible_html:
            errors.append(f"[{rel_file}] Contains literal 'TODO_VERIFY' in visible HTML (must be inside <!-- comments --> only)")

        for req_id in ("zaloModal", "btnCopyQuote", "zaloFallbackWrap"):
            if req_id not in parser.ids:
                errors.append(f"[{rel_file}] Missing required Zalo flow element #{req_id}")

        if parser.missing_alt_imgs:
            errors.append(f"[{rel_file}] Images missing alt text: {parser.missing_alt_imgs}")

        if path in ("/", "/bang-size-tui-luoi-nhua/"):
            m = SPECS_TBODY_RE.search(raw_html)
            if not m:
                errors.append(f"[{rel_file}] Missing <tbody id='specsTableBody'>")
            else:
                tr_count = len(re.findall(r"<tr\b", m.group(1), re.IGNORECASE))
                if tr_count < 6:
                    errors.append(f"[{rel_file}] Expected >= 6 static <tr> rows in #specsTableBody, found {tr_count}")
            if "calcForm" not in parser.ids:
                errors.append(f"[{rel_file}] Missing #calcForm quote calculator")

    # Check robots.txt
    robots_txt = (PUBLIC_DIR / "robots.txt").read_text(encoding="utf-8")
    if "YOUR-DOMAIN.com" in robots_txt:
        errors.append("[public/robots.txt] Contains 'YOUR-DOMAIN.com'")
    if indexable:
        if "Disallow: /" in robots_txt:
            errors.append("[public/robots.txt] Contains 'Disallow: /' while INDEXABLE=true")
        if "Allow: /" not in robots_txt:
            errors.append("[public/robots.txt] Missing 'Allow: /'")
        if f"Sitemap: {base_url}/sitemap.xml" not in robots_txt:
            errors.append(f"[public/robots.txt] Missing 'Sitemap: {base_url}/sitemap.xml'")

    # Check sitemap.xml
    sitemap_path = PUBLIC_DIR / "sitemap.xml"
    sitemap_text = sitemap_path.read_text(encoding="utf-8")
    if "YOUR-DOMAIN.com" in sitemap_text:
        errors.append("[public/sitemap.xml] Contains 'YOUR-DOMAIN.com'")
    try:
        tree = ET.fromstring(sitemap_text)
        ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        locs = {el.text.strip() for el in tree.findall("sm:url/sm:loc", ns) if el.text}
        expected_locs = {f"{base_url}{r['path']}" for r in routes}
        missing_locs = sorted(expected_locs - locs)
        if missing_locs:
            errors.append(f"[public/sitemap.xml] Missing URLs: {missing_locs}")
    except ET.ParseError as exc:
        errors.append(f"[public/sitemap.xml] XML parse error: {exc}")

    # Check all text files under public/ for "Bình Tân"
    for p in PUBLIC_DIR.rglob("*"):
        if p.is_file() and p.suffix.lower() in (".html", ".js", ".css", ".txt", ".xml"):
            txt = p.read_text(encoding="utf-8", errors="ignore")
            if "bình tân" in txt.lower():
                errors.append(f"[{p.relative_to(ROOT)}] Contains forbidden mention 'Bình Tân'")

    print(
        f"SEO Audit Summary: pages={len(routes)} | jsonld_blocks={total_jsonld} | "
        f"root_links_checked={total_links} | errors={len(errors)}"
    )
    if errors:
        for err in errors:
            print(f"  ERROR: {err}")
        return 1

    print("ALL SEO & HTML AUDITS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
