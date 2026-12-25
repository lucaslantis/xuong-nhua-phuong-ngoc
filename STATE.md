# STATE.md — Xưởng Nhựa Phương Ngọc
> Last updated: 2026-12-24 | Branch: main (8e26ec8)

## Overall Goal & Live Counts
- [Done] Option A static wholesale site in `public/` deployed via Cloudflare Workers Static Assets (`wrangler.jsonc` + `public/_headers`).
- [Done] Migration to `D:\antigrav\xuong-nhua-phuong-ngoc` + 3-file continuity (`GEMINI.md`, `STATE.md`, `CODE_MAP.md`).
- [Done] Pre-deploy hardening: `noindex, nofollow` + `Disallow: /`, CSP header, WebView clipboard `.catch()` + `setSelectionRange`, dynamic `#calcColor`, positive numeric qty + `kg` auto-format, form submit, `pointer-events: none` on zoom overlays, Card 1/2 copy sync.
- [Pending] Pre-launch domain swap: flip `robots` meta & `robots.txt` back to index/allow and replace all `https://YOUR-DOMAIN.com` placeholders once `.com` domain is purchased.
- Live counts: 6 spec rows in `public/js/specs-data.js` | 3 product images in `public/assets/images/` | GitHub: private `lucaslantis/xuong-nhua-phuong-ngoc`.

## Current Focus
- Ready to run `python -B scripts/map_repo.py --check`, local browser verification, and commit/push to `main` (reopen workspace at `D:\antigrav\xuong-nhua-phuong-ngoc`).

## Dead Ends & Gotchas
- `wrangler` is not installed locally; Cloudflare runs `npx wrangler deploy` on push to `main` (check `API token` under Settings -> Builds if deploy fails).
- Zalo/Messenger WebViews often strip `?text=` params and block `alert()`/`prompt()`; always keep `#btnCopyQuote`, `#zaloFallbackWrap`, and inline `#calcQuantityError`.
- Keep `.backup_20261222_1519/` and `.backup_20261224/` untouched locally (gitignored) until live domain cutover is verified.
- Never invent prices, MOQ figures, or reviews; keep wholesale-only (by kg) and chành xe shipping rules intact.

## Exact Next Steps
1. Reopen workspace at `D:\antigrav\xuong-nhua-phuong-ngoc`, run `python -B scripts/map_repo.py` + `--check`, and verify rendered UI in `/browser` before committing to `main`.
2. Purchase `.com` domain, attach to Cloudflare Worker `xuong-nhua-phuong-ngoc`, flip `noindex`/`Disallow: /` back, and replace all `https://YOUR-DOMAIN.com` occurrences (`0` remaining hits).
3. Optionally populate confirmed starting `priceNote` / MOQ notes in `public/js/specs-data.js` and remove local `.backup_*` folders.

## Recent Milestones
- 2026-12-22: Refactored into `public/` (Option A static-only), removed admin/PIN/localStorage/XSS, and added Zalo copy-quote fallback.
- 2026-12-22: Redesigned `public/` into compact 2-column sticky-sidebar B2B catalog (`1440x900` desktop & `390x844` mobile).
- 2026-12-22: Initialized Git (`6d88d33`), pushed private `lucaslantis/xuong-nhua-phuong-ngoc`, and added `wrangler.jsonc` (`8e26ec8`).
- 2026-12-23: Moved repo to `D:\antigrav\xuong-nhua-phuong-ngoc`, added `public/_headers`, JSON-LD, ARIA/WebView fixes, and `CODE_MAP.md`.
- 2026-12-24: Added `*.workers.dev` `noindex`/`Disallow: /`, CSP, WebView copy fallback, dynamic `#calcColor`, numeric qty+`kg`, form submit, and Card 1/2 copy sync.
