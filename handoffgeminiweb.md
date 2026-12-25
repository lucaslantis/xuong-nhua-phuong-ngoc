# Handoff Context (Gemini Web) — Xưởng Nhựa Phương Ngọc (`tuiluoipn.com`)

> Last updated: 2026-12-25 | Repo: `D:\antigrav\xuong-nhua-phuong-ngoc` (private GitHub `lucaslantis/xuong-nhua-phuong-ngoc`)

## 1. Business, Verified NAP & Strict Rules
- **Business:** Xưởng Nhựa Phương Ngọc (`HỘ KINH DOANH PHƯƠNG NGỌC 1`) — direct family plastic manufacturing workshop.
- **Verified Workshop NAP (use 100% consistently across site, JSON-LD & Google Business Profile):**
  - **Name:** Xưởng Nhựa Phương Ngọc
  - **Address:** `711 Lê Đình Chi, Ấp 14, Xã Bình Lợi, Bình Chánh, TP.HCM` *(Use Bình Chánh only — do not mix in any other district.)*
  - **Hotline / Zalo:** `0909 040 288` (`+84909040288`)
  - **ĐKKD:** `082167000400`
  - **Hours:** `07:00 – 18:00 (T2–CN)` • Zalo 24/7
- **Core Product (Only Product):** **Túi lưới nhựa** (single-layer food-contact plastic mesh bags made from blended PP/PE — LDPE, HDPE) across 3 lines:
  1. Fruit & produce mesh bags (*túi lưới đựng bưởi, cam, quýt, chanh, hành tỏi, nông sản, phân lan*)
  2. Drawstring locks & plastic handles (*bộ khóa gút & quai xách nhựa chịu tải đến 5kg*)
  3. Tubular fruit-wrapping mesh (*ống lưới mắt cáo bọc dưa lưới, xoài, đu đủ, thanh long — cắt sẵn hoặc cuộn*)
- **Compliance Differentiator (E-E-A-T):** Food-contact safety testing (**QCVN 12-1:2011/BYT**) + *Tự công bố sản phẩm* / *Tiêu chuẩn cơ sở (TCCS)*.
- **Hard Business Rules:**
  - Wholesale only by kg (no retail).
  - Shipping nationwide via *chành xe* / freight truck (no post office).
  - Quotes strictly via Zalo. Never fabricate prices, MOQ numbers, `kg/cuộn` specs, test report numbers, or customer reviews.
  - Because `tuiluoipn.com` is live and indexable, **never** put literal `TODO_VERIFY` in visible page text — use natural Vietnamese copy on screen and keep `<!-- TODO_VERIFY: ... -->` strictly in HTML comments.

---

## 2. Live Domain & Hosting Setup ($0/month Static)
- **Live Domain:** `https://tuiluoipn.com` (Cloudflare Registrar, **Active**, renews 2027-11-25).
  - Why `tuiluoipn.com`: `tuiluoi` matches buyer search intent & CTR; `pn` (Phương Ngọc) is short & brand-unique; avoids `tuiluoinhua.com` (owned by competitor Thanh Hà). If the workshop expands into other plastic products later, keep `tuiluoipn.com` as a dedicated product site or 301-redirect for $0 via Cloudflare Redirect Rules.
- **Hosting:** **Cloudflare Workers Static Assets** (`wrangler.jsonc` → `"assets": { "directory": "./public" }`, $0 Free plan, unlimited static asset requests, auto-deploys on push to `main`).
- **Architecture (Option A — Pure Static):**
  - Vanilla HTML/CSS/JS in `public/` — **no `package.json`, no bundler, no SPA router**, no admin panel, no PIN, no `localStorage`, no `innerHTML` interpolation, no `alert()`/`prompt()`.
  - Single source of truth for SKU specs: `public/js/specs-data.js` (`DEFAULT_SPECS_DATA`, 6 rows).
  - Working Zalo quote calculator (`#calcForm`) + modal (`#zaloModal`) in `public/js/main.js` with WebView-safe `#btnCopyQuote` + `#zaloFallbackWrap` fallback.
  - Current photos in `public/assets/images/`: `tui-luoi-nhieu-mau.jpg`, `tui-luoi-kem-khoa.jpg`, `luoi-boc-trai-cay.jpg` (do not overwrite).

---

## 3. Competitor Research & SEO Counter-Strategy
- **Key Google Vietnam Competitors ("túi lưới nhựa"):**
  1. **Thanh Hà (Hưng Yên):** Satellite domains (`tuiluoinhua.com`, `nongnghiepthanhha.vn`, `xopluoi.vn`), SKU/use-case pages by length/mesh/color, HCMC geo-page despite being Northern.
  2. **Lê Thanh (TP.HCM):** `lethanhgiasi.vn`, `luoinhuagiasi.com` — frequent blog/product updates, strong internal linking & NAP.
  3. **Nhựa Chí Thành BC (Bình Chánh, TP.HCM):** `chithanhbc.com`, `chitaagri.com` — detailed agricultural SKU catalogs.
  4. **Thu Hồng (`thuhong.net`):** Broad wholesale listings + Facebook/Shopee/directory citations.
- **Our 4-Pillar Counter-Strategy:**
  1. **Local Bình Chánh / TP.HCM Dominance:** 100% consistent NAP + `LocalBusiness` JSON-LD aligned with Google Business Profile.
  2. **7 Focused Static-Crawled SEO Pages** (root-relative assets `/css/...`, `/js/...`, `/assets/...`, unique `<title>` `<= 65` chars, sole `<h1>`, canonical, OG, `BreadcrumbList` + `FAQPage` JSON-LD, pre-rendered static `<tbody>`):
     - `/` — Homepage hub (specs table, QCVN 12-1:2011/BYT E-E-A-T, Wholesale FAQ, internal-link hub, Zalo quote calculator, map)
     - `/tui-luoi-nhua-dung-thuc-pham/` — Food-contact PP/PE & QCVN 12-1:2011/BYT
     - `/tui-luoi-boc-trai-cay-nong-san/` — Fruit & agricultural produce mesh bags
     - `/tui-luoi-nhua-gia-si-tphcm/` — Direct Bình Chánh, TP.HCM factory wholesale & chành xe shipping
     - `/tui-luoi-nguyen-cuon/` — Bulk mesh rolls / tubular mesh
     - `/khoa-cai-tui-luoi/` — Drawstring locks & plastic handles (to 5kg)
     - `/bang-size-tui-luoi-nhua/` — Full static B2B size chart + working `#calcForm` Zalo quote calculator
  3. **Real Factory E-E-A-T:** PP/PE virgin resin specs, QCVN 12-1:2011/BYT compliance, and (once photographed) real workshop/machine/roll/sack photos.
  4. **Mobile-First Compact UX (`390x844`) & Speed:** Ultra-compact mobile header (hide redundant `.sidebar-meta` & long summary at top so `<h1>` + first product/content appear above the fold without excessive scrolling), collapsed `<details>` FAQs, compact 2-column internal-link grid, and Cloudflare edge caching via `public/_headers`.

---

## 4. What We Did & Current Status (2026-12-25)
- Inspected local repo (`GEMINI.md`, `STATE.md`, `CODE_MAP.md`, `wrangler.jsonc`, `public/*`) and audited SEO/mobile gaps (1-page ceiling, JS-only empty `<tbody>`, `<h1>` wasted on logo, scattered `YOUR-DOMAIN.com`, `noindex`/`Disallow: /`, excessive mobile scrolling).
- Confirmed live domain `https://tuiluoipn.com` is now **Active** on Cloudflare and attached to Worker `xuong-nhua-phuong-ngoc`.
- Prepared and approved the Antigravity implementation plan (`Neon Medium` / `Orchestrator`) to:
  - Create git checkpoint tag `pre-seo-upgrade-20261225`.
  - Add `site.config.json` (`SITE_URL: "https://tuiluoipn.com"`, `INDEXABLE: true`, NAP) + `scripts/sync_seo.py` + `scripts/audit_seo.py`.
  - Upgrade `public/index.html` + create the 6 subpages + optimize `public/css/style.css` for compact `390x844` mobile + update `public/_headers`, `GEMINI.md`, `STATE.md` (`<= 80L` / `<= 4.5KB`), and `CODE_MAP.md`.
  - Verify via `node --check`, `scripts/audit_seo.py`, `scripts/map_repo.py --check`, and desktop (`1440x900`) + mobile (`390x844`) browser checks.

---

## 5. Immediate Next Steps (Checklist)
- [ ] **Cloudflare SSL/TLS (2 clicks):** In `tuiluoipn.com` → **SSL/TLS → Edge Certificates**, turn **Always Use HTTPS** + **Automatic HTTPS Rewrites** **ON**, and set **SSL/TLS → Overview** to **Full (strict)** to clear mobile "Not Safe" HTTP warnings.
- [ ] **Antigravity Execution & Review:** Let Antigravity finish the 7-page SEO + mobile-compact build, review its audit report & browser screenshots, then commit/push to `main`.
- [ ] **Disable Duplicate Preview Route:** In Cloudflare → Workers (`xuong-nhua-phuong-ngoc`) → **Domains**, disable `*.workers.dev` once `https://tuiluoipn.com` is verified.
- [ ] **Google Indexing & Local SEO:** Submit `https://tuiluoipn.com/sitemap.xml` in Google Search Console and link `https://tuiluoipn.com` in the Bình Chánh Google Business Profile.
- [ ] **Content Follow-Up:** Replace `<!-- TODO_VERIFY -->` comments once QCVN 12-1:2011/BYT test report / TCCS filing numbers and real workshop/roll/machine photos are ready.
