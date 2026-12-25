# AlphaPai Overseas PPT & Proposal Deck Guide

Use this guide whenever creating overseas presentations, client proposals, product pitches, or executive briefings for AlphaPai.

---

## 1. Three Official 12-Slide Editable Templates (`templates/ppt/`)

**Best practice**: Whenever producing a `.pptx`, **start by cloning and editing one of the three bundled `.pptx` master decks** rather than generating from scratch. All three share an identical 12-slide structural grid and white content canvas, differing cleanly in brand atmosphere on the Cover (`Slide 1`), Section Divider (`Slide 3`), Closing (`Slide 12`), and subtle accent trims:

| Template File | Theme Name | Cover / Section / Closing Surface | Cover Wordmark & Subtitle Colors | Content Footer Trim | Best For |
|---|---|---|---|---|---|
| `templates/ppt/AlphaPai-A-Classic.pptx` | **A · Classic (品牌蓝)** | `#315F9E` + Classic diffused ribbon art | `Alpha` `#FFFFFF` · `Pai` `#B8D5FA` · Title `#FFFFFF` · Subtitle `#B8D5FA` | White canvas + `#F0F6FF → #D6E7FF` bottom bar | Default client proposals, corporate overviews, sales decks |
| `templates/ppt/AlphaPai-B-Blue-Mist.pptx` | **B · Blue Mist (弥散蓝)** | `#F2F7FF` + Blue Mist diffused ribbon art | `Alpha` `#203B61` · `Pai` `#6896D2` · Title `#233E61` · Subtitle `#3A5E8B` | White canvas + `#F7FBFF → #DCECFF` `6px` bottom strip | Modern AI product pitches, light editorial decks, investor updates |
| `templates/ppt/AlphaPai-C-Deep-Blue.pptx` | **C · Deep Blue (深海蓝)** | `#142D4F` + Deep Blue luminous ribbon art | `Alpha` `#FFFFFF` · `Pai` `#AACDF4` · Title `#FFFFFF` · Subtitle `#AACDF4` | White canvas + `#142D4F → #315F9E` `6px` bottom strip | Executive keynotes, flagship announcements, institutional roadshows |

---

## 2. Canvas, Grid & Typography Contract

- **Aspect Ratio & Size**: `16:9` Widescreen — `13.333 × 7.5 in` (`12192000 × 6858000` EMU; design coordinate grid `1280 × 720 px` at `96 dpi`).
- **Margins**: Left/Right `72 px` (`0.75 in`); usable content width `1136 px`. Top title starts at `y = 64 px`. Footer bar anchors at `y = 670 px` (`AlphaPai` left at `x = 104 px` next to small ribbon mark; `www.alphapai.ai` right-aligned ending at `x = 1208 px`). Bottom subtle accent strip sits at `y = 714 px`, height `6 px`.
- **Font Family**: `Manrope Variable` (`Manrope`, bundled in `assets/fonts/Manrope-*.ttf`; CJK fallback `PingFang SC` / `Microsoft YaHei`). Never switch slides to `Aptos`, `Calibri`, or `Arial` when `Manrope` is available.

### Typography Scale (Verified from `AlphaPai-A/B/C.pptx`)
| Role | Font Size | Weight | Color (White Slides) | Color (Dark/Blue Covers) |
|---|---|---|---|---|
| **Cover / Closing Hero Title** | `58.5 pt` | Bold (`700`) | `#233E61` (Mist) | `#FFFFFF` (Classic / Deep) |
| **Cover Subtitle / Q&A** | `18.75–19.5 pt` | Regular/Medium | `#3A5E8B` (Mist) | `#B8D5FA` (Classic) / `#AACDF4` (Deep) |
| **Contents Page Title** | `45 pt` | Bold (`700`) | `#233E61` | — |
| **Standard Slide Title** | `34.5 pt` | Bold (`700`) | `#233E61` | — |
| **Key Statement / Callout** | `31.5–33 pt` | Bold (`700`) | `#315F9E` (highlight) / `#233E61` | — |
| **Section / Card Subheading** | `19.5–22.5 pt` | SemiBold/Bold | `#233E61` (index numbers `01–04` in `#315F9E`) | — |
| **Body Copy / Bullets** | `16.5–18 pt` | Regular (`400`) | `#59677A` | — |
| **Comparison Table Text** | `18 pt` | Bold header / Regular body | Header `#233E61` on `#EDF5FF`; body `#59677A` on `#FFFFFF`; rules `#DFE8F4` | — |
| **Footer / Source Footnote** | `11.25–12 pt` | Bold brand (`#233E61`+`#315F9E`) / Regular URL | `#59677A` | `#FFFFFF` (`13.5–15 pt` on covers) |

---

## 3. Complete 12-Slide Archetype Library

Pick only the slide archetypes your story needs (reorder or duplicate freely):

| Slide # | Archetype | Layout Blueprint (`1280 × 720` coords) |
|---|---|---|
| **01** | **Cover** | Full-bleed theme backdrop + right-side brand ribbon art; top-left Logo (`x=72..348, y=58`), bold title (`x=72, y=253, w=590`), subtitle (`y=478`), date bottom-left + `www.alphapai.ai` bottom-right (`y=635`) |
| **02** | **Contents / Agenda** | White slide; `Contents` title (`y=64`), 2×2 numbered grid (`01`–`04`, left col `x=72`, right col `x=672`, rows `y=218` & `y=422`), `#315F9E` index + `#233E61` topic + `#59677A` subtitle |
| **03** | **Section Divider (Branded)** | Full-bleed theme backdrop (matches Cover); left-aligned section number `01` (`y=247`), section title (`y=321`), short intro (`y=450`), `www.alphapai.ai` (`y=635`) |
| **04** | **Section Divider (Clean White)** | Minimal white divider; centered/indented `Part 01` (`x=144, y=218`), large title (`y=276`), intro (`y=420`) |
| **05** | **Blank Content Canvas** | Clean white slide with standard title (`x=72, y=64`) + footer (`y=670`) + `#DFE8F4` hairline divider — ready for custom diagrams or full-width visuals |
| **06** | **Context & Approach (Two-Column Split)** | Left column (`x=72, w=470`): large `#315F9E` thesis statement (`33pt`) + summary below. Right column (`x=666, w=542`): two stacked structured blocks (`The context` at `y=232`, `The approach` at `y=466`) |
| **07** | **Product Overview (Left Copy + Right Visual)** | Left narrative (`x=72, w=410`: key idea + description + caption) paired with right visual frame (`x=548, y=219, w=660, h=379`) for UI screenshots, diagrams, or product mockups |
| **08** | **Performance Snapshot (Chart + Right Callout)** | Left wide data/chart region (`x=72..920`) + right KPI insight column (`x=960, w=248`: metric headline + period context) + footnote (`y=610`) |
| **09** | **Options at a Glance (Comparison Table)** | Full-width clean table (`#EDF5FF` header fill, `#233E61` header ink, `#FFFFFF` cells, `#DFE8F4` subtle lines, `18pt`) + footnote (`y=610`) |
| **10** | **Project Roadmap (4-Step Horizontal Process)** | 4 evenly spaced columns (`x = 72, 364, 656, 948`, width `248px` each): large `#315F9E` step number (`01–04`, `y=233`) → phase title (`y=358`) → milestone bullets (`y=434`) |
| **11** | **Summary & Next Steps (Takeaway + Action List)** | Left hero takeaway (`x=72, w=500`, `#315F9E` bold + explanation) + right 3-row action stack (`x=668, w=540`: `Decisions`, `Next actions`, `Open questions`) |
| **12** | **Thank You / Q&A** | Full-bleed theme backdrop matching Cover; top-left Logo, `Thank you` (`y=302`), `Q&A` (`y=452`), `www.alphapai.ai` (`y=635`) |

---

## 4. Visual Restraint Rules for AI-Generated Decks

1. **White breathing room on content slides**: Slides `02`, `04`–`11` ALWAYS stay on pure `#FFFFFF` canvas with `#DFE8F4` hairlines—reserve dark/blue full-bleed fills exclusively for Cover, Branded Divider, and Closing.
2. **One primary accent (`#315F9E`)**: Highlight numbers (`01–04`), key thesis statements, and active chart series in `#315F9E`; use `#233E61` for titles and `#59677A` for body copy. Avoid rainbow gradients, neon glows, or heavy drop shadows.
3. **Never crowd slides**: Target ≤ 60–80 words per content slide; keep at least `30%` open whitespace; never shrink body text below `14 pt`.
4. **Data & charts**: Keep axis lines `#DFE8F4`, labels `#59677A`, primary series `#315F9E`, secondary series `#84A4CF` / `#98B3D7`, highlight series `#142D4F`. Always include unit & source footnote at `y = 610` (`12pt`, `#59677A`).
5. **If generating via code (`python-pptx` / `pptxgenjs`)**: Prefer opening `templates/ppt/AlphaPai-{A-Classic,B-Blue-Mist,C-Deep-Blue}.pptx` with `python-pptx`, replacing placeholder text/charts while keeping the original backgrounds, ribbon media, and footer lockups intact, and rendering slides to PNG via LibreOffice/Keynote + `pdftoppm` to visually verify zero overflow!
