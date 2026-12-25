# AlphaPai 特色视觉与动效模式（原型实现参考）

在 PaiWork 产品原型、功能推广弹窗或品牌落地页中涉及 **ASCII / 点阵头像与轻渐变卡片**、**What's New 特性弹窗**、或 **ASCII Logo 暗黑动效 Hero** 时，直接复用以下经过线上代码验证的精确结构与 CSS 参数，不要退回通用扁平图标或重阴影弹窗。

---

## 一、ASCII / 点阵头像 + 轻渐变卡片（Featured Data / Skills / Plugins）

### 1. 共享 `15 × 15` 点阵图标引擎
- 画布 `viewBox="0 0 60 60"`，每个格子按 `cx = 2 + x * 4`、`cy = 2 + y * 4` 排列圆形点阵：
  - **有效图形点**：`r = 1.35`（在 `24×24px` Featured Data/Skills 卡片中放大为 `r = 1.55`），`opacity = 1`。
  - **底层背景点阵**：`r = 0.48`，`opacity = 0.24`，所有空白格均保留微弱点阵，形成精致技术质感。
- **六套语义色阶（明暗双色）**：
  - `blue`: Light `#EDF3FC` / `#4D79B6` · Dark `#202D3C` / `#8AAEDC`
  - `teal`: Light `#EAF4EF` / `#458169` · Dark `#23352E` / `#8DC4AC`
  - `gray`: Light `#ECECEF` / `#6D7079` · Dark `#28282C` / `#A6A8B1`
  - `amber`: Light `#FAF2E3` / `#A67A32` · Dark `#3B3120` / `#D9B477`
  - `coral`: Light `#FBEFEB` / `#B7745B` · Dark `#3B2B26` / `#DBAB98`
  - `violet`: Light `#F1EDFA` / `#8063AE` · Dark `#312940` / `#C2A9E7`
- **第三方插件 / 账号多色点阵混合规则**：禁止直接把高饱和品牌原色打在小圆点上，统一按 `color-mix(in srgb, <brandColor> 68%, var(--plugin-avatar-ink))` 向主题正文墨色柔化；列表 `40×40px`（`border-radius: 10px`，内 SVG 占 `70%`）图标底色采用 `linear-gradient(145deg, ...)` 与 `color-mix(..., 14%, #fff)`（深色 `20%` 混 `#111111`）。
- **人物/身份 ASCII 圆形头像（`AsciiAvatar`）**：`rounded-full`，`viewBox="0 0 11 11"`（SVG 占 `84%`），`9×10` 字符矩阵三档密度：`.`（`r=0.26, opacity=0.54`）、`+`（`r=0.36, opacity=0.78`）、`#`（`r=0.44, opacity=1`）；浅色底 `19%` 混白、字 `88%` 混 `#1C1C1E`，深色底 `28%` 混 `#1C1C1E`、字 `68%` 混白；账号标为实心 `#315F9E` 白点。

### 2. 轻渐变卡片双版式
- **版式 A · Featured Data / Skills 轻角渐变卡**：
  - 边框 `1px solid var(--wl-line)`，圆角 `8px`，内边距 `20px`。
  - 标志性微弱左上渐隐底：`background: linear-gradient(155deg, color-mix(in srgb, var(--skill-dot-bg) 48%, var(--wl-bg)), var(--wl-bg) 66%);`（绝不使用高饱和铺满渐变）。
  - 内容层级：`24×24px` 点阵图标（`margin-bottom: 10px`）→ `12/20px` 分类标签（Light `#315F9E` / Dark `#84A4CF`）→ `14/22px` `600` 单行截断标题（`margin-top: 4px`）→ `12/20px` 2 行截断说明（`min-height: 40px`）。
- **版式 B · Featured Plugins 柔雾渐变封面卡**：
  - 顶部 `aspect-ratio: 16 / 9`（`border-radius: 7px 7px 0 0`）柔雾多径向渐变封面（如 Google Workspace 粉黄绿蓝四隅轻雾、Outlook 晴空蓝雾、Calendar 淡靛蓝雾、Slack 蓝绿粉灰轻雾），正中透明底 `48×48px` 点阵品牌标。
  - 下半区纯白/卡片底：`14/22px` `600` 标题 + `12/20px` 单行说明 + 底部轻量品牌蓝 `Connect` 按钮（高 `28px`、圆角 `6px`、`12/20px` `600`，Light `#EAF0F7` 底 `#315F9E` 字，hover 反相实心 `#315F9E` 白字；Dark `rgb(49 95 158 / 34%)` 底 `#C1D2E7` 字）。
- **Marketplace 列表行**：双列网格，单项 `min-height: 110px`，圆角 `8px`，左侧 `40×40px`（`radius: 10px`）柔色点阵方标 + `16/24px` 粗体名称 + `14/22px` 说明，右侧操作图标（`✓` / `+`）。

---

## 二、What's New 入口胶囊与特性弹窗风格

- **外层入口胶囊（`See What's new ›`）**：晴空蓝轻渐变全圆角胶囊（`min-width: 160px`, `min-height: 38px`）+ 右下 `0.45` 透明白色点阵星光 + 花体 `See` 混排 `Manrope 600` `What's new` + hover `0.86s` 斜向扫光。
- **特性展示弹窗原则（`524px` 宽、`21px` 圆角、浅色 `#FFFFFF` / 深色 `#1C1C1C`，右上 `34×34px` 圆形毛玻璃关闭钮）**：
  - 上半 `2:1` 展示区可适当融入**低透明度、低饱和的真实自然光影底**（如柔云、丝绸斜光、水波光纹、暖石叶影等，克制透气，不用高饱和霓虹）。
  - 搭配**同色系低对比点阵隐喻标**，延续品牌点阵视觉基因。
  - 主体放**单焦点半透明白玻璃局部 UI**（不塞整屏密集截图，交互高亮用 `#315F9E`）。
  - 底部统一**居中标题（`22/30px`）+ 简短说明（`14/22px`）+ `#1C1C1E` 执行黑胶囊按钮（深色 `#EDEDEE` 黑字）+ `4px → 11px` 品牌蓝（`#315F9E` / 深色 `#A1BFEE`）伸长分页器**。

---

## 三、ASCII Logo 动效与暗黑 Hero 风格

用于 AlphaPai 官网首屏、发布页或品牌展示原型（完整零依赖单文件参考见同仓库 `skills/alphapai-brand/templates/web/alphapai-ascii-logo-hero.html`）：

- **纯黑舞台 + 柔光体积射线**：纯黑 `#000000` 背景叠加右上角微弱 WebGL 蓝紫体积光束（`rgb(71,72,153)` 与 `rgb(74,110,150)` 混合），ASCII 图层底部加 `150px → 64px` 渐隐遮罩平滑融入下方内容。
- **ASCII 品牌字符集与网格**：字符流 `['.', '=', '/', '1', '0', '.', '=', '/', '1', '0', 'P', 'A', 'I']`，等宽字体纯白 `#FFFFFF` 绘制，`30 FPS` 节流，桌面端约 `70` 列（`cell = max(12, visualWidth / 70)`，最大视觉宽度锁定 `1440px`）。
- **12 秒「Logo ↔ 趋势折线」双形态循环叙事**：
  - `0–3s` 展示 AlphaPai 丝带 Logo 呼吸态 → `3–4.15s` 横向波浪离散消散 → `4.15–4.5s` `350ms` 静默留白 → `4.5–7s` 重组为 7 节点上升投研趋势折线（节点高亮浮现 `P / A / I` 字符）→ `7–9s` 趋势线微动停留 → `9–12s` 消散并无缝重构回 AlphaPai Logo。
- **可读性与工程底线**：
  - **左侧标题安全区衰减（`safeZoneAlpha`）**：在左侧大标题区域做椭圆透明度衰减（最低 `0.04`），确保动效永不干扰文字阅读。
  - **鼠标轻排斥微交互**：平滑插值（`0.13`）跟随，影响半径 `13%` 视觉宽，字符轻推 `0.35 × cell` 并轻降透明度（移动端触摸禁用）。
  - **降级与性能**：必须遵守 `prefers-reduced-motion: reduce`（定格第 0 帧静态 Logo）、`IntersectionObserver` + `visibilitychange` 离屏暂停，以及无 Canvas 时的静态 SVG 回退。

---

## 四、宣传片 / 发布页级 ASCII 氛围与编辑感排版语言

做营销专题页、发布演示原型或品牌动效屏时，可直接复用以下三组高辨识度语言：

- **浅色边缘 ASCII 字符云 & 暗夜 ASCII 隐喻剧场**：
  - 浅色屏在冰白柔雾底的**四周边缘叠极低透明度浅蓝灰 ASCII 字符肌理**，中间留白托举悬浮卡片（输入框光标旁可加微弱 ASCII 解码火花）。
  - 暗夜情绪屏用 **ASCII 字符密度构建光影隐喻**：如左深钴蓝 / 右琥珀橙棕的**冷暖对撞字符流**（表达多空对比），或暖金琥珀色由密到疏的**半圆 ASCII 晨光日出** + 底部水平光晕扫描线（表达盘前定时任务）。
- **等宽方括号眉标 × 无衬线/斜体衬线混排**：
  - 顶部统一小号大写等宽眉标（`[ SKILLS ]`、`[ MODELS ]`、`[ DATA ]`、`[ PLUGINS ]`、`[ SCHEDULED ]`）。
  - 大标题用 `Manrope` 无衬线 + 关键落点词切换 **`Source Serif 4 Italic` 斜体衬线**（浅底点缀 `#315F9E`，暗夜点缀纯白或暖杏金）。
- **像素星尘滑块 & 明暗穿插 Bento 墙**：深黑胶囊滑块轨道用递增密度的白/冰蓝像素星尘表达 AI 深度（`Lite → Ultra → Frontier`，配欠阻尼弹簧物理与滑块速度果冻形变；完整 React/TS/CSS 源码与零依赖离线预览见同仓库 `skills/alphapai-brand/templates/web/effort-slider/`）；全景总览以浅底为主穿插 `20%–30%` 暗夜情绪卡建立节奏。
