# Session Handoff — Xưởng Nhựa Phương Ngọc
Updated: 2026-12-22

## Where We Left Off
- **Local repo:** `D:\antigrav\xuong-nhua-phuong-ngoc`
- **Private GitHub:** `https://github.com/lucaslantis/xuong-nhua-phuong-ngoc` (`main` pushed; commits `6d88d33` → `3d96da3`)
- **Publish dir:** `public/` (root docs `GEMINI.md`, `STATE.md`, `README.md`, `MOBILE_PROMPTS.md`, `HANDOFF_NOTE.md` stay private outside `public/`).
- **Backup folder:** `.backup_20261222_1519` (ignored by `.gitignore`; safe to delete once the Worker deploy is live).
- **Cloudflare:** Connected as a **Worker** (`xuong-nhua-phuong-ngoc`) using Workers Static Assets — runs `npx wrangler deploy` from root `/` via `wrangler.jsonc` (`assets.directory`: `./public`), auto-deploying on push to `main`. If a deployment fails, check `API token` under Settings -> Builds.

## Locked Decisions & Business Rules
- **Business:** Wholesale only by kg (no retail); nationwide freight via chành xe (no post office); Hotline/Zalo `0909 040 288`; ĐKKD `082167000400`; address `711 Lê Đình Chi, Ấp 14, Xã Bình Lợi, TP.HCM`.
- **Pricing/MOQ:** Strictly Zalo quotes. Never invent fake prices, MOQ numbers, or reviews. Optional `priceNote` field in `public/js/specs-data.js` defaults to `"Báo giá sỉ qua Zalo"`.
- **Architecture (Option A):** Zero admin panel (`admin.html` & `js/admin.js` deleted), no client-side PIN, no `localStorage`. `DEFAULT_SPECS_DATA` drives both `#specsTableBody` and `#calcProduct`. XSS-safe `textContent` rendering only.
- **Zalo UX:** Keep `#btnCopyQuote` ("Sao chép nội dung báo giá") inside `#zaloModal` because Zalo often strips `?text=`.
- **Layout:** Sticky left sidebar (desktop) + compact `<= 2` desktop screens total scroll. Product grid is **2 cards side-by-side** (`Túi Lưới Trái Cây & Bộ Khóa Rút` with split dual photo + `Ống Lưới Mắt Cáo Bọc Trái Cây`); filter tabs: `Tất cả (2)`, `Túi lưới & Khóa rút`, `Lưới bọc`.

## Working Preferences (Important for Future Chats)
- **Prompt-first mode:** Give paste-ready **Antigravity prompts + model pick** (`Neon Medium` default, `Helium High` for Trial Pro CSS/UI). **Do NOT edit files directly** unless the user explicitly asks.
- **Mobile Antigravity:** No skills on mobile — `GEMINI.md` points to `MOBILE_PROMPTS.md` at repo root.
- **CLI note:** `git` (`2.39.3`, via GitHub Desktop) and `gh` (`2.106.1`, logged in as `lucaslantis`) are available; `wrangler` is NOT installed.

## Next Steps (In Order)
1. **Cloudflare Dashboard** → Worker `xuong-nhua-phuong-ngoc` → confirm auto-deploy succeeds on push to `main` (`npx wrangler deploy` from `/` via `wrangler.jsonc` -> `./public`). If a deployment fails, check `API token` under Settings -> Builds.
2. Test the temporary `*.workers.dev` URL on mobile & desktop (do NOT share it with real buyers yet).
3. Update `STATE.md` with the live `*.workers.dev` URL, delete `.backup_20261222_1519`, commit & push `main`.
4. Buy `.com` domain (Cloudflare Registrar recommended), attach as Custom Domain on the Worker, and replace `https://YOUR-DOMAIN.com` in `public/index.html`, `public/robots.txt`, `public/sitemap.xml`, and `STATE.md`.
5. *(Optional)* Add real MOQ / starting `priceNote` values in `public/js/specs-data.js`.
