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
| **Brand identity, logos, colors, banners** | `references/brand-identity.md` | `assets/logos/`, `assets/banners/`, `assets/fonts/` |
| **Overseas PPT / Proposal Decks** | `references/ppt-template-guide.md` | `templates/ppt/AlphaPai-{A-Classic,B-Blue-Mist,C-Deep-Blue}.pptx` |
| **Overseas Research PDF Reports** | `references/pdf-report-guide.md` | `templates/pdf/pdf-scheme3-compact-shell.html`, `pdf-01..05-*.html`, `pdf-typography-v6-sample.pdf` |
| **Overseas HTML Emails** | `references/email-template-guide.md` | `templates/email/templates.js`, `report-example.js`, `styles.css` |
| **Web UI / App Prototypes** | `references/ui-design-system.md` | `assets/logos/`, `assets/fonts/Manrope-Variable-Latin.woff2` |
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
| **Deep Navy** | `#142D4F` | — | Deep Blue PPT/PDF/Email covers & logo gradient deep stop |
| **Brand Blue Soft (`--theme-blue-10`)** | `#EAF0F7` | `rgba(64,100,149,0.2)` | Soft accent tint, PDF header gradient end, tag blue tint |
| **Primary Ink** | `#1C1C1E` / `#222222` (UI) · `#233E61` (PPT) · `#17212D` (PDF H1–H4) | `#F2F2F2` | Headlines, primary UI copy |
| **Secondary / Body Ink** | `#303844` (PDF) · `#59677A` (PPT/Email) · `#666666` (UI muted) | `#D4D4D8` / `#A1A1AA` | Body paragraphs, captions |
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
- **Icon-only / Square**: `alphapai-mark-gradient.svg` (`434×321`), `alphapai-mark-square.svg` (`500×500`), or `alphapai-app-icon-light.{svg,png}` (`120×120` rounded icon).
- **Auth / Hero Silhouette**: `alphapai-auth-mark-black.svg` (light) / `alphapai-auth-mark-white.svg` (dark).

## Deliverable Recipes

- **PPT / Proposal**: Pick one of the 3 official themes (**A Classic** `#315F9E`, **B Blue Mist** `#F2F7FF`, **C Deep Blue** `#142D4F`). Prefer cloning and filling `templates/ppt/AlphaPai-*.pptx` (`16:9`, `13.333 × 7.5 in` / `1280 × 720`, `Manrope Variable`, white content pages with `#DFE8F4` divider and `#F0F6FF`→`#D6E7FF` footer accent bar).
- **PDF Research Report**: Use **A4 portrait** (`210 × 297 mm`), single-column, white `#FFFFFF` paper (never dark-mode full-bleed pages). Pair **Scheme 3 Ultra-Compact Header/Footer** (`44px/56px` header + `24px` footer from `templates/pdf/pdf-scheme3-compact-shell.html`) with **v6 typography** (`Manrope 700` H1–H4 `22/16/12.5/11pt`, `Source Serif 4` `10.5/16.5pt` body, `8.5/12pt` tables with `Manrope 600` `#EEF2F6` header and `Source Serif 4 400` `tnum` body). Keep neutral inks; do not auto-color numbers red/green.
- **HTML Email**: `640px` max-width table layout with inline CSS. Choose `classic`, `mist`, `deep` (`176px` banner with matching image from `assets/banners/`, `#edf5ff` outer canvas, `10px` card radius), or `clean` (pure white `#FFFFFF`, `44px` avatar + `138px` wordmark). Use `.pw-table-chrome` inline styles for report tables (`#e4e4e7` frame, `#f4f5f6` uppercase `12/20px` header, `#ededf0` 1px inner dividers).
- **Web UI**: Apply `references/ui-design-system.md` tokens (`--theme-blue-100`, `--pai-*`, explicit `px`). Use **black** (`#1C1C1E` / `#F2F2F2`) for final commit actions (`Save`, `Subscribe`, `Submit`, `Pay`) and **theme blue** (`#315F9E` / `#84A4CF`) strictly for active/selected/recommended/ongoing states (`Toggle ON`, send arrow, active tab, Pro card border).

## Common Mistakes (Avoid These)

| Mistake | Correct AlphaPai Standard |
|---|---|
| Using bright electric blue (`#1D4ED8`, `#2563EB`) | Use muted brand blue `#315F9E` (Light) / `#84A4CF` (Dark) and deep navy `#142D4F` |
| Coloring `Save` / `Subscribe` / `Submit` buttons blue | Final execution actions use `#1C1C1E` (Light) / `#F2F2F2` (Dark); blue is for Toggle ON / selection / active states |
| Using `Inter` everywhere or `Poppins` for headings | Brand/UI/PPT/PDF headings use `Manrope`; PDF body & tables use `Source Serif 4`; email body uses `Arial, Helvetica, 'PingFang SC', sans-serif` |
| Setting PDF to US Letter or table body larger than table header | A4 single-column; table body (`8.5/12pt` Source Serif 4 400) must be ≤ table header (`8.5/12pt` Manrope 600) |
| Placing a white rectangle behind the logo on dark banners | Use `alphapai-lockup-white.svg` directly on `#315F9E` or `#142D4F` |
| Putting `rem` units in Web UI or auto-coloring financial tables in PDF | Use explicit `px` in Web UI; keep PDF tables neutral unless source explicitly carries semantic colors |
