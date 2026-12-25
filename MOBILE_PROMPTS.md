# Mobile Cheat Sheet — Antigravity (`xuong-nhua-phuong-ngoc`)

Keep this file at the **repo root** (never inside `public/`). Copy/paste the short prompts below straight into Antigravity mobile when you don't have skills loaded.

## 1. Model Pick (Save Quota)
- **Neon (Medium):** Default for JS, specs data, SEO, multi-file edits, or bug fixes.
- **Neon (High):** Tricky layout/logic bugs that stall on Medium.
- **Helium (High) *(Trial Pro only)*:** Fast CSS/HTML/visual tweaks.
- **Skip:** `Neon (Low)`, `Helium (Low/Medium)`, and `Auto` on code edits.

## 2. Start Any Fresh Mobile Chat
```text
Read GEMINI.md and STATE.md first. Follow all rules (Option A no admin, live site in public/, never invent prices/MOQ, wholesale-only by kg, chành xe shipping). Terse replies only.
```

## 3. Common One-Tap Edits

### Add / Edit Product Spec or Color
```text
In public/js/specs-data.js, update:
- [describe row, size, color, or new SKU]
Do not change HTML or invent prices. Verify JS syntax (`node --check public/js/specs-data.js`), confirm #calcProduct stays in sync, and give a 2-line summary.
```

### Add Real Starting Price Range / MOQ
```text
In public/js/specs-data.js, set priceNote for "[product name]" to "[e.g., Từ XX.000đ/kg (MOQ: XX kg)]". Leave all other rows untouched. Verify syntax and check display in public/index.html.
```

### Replace Domain Placeholder (After Buying `.com`)
```text
Find-and-replace https://YOUR-DOMAIN.com with https://[your-real-domain.com] in public/index.html, public/robots.txt, public/sitemap.xml, and STATE.md. Verify 0 hits for YOUR-DOMAIN.com remain.
```

### Quick UI / CSS Polish (Use Helium High or Neon Medium)
```text
Tweak public/css/style.css: [describe visual fix].
Keep total desktop scroll compact (<= 2 screens), no mobile horizontal overflow (390x844), and preserve all business info. Report only changed selectors and test result.
```

### After a Bug / 2+ Failed Tries (Save Your Future Self)
```text
Update STATE.md Dead Ends with what failed and why the fix worked (tried X -> failed because Y -> use Z). Keep STATE.md under 80 lines.
```

### Before Pushing to `main` (Quick Sanity Check)
```text
Check public/ only: confirm 0 references to admin.html, admin.js, localStorage, innerHTML, alert(, prompt(, or hardcoded PIN; confirm all local href/src resolve; confirm no internal docs (.md, backups) are inside public/. Terse PASS/FAIL list only.
```

## 4. Golden Rules (Don't Break on Mobile)
- **Never paste secrets/tokens** into prompts.
- **Retry cap:** If a fix fails twice, stop and ask for diagnosis — don't loop.
- **Deploy flow:** Edit `public/` → push to `main` on private GitHub repo → Cloudflare Workers (`wrangler.jsonc`) auto-deploys `./public` in ~20–30s.
- **If a turn drifts:** Hit Stop / Revert right away instead of burning quota.
