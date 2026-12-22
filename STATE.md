# STATE.md — Xưởng Nhựa Phương Ngọc

## Overall Goal & Live Counts
- Static wholesale site in `public/` ready for Cloudflare Pages direct deploy (Option A, no admin).
- Specs rows: 6 in `public/js/specs-data.js` | Product images: 3 in `public/assets/images/`.
- Domain placeholder: `https://YOUR-DOMAIN.com` (in `public/index.html`, `public/robots.txt`, `public/sitemap.xml`).

## Current Focus
- Pre-deploy audit of `public/` passed (0 forbidden patterns/docs/secrets); deploy blocked because `git` is not installed on this PC (`gh` is installed; `wrangler` missing).

## Locked Decisions (Rounds 1–3)
- Option A static-only architecture: removed `admin.html`, `js/admin.js`, PIN, and all `localStorage` logic.
- Deploy root is `public/`; internal docs (`README.md`, `GEMINI.md`, `STATE.md`, ignore files) stay at repo root.
- Single source of truth: `DEFAULT_SPECS_DATA` drives both `#specsTableBody` and `#calcProduct` (with `priceNote` fallback `"Báo giá sỉ qua Zalo"`).
- XSS-safe DOM rendering (`textContent` only) and Zalo modal 1-click "Sao chép nội dung báo giá" fallback.

## Dead Ends & Gotchas
- `git` and `wrangler` are not installed on this PC (`gh` is installed at `C:\Program Files\GitHub CLI\gh.exe`); local backup saved at `.backup_20261222_1519` (ignored by git/AI).
- Zalo mobile/web often strips `?text=` query params; always keep `#btnCopyQuote` in `#zaloModal`.
- Never invent prices, MOQ figures, or reviews; keep wholesale-only (by kg) and chành xe shipping rules intact.

## Exact Next Steps (Before Going Live)
1. Install Git (`winget install --id Git.Git -e`), init `main`, and push to private GitHub repo `xuong-nhua-phuong-ngoc`.
2. Connect private repo in Cloudflare Pages (Build command: empty, Build output directory: `public`) to test live `*.pages.dev` URL.
3. Purchase `.com` domain and replace `https://YOUR-DOMAIN.com` across `public/index.html`, `public/robots.txt`, and `public/sitemap.xml`.

## Milestones
- 2026-12-22: Refactored into `public/`, removed admin/localStorage/XSS, added Zalo copy-quote fallback, SEO files, and root hygiene docs.
- 2026-12-22: Redesigned `public/` into compact 2-column sticky-sidebar B2B catalog (`1568px` total height at `1440x900`, 3 products above the fold, clean `390x844` mobile).
