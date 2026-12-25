---
name: alphapai-brand
description: Use when creating, styling, or reviewing AlphaPai, PaiWork, or PaiMeeting branded deliverables—including proposals, overseas PPT slide decks, A4 research report PDFs, HTML emails, web UI prototypes, or marketing visuals—that must match AlphaPai's official visual identity, colors, typography, logos, and templates.
---

# AlphaPai Brand & Design System

## Overview

AlphaPai's visual identity pairs **institutional research restraint** with **quiet AI clarity**: muted institutional brand blue (`#315F9E`), deep navy (`#142D4F`), clean neutral surfaces, **Manrope** for brand/UI/headings, and **Source Serif 4** for long-form research PDF reading. Never guess generic SaaS blues (`#1D4ED8`) or default `Inter`—use the exact verified tokens, logos, fonts, and editable templates bundled in this skill.

## Routing by Deliverable

Read the matching reference file **before** generating output:

| Deliverable | Read First | Ready Templates & Assets |
|---|---|---|
| **Brand identity, logos, QR codes, colors, banners** | `references/brand-identity.md` | `assets/logos/`, `assets/qr/`, `assets/banners/`, `assets/fonts/` |
| **Overseas PPT / Proposal Decks** | `references/ppt-template-guide.md` | `templates/ppt/AlphaPai-Brand-Template.pptx` (single official 6-slide master) |
| **Overseas Research PDF Reports** | `references/pdf-report-guide.md` | `templates/pdf/pdf-scheme3-compact-shell.html`, `pdf-01..05-*.html`, `pdf-typography-v6-sample.pdf` |
| **Overseas HTML Emails** | `references/email-template-guide.md` | `templates/email/templates.js`, `report-example.js`, `styles.css` |
| **Web UI / Generated HTML Websites** | `references/ui-design-system.md` | `templates/web/alphapai-web-footer.html`, `assets/logos/`, `assets/qr/`, `assets/fonts/Manrope-Variable-Latin.woff2` |
| **Signature Visuals & Motion (ASCII Icons/Cards, What's New Tag & Modals, ASCII Logo Hero, Stardust Slider)** | `references/signature-visual-patterns.md` | `assets/whats-new/*.webp`, `templates/web/alphapai-ascii-logo-hero.html`, `templates/web/effort-slider/` |
| **Paste-in Prompt (ChatGPT / Claude Web)** | `references/quick-prompt.md` | Shareable single-page brand prompt |

## Non-Negotiable Brand Foundations

### 1. Core Brand Identity
- **Brand / Sub-products**: `AlphaPai` · `PaiWork` · `PaiMeeting`
- **Overseas Domain & Contact**: `www.alphapai.ai` / `alphapai.ai` · `support@alphapai.ai` · `service@alphapai.ai` · `meeting_service@alphapai.ai`
- **Official Footer Slogans** (choose matching variant; never invent fake disclaimers):
  - Compact Scheme 3 PDF (latest default): `POWERED BY ALPHAPAI AGENT · DEEPER INSIGHTS. BETTER DECISIONS.`
  - 5-variant PDF templates (`01`–`05`): `POWERED BY ALPHAPAI · AI-DRIVEN INSIGHTS FOR BETTER INVESTMENT DECISIONS`
- **Hero Positioning** (cover / closing only; never repeat in body headers): `AI-Native Research Workstation for Professional Investors`

### 2. Core Palette
| Role | Light / Print | Dark UI | Usage |
|---|---|---|---|
| **Brand Blue (`--theme-blue-100`)** | `#315F9E` | `#84A4CF` (text/accent) / `#406495` (fill) | Active/selected/recommended UI states, links, PPT/PDF titles, Classic banner |
| **Deep Navy** | `#142D4F` (PDF/Email/Logo) · `#0C2249` (PPT cover base) | — | Deep Blue PDF/Email banners, logo gradient deep stop, PPT cover/closing base |
| **Brand Blue Soft (`--theme-blue-10`)** | `#EAF0F7` | `rgba(64,100,149,0.2)` | Soft accent tint, PDF header gradient end, tag blue tint |
| **Primary Ink** | `#1C1C1E` / `#222222` (UI) · `#233E61` (PPT) · `#17212D` (PDF H1–H4) | `#F2F2F2` | Headlines, primary UI copy |
| **Secondary / Body Ink** | `#303844` (PDF) · `#46566C` (PPT body) · `#59677A` (PPT caption/Email) · `#666666` (UI muted) | `#D4D4D8` / `#A1A1AA` | Body paragraphs, captions |
| **Execution Black (UI Final Action)** | `#1C1C1E` (white text) | `#F2F2F2` (dark text) | **Save, Apply, Submit, Subscribe, Pay, Buy, Get pro, Connect, Enable skill, Replace** |
| **Financial / Status** | Positive `#00A884` · Negative `#BF3B36` · Delete Red `#DC2626` | Same hexes | Market green/red follow user preference; `#DC2626` strictly for destructive Delete |

### 3. Typography Rules
- **Brand, UI, PPT, PDF Headings & Table Headers**: `Manrope` (`Manrope Variable`, weights `400 / 500 / 600 / 700 / 800`; CJK fallback `PingFang SC`, `Noto Sans CJK SC`, `Microsoft YaHei`). Never substitute `Inter` or `Poppins` as default brand font.
- **Long-form Research PDF Body & Tables**: `Source Serif 4` (`400 / 700 / Italic`, fixed `opsz: 10.5` body `10.5/16.5pt`, fixed `opsz: 8.5` + `tnum`/`lnum` table body `8.5/12pt`; table header `Manrope 600` `8.5/12pt` — **table body font size must never exceed table header**).
- **Email Body**: `Arial, Helvetica, 'PingFang SC', sans-serif` (client-safe) with official AlphaPai logo images/wordmark.
- **Web UI Units**: Explicit `px` only (never `rem`). 3-tier baseline: Tag `10/18px`, Caption/Meta `12/20px`, Body `14/22px`, larger headings `fontSize + 8px` line-height.

### 4. Logo Selection Matrix
- **White / Light backgrounds**: `assets/logos/alphapai-lockup-gradient.svg` (preferred full lockup, `1560×334`) or `alphapai-lockup-blue-flat.{svg,png}`.
- **Dark / `#315F9E` / `#142D4F` backgrounds**: `assets/logos/alphapai-lockup-white.svg` (pure `#FFFFFF` reversed lockup, **no white container box behind it**).
- **Blue Mist (`#F2F7FF`) banners**: `alphapai-avatar-official.png` + `alphapai-wordmark-mist.{svg,png}` (`#203B61` Alpha + `#6896D2` Pai).
- **Icon-only / Square**: `alphapai-mark-gradient.svg` (`434×321`), `alphapai-mark-square.svg` (`500×500`), or `alphapai-avatar-official.png` (`120×120` square icon).
- **Auth / Hero Silhouette**: `alphapai-auth-mark-black.svg` (light) / `alphapai-auth-mark-white.svg` (dark).

## Deliverable Recipes

- **PPT / Proposal**: Always use the **single official 6-slide template** `templates/ppt/AlphaPai-Brand-Template.pptx` (clone/duplicate its slides rather than inventing alternate PPT themes). `16:9` (`13.333 × 7.5 in` / `1280 × 720`), `Manrope Variable` integer scale (`96pt` closing, `48pt` cover title, `45pt` contents title, `30pt` slide title, `21pt` heading, `15pt` body `#46566C`, `12pt` caption & table). Dark navy (`#0C2249`) architectural cover/closing with left-to-right gradient wash (`#081A3B@94% → #102A58@69% → #2A66F6@16%`); interior slides use vertical white-to-ice-blue gradient (`#FFFFFF 0–15% → #F0F6FF 45% → #D6E7FF 100%`) with `#315F9E` solid table headers, `#FFFFFF@45%` cells, `0.75pt #BDD2EB` borders, bottom-left AlphaPai logo, and bottom-right `www.alphapai.ai`.
- **PDF Research Report**: Use **A4 portrait** (`210 × 297 mm`), single-column, white `#FFFFFF` paper (never dark-mode full-bleed pages). Pair **Scheme 3 Ultra-Compact Header/Footer** (`44px/56px` header + `24px` footer from `templates/pdf/pdf-scheme3-compact-shell.html`) with **v6 typography** (`Manrope 700` H1–H4 `22/16/12.5/11pt`, `Source Serif 4` `10.5/16.5pt` body, `8.5/12pt` tables with `Manrope 600` `#EEF2F6` header and `Source Serif 4 400` `tnum` body). Keep neutral inks; do not auto-color numbers red/green.
- **HTML Email**: `640px` max-width table layout with inline CSS. Choose `classic`, `mist`, `deep` (`176px` banner with matching image from `assets/banners/`, `#edf5ff` outer canvas, `10px` card radius), or `clean` (pure white `#FFFFFF`, `44px` avatar + `138px` wordmark). Use `.pw-table-chrome` inline styles for report tables (`#e4e4e7` frame, `#f4f5f6` uppercase `12/20px` header, `#ededf0` 1px inner dividers).
- **Web UI & Generated HTML Websites**: Apply `references/ui-design-system.md` tokens (`--theme-blue-100`, `--pai-*`, explicit `px`). Use **black** (`#1C1C1E` / `#F2F2F2`) for final commit actions (`Save`, `Subscribe`, `Submit`, `Pay`) and **theme blue** (`#315F9E` / `#84A4CF`) strictly for active/selected/recommended/ongoing states (`Toggle ON`, send arrow, active tab, Pro card border). For standalone generated HTML research/briefing websites, append the official bottom CTA & footer from `templates/web/alphapai-web-footer.html` (pale-blue rounded card `#F6F9FD → #ECF3FC` with `assets/qr/alphapai-qr-square.png`, `Go deeper with PaiWork ↗`, `Every brief raises the next question. Scan to ask it in AlphaPai, with answers you can trace to the source.`, right-aligned `alphapai-lockup-gradient.svg`, and bottom `Powered by AlphaPai Agent · Deeper Insights. Better Decisions.` / `alphapai.ai` bar).
- **Signature Visuals & Motion**: Read `references/signature-visual-patterns.md` when designing catalog cards, icons/avatars, feature spotlights, or brand heroes: (1) **ASCII / Dot-Matrix Avatars & Light Gradient Cards** (`15×15` dot-matrix SVG with `r=1.35/1.55` active dots + `r=0.48 @ 0.24` matrix backdrop, 6-tone Light/Dark palette, `155deg` ultra-light corner wash on Featured Data/Skills cards, `16:9` pastel mesh cover + `48×48px` dot-matrix icon + `#EAF0F7` `Connect` button on Featured Plugin cards); (2) **What's New Entry Tag & Spotlight Modal** (sky-gradient `See What's new ›` pill with subtle white dot-matrix sparkle and hover sheen; `524px` `21px`-radius modal pairing a low-opacity, low-chroma natural-light atmospheric backdrop — e.g., soft clouds, silk light rays, pale water caustics, warm botanical shadows, see `assets/whats-new/*.webp` — with a muted tonal dot-matrix emblem and a single-focus frosted-glass UI snippet rather than dense full-screen screenshots, plus a centered headline, `#1C1C1E` Execution Black pill CTA, and `4px → 11px` `#315F9E` expanding step pager); (3) **ASCII Logo Kinetic Hero** (`templates/web/alphapai-ascii-logo-hero.html`: pure `#000` canvas, WebGL muted indigo/slate side rays, `30fps` monospace `['.','=','/','1','0','P','A','I']` 12s morph between AlphaPai ribbon logo and 7-node rising investment trendline with headline safe-zone dimming and cursor repulsion); (4) **Promo Film ASCII & Editorial Typography** (ultra-faint edge ASCII texture clouds + typing ASCII decode sparks on light ice-white stages; dark density-mapped ASCII metaphors such as cool-blue vs. warm-amber dual fields and amber sunrise semicircles; monospace bracketed eyebrows `[ SKILLS ]` / `[ MODELS ]` / `[ DATA ]` / `[ SCHEDULED ]`; `Manrope` + `Source Serif 4 Italic` mixed-type headlines; dark pixel-stardust depth sliders (`templates/web/effort-slider/{EffortSlider.tsx,EffortSlider.css,effortMotion.ts,demo.html}`); light-dominant Bento montages punctuated by 20–30% dark accent cards).

## Common Mistakes (Avoid These)

| Mistake | Correct AlphaPai Standard |
|---|---|
| Using bright electric blue (`#1D4ED8`, `#2563EB`) | Use muted brand blue `#315F9E` (Light) / `#84A4CF` (Dark) and deep navy `#142D4F` |
| Coloring `Save` / `Subscribe` / `Submit` buttons blue | Final execution actions use `#1C1C1E` (Light) / `#F2F2F2` (Dark); blue is for Toggle ON / selection / active states |
| Using `Inter` everywhere or `Poppins` for headings | Brand/UI/PPT/PDF headings use `Manrope`; PDF body & tables use `Source Serif 4`; email body uses `Arial, Helvetica, 'PingFang SC', sans-serif` |
| Setting PDF to US Letter or table body larger than table header | A4 single-column; table body (`8.5/12pt` Source Serif 4 400) must be ≤ table header (`8.5/12pt` Manrope 600) |
| Placing a white rectangle behind the logo on dark banners | Use `alphapai-lockup-white.svg` directly on `#315F9E` or `#142D4F` |
| Putting `rem` units in Web UI or auto-coloring financial tables in PDF | Use explicit `px` in Web UI; keep PDF tables neutral unless source explicitly carries semantic colors |
