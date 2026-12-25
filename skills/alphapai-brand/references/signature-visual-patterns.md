# AlphaPai 特色视觉与动效风格规范（Signature Visual & Motion Patterns）

这份规范提炼自 AlphaPai / PaiWork 线上真实组件、宣传片与动效源码，涵盖最具品牌辨识度的四大视觉语言：

1. **ASCII / 点阵头像与图标 + 轻渐变卡片风格**（Featured Data、Skills、Plugins 市场）
2. **What's New 入口胶囊与特性弹窗风格**（氛围参考图见 `assets/whats-new/*.webp`）
3. **ASCII Logo 暗黑动效首屏风格**（独立可运行源码见 `templates/web/alphapai-ascii-logo-hero.html`）
4. **宣传片 / 发布页级 ASCII 氛围与编辑感排版语言**（浅色边缘字符云、暗夜冷暖/晨光 ASCII 隐喻、方括号眉标与无衬线+斜体衬线混排）

---

## 一、ASCII / 点阵图标头像 + 轻渐变卡片风格

AlphaPai 不用通用扁平矢量图标，而是用 **精密点阵 / ASCII 微图形** 搭配 **极克制的浅色柔雾渐变底**。

### 1.1 点阵图标核心引擎（`15 × 15` SVG 网格）
- **坐标系**：`viewBox="0 0 60 60"`，`15 × 15` 圆点按 `cx = 2 + x * 4`、`cy = 2 + y * 4`（`x, y ∈ 0..14`）排列。
- **双层点阵质感（高级感核心）**：
  - **有效前景点**：`r = 1.35`（在 `24×24px` Featured Data/Skills 卡片内放大到 `r = 1.55`），`opacity = 1`。
  - **空白格背景点**：`r = 0.48`，`opacity = 0.24`，所有空白格均保留微弱点阵，营造精密仪器感。
- **第三方品牌多色点阵柔化（Plugins / Accounts）**：
  - 禁止将高饱和第三方原色直接打在小圆点上，统一按 `color-mix(in srgb, <brandHex> 68%, var(--plugin-avatar-ink))` 向主题正文墨色柔化（浅色混 `#1C1C1E`，深色混 `#F2F2F2`）。
  - 列表里 `40×40px`（`border-radius: 10px`，内 SVG 占 `70%`）图标底色采用 `145deg` 极淡对角渐变：`color-mix(in srgb, <brandHex> 14%, #FFFFFF)`（深色 `20%` 混 `#111111`）。

### 1.2 六套官方语义点阵色阶（明暗双色）
| 语气色 (`data-skill-tone`) | 浅色底 (`--skill-dot-bg`) | 浅色点 (`--skill-dot-fg`) | 深色底 (`--skill-dot-bg`) | 深色点 (`--skill-dot-fg`) |
|---|---|---|---|---|
| `blue`（品牌蓝系） | `#EDF3FC` | `#4D79B6` | `#202D3C` | `#8AAEDC` |
| `teal`（青绿系） | `#EAF4EF` | `#458169` | `#23352E` | `#8DC4AC` |
| `gray`（中性灰） | `#ECECEF` | `#6D7079` | `#28282C` | `#A6A8B1` |
| `amber`（琥珀金） | `#FAF2E3` | `#A67A32` | `#3B3120` | `#D9B477` |
| `coral`（珊瑚橘） | `#FBEFEB` | `#B7745B` | `#3B2B26` | `#DBAB98` |
| `violet`（淡紫系） | `#F1EDFA` | `#8063AE` | `#312940` | `#C2A9E7` |

### 1.3 人物 / 身份 ASCII 圆形头像（`AsciiAvatar`）
- **结构**：正圆（`rounded-full`），`viewBox="0 0 11 11"`（SVG 占 `84%`），`9 × 10` 字符矩阵，通过三档符号控制密度：`.`（`r=0.26, opacity=0.54`）、`+`（`r=0.36, opacity=0.78`）、`#`（`r=0.44, opacity=1`）。
- **配色公式**：浅色底 `19%` 混白、前景 `88%` 混 `#1C1C1E`；深色底 `28%` 混 `#1C1C1E`、前景 `68%` 混白；官方账号标为实心 `#315F9E` 配纯白点阵。

### 1.4 轻渐变卡片双版式
- **版式 A · Featured Data / Skills 卡片（左上角超轻渐隐底）**：
  - 外框：`border-radius: 8px`，`1px solid var(--wl-line)`，`padding: 20px`。
  - 标志性微弱角落光晕：`background: linear-gradient(155deg, color-mix(in srgb, var(--skill-dot-bg) 48%, var(--wl-bg)), var(--wl-bg) 66%);`（到 `66%` 完全融回纯白/深色底，绝不铺满高饱和渐变）。
  - 内容层级：`24×24px` 点阵图标（`margin-bottom: 10px`）→ `12/20px` 分类标签（`#315F9E` / Dark `#84A4CF`）→ `14/22px` `600` 单行截断标题（`margin-top: 4px`）→ `12/20px` 两行截断说明（`min-height: 40px`）。
- **版式 B · Featured Plugins 封面卡片（16:9 柔雾淡彩封面）**：
  - 顶部 `aspect-ratio: 16 / 9`（`border-radius: 7px 7px 0 0`），正中放置 `48×48px` **透明底**点阵品牌标，底层用多径向 + `135°/145°` 奶雾淡彩渐变（低饱和、无霓虹）：
    - **默认中性雾**：Light `linear-gradient(145deg, #E2E6EB, #D3D9E2)` · Dark `linear-gradient(145deg, #303741, #222A35)`
    - **晴空蓝雾（Outlook / OneDrive）**：Light `radial-gradient(ellipse at 90% 0%, #E5F5FA, transparent 65%), linear-gradient(135deg, #C4DAED, #A9C9E1)` · Dark `linear-gradient(145deg, #334C64, #233749)`
    - **淡靛蓝雾（Google Calendar）**：Light `radial-gradient(ellipse at 100% 0%, #E7EEFB, transparent 70%), linear-gradient(145deg, #CFDBF5, #B9CCE9)` · Dark `linear-gradient(145deg, #384D71, #293958)`
    - **四隅轻雾（Google Workspace）**：Light 粉 `#F2D7D4` + 暖黄 `#F4E9C8` + 淡绿 `#C5DEC9` 径向叠 `linear-gradient(145deg, #E2EAFA, #C7D9F2)` · Dark 对应深暗柔色 `#4E353A / #4A432F / #304B3B / #364459→#28394F`
    - **柔粉灰雾（Slack）**：Light `#BFD4E6` + `#BCD2BA` 径向叠 `linear-gradient(145deg, #E1D5DF, #F0DCCB)` · Dark `#394C62 / #3C5140 / #4E3A40`
    - **薄荷青雾（WeChat）**：Light `#EDF3DE` 径向叠 `linear-gradient(145deg, #D0E5D0, #B8D2BD)` · Dark `linear-gradient(145deg, #37503B, #25392D)`
    - **薰衣草紫雾（Discord）**：Light `#EDEAFD` 径向叠 `linear-gradient(145deg, #DCDEF6, #BFC6EB)` · Dark `linear-gradient(145deg, #44466C, #30344E)`
  - 下半区：`14/22px 600` 标题 + `12/20px` 单行说明 + 底部轻量品牌蓝 `Connect` 按钮（高 `28px`、圆角 `6px`、`12/20px 600`，Light `#EAF0F7` 底 `#315F9E` 字，hover 实心 `#315F9E` 白字；Dark `rgb(49 95 158 / 34%)` 底 `#C1D2E7` 字）。

---

## 二、What's New 入口胶囊与特性弹窗风格

用于功能上新提醒、特性展示弹窗及同类品牌推广卡片，重在提炼可复用的空气感视觉原则（官方氛围参考样图见 `assets/whats-new/*.webp`）：

### 2.1 外层入口胶囊（`See What's new ›`）
- 居中悬浮全圆角胶囊（`min-width: 160px`, `min-height: 38px`, `border-radius: 999px`），晴空蓝轻渐变底（`#40BCF7 → #44C5FC → #51A9FA`）+ 右下稀疏白色点阵星光（`opacity: 0.45`）+ 花体 `See` 混排 `Manrope 600` `What's new` + hover `0.86s` 斜向轻扫光动效。

### 2.2 弹窗与特性展示视觉原则
- **视觉舞台（上半 `2:1` 展示区）**：
  - 适当融入**透明度很低、低饱和的真实自然光影底**（如晴空柔云、冷白丝绸斜光、清透水波光纹、暖石叶影等，克制透气，不用高饱和紫粉或霓虹渐变）。
  - 搭配**同色系低对比点阵隐喻标**（置于留白侧，呼应主题并延续品牌点阵基因）。
  - 主体放**单焦点半透明白玻璃局部 UI**（微透明白底 + 细亮边 + 柔和长阴影，交互高亮用品牌蓝 `#315F9E`，**不塞整屏密集截图**）。
  - 右上角悬浮 `34×34px` 圆形毛玻璃关闭钮（`backdrop-filter: blur(9px)`）。
- **弹窗外壳与底部排版（`524px` 宽，`21px` 圆角，浅色 `#FFFFFF` / 深色 `#1C1C1C`）**：
  - 底部统一**居中短标题**（`Manrope 650 22/30px`）+ 1–2 行简短说明（`14/22px`）+ **`#1C1C1E` 执行黑胶囊按钮**（深色 `#EDEDEE` 黑字，`96×40px`, `border-radius: 999px`）+ **`4px → 11px` 品牌蓝（`#315F9E` / 深色 `#A1BFEE`）伸长分页器**。

---

## 三、ASCII Logo 暗黑动效首屏风格（`templates/web/alphapai-ascii-logo-hero.html`）

AlphaPai 旗舰暗黑科技首屏语言（官网 Hero、发布会页面、品牌展示页），零依赖完整单文件模板已内置在 `templates/web/alphapai-ascii-logo-hero.html`。

### 3.1 暗黑舞台与排版氛围
- **纯黑画布 + 侧向柔和体积射线**：纯黑 `#000000` 全屏（`min-height: 100dvh`），右上角通过 WebGL 着色器投射两束极克制的蓝紫色体积光（`iRayColor1: rgb(71, 72, 153)`、`iRayColor2: rgb(74, 110, 150)`、`iSpeed: 2.5`、`iIntensity: 2.0`、`iSpread: 1.75`、`iBlend: 0.75`、`iFalloff: 1.9`）；ASCII 画布底部加 `150px → 64px` 渐隐遮罩平滑融入下屏。
- **左侧三行编辑感大标题**：`clamp(52px, 5vw, 70px)`、`line-height: 1.12`、`letter-spacing: -0.025em`，前两行亮白 `#F4FCFF`，第三行 `.quiet` 降为 `rgba(255, 255, 255, 0.5)`，入场按 `0.45s / 0.575s / 0.70s` 错峰平滑上浮（`1.2s cubic-bezier(.22, 1, .36, 1)`）。

### 3.2 ASCII 字符流与 12 秒「Logo ↔ 投研趋势线」双形态循环
- **专属字符流**：`['.', '=', '/', '1', '0', '.', '=', '/', '1', '0', 'P', 'A', 'I']`（高占比符号与 `0/1` 维持数字精密肌理，关键节点高亮浮现品牌字母 `P / A / I`），等宽字体纯白 `#FFFFFF` 绘制，`30 FPS` 节流，桌面端约 `70` 列（`cell = max(12, visualWidth / 70)`，视觉宽上限 `1440px`，`dpr ≤ 2`）。
- **12 秒无缝循环编排（`DURATION_MS = 12000`）**：
  1. `0.00–3.00s`（`logo`）：官方 AlphaPai 丝带 `Path2D`（`433.85 × 320.1`）在画面右侧柔和呼吸漂浮（`centerX = 62% ± 4.5% sin`, `centerY = 50% ± 2.5% cos`）。
  2. `3.00–4.15s`（`logo-dissolve`）：横向波浪离散 + 随机掉点平滑消散。
  3. `4.15–4.50s`（`black-to-trend`）：`350ms` 静默留白停顿。
  4. `4.50–7.00s`（`trend-rebuild`）：重组为 7 节点上升投研趋势折线（`[38,260] → [96,226] → [154,238] → [216,178] → [278,194] → [336,126] → [398,76]`，节点伴随 `±4px` 柔波呼吸并优先显示 `P / A / I`）。
  5. `7.00–9.00s`（`trend`）：保持动态上升趋势信号。
  6. `9.00–12.00s`（`trend-dissolve` → `black-to-logo` → `logo-rebuild`）：消散、停顿 `350ms` 并无缝重构回 AlphaPai Logo。
- **可读性与工程底线**：
  - **左侧标题安全区衰减（`safeZoneAlpha`）**：在左侧大标题区做椭圆透明度衰减（最低 `0.04`），动效永不干扰阅读。
  - **鼠标轻排斥微交互**：`0.13` 阻尼插值跟踪光标，影响半径为视觉宽 `13%`，字符轻推 `0.35 × cell` 并柔和降透明 `-26%`（移动端触摸自动关闭）。
  - **降级与省电**：强制支持 `prefers-reduced-motion: reduce`（定格第 0 帧静态 Logo）、`IntersectionObserver` + `visibilitychange` 离屏/切页暂停，以及无 Canvas 时的静态矢量 SVG 回退（`.ascii-logo-fallback`）。

---

## 四、品牌宣传片 / 营销视觉级 ASCII 氛围与编辑感排版语言

适用于 AlphaPai 产品宣传视频、发布页、海报主视觉与专题展示屏，将 ASCII 字符肌理与投研出版级排版融为一体：

### 4.1 浅色与暗夜双极 ASCII 氛围场
- **浅色边缘 ASCII 字符云（Light Editorial Stage）**：纯白偏极淡冰蓝/柔雾画布，仅在**画面四周边缘铺极低透明度的浅蓝灰 ASCII 字符肌理**，中间保留大片纯净留白承托悬浮白卡片或大标题；输入光标旁可点缀瞬态微型 ASCII 解码字符火花（如 `!%!/ 0/0^%`），表现 AI 实时推演感。
- **暗夜情绪 ASCII 隐喻剧场（Dark Cinematic Stage）**：在纯黑/深靛黑底上用 **ASCII 字符密度勾勒光影与概念隐喻**（绝不用廉价霓虹光斑）：
  - **冷暖双极对撞（多空/双面视角）**：左侧深钴蓝 ASCII 字符流对撞右侧琥珀橙棕 ASCII 字符流，中间暗黑呼吸区悬浮微蓝亮边暗黑卡片（可微倾叠层）。
  - **晨光破晓 ASCII 符号（定时/盘前播报）**：暖金琥珀色 ASCII 字符由外圈高密向内渐疏构成半圆日出 + 底部水平光晕扫描线 + 居中极简等宽时间（如 `08:00 AM`），旁配悬浮暗黑任务卡。

### 4.2 招牌宣传排版体系（眉标 × 混排标题）
- **方括号等宽眉标**：标题正上方统一使用小号全大写等宽标签，如 **`[ SKILLS ]`、`[ MODELS ]`、`[ DATA ]`、`[ PLUGINS ]`、`[ SCHEDULED ]`**（浅底 `#315F9E` / 深底淡灰白），确立精准终端感。
- **无衬线 × 斜体衬线情绪混排**：陈述行用紧致无衬线（`Manrope`），关键词/落点词切换为**优雅斜体衬线（`Source Serif 4 Italic`）**，并按场景点缀品牌蓝（浅底如 *model.*）、暖杏金（暗夜晨光如 *before the bell.*）或纯白（暗夜多空如 *of the trade.*），兼顾科技理性与机构出版格调。

### 4.3 触感微控件与矩阵节奏
- **像素星尘滑块（算力/深度控件）**：深黑胶囊轨道内用随档位加密的白色/冰蓝像素星尘光粒表达 AI 深度递增（如 `Lite → Ultra → Frontier`），配实心白圆果冻弹性滑块。**完整线上源码与零依赖可运行 HTML 演示已内置在 `templates/web/effort-slider/`**（`EffortSlider.tsx`、`EffortSlider.css`、`effortMotion.ts` 与纯 Vanilla JS 离线预览 `demo.html`）。
- **明暗穿插 Bento 墙**：展示全景产品力时，以浅白冰蓝卡片为主体，穿插 `20%–30%` 暗夜情绪卡片形成明暗视觉节奏，统一圆角卡片与极柔扩散投影。
