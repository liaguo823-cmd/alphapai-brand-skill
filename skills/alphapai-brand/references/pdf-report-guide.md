# AlphaPai Overseas Research PDF Design & Template Guide

Combines **AlphaPai PDF Typography Rules v6** (body, headings, tables, pagination) with the **Ultra-Compact Scheme 3 Header/Footer** (latest default) and the **5-Direction Header/Footer Templates (`01`–`05`)**.

---

## 1. One-Sentence Definition

**A4 portrait (`210 × 297 mm`), single-column, white `#FFFFFF` paper; `Manrope` for headings (`700`), table headers (`600`), and meta (`400`); `Source Serif 4` for body (`10.5/16.5pt`) and table data (`8.5/12pt` with fixed `opsz: 8.5` and tabular numerals `tnum`/`lnum`), framed by AlphaPai's ultra-compact Scheme 3 header (`44px/56px`) and footer (`24px`).**

---

## 2. Page Setup & Safe Content Area

| Property | v6 Long-Form Research Spec | Scheme 3 Ultra-Compact Shell (`794 × 1122.52px` A4) |
|---|---|---|
| **Paper Size** | A4 Portrait (`210 × 297 mm` / `595.28 × 841.89 pt`) | Same A4 (`@page { size: A4; margin: 0; }`) |
| **Columns** | Single-column only (never force 2-column) | Single-column |
| **Horizontal Margins** | `18 mm` L/R (content width `174 mm` ≈ `493.23 pt`) | `56 px` (`14.8 mm`) in shell; keep content inside `56 px` or `18 mm` |
| **Top / Bottom Safe Margin** | Top `20 mm`, Bottom `18 mm` (must clear header/footer) | Header `44 px` (1-line title) or `56 px` (2-line title) + `38 px` gap; Footer `24 px` + `56 px` clearance (`bottom: 80 px`) |
| **Paper Background** | Pure `#FFFFFF` (even when exported from Dark UI!) | Pure `#FFFFFF` |
| **Alignment & Indent** | Left-aligned (ragged right); `0` first-line indent; `0` artificial tracking | Same |

> **Print conversion**: `1 pt = 4/3 px` (`1 px = 0.75 pt` at `96 dpi`). Always export real selectable text PDFs with embedded fonts (never screenshot PDFs, never outlined text). Disable browser default headers/footers and set scale = `1`.

---

## 3. Header & Footer Templates (`templates/pdf/`)

### Recommended Default: Scheme 3 Ultra-Compact (`templates/pdf/pdf-scheme3-compact-shell.html`)
- **Header (`44px` 1-line / `56px` 2-line, full-bleed)**:
  - Background: `linear-gradient(90deg, #FFFFFF 0%, #F8FBFF 40%, #EAF0F7 100%)` + `1px` bottom border `#DEE8F4`.
  - Left: Official gradient lockup (`alphapai-lockup-gradient.svg`), `112 × 23.979 px`.
  - Right (`gap: 32px` from logo):
    - Report Title: `Manrope 700`, `12px / 16px`, `#315F9E`, max 2 lines with ellipsis (`-webkit-line-clamp: 2`).
    - Meta row (`2px` below title): `DATE · READING TIME XX MIN`, `Manrope 400`, `9px / 11px`, `#929EAD` (duration number bold `700`).
- **Footer (`24px`, full-bleed)**:
  - Background: `linear-gradient(90deg, #F8FBFF 0%, #EAF0F7 100%)` + bottom hairline `linear-gradient(90deg, #F7FBFF 0%, #D6E1EF 100%)`.
  - 3-column single row (`column-gap: 22px`, `11px / 16px`):
    - Left: `POWERED BY ALPHAPAI AGENT · DEEPER INSIGHTS. BETTER DECISIONS.` (`Manrope 500`, `#315F9E`)
    - Middle-right: `alphapai.ai` (`Manrope 400`, `#66717F`)
    - Far-right: `1 / N` dynamic page count (`Manrope 400`, `#66717F`, `tabular-nums`)
- **Static 3× PNGs (for non-HTML workflows)**: `templates/pdf/pdf-header-compact-static-3x.png` and `pdf-footer-compact-static-3x.png`.

### Five Alternative Brand Header/Footer Directions (`templates/pdf/pdf-01..05-*.html`)
All 5 are self-contained offline HTML templates (fonts & vector logos embedded; print directly to A4 PDF):

| Template | Visual Style | Header / Footer Height | Best Use |
|---|---|---|---|
| `pdf-01-research-standard.html` | **01 Research Standard** — White header, left gradient logo, thin rule, single-line footer | `58px` / `32px` | Daily research exports, B&W print-friendly |
| `pdf-02-brand-signature.html` | **02 Brand Signature** — Full-bleed `#142D4F` navy header & footer + pure white reversed logo | `60px` / `52px` | High-profile client sharing & flagship reports |
| `pdf-03-editorial-minimal.html` | **03 Editorial Minimal** — Right-placed logo, open 2-line footer with small ribbon mark | `58px` / `78px` | Research briefs, meeting summaries |
| `pdf-04-blue-mist.html` | **04 Blue Mist** — Embeds `banner-blue-mist.png` in header + `#F7FBFF→#DCECFF` `4px` bottom bar | `76px` / `32px` | Visual continuity with Email `B` (Blue Mist) |
| `pdf-05-deep-blue.html` | **05 Deep Blue** — Embeds `banner-deep-blue.png` on `#142D4F` header + `#142D4F→#315F9E` `4px` bottom bar | `76px` / `32px` | Visual continuity with Email `C` (Deep Blue) |

---

## 4. v6 Typography & Color Specification (Body, Headings & Tables)

### Font Stacks (Never Mix Roles)
```css
--pdf-font-brand: "Manrope", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif;
--pdf-font-heading: var(--pdf-font-brand);
--pdf-font-table-head: var(--pdf-font-brand);
--pdf-font-meta: var(--pdf-font-brand);
--pdf-font-body: "Source Serif 4", "Noto Serif CJK SC", "Source Han Serif SC", serif;
--pdf-font-table: var(--pdf-font-body);
```
- **Optical Sizing**: Lock `font-optical-sizing: none;` — body uses `font-variation-settings: "opsz" 10.5;` and tables use `font-variation-settings: "opsz" 8.5;` (or use the bundled static `SourceSerif4-Table-*.ttf` files in `assets/fonts/`).
- **Real Weights & True Italics Only**: Never synthesize faux bold or faux italic. `Manrope` has no italic; any inline italic inside meta/captions falls back to `Source Serif 4 Italic`.

### Exact Type Scale & Tokens
| Element | Size / Leading (pt) | Equivalent CSS px | Font & Weight | Color Token |
|---|---|---|---|---|
| **H1 (Report Title, once)** | `22 / 28 pt` | `29.33 / 37.33 px` | Manrope `700` | `#17212D` (`pdf-heading`) |
| **H2 (Section)** | `16 / 22 pt` | `21.33 / 29.33 px` | Manrope `700` | `#17212D` |
| **H3 (Subsection)** | `12.5 / 18 pt` | `16.67 / 24 px` | Manrope `700` | `#17212D` |
| **H4** | `11 / 16.5 pt` | `14.67 / 22 px` | Manrope `700` | `#17212D` |
| **Body & Lists** | `10.5 / 16.5 pt` | `14 / 22 px` | Source Serif 4 `400` | `#303844` (`pdf-text`) |
| **Inline `strong`** | Inherits area | Inherits area | Area font `700` | `#17212D` (never bulk-blue) |
| **Meta / Cutoff Date** | `9 / 13 pt` | `12 / 17.33 px` | Manrope `400` | `#5E6978` (`pdf-text-secondary`) |
| **Table Header (`thead`)** | `8.5 / 12 pt` | `11.33 / 16 px` | Manrope `600` | `#17212D` on `#EEF2F6` (`pdf-table-head`) |
| **Table Body (`tbody`)** | `8.5 / 12 pt` | `11.33 / 16 px` | Source Serif 4 `400` (`tnum`/`lnum`) | `#303844` on `#FFFFFF` |
| **Sources / Footnotes / Captions** | `8.5 / 12 pt` | `11.33 / 16 px` | Manrope `400` | `#5E6978` |
| **Links** | Inherits area | Inherits area | Inherits area | `#315F9E` (`pdf-link`) |

### Vertical Rhythm (Margins Collapse to Max, Never Sum)
- Paragraphs: `0` top / `7 pt` bottom. List items: `6 pt` between items, `14 pt` hanging indent per level.
- `H1`: `0 / 10 pt`; Meta block after H1: `18 pt` bottom; `H2`: `22 / 8 pt`; `H3`: `16 / 6 pt`; `H4`: `12 / 4 pt`.
- Tables: `8 pt` top / `10 pt` bottom; Table → source/footnote: `4 pt` (then `>= 10 pt` before next paragraph).
- Blockquotes: `9 pt` left padding, `2 pt` `#D8DEE6` left rail, no background fill, `10 pt` top/bottom.

---

## 5. Table & Pagination Rules (Strictly Enforced)

1. **Table body font size MUST NOT exceed table header size**: Both default to `8.5 / 12 pt` (`Manrope 600` header, `Source Serif 4 400` body). Never drop below `8.5 pt`.
2. **Tabular numerals & alignment**: Enable `font-variant-numeric: lining-nums tabular-nums; font-feature-settings: "tnum" 1, "lnum" 1;`. Left-align text columns; **right-align numeric columns AND their headers**. Keep negative signs, currencies, percentages, basis points, and ranges (`US$96`, `−5.65%`, `25bp`, `7,700–7,900`) unbroken (`white-space: nowrap` on numeric spans only).
3. **Borders & Restraint**: `0.5 pt` horizontal `#D8DEE6` rules (top, header-bottom, row dividers, bottom). **No vertical gridlines, no colored zebra stripes, no automatic red/green financial coloring.** Cell padding `6 pt` vertical × `7 pt` horizontal (tighten horizontal down to `4 pt` for wide tables, or rotate to landscape A4 rather than truncating labels).
4. **Pagination hygiene**:
   - Headings stay with ≥ 2 following body lines (or table header + first row): `break-after: avoid-page`.
   - Paragraphs: `widows: 2; orphans: 2;`.
   - Table rows never split mid-row (`break-inside: avoid-page`); multi-page tables repeat `<thead>`.
   - Figures stay with captions (`break-inside: avoid-page`).
   - Reference rendered benchmark: `templates/pdf/pdf-typography-v6-sample.pdf`.
