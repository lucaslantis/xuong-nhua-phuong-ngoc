# Xưởng Nhựa Phương Ngọc — Project Rules

## Business Rules
- Wholesale only by kg (no retail); shipping nationwide via chành xe (no post office).
- Hotline / Zalo: `0909 040 288` | ĐKKD: `082167000400` | Address: 711 Lê Đình Chi, Ấp 14, Xã Bình Lợi, Bình Chánh, TP.HCM. (Never mention Bình Tân.)
- Quotes are strictly via Zalo. Never invent fake prices, MOQ numbers, or customer reviews.

## Architecture (Option A — Static Only)
- No admin panel, no client-side PIN, no `localStorage` overrides.
- Single source of truth for specs and quote product options: `public/js/specs-data.js` (`DEFAULT_SPECS_DATA`).
- Optional `priceNote` field per spec defaults to `"Báo giá sỉ qua Zalo"`.
- Always render dynamic data with `textContent` / DOM nodes (never `innerHTML` interpolation).
- Keep the Zalo modal 1-click "Sao chép nội dung báo giá" fallback working alongside the `?text=` link.

## Repository Layout, Deploy & Commands
- `public/` is the Cloudflare Workers Static Assets publish directory (`wrangler.jsonc` -> `./public`: `index.html`, 6 clean-URL SEO subpages `public/<slug>/index.html`, `_headers`, `css/`, `js/`, `assets/`, `robots.txt`, `sitemap.xml`).
- Keep `site.config.json`, `README.md`, `GEMINI.md`, `STATE.md`, `MOBILE_PROMPTS.md`, `HANDOFF_NOTE.md`, `wrangler.jsonc`, ignore files, and backups at repo root (never inside `public/`).
- Use root-relative asset/link paths (`/css/...`, `/js/...`, `/assets/...`) on all pages; keep `TODO_VERIFY` strictly inside `<!-- HTML comments -->` (never in visible text).
- Do not modify binary product images in `public/assets/images/` unless explicitly requested.
- Avoid `alert()` / `prompt()` in frontend JS (often suppressed by Zalo/Facebook in-app WebViews); use inline DOM feedback instead.
- **Deploy Rule (Git Auto-Deploy Only):** Pushing to `main` automatically triggers Cloudflare Workers Builds to deploy `./public` to `https://tuiluoipn.com`. Do **not** run `wrangler deploy` or `cf deploy` manually after pushing unless explicitly asked to deploy local uncommitted files or debug a failed Git build.
- Update workflow: edit `site.config.json` / `public/` → run `python -B scripts/sync_seo.py`, `python -B scripts/audit_seo.py`, `node --check public/js/specs-data.js`, `node --check public/js/main.js`, and `python -B scripts/map_repo.py` → commit & push to `main` (auto-deploys via Cloudflare Git integration).
- Mobile quick prompts & model picks: see `MOBILE_PROMPTS.md` at repo root (safe to commit to the private repo).
