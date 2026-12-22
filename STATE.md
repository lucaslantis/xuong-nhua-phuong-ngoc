# STATE.md — Xưởng Nhựa Phương Ngọc

## Overall Goal & Live Counts
- Static wholesale site in `public/` deployed via Cloudflare Workers Static Assets (`wrangler.jsonc`, Option A, no admin).
- Specs rows: 6 in `public/js/specs-data.js` | Product images: 3 in `public/assets/images/`.
- GitHub repo: private `lucaslantis/xuong-nhua-phuong-ngoc` (`main`, initial commit `6d88d33`).
- Domain placeholder: `https://YOUR-DOMAIN.com` (in `public/index.html`, `public/robots.txt`, `public/sitemap.xml`).

## Current Focus
- Private GitHub repo connected as a Cloudflare **Worker** (`npx wrangler deploy` from root `/` via `wrangler.jsonc` -> `./public`, auto-deploy on push to `main`); pending `.com` domain swap.

## Locked Decisions (Rounds 1–3)
- Option A static-only architecture: removed `admin.html`, `js/admin.js`, PIN, and all `localStorage` logic.
- Cloudflare Workers Static Assets (`wrangler.jsonc`) serves `./public` only; root docs (`README.md`, `GEMINI.md`, `STATE.md`, `HANDOFF_NOTE.md`, `MOBILE_PROMPTS.md`, ignore files) stay private.
- Single source of truth: `DEFAULT_SPECS_DATA` drives both `#specsTableBody` and `#calcProduct` (with `priceNote` fallback `"Báo giá sỉ qua Zalo"`).
- XSS-safe DOM rendering (`textContent` only) and Zalo modal 1-click "Sao chép nội dung báo giá" fallback.

## Dead Ends & Gotchas
- `git` (via GitHub Desktop) and `gh` (logged in) are available; `wrangler` is not installed locally (Cloudflare runs `npx wrangler deploy` on push). Local backup `.backup_20261222_1519` is gitignored.
- If a Cloudflare Worker deployment fails, check `API token` under Settings -> Builds.
- Zalo mobile/web often strips `?text=` query params; always keep `#btnCopyQuote` in `#zaloModal`.
- Never invent prices, MOQ figures, or reviews; keep wholesale-only (by kg) and chành xe shipping rules intact.

## Exact Next Steps (Before Going Live)
1. Confirm Cloudflare Worker auto-deploy succeeds on push to `main` (`npx wrangler deploy` from `/` via `wrangler.jsonc` -> `./public`) and test the `*.workers.dev` URL; if build fails, check `API token` under Settings -> Builds.
2. Purchase `.com` domain, attach it in Cloudflare Worker custom domains, and replace `https://YOUR-DOMAIN.com` in `public/index.html`, `public/robots.txt`, and `public/sitemap.xml`.
3. Optionally add real MOQ or starting `priceNote` ranges in `public/js/specs-data.js` when confirmed by owner.

## Milestones
- 2026-12-22: Refactored into `public/`, removed admin/localStorage/XSS, added Zalo copy-quote fallback, SEO files, and root hygiene docs.
- 2026-12-22: Redesigned `public/` into compact 2-column sticky-sidebar B2B catalog (`1568px` total height at `1440x900`, 3 products above the fold, clean `390x844` mobile).
- 2026-12-22: Passed `public/` pre-deploy audit (0 errors/secrets), initialized Git (`6d88d33`), and pushed private GitHub repo `lucaslantis/xuong-nhua-phuong-ngoc`.
- 2026-12-22: Added `wrangler.jsonc` for Cloudflare Workers Static Assets (`./public` only) and updated deploy docs for auto-deploy on `main`.
