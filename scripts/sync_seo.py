#!/usr/bin/env python3
"""Sync canonical/OG/JSON-LD URLs, robots meta, robots.txt, and sitemap.xml from site.config.json."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT / "site.config.json"

JSONLD_RE = re.compile(
    r'(<script\s+type="application/ld\+json"\s*>\s*)(.*?)(\s*</script>)',
    re.DOTALL | re.IGNORECASE,
)


def rewrite_url(value: str, base_url: str, known_hosts: set[str]) -> str:
    parsed = urlparse(value)
    if parsed.scheme in ("http", "https") and parsed.netloc.lower() in known_hosts:
        suffix = parsed.path or "/"
        if parsed.query:
            suffix += f"?{parsed.query}"
        if parsed.fragment:
            suffix += f"#{parsed.fragment}"
        return f"{base_url}{suffix}"
    return value


def rewrite_jsonld(obj: Any, base_url: str, known_hosts: set[str]) -> Any:
    if isinstance(obj, dict):
        return {k: rewrite_jsonld(v, base_url, known_hosts) for k, v in obj.items()}
    if isinstance(obj, list):
        return [rewrite_jsonld(v, base_url, known_hosts) for v in obj]
    if isinstance(obj, str):
        return rewrite_url(obj, base_url, known_hosts)
    return obj


def sync_html_file(html_path: Path, route_path: str, base_url: str, indexable: bool, known_hosts: set[str]) -> None:
    if not html_path.exists():
        raise FileNotFoundError(f"Missing route file: {html_path}")

    html = html_path.read_text(encoding="utf-8")
    canonical_url = f"{base_url}{route_path}"
    robots_value = "index, follow" if indexable else "noindex, nofollow"

    html, n_robots = re.subn(
        r'(<meta\s+name="robots"\s+content=")[^"]*(")',
        rf"\g<1>{robots_value}\g<2>",
        html,
        count=1,
        flags=re.IGNORECASE,
    )
    if n_robots == 0:
        raise ValueError(f'Missing <meta name="robots"> in {html_path}')

    html, n_canon = re.subn(
        r'(<link\s+rel="canonical"\s+href=")[^"]*(")',
        rf"\g<1>{canonical_url}\g<2>",
        html,
        count=1,
        flags=re.IGNORECASE,
    )
    if n_canon == 0:
        raise ValueError(f'Missing <link rel="canonical"> in {html_path}')

    html = re.sub(
        r'(<meta\s+property="og:url"\s+content=")[^"]*(")',
        rf"\g<1>{canonical_url}\g<2>",
        html,
        count=1,
        flags=re.IGNORECASE,
    )

    def _replace_og_image(match: re.Match[str]) -> str:
        prefix, url, suffix = match.group(1), match.group(2), match.group(3)
        return f"{prefix}{rewrite_url(url, base_url, known_hosts)}{suffix}"

    html = re.sub(
        r'(<meta\s+property="og:image"\s+content=")([^"]*)(")',
        _replace_og_image,
        html,
        flags=re.IGNORECASE,
    )

    def _replace_jsonld(match: re.Match[str]) -> str:
        prefix, body, suffix = match.group(1), match.group(2), match.group(3)
        data = json.loads(body)
        updated = rewrite_jsonld(data, base_url, known_hosts)
        formatted = json.dumps(updated, ensure_ascii=False, indent=2)
        indented = "\n".join(f"  {line}" for line in formatted.splitlines())
        return f"{prefix}\n{indented}\n  </script>"

    html = JSONLD_RE.sub(_replace_jsonld, html)
    html_path.write_text(html, encoding="utf-8", newline="\n")


def write_robots_txt(base_url: str, indexable: bool) -> None:
    robots_path = ROOT / "public" / "robots.txt"
    if indexable:
        content = (
            "User-agent: *\n"
            "Allow: /\n\n"
            f"Sitemap: {base_url}/sitemap.xml\n"
        )
    else:
        content = (
            "User-agent: *\n"
            "Disallow: /\n"
        )
    robots_path.write_text(content, encoding="utf-8", newline="\n")


def write_sitemap_xml(base_url: str, routes: list[dict[str, str]]) -> None:
    sitemap_path = ROOT / "public" / "sitemap.xml"
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for route in routes:
        loc = f"{base_url}{route['path']}"
        changefreq = route.get("changefreq", "monthly")
        priority = route.get("priority", "0.8")
        lines.extend([
            "  <url>",
            f"    <loc>{loc}</loc>",
            f"    <changefreq>{changefreq}</changefreq>",
            f"    <priority>{priority}</priority>",
            "  </url>",
        ])
    lines.append("</urlset>")
    sitemap_path.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")


def main() -> int:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
    base_url = config["SITE_URL"].rstrip("/")
    indexable = bool(config.get("INDEXABLE", True))
    routes = config["ROUTES"]

    target_host = urlparse(base_url).netloc.lower()
    known_hosts = {target_host, "your-domain.com", "www.your-domain.com", f"www.{target_host}"}

    for route in routes:
        sync_html_file(ROOT / route["file"], route["path"], base_url, indexable, known_hosts)

    write_robots_txt(base_url, indexable)
    write_sitemap_xml(base_url, routes)
    print(f"Synced {len(routes)} routes, public/robots.txt, and public/sitemap.xml for {base_url} (INDEXABLE={indexable})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
