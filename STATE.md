# STATE.md — Xưởng Nhựa Phương Ngọc
> Last updated: 2026-12-30 | Branch: main (Industrial spec-sheet redesign + GBP map pin)

## Overall Goal & Live Counts
- [Done] Live, indexable 7-page SEO B2B static site in `public/` for `https://tuiluoipn.com` (Option A static-only, deployed via Cloudflare Workers Static Assets `wrangler.jsonc`).
- [Done] Centralized `site.config.json` + `scripts/sync_seo.py` + `scripts/audit_seo.py` (canonicals, OG, JSON-LD, `robots.txt`, `sitemap.xml`).
- [Done] B2B CRO & GBP alignment: elevated `#calculator`, 1-tap crop & kg chips, per-row spec CTAs, combo lock checkbox, WebView quote preview modal, mobile sticky bar, and `Cơ Sở Phương Ngọc` + `07:30 – 18:00` NAP sync across all 7 pages.
- [Done] 6 clean-URL subpages (`tui-luoi-nhua-dung-thuc-pham`, `tui-luoi-boc-trai-cay-nong-san`, `tui-luoi-nhua-gia-si-tphcm`, `tui-luoi-nguyen-cuon`, `khoa-cai-tui-luoi`, `bang-size-tui-luoi-nhua`) with `BreadcrumbList` JSON-LD and `_headers` cache rules.
- Live counts: 7 HTML routes | 8 JSON-LD blocks | 6 spec rows in `public/js/specs-data.js` | 3 product images | GitHub: private `lucaslantis/xuong-nhua-phuong-ngoc`.

## Current Focus
- Completed full-site industrial catalog redesign across all 7 HTML pages + `public/css/style.css` (removed legacy fallback CSS, 0 `impeccable detect` findings) and pinned Google Maps to `CƠ SỞ PHƯƠNG NGỌC` (`ChIJ7eb1177TCjERV1dcGfXuLO0`).

## Dead Ends & Gotchas
- `git` commands require `BypassSandbox: true` on Windows due to sandbox access restrictions; `python -B` and `node` run in sandbox.
- Never put literal `TODO_VERIFY` in visible HTML (live indexable site); keep `TODO_VERIFY` strictly inside `<!-- HTML comments -->`.
- Zalo/Messenger WebViews strip `?text=` and block `alert()`/`prompt()`; keep `#zaloQuotePreview`, `#btnCopyQuote`, `#zaloFallbackWrap`, and inline `#calcQuantityError` on all pages.
- Confirmed NAP: `711 Lê Đình Chi, Ấp 14, Xã Bình Lợi, Bình Chánh, TP.HCM` (71818) | `0909 040 288` | `Hộ Kinh Doanh Phương Ngọc 1 (Cơ Sở Phương Ngọc)` ĐKKD `082167000400` | `07:30 – 18:00 (T2–CN)` (0 mentions of `Bình Tân`).
- Keep `.backup_20261222_1519/`, `.backup_20261224/`, `public/assets/images/*`, and `wrangler.jsonc` untouched.

## Exact Next Steps
1. Verify live auto-deploy on `https://tuiluoipn.com` after Cloudflare Workers Git build completes.
2. Replace remaining `<!-- TODO_VERIFY -->` comments once workshop confirms QCVN 12-1:2011/BYT filing and roll/lock kg specs.
3. Optionally curate & compress real factory photos/videos for `.hero-media-slot`.

## Recent Milestones
- 2026-12-22: Refactored into `public/` (Option A static-only), redesigned 2-column sticky-sidebar catalog, and pushed `wrangler.jsonc`.
- 2026-12-23: Moved repo to `D:\antigrav\xuong-nhua-phuong-ngoc`, added `public/_headers`, JSON-LD, ARIA/WebView fixes, and `CODE_MAP.md`.
- 2026-12-24: Added staging `noindex`/`Disallow`, CSP, WebView copy fallback, dynamic `#calcColor`, numeric qty+`kg`, and form submit.
- 2026-12-25: Tagged `pre-seo-upgrade-20261225`, upgraded to 7-page SEO site (`https://tuiluoipn.com`), and updated confirmed starting wholesale reference prices (55k/60k đ/kg).
- 2026-12-30: Upgraded B2B CRO flow (elevated calculator, crop/kg chips, combo lock, Zalo preview, mobile sticky bar) & synced GBP (`Cơ Sở Phương Ngọc`, `07:30 – 18:00`, `71818`).
- 2026-12-30: Propagated industrial catalog layout across all 7 pages, removed legacy fallback CSS, pinned GBP map to `CƠ SỞ PHƯƠNG NGỌC`, and reached 0 `impeccable detect` findings.
