# AlphaPai Signature Visual & Motion Patterns

This reference codifies three unmistakable AlphaPai / PaiWork signature visual languages extracted directly from production components and brand motion sources:

1. **ASCII / Dot-Matrix Avatars & Icons + Light Gradient Cards** (Featured Data, Skills, Plugins Marketplace)
2. **What's New Atmospheric Spotlight Modal & Entry Pill**
3. **ASCII Logo Kinetic Hero & Dark Motion System** (`templates/web/alphapai-ascii-logo-hero.html`)

---

## 1. ASCII / Dot-Matrix Icons & Avatars + Light Gradient Cards

AlphaPai replaces generic flat vector clip-art with **precision dot-matrix / ASCII micro-graphics** paired with **ethereal, restrained gradient surfaces**.

### 1.1 Dot-Matrix Icon Engine (`15 × 15` SVG Grid)
- **Coordinate Grid**: `viewBox="0 0 60 60"`, `15 × 15` dots placed at `cx = 2 + x * 4`, `cy = 2 + y * 4` (`x, y ∈ 0..14`).
- **Dual-Density Dot Presentation** (critical for the signature look):
  - **Active silhouette dot**: `r = 1.35` (`r = 1.55` inside compact `24×24px` Featured Data/Skills cards), `opacity = 1`.
  - **Background matrix dot**: `r = 0.48`, `opacity = 0.24` across all inactive cells so every icon floats inside a subtle technical dot grid.
- **Multi-Color Brand Dot Blending** (for Plugins & Accounts):
  - Never render raw high-saturation third-party vendor colors on micro-dots. Blend every vendor swatch toward the theme ink:
    `color-mix(in srgb, <brandHex> 68%, var(--plugin-avatar-ink))` (where `--plugin-avatar-ink` is `#1C1C1E` in Light and `#F2F2F2` in Dark).
  - Derive the `40×40px` (`border-radius: 10px`) list avatar tile fill from the same swatches via `145deg` diagonal gradient:
    `color-mix(in srgb, <brandHex> var(--plugin-avatar-tint), var(--plugin-avatar-surface))` (`14%` tint over `#FFFFFF` in Light; `20%` tint over `#111111` in Dark), with inner SVG sized to `70% × 70%`.

### 1.2 Six Semantic Dot-Matrix Tones (Light & Dark)
| Tone (`data-skill-tone`) | Light Surface (`--skill-dot-bg`) | Light Ink (`--skill-dot-fg`) | Dark Surface (`--skill-dot-bg`) | Dark Ink (`--skill-dot-fg`) |
|---|---|---|---|---|
| `blue` | `#EDF3FC` | `#4D79B6` | `#202D3C` | `#8AAEDC` |
| `teal` | `#EAF4EF` | `#458169` | `#23352E` | `#8DC4AC` |
| `gray` | `#ECECEF` | `#6D7079` | `#28282C` | `#A6A8B1` |
| `amber` | `#FAF2E3` | `#A67A32` | `#3B3120` | `#D9B477` |
| `coral` | `#FBEFEB` | `#B7745B` | `#3B2B26` | `#DBAB98` |
| `violet` | `#F1EDFA` | `#8063AE` | `#312940` | `#C2A9E7` |

### 1.3 Identity / User ASCII Portrait Avatar (`AsciiAvatar`)
- **Shape & Grid**: Circular (`rounded-full`), `viewBox="0 0 11 11"` rendering a `9 × 10` ASCII portrait (SVG `84% × 84%` inside the circle, 4 deterministic portrait silhouettes selected by identity hash).
- **3-Level ASCII Density Map**:
  - `.` → `r = 0.26`, `opacity = 0.54`
  - `+` → `r = 0.36`, `opacity = 0.78`
  - `#` → `r = 0.44`, `opacity = 1.0`
- **Tinted Surface Formula**:
  - Light: `background: color-mix(in srgb, var(--ascii-avatar-tone) 19%, white)`, `color: color-mix(in srgb, var(--ascii-avatar-tone) 88%, #1C1C1E)`.
  - Dark: `background: color-mix(in srgb, var(--ascii-avatar-tone) 28%, #1C1C1E)`, `color: color-mix(in srgb, var(--ascii-avatar-tone) 68%, white)`.
  - Account badge variant: `background: #315F9E` (`--theme-blue-100`), `color: #FFFFFF`.

### 1.4 Light Gradient Cards — Two Canonical Card Archetypes

#### Archetype A · Featured Data / Skills Card (Corner-Fade Subtle Tint)
- **Container**: `border-radius: 8px`, `1px solid var(--wl-line)`, padding `20px`.
- **Signature Subtle Corner Wash**:
  ```css
  background: linear-gradient(
    155deg,
    color-mix(in srgb, var(--skill-dot-bg) 48%, var(--wl-bg)),
    var(--wl-bg) 66%
  );
  ```
  The pastel tint whispers softly behind the top-left dot-matrix icon and dissolves into pure card white/dark surface by `66%` — never heavy saturated fills.
- **Vertical Stack**:
  1. `24 × 24px` Dot-Matrix Icon (`margin-bottom: 10px`, active dot `r = 1.55px`).
  2. Category Label: `12 / 20px`, weight `400`, `#315F9E` (Light) / `#84A4CF` (Dark).
  3. Card Title: `14 / 22px`, weight `600`, single-line ellipsis (`margin-top: 4px`).
  4. Description: `12 / 20px`, weight `400`, 2-line clamp (`min-height: 40px`), muted secondary ink.

#### Archetype B · Featured Plugin / Integration Cover Card (Soft Pastel Mesh Cover)
- **Container**: `border-radius: 8px`, `1px solid var(--wl-line)`, clean card body (`--wl-bg`), hover darkens border cleanly (`150ms ease`).
- **Top Cover (`aspect-ratio: 16 / 9`, `border-radius: 7px 7px 0 0`)**:
  - Centered `48 × 48px` transparent-background dot-matrix brand mark (`background: transparent`).
  - Atmospheric multi-radial + `135deg`/`145deg` pastel mesh gradients (low-chroma milk/mist palette, never neon):
    - **Default Neutral**: Light `linear-gradient(145deg, #E2E6EB, #D3D9E2)` · Dark `linear-gradient(145deg, #303741, #222A35)`
    - **Sky / Outlook / OneDrive**: Light `radial-gradient(ellipse at 90% 0%, #E5F5FA, transparent 65%), linear-gradient(135deg, #C4DAED, #A9C9E1)` · Dark `linear-gradient(145deg, #334C64, #233749)`
    - **Periwinkle / Calendar**: Light `radial-gradient(ellipse at 100% 0%, #E7EEFB, transparent 70%), linear-gradient(145deg, #CFDBF5, #B9CCE9)` · Dark `linear-gradient(145deg, #384D71, #293958)`
    - **Multi-Hue Mist / Google Workspace**: Light `radial-gradient(ellipse at 0% 0%, #F2D7D4, transparent 62%), radial-gradient(ellipse at 100% 0%, #F4E9C8, transparent 65%), radial-gradient(ellipse at 100% 100%, #C5DEC9, transparent 65%), linear-gradient(145deg, #E2EAFA, #C7D9F2)` · Dark `radial-gradient(ellipse at 0% 0%, #4E353A, transparent 62%), radial-gradient(ellipse at 100% 0%, #4A432F, transparent 65%), radial-gradient(ellipse at 100% 100%, #304B3B, transparent 65%), linear-gradient(145deg, #364459, #28394F)`
    - **Warm Rose-Slate / Slack**: Light `radial-gradient(ellipse at 0% 0%, #BFD4E6, transparent 65%), radial-gradient(ellipse at 100% 100%, #BCD2BA, transparent 65%), linear-gradient(145deg, #E1D5DF, #F0DCCB)` · Dark `radial-gradient(ellipse at 0% 0%, #394C62, transparent 65%), radial-gradient(ellipse at 100% 100%, #3C5140, transparent 65%), #4E3A40`
    - **Mint / WeChat**: Light `radial-gradient(ellipse at 15% 0%, #EDF3DE, transparent 65%), linear-gradient(145deg, #D0E5D0, #B8D2BD)` · Dark `linear-gradient(145deg, #37503B, #25392D)`
    - **Lavender / Discord**: Light `radial-gradient(ellipse at 80% 0%, #EDEAFD, transparent 65%), linear-gradient(145deg, #DCDEF6, #BFC6EB)` · Dark `linear-gradient(145deg, #44466C, #30344E)`
- **Body & Action Footer**:
  - Title `14 / 22px` SemiBold (`600`), 1-line truncated description `12 / 20px` muted.
  - Compact action button (`Connect`): `height: 28px`, `padding: 3px 11px`, `border-radius: 6px`, `12 / 20px` SemiBold (`600`). Light fill `--theme-blue-10` (`#EAF0F7`) + `#315F9E` text (hover `#315F9E` fill + `#FFFFFF` text); Dark fill `rgb(49 95 158 / 34%)` + `--theme-blue-30` (`#C1D2E7`) text.

---

## 2. What's New Atmospheric Spotlight Modal & Entry Pill

Used for product feature announcements, release tours, and onboarding spotlights inside PaiWork.

### 2.1 Floating Sky-Blue Entry Pill (`See What's new ›`)
- **Geometry**: Pill `border-radius: 999px`, `min-width: 160px`, `min-height: 38px`, `padding: 0 6px`, `gap: 5px`.
- **Luminous Sky Gradient**:
  `radial-gradient(ellipse at 4% -68%, #90DCFF 0%, transparent 66%), linear-gradient(124deg, #40BCF7 0%, #4AB7FA 38%, #44C5FC 49%, #459FF5 78%, #51A9FA 100%)`
  with soft cyan radial inner glow (`#59E7FD`) and bottom-right white dot-matrix sparkle (`opacity: 0.45`).
- **Editorial Contrast Typography**: Script `See` (`Mrs Saint Delafield` / `Snell Roundhand`, `30px`) + `Manrope 600` `15 / 20px` `What's new` (`#FFFFFF`, subtle `text-shadow: 0 1px 2px rgb(12 67 109 / 40%)`).
- **Hover Motion**: Diagonal frosted light sheen sweep (`0.86s cubic-bezier(.35, .15, .65, .85)`), disabled gracefully under `prefers-reduced-motion: reduce`.

### 2.2 Spotlight Dialog Anatomy (`524px` Modal)
| Element | Light Mode Spec | Dark Mode Spec |
|---|---|---|
| **Dialog Shell** | `width: min(524px, calc(100vw - 32px))`, `border-radius: 21px` (`17px` on `≤430px`), `1px solid #E8EBEE`, `#FFFFFF`, `box-shadow: 0 22px 56px -22px rgb(37 50 73 / .38), 0 4px 12px rgb(37 50 73 / .09)` | `border-color: #34343A`, `#1C1C1C`, `box-shadow: 0 22px 56px -22px rgb(0 0 0 / .65), 0 4px 12px rgb(0 0 0 / .24)` |
| **Modal Backdrop** | `rgb(40 52 73 / .15)` + `backdrop-filter: blur(3px)` | `rgb(0 0 0 / .45)` + `backdrop-filter: blur(3px)` |
| **Top Visual Stage** | `aspect-ratio: 2 / 1`, atmospheric sky-blue base `#DAE7F4` + soft cloud wash + subtle dot-matrix emblem + floating frosted-glass product UI demo (`video` / `webp` poster) | Same atmospheric media stage |
| **Floating Close Button** | `34 × 34px` circle at `top: 12px; right: 12px`, frosted glass `linear-gradient(155deg, rgb(255 255 255 / .68), rgb(244 249 255 / .38))`, `box-shadow: inset 0 0 0 1px rgb(255 255 255 / .85), 0 4px 10px -5px rgb(48 70 100 / .36)`, `backdrop-filter: blur(9px)`, icon `#283644` | Same frosted pill over sky stage |
| **Bottom Copy Panel** | Centered, `padding: 16px 25px 20px`, `Manrope`. Headline `h3`: `22 / 30px`, weight `650`, `letter-spacing: -0.3px`, `#1C1C1E`, `text-wrap: balance`. Body `p`: `14 / 22px`, `max-width: 412px`, `#62636D`, `text-wrap: balance`. | Headline `#F2F2F2`, Body `#ABABAF` |
| **Primary CTA (`Try it`)** | **Execution Black Pill**: `width: 96px`, `min-height: 40px`, `border-radius: 999px`, `#1C1C1E` bg (hover `#343437`), `#FFFFFF` text, `14 / 22px` weight `580` | `#EDEDEE` bg (hover `#D8D8DB`), `#1C1C1E` text |
| **Step Pager (`< — • • • >`)** | Width `96px`, `margin-top: 14px`, `26×26px` prev/next arrows + 4 dots (`4×4px` `#C4CAD3`); active step expands to **`11 × 4px` brand-blue pill `#315F9E`** (`transition: width .16s ease`) | Inactive `#666D78`, active pill `#A1BFEE` |

---

## 3. AlphaPai ASCII Logo Kinetic Hero (`templates/web/alphapai-ascii-logo-hero.html`)

AlphaPai's flagship dark brand motion aesthetic for landing heroes, launch pages, and keynote backdrops. A complete zero-dependency standalone reference lives at `templates/web/alphapai-ascii-logo-hero.html`.

### 3.1 Visual Atmosphere & Composition
- **Canvas**: Pure black `#000000` (`min-height: 100dvh`), bottom fade-out mask on the ASCII layer (`mask-image: linear-gradient(to bottom, #000 0, #000 calc(100% - 150px), transparent calc(100% - 64px))`).
- **WebGL Atmospheric Side Rays**: Subtle dual-beam volumetric light from upper-right (`rayPos = (1.1W, -0.5H)`) using muted indigo/slate-blue stops (`iRayColor1: rgb(71, 72, 153)`, `iRayColor2: rgb(74, 110, 150)`, `iSpeed: 2.5`, `iIntensity: 2.0`, `iSpread: 1.75`, `iSaturation: 1.5`, `iBlend: 0.75`, `iFalloff: 1.9`). Never neon cyan or harsh club beams.
- **Editorial Hero Typography**:
  - Left-aligned 3-line display lockup: `clamp(52px, 5vw, 70px)`, `line-height: 1.12`, `letter-spacing: -0.025em`, `word-spacing: 0.1em`.
  - Line 1 & 2 in bright `#F4FCFF`; Line 3 (`.quiet`) attenuated to `rgba(255, 255, 255, 0.5)` for calm editorial hierarchy.
  - Staggered reveal (`heroCopyIn`: `translateY(24px → 0)`, `opacity 0 → 1`, `1.2s cubic-bezier(.22, 1, .36, 1)` at delays `0.45s / 0.575s / 0.70s`).

### 3.2 ASCII Logo Canvas Engine & 12-Second Dual-Morph Choreography
- **Glyph Set**: `['.', '=', '/', '1', '0', 'P', 'A', 'I']` with weighted stream `['.', '=', '/', '1', '0', '.', '=', '/', '1', '0', 'P', 'A', 'I']` — crisp monospace `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, `#FFFFFF` ink on `#000000`, `30 FPS` cap (`TARGET_FRAME_MS = 1000 / 30`).
- **Adaptive Grid Density**: `cell = Math.max(12, Math.round(visualWidth / (compact ? 38 : 70)))` (`visualWidth` capped at `1440px × dpr`, `dpr ≤ 2`), font size `0.92 × cell`.
- **12-Second Seamless Narrative Cycle (`DURATION_MS = 12000`)**:
  1. `0.00–3.00s` (**Logo Hold**): Official AlphaPai crossing-ribbon `Path2D` (`433.85 × 320.1`) centered right-of-copy (`centerX = 62% ± 4.5% sin`, `centerY = 50% ± 2.5% cos`).
  2. `3.00–4.15s` (**Logo Dissolve**): Smooth horizontal sine scatter + stochastic cell dropout (`smoothstep`).
  3. `4.15–4.50s` (**Void Breath**): `350ms` clean pause.
  4. `4.50–7.00s` (**Trend Rebuild**): Morphs into a 7-point upward investment trendline (`[38,260] → [96,226] → [154,238] → [216,178] → [278,194] → [336,126] → [398,76]`) with subtle `±4px` breathing wave; trend vertices preferentially surface brand glyphs `P / A / I`.
  5. `7.00–9.00s` (**Trend Hold**): Displays the live kinetic market signal.
  6. `9.00–12.00s` (**Trend Dissolve → Void Breath → Logo Rebuild**): Dissolves (`1.15s`), pauses (`0.35s`), and reforms (`1.50s`) back into the AlphaPai emblem.
- **Legibility, Interaction & Resilience Rules**:
  - **Headline Safe Zone (`safeZoneAlpha`)**: Elliptical attenuation centered on the left text block (`nx=0.27, ny=0.54`, dimming down to `0.04` opacity) so kinetic characters never obstruct hero copy.
  - **Subtle Pointer Repulsion**: Smooth `0.13`-lerp cursor field (`radius = 13%` of visual width) gently nudges glyphs outward (`0.35 × cell`) with slight `-26%` alpha softening; disabled on touch devices.
  - **Accessibility & Performance**: Mandatory `prefers-reduced-motion: reduce` freeze on frame `0` (static logo), `IntersectionObserver` + `visibilitychange` pause when offscreen/hidden, and inline SVG fallback (`.ascii-logo-fallback`) if 2D Canvas/Path2D is unavailable.
