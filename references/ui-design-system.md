# AlphaPai Product UI Design System Reference

Source of truth distilled from AlphaPai / PaiWork / PaiMeeting official product design guidelines.

---

## 1. Semantic Color Rules (Read Carefully — Most Common AI Trap!)

**Core Principle**: Colors communicate **control function**, never "visual importance".

| Semantic Role | Light Mode | Dark Mode | Exact Controls & Surfaces |
|---|---|---|---|
| **Final Execution Action (Primary Commit)** | `#1C1C1E` bg · `#FFFFFF` text | `#F2F2F2` bg · `#1C1C1E` text | `Save`, `Apply`, `Submit`, `Subscribe`, `Pay`, `Buy`, `Get pro`, `Connect`, `Enable skill`, `Replace` |
| **Theme Blue (Active / Selected / Ongoing / Recommended)** | `#315F9E` (`--theme-blue-100`) | `#84A4CF` (text/accent) · `#406495` (fill) | Active chat send arrow, **ON Toggle**, active Meeting tabs & filter badges, selected calendar dates, Credits progress bar, Pro plan recommended border & `Most Popular` badge, links |
| **Contextual Product Action (Tinted Blue)** | `#EAF0F7` bg · `#315F9E` text (hover: `#315F9E` bg · `#FFFFFF` text) | `rgba(64,100,149,0.2)` bg · `#84A4CF` text | `Add to PaiPai`, `Restore this version`, platform connection card hover |
| **Destructive Delete** | `#DC2626` | `#DC2626` | `Delete account`, `Delete skill`, `Delete history`, `Clear history` ONLY |
| **Financial / Status Positive** | `#00A884` (`--pai-positive`) | `#00A884` | Positive market change (green-up default), `Paid`, `Credits earned`, success indicators |
| **Financial / Status Negative** | `#BF3B36` (`--pai-destructive`) | `#BF3B36` | Negative market change (swappable with `#00A884` under red-up preference) |
| **Secondary Action** | `#FFFFFF` bg · `1px solid #E4E4E7` | `#1C1C1C` bg · `1px solid #333333` | `Cancel`, `Add stock`, `Contact sales`, `Manage in Stripe` |
| **Disabled State** | Soft neutral gray bg & `#A5A8AF` text | Dark neutral gray bg & `#8C8C8C` text | `Current plan`, incomplete `Request Demo`, empty chat send button |

### Elements That MUST NOT Use Theme Blue
- Final commit buttons (`Save`, `Submit`, `Subscribe`, `Pay`, `Buy`, `Get pro`) → **Use Execution Black**.
- Ordinary text input focus borders → **Use neutral `--pai-ring` (`#C6C6C9` light / `#6B6B6B` dark)**.
- Checked `Checkbox` → **Black bg + white check (Light) / `#F2F2F2` bg + `#1C1C1E` check (Dark)**. (Checkbox = one-time selection; Toggle = persistent ON state.)
- Card/square radio pickers (`Appearance` System/Light/Dark, `Buy credits` tiers) → **Neutral `#71717A` selected border + `#F7F7F8` / `#242424` fill** (or `12×2px` blue bottom underline indicator `7px` below swatches in document reading Appearance).
- Selected checkmarks inside dropdown menus → **Inherit text color**.

---

## 2. Surfaces, Borders & Shadows (Light / Dark Parity)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--pai-shell` / `--pai-bg` | `#FBFBFC` (V2 panels: `#FAFAFA`) | `#1C1C1C` (V2 panels: `#111111`) | App chrome / workspace sidebar & right panel |
| `--pai-background` | `#FFFFFF` | `#111111` | Main canvas / reading sheet |
| `--pai-card` | `#FFFFFF` | `#1C1C1C` | Cards, dialogs, popovers |
| `--pai-bg-nested` | `#F7F7F8` | `#161616` | Nested trays, table shell dark bg |
| `--pai-bg-secondary` | `#F4F5F6` | `#262626` | Table headers, secondary chips |
| `--pai-bg-hover` | `#ECECEF` | `#2A2A2A` | Control hover surface |
| `--pai-text-strong` | `#0B1830` | `#F2F2F2` | High-emphasis titles |
| `--pai-text` | `#222222` (or `#1C1C1E`) | `#F2F2F2` | Primary UI text & icons |
| `--pai-text-secondary` | `#3F3F46` | `#D4D4D8` | Secondary copy |
| `--pai-text-muted` | `#666666` | `#A1A1AA` | Descriptions, timestamps, muted icons |
| `--pai-text-faint` | `#8C8C8C` | `#8C8C8C` | Placeholders, faint labels |
| `--pai-border` | `#EAEAEC` / `#E4E4E7` | `#3F3F46` / `#333333` | Default hairline borders |
| `--pai-table-frame` / `--pai-table-stroke` | `#E4E4E7` / `#EDEDF0` | `#333333` / `#2A2A2A` | Data table outer frame & cell separators |
| `--pai-shadow-sm` | `0 1px 2px rgb(0 0 0 / 0.04)` | `0 1px 2px rgb(0 0 0 / 0.3)` | Subtle lift |
| `--pai-shadow-popover` | `0 8px 24px rgb(15 23 42 / 0.14)` | `0 10px 28px rgb(0 0 0 / 0.38)` | Floating popovers & menus |

---

## 3. Typography & Sizing Rules (Explicit `px` Only — Never `rem`)

### 3.1 Three-Tier UI Baseline (Font: `Manrope Variable`)
| Tier | Font Size / Line Height | Typical Elements |
|---|---|---|
| **Tag** | `10px / 18px` (`weight 600`, uppercase, `letter-spacing: 0.5px`) | `PRO`, `FREE`, `TOOL`, `RESEARCH`, `PAI`, count badges |
| **Caption / Meta** | `12px / 20px` | Descriptions, dates, subtitles, compact action buttons (`data-ui-action`), tooltips |
| **Body / Default** | `14px / 22px` | Body text, form labels, list items, inputs |
| **Headings (`>= 14px`)** | `line-height = fontSize + 8px` | `16/24`, `18/26`, `20/28`, `24/32` |

### 3.2 Online Markdown Documents (`.markdown-body`)
- Base scale: `h1` `24/32px` (0 top / 8 bottom), `h2` `20/28px` (32 / 8), `h3` `18/26px` (32 / 8), `h4` `16/24px` (24 / 8), `h5–h6` `14/22px` (24 / 8), `p` `14/22px` (0 / 16), all headings weight `700`.
- Reading view (`DocumentCanvas` default): `Manrope`, body `14/24px` (`400`), inline bold `800`, paragraph gap `18px`, `h1` `24/34`, `h2` `20/30` (`40px` section gap), `h3` `18/28` (`32px` gap).
- Neutral reading palette: Light headings `#101B29`, body `#3B4757`, inline bold `#0F1A27`, links `#315F9E`, meta `#68758A`. Dark headings `#F2F2F2`, body `#D4D4D8`, bold `#E2E8F0`, links `#84A4CF`, meta `#A1A1AA`.
- Six fixed reading papers (besides Auto `#FFFFFF`/`#141414`): Rose gray `#F5F3F3`, Ivory `#FBF8F1`, Blue gray `#F5F7FA`, Charcoal `#141414`, Graphite `#242424`, Navy `#23272E`.

### 3.3 Meetings Detail Spacing (`PaiMeeting` & Embedded Meeting Docs)
- Title: `16px / 24px` (`600`) → `4px` gap → Date/duration subtitle `12px / 20px` (`400`).
- Body / Transcript: `14px / 22px` (`400`); sub-heading → content `8px`; peer items `8px`; section → section `32px`; header → tab bar `24px`; tab bar → first section `24px`.

---

## 4. Component Geometry Quick Reference

| Component | Exact Dimensions & Radii |
|---|---|
| **OutlineButton** | Heights: `xs 28px`, `sm 30px`, `md 32px`, `lg 36px`; radius `8px` (`6px` primary/text); `12/20px` font |
| **Toolbar IconButton** | `26 × 26px`, radius `8px` (circular `9999px` for workspace panel toggle), `14px` icon, `hsl(var(--foreground))` |
| **Input / Select Trigger** | `36px` height, `8px` radius, `1px solid var(--pai-border)`, `14/22px` text |
| **Tag (`blue/gray/green/red`)** | `10/18px` `600` uppercase, `padding: 0 4px`, `radius: 8px` (or `3px` for compact `.ms-tag`) |
| **Checkbox** | `4px` radius (`--pai-checkbox-radius`), black/white inverted fill |
| **Tooltip (Glass)** | `12px` radius, `6px 10px` padding, `12/20px`, no arrow, `offset: 6px`, `delay: 200ms`, `backdrop-filter: blur(28px)` |
| **Popover / Dropdown** | `8px` radius, `288px` default width (`12px` padding; `4px` compact), `1px solid var(--pai-border)` |
| **Dialog / Modal** | `12px` radius, `max-width: 460px` (`24px` padding; confirm `384px` / `20px`), `overlay: rgb(0 0 0 / 0.3)` + `blur(4px)` |
| **Data Table Shell** | `8px` radius, `1px solid var(--pai-table-frame)`, `1px` cell borders (`--pai-table-stroke`), `#F4F5F6` (`#262626` dark) header |

---

## 5. Editor Accessible Text & Highlight Palette (WCAG AA `>= 4.5:1`)

| Name | Text Light | Text Dark | Soft Highlight Light | Soft Highlight Dark | Solid Highlight Light | Solid Highlight Dark |
|---|---|---|---|---|---|---|
| Default / Gray | `#1F2329` / `#646A73` | `#F5F6F7` / `#BBBFC4` | `#F5F6F7` | `#262626` | `#DEE0E3` / `#BBBFC4` | `#333333` / `#52525B` |
| Red | `#C9352B` | `#FF7B75` | `#FDE2E2` | `#3B2020` | `#F54A45` | `#7A2E2B` |
| Orange | `#A64B00` | `#FFAB66` | `#FFEAD5` | `#3A2A1B` | `#FF8800` | `#7A4A14` |
| Yellow | `#805A00` | `#F5C451` | `#FFF5CC` | `#352F18` | `#FFC60A` | `#6B5A16` |
| Green | `#237B1B` | `#75D66A` | `#DDF7E4` | `#1F3522` | `#34C724` | `#2E6330` |
| Blue | `#245BDB` | `#82A7FC` | `#E1EAFF` | `#1F2D46` | `#3370FF` | `#294C7A` |
| Purple | `#6425D0` | `#C6A5FC` | `#ECE2FE` | `#302241` | `#7F3BF5` | `#55358A` |
