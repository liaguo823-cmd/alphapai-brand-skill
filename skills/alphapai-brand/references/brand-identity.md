# AlphaPai Brand Identity, Logos & Color System

Canonical brand foundations for **AlphaPai** (overseas flagship AI research workstation) and its sub-products **PaiWork** and **PaiMeeting**.

---

## 1. Brand Naming, Domains & Copy Anchors

| Item | Canonical Value | Notes |
|---|---|---|
| **Primary Brand** | `AlphaPai` | Capital `A`, capital `P`. Never write `Alphapai` or `ALPHA PAI` in body prose. |
| **Sub-products** | `PaiWork` (research workspace), `PaiMeeting` (meetings & transcripts) | Preserve exact casing. |
| **Overseas Website** | `https://www.alphapai.ai` · short display: `alphapai.ai` / `www.alphapai.ai` | Used in PPT footers (`www.alphapai.ai`), PDF footers (`alphapai.ai`), and Email footers (`https://www.alphapai.ai`). |
| **Official Email Senders** | `support@alphapai.ai`, `service@alphapai.ai`, `meeting_service@alphapai.ai`, `noreply@alphapai.ai` | Do not fabricate alternative addresses. |
| **Primary PDF Footer Slogan (Latest Compact Scheme 3)** | `POWERED BY ALPHAPAI AGENT · DEEPER INSIGHTS. BETTER DECISIONS.` | Single-line institutional footer (`11px / 16px`, `#315F9E`, weight `500`). |
| **Alternative PDF Footer Slogan (Templates 01–05)** | `POWERED BY ALPHAPAI · AI-DRIVEN INSIGHTS FOR BETTER INVESTMENT DECISIONS` | Used across the 5-direction PDF header/footer templates. |
| **Cover / Closing Positioning Line** | `AI-Native Research Workstation for Professional Investors` | Use ONLY on standalone cover or closing slides; never repeat in running body headers. |

---

## 2. Official Brand Color System

### 2.1 Theme Blue 10-Step Scale (`--theme-blue-*`)
Muted institutional slate-blue inspired by top-tier investment research aesthetics. **Never replace `#315F9E` with vivid SaaS blue (`#2563EB`, `#1D4ED8`) for UI accents, text, or solid fills.**

| Token | Hex | Typical Role |
|---|---|---|
| `--theme-blue-10` | `#EAF0F7` | Soft brand tint, PDF header gradient end, blue tag bg, subtle hover fill |
| `--theme-blue-20` | `#D6E1EF` | Soft hover fill, subtle divider |
| `--theme-blue-30` | `#C1D2E7` | Pale border / chart tint |
| `--theme-blue-40` | `#ADC2DF` | Light graphic accent |
| `--theme-blue-50` | `#98B3D7` | Selection rail (Light), dark hover accent text |
| `--theme-blue-60` | `#84A4CF` | **Primary Brand Blue in Dark Mode** (`--theme-blue-content-dark`), dark links & accents |
| `--theme-blue-70` | `#6F94C7` | Mid chart series |
| `--theme-blue-80` | `#5B85BF` | Dark accent border |
| `--theme-blue-90` | `#4675B6` | Hover state for primary blue |
| `--theme-blue-100` | `#315F9E` | **Primary Brand Blue (Light & Print)**; Dark fill shifts to `#406495` |

### 2.2 Brand Structural & Editorial Anchors
| Role | Hex | Where Used |
|---|---|---|
| **Brand Deep Navy** | `#142D4F` (PDF/Email/Logo) · `#0C2249` (PPT cover base) | Deep Blue PDF/Email banners, Logo gradient deep stop, PPT Cover/Closing backdrop |
| **Logo Gradient Sky Stop** | `#86B9EC` | Official ribbon mark light highlight stop (`#142D4F` → `#315F9E` → `#86B9EC`) |
| **PPT Primary Heading Ink** | `#233E61` | Slide titles (`30–45pt`), column headings (`21pt`), inline subheadings (`15pt`) |
| **PDF Primary Heading Ink** | `#17212D` | Report H1–H4, table headers, inline `strong` |
| **Editorial Body / Secondary** | `#303844` (PDF body) · `#46566C` (PPT body & tables) · `#59677A` (PPT captions/footer & Email body) · `#5E6978` (PDF meta) | High-legibility cool neutral ink |
| **Editorial Hairline / Rule** | `#BDD2EB` (PPT table `0.75pt` borders) · `#DFE8F4` (Email card borders) · `#D8DEE6` (PDF table rules) · `#DEE8F4` (PDF header divider) | Restraint over heavy drop shadows |

### 2.3 Four Signature Visual Directions (Email & Optional PDF Templates)

> **PPT Note**: Overseas PPT decks do **not** split into A/B/C themes — always use the **single official 6-slide template** `templates/ppt/AlphaPai-Brand-Template.pptx` (dark navy `#0C2249` architectural cover/closing + vertical `#FFFFFF → #F0F6FF → #D6E7FF` interior slides + `#315F9E` table headers). The four directions below govern **HTML Emails** (`templates/email/`) and **optional PDF header styles** (`templates/pdf/pdf-01..05`).

| Direction | Mood & Best Use | Hero / Header Surface | Wordmark / Title Ink | Accent Bar / Footer | Official Banner Asset |
|---|---|---|---|---|---|
| **A · Classic (品牌蓝)** | Default overseas emails, standard corporate headers | `#315F9E` | `Alpha` `#FFFFFF` + `Pai` `#B8D5FA` | `#315F9E` footer | `assets/banners/banner-classic-blue.png` |
| **B · Blue Mist (弥散蓝)** | Modern AI newsletters, light-airy PDF headers (`pdf-04`) | `#F2F7FF` diffused mist | `Alpha` `#203B61` + `Pai` `#6896D2` | `#F7FBFF → #DCECFF` (`linear-gradient(120deg)`), footer text `#3A5E8B` | `assets/banners/banner-blue-mist.png` |
| **C · Deep Blue (深海蓝)** | Flagship report headers (`pdf-05`), high-impact executive emails | `#142D4F` deep navy | `Alpha` `#FFFFFF` + `Pai` `#AACDF4` | `#142D4F → #315F9E` gradient, white footer text | `assets/banners/banner-deep-blue.png` |
| **D · Clean White (简洁白)** | Transactional emails (OTP/invitations), print-friendly research PDFs (`pdf-01` / Scheme 3) | `#FFFFFF` | Official gradient lockup `#315F9E` + `#0B0D12` / `#17212D` body | `#FFFFFF` or subtle `#F8FBFF → #EAF0F7` band | None (pure typography) |

---

## 3. Official Logo Asset Matrix (`assets/logos/`)

Always use the bundled original vector SVGs or PNGs—never redraw the crossing ribbon emblem by hand or distort its aspect ratio.

| File | Dimensions / Aspect | Visual Style | Approved Usage |
|---|---|---|---|
| `alphapai-lockup-gradient.svg` | `1560 × 334` (`4.67:1`) | **Recommended Primary**: Gradient ribbon (`#142D4F`/`#315F9E`/`#86B9EC`) + `#315F9E` wordmark | White or very light (`#F2F7FF` / `#F8FBFF`) surfaces in PPT, PDF, Web, Docs |
| `alphapai-lockup-white.svg` | `1560 × 334` (`4.67:1`) | Pure `#FFFFFF` reversed symbol + wordmark | Dark, `#315F9E`, or `#142D4F` backgrounds (**place directly—never put a white box behind it**) |
| `alphapai-lockup-blue-flat.svg` / `.png` | `1560 × 334` | Flat `#315F9E` monochrome symbol + wordmark | Single-color print, Office apps that dislike SVG gradients |
| `alphapai-mark-gradient.svg` | `434 × 321` | Standalone gradient ribbon symbol (transparent bg) | Compact headers, watermarks (header-only), custom lockups |
| `alphapai-mark-square.svg` | `500 × 500` | Centered square gradient ribbon symbol | Avatars, square icon slots |
| `alphapai-avatar-official.png` | Square PNG | Crisp raster ribbon avatar | HTML email headers (`36×36` or `44×44` rounded `8px` white badge) |
| `alphapai-wordmark-blue.svg` / `.png` | `1040 × 334` | Standalone `#315F9E` `AlphaPai` wordmark | Paired with `alphapai-avatar-official.png` in Clean White emails |
| `alphapai-wordmark-mist.svg` / `.png` | `1040 × 334` | Two-tone `Alpha` (`#203B61`) + `Pai` (`#6896D2`) wordmark | Blue Mist (`B`) email banners & `pdf-04` headers |
| `alphapai-auth-mark-black.svg` / `white.svg` | `434 × 320` | Latest login/register silhouette with soft bottom fade | Auth screens, splash hero visuals, editorial cover accents |

### Logo Guardrails
1. **Lock aspect ratio** strictly (`1560:334` for full lockup). Never stretch horizontally or vertically.
2. **Minimum clear space**: At least `0.5×` the symbol height around all four sides.
3. **No white sticker boxes on dark backgrounds**: Switch to `alphapai-lockup-white.svg` instead of placing the blue lockup inside a white pill or card. (Exception: email headers in `A/B/C` intentionally use the `36×36` `8px`-rounded white icon tile paired with live/wordmark text.)
4. **No legacy bright-cyan logo**: Do not use old `#00C2FE → #0038ED` / `#2A66F6` variants when generating new AlphaPai materials unless explicitly maintaining a legacy China-only or archived asset.

---

## 4. Official QR Code Assets (`assets/qr/`) & Generated HTML Website Footer (`templates/web/`)

| Asset | Purpose |
|---|---|
| `assets/qr/alphapai-qr-card.png` | Standalone official AlphaPai QR card with soft ice-blue rounded frame and `Scan to open AlphaPai` caption (use in posters, slide closings, or standalone share blocks). |
| `assets/qr/alphapai-qr-square.png` | Clean square AlphaPai QR code with centered ribbon emblem (use inside the generated HTML website footer card or compact cards). |
| `templates/web/alphapai-web-footer.html` | Ready-to-use generated HTML website footer: soft pale-blue rounded card (`#F6F9FD → #ECF3FC`, `16px` radius, `1px #E5EEF9` border) containing `96×96px` white QR container + `Go deeper with PaiWork ↗` (`20/28px` Bold `#172B47`, `#315F9E` arrow) + `Every brief raises the next question. Scan to ask it in AlphaPai, with answers you can trace to the source.` (`14/22px #6B7787`) + right-aligned `alphapai-lockup-gradient.svg` (`28px` height), followed by a bottom bar (`12/20px #768394`: left `Powered by AlphaPai Agent · Deeper Insights. Better Decisions.`, right `alphapai.ai`). |

---

## 5. Typography Matrix (Cross-Channel)

| Channel | Primary Latin Font | CJK Fallback | Weights Used | Bundled Files (`assets/fonts/`) |
|---|---|---|---|---|
| **Web UI & Product Docs** | `Manrope Variable` (`Manrope`) | `PingFang SC`, `Noto Sans CJK SC`, `Microsoft YaHei`, `sans-serif` | `400 / 500 / 600 / 700 / 800` | `Manrope-Variable-Latin.woff2`, `Manrope-{Regular,SemiBold,Bold}.ttf` |
| **Overseas PPT Decks** | `Manrope Variable` (`Manrope`) | `PingFang SC`, `Microsoft YaHei` | `400 / 500 / 600 / 700` | Same `Manrope` TTFs |
| **Research PDF Headings, Table Headers & Meta** | `Manrope` | `Noto Sans CJK SC` / `Source Han Sans SC` | `400` (meta), `600` (table head), `700` (H1–H4) | `Manrope-{Regular,SemiBold,Bold}.ttf` |
| **Research PDF Body & Table Data** | `Source Serif 4` | `Noto Serif CJK SC` / `Source Han Serif SC` | `400 / 700 / Italic / Bold Italic`; tables use `opsz: 8.5` + `tnum`/`lnum` | `SourceSerif4-*.ttf` + `SourceSerif4-Table-*.ttf` |
| **HTML Email Body** | `Arial, Helvetica` | `'PingFang SC', sans-serif` | `400 / 500 / 600 / 700` | System email-safe stack (brand wordmark uses `Manrope` PNG/woff2) |
