# AlphaPai Overseas PPT & Proposal Deck Guide

Use this guide whenever creating overseas presentations, client proposals, product pitches, or executive briefings for AlphaPai.

---

## 1. Single Official Editable Template (`templates/ppt/AlphaPai-Brand-Template.pptx`)

AlphaPai maintains **one unified official PPT master deck**:

- **Canonical File**: `templates/ppt/AlphaPai-Brand-Template.pptx` (`6 slides`, `16:9` widescreen, fully editable)
- **Best practice**: Always **clone and duplicate slides from `templates/ppt/AlphaPai-Brand-Template.pptx`** rather than generating slides from scratch or inventing alternate PPT themes (do not create separate "Blue Mist" or "Deep Blue" PPT variants).

---

## 2. Canvas, Surface & Grid Contract

| Property | Exact Specification (Verified from `AlphaPai-Brand-Template.pptx`) |
|---|---|
| **Aspect Ratio & Size** | `16:9` Widescreen — `13.333 × 7.5 in` (`12192000 × 6858000` EMU; `1280 × 720 px` at `96 dpi`) |
| **Safe Margins** | Left / Right `0.75 in` (`72 px`); usable content width `11.83 in` (`1136 px`) |
| **Cover & Closing Surface (`Slides 1 & 6`)** | Base `#0C2249` + full-bleed architectural/skyline visual (`13.33 × 7.50 in`) + full-bleed left-to-right gradient wash (`0°`: `0% #081A3B @ 94%`, `45% #102A58 @ 69%`, `100% #2A66F6 @ 16%`) |
| **Interior Content Surface (`Slides 2–5`)** | Vertical linear gradient (`90°` top → bottom): `0% #FFFFFF`, `15% #FFFFFF`, `45% #F0F6FF`, `100% #D6E7FF` |
| **Interior Footer (`Slides 2–5`)** | Bottom-left AlphaPai logo (`x=0.75, y=6.96 in`, `1.19 × 0.25 in`); bottom-right `www.alphapai.ai` (`x=9.38, y=6.96 in`, `w=3.21 in`, right-aligned, `12 pt` Regular `#59677A`, linked to `https://www.alphapai.ai/`) |
| **Font Family** | `Manrope Variable` (`Manrope`, bundled in `assets/fonts/Manrope-*.ttf`; CJK fallback `PingFang SC` / `Microsoft YaHei`). Never switch slide text to `Aptos`, `Calibri`, or `Arial` when `Manrope` is available. |

---

## 3. Exact Integer Manrope Typography Scale

All sizes in `AlphaPai-Brand-Template.pptx` use clean integer `pt` values:

| Role | Font Size | Weight | Color | Where Used |
|---|---|---|---|---|
| **Closing Hero (`Thank you`)** | `96 pt` | Bold (`700`) | `#FFFFFF` | Slide 6 centered closing title |
| **Cover Main Title** | `48 pt` | Bold (`700`) | `#FFFFFF` | Slide 1 left-aligned presentation title (`x=0.75, y=2.60 in`) |
| **Contents Page Title** | `45 pt` | Bold (`700`) | `#233E61` | Slide 2 `Contents` header (`x=0.75, y=0.67 in`) |
| **Contents Section Title** | `33 pt` | Bold (`700`) | `#233E61` | Slide 2 `Section title 01–04` |
| **Standard Content Slide Title** | `30 pt` | Bold (`700`) | `#233E61` | Slides 3–5 top title (`x=0.75, y=0.50, w=11.83 in`) |
| **Column / Block Heading** | `21 pt` | Bold (`700`) | `#233E61` | Column headings, left-rail headings, `Table example`, `Example A / B` |
| **Section Index Number (`01–04`)** | `21 pt` | Bold (`700`) | `#315F9E` | Slide 2 numbered agenda badges |
| **Cover Subtitle** | `18 pt` | Regular (`400`) | `#E3EEFF` | Slide 1 subtitle (`x=0.79, y=4.42 in`) |
| **Contents Description** | `18 pt` | Regular (`400`) | `#59677A` | Slide 2 section descriptions |
| **Body Copy / Supporting Copy** | `15 pt` | Regular (`400`) | `#46566C` | Slides 3–5 primary paragraphs and supporting copy |
| **Inline Subheading** | `15 pt` | Bold (`700`) | `#233E61` | Slides 3–5 secondary subheadings and `Table typography` label |
| **Cover Presenter / Cover URL** | `15 pt` | Regular (Presenter) / Bold (URL) | `#FFFFFF` | Slide 1 bottom-left `[Presenter name]` (`y=6.40`) & bottom-right `www.alphapai.ai` (`y=6.73`) |
| **Caption Heading** | `12 pt` | Bold (`700`) | `#315F9E` | Slide 3 column caption headings (`y=6.10`) |
| **Caption Body / Interior URL** | `12 pt` | Regular (`400`) | `#59677A` | Slide 3 captions (`y=6.42`) & Slides 2–5 footer `www.alphapai.ai` (`y=6.96`) |
| **Cover Date** | `12 pt` | Regular (`400`) | `#C9D8ED` | Slide 1 bottom-left date (`y=6.77`) |
| **Table Header (`Row 0`)** | `12 pt` | Bold (`700`) | `#FFFFFF` on `#315F9E` | Slides 4 & 5 table header row |
| **Table Body (`Row 1+`)** | `12 pt` | Regular (`400`) | `#46566C` on `#FFFFFF @ 45%` | Slides 4 & 5 table body cells (`0.75 pt #BDD2EB` borders) |

---

## 4. Official 6-Slide Archetype Blueprint

Build longer decks (e.g., 8–20 slides) by duplicating and remixing these 6 canonical slide structures while keeping their grid, typography hierarchy, and backgrounds intact:

| Slide # | Archetype | Exact Layout Blueprint (`13.333 × 7.5 in` coords) |
|---|---|---|
| **01** | **Cover** | Full-bleed dark navy (`#0C2249`) architectural highrise artwork + left-to-right gradient wash (`full-bleed-photo-tone`). Top-left white AlphaPai logo (`0.75, 0.62 in`, `2.20 × 0.46 in`); `48 pt` Bold white title (`0.75, 2.60, w=5.42 in`); `18 pt` `#E3EEFF` subtitle (`0.79, 4.42 in`); bottom-left `15 pt` `#FFFFFF` presenter (`0.79, 6.40`) + `12 pt` `#C9D8ED` date (`0.79, 6.77`); bottom-right `15 pt` Bold `#FFFFFF` `www.alphapai.ai` (`9.25, 6.73`). |
| **02** | **Contents / Agenda** | Vertical white-to-ice-blue gradient canvas (`#FFFFFF → #F0F6FF → #D6E7FF`). `45 pt` Bold `#233E61` `Contents` (`0.75, 0.67 in`). 2×2 grid (`x=0.75` & `7.00 in`, col width `5.58 in`, rows `y=2.27` & `4.40 in`): `21 pt` Bold `#315F9E` index (`01–04`) → `33 pt` Bold `#233E61` section title → `18 pt` Regular `#59677A` description. Standard footer (`y=6.96`). |
| **03** | **Three-Column Layout** | `30 pt` Bold `#233E61` slide title (`0.75, 0.50 in`). 3 equal columns (`x=0.75, 4.81, 8.88 in`, width `3.71 in`, gutter `0.35 in`), each stacked top-to-bottom: `21 pt` Bold heading (`y=1.51`) → `15 pt` Regular `#46566C` body (`y=2.10`) → `15 pt` Bold `#233E61` subheading (`y=4.83`) + `15 pt` supporting copy (`y=5.25`) → `12 pt` Bold `#315F9E` caption heading (`y=6.10`) + `12 pt` Regular `#59677A` caption (`y=6.42`). Standard footer. |
| **04** | **Text and Table** | `30 pt` Bold `#233E61` title (`0.75, 0.50 in`). Left narrative rail (`x=0.75, w=5.00 in`): two stacked `21 pt` Bold headings (`y=1.51` & `4.31`) paired with `15 pt` Regular `#46566C` copy (`y=2.12` & `4.94`). Right data rail (`x=6.35, w=6.23 in`): `21 pt` Bold table heading (`y=1.51`) + 4-column branded table (`y=2.12, h=3.54 in`) + `15 pt` bold/regular caption note (`y=5.98` & `6.35`). Standard footer. |
| **05** | **Comparison + Summary Table** | `30 pt` Bold `#233E61` title (`0.75, 0.50 in`). Top 2 equal comparison columns (`x=0.75` & `7.00 in`, width `5.58 in`, gutter `0.67 in`): `21 pt` Bold `Example A / B` (`y=1.51`) → `15 pt` body (`y=2.16`) → `15 pt` Bold subheading (`y=3.96`) + `15 pt` supporting copy (`y=4.36`). Bottom full-width 3-column summary table (`x=0.75, y=5.35, w=11.83, h=1.46 in`). Standard footer. |
| **06** | **Thank You (Closing)** | Full-bleed dark navy (`#0C2249`) dusk skyline artwork + matching left-to-right gradient wash (`full-bleed-photo-tone`). Large centered `96 pt` Bold `#FFFFFF` `Thank you` (`x=0.83, y=2.81, w=11.67, h=1.88 in`). |

---

## 5. Table, Chart & Visual Restraint Rules

1. **Table Styling (Exact Match to Slides 4 & 5)**:
   - Header row (`Row 0`): solid **`#315F9E`** fill, white **`#FFFFFF`** `Manrope Bold 12 pt` text.
   - Body cells (`Row 1+`): translucent white **`#FFFFFF` at `45%` opacity** so the subtle `#F0F6FF → #D6E7FF` canvas flows gracefully behind the table; **`#46566C`** `Manrope Regular 12 pt` text.
   - Borders: **`0.75 pt` `#BDD2EB`** crisp light-blue gridlines (`lnL/lnR/lnT/lnB`). Do not add heavy black borders or rainbow row stripes.
2. **Consistent Interior Canvas**:
   - Every interior content slide MUST keep the subtle top-to-bottom gradient (`#FFFFFF 0–15% → #F0F6FF 45% → #D6E7FF 100%`) and the bottom-left AlphaPai logo + bottom-right `www.alphapai.ai` footer. Reserve full-bleed dark navy photography strictly for Cover (`Slide 1`) and Closing (`Slide 6`).
3. **Typography & Whitespace Discipline**:
   - Keep body copy at **`15 pt`** (`12 pt` minimum strictly for captions, footnotes, and table cells). Never shrink paragraphs to `9–10 pt` to cram content.
   - Target `≤ 60–80` words per content slide and preserve clear vertical rhythm between headings (`21 pt`), body (`15 pt`), and captions (`12 pt`).
4. **Charts & Data Visuals (When Extending Beyond the 6 Base Layouts)**:
   - Place charts cleanly inside the `Slide 4` right rail (`x=6.35, w=6.23 in`) or full content zone (`x=0.75, w=11.83 in`, `y=1.50..6.60 in`).
   - Use AlphaPai's muted chart palette: primary `#315F9E`, deep highlight `#142D4F`, secondary `#84A4CF` / `#98B3D7`, light gridlines `#BDD2EB` / `#DFE8F4`, axis labels `#59677A` (`12 pt` Manrope).
5. **Code Generation Workflow (`python-pptx`)**:
   - Open `templates/ppt/AlphaPai-Brand-Template.pptx` directly, clone whichever of Slides `2–5` matches each content slide, replace text/table data in-place (preserving `Manrope Variable`, exact hex fills, background gradients, and embedded logos), and convert to PDF/PNG via LibreOffice (`soffice --headless --convert-to pdf`) + `pdftoppm` to visually verify zero text clipping or overlap.
