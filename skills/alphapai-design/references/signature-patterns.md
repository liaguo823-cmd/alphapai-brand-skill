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

## 二、What's New 功能发布弹窗与入口胶囊

- **顶部入口胶囊（`See What's new ›`）**：
  - 胶囊圆角 `999px`（`min-width: 160px`, `min-height: 38px`），晴空蓝多段渐变（`#40BCF7 → #4AB7FA → #44C5FC → #459FF5 → #51A9FA` + 左上 `#90DCFF` 径向光 + 右下 `0.45` 透明度白色点阵星光）。
  - 手写体 `See`（`Mrs Saint Delafield` / `Snell Roundhand`, `30px`）配 `Manrope 600 15/20px` `What's new`，hover 触发 `0.86s` 斜向高光扫过动画。
- **居中特性弹窗（`new-chat-whats-new-dialog`）**：
  - 尺寸与阴影：宽 `min(524px, calc(100vw - 32px))`，圆角 `21px`（移动端 `≤430px` 为 `17px`），边框 `1px solid #E8EBEE`（Dark `#34343A`），底色 `#FFFFFF`（Dark `#1C1C1C`），柔和扩散投影 `0 22px 56px -22px rgb(37 50 73 / .38), 0 4px 12px rgb(37 50 73 / .09)`；遮罩 `rgb(40 52 73 / .15)` + `backdrop-filter: blur(3px)`。
  - **上半视觉展示区（`aspect-ratio: 2 / 1`）**：淡天蓝云雾底（`#DAE7F4`）+ 左侧微弱点阵图形 + 居中悬浮毛玻璃微交互产品预览卡片；右上角 `12px` 处悬浮 `34×34px` 圆形毛玻璃关闭按钮（`linear-gradient(155deg, rgb(255 255 255 / .68), rgb(244 249 255 / .38))` + `blur(9px)`）。
  - **下半居中编辑区（`padding: 16px 25px 20px`）**：
    - 标题 `h3`：`Manrope 650`，`22/30px`，`letter-spacing: -0.3px`，`text-wrap: balance`，`#1C1C1E` / `#F2F2F2`。
    - 正文 `p`：`Manrope 400`，`14/22px`，`max-width: 412px`，`#62636D` / `#ABABAF`。
    - 主按钮 `Try it`：**执行黑胶囊**（`width: 96px`, `min-height: 40px`, `border-radius: 999px`, `#1C1C1E` 白字 / Dark `#EDEDEE` 黑字，`14/22px 580`）。
    - 分页器（宽 `96px`，`margin-top: 14px`）：左右 `26×26px` 轻箭头 + 圆点步进（未选中 `4×4px #C4CAD3`，当前项平滑展开为 `11×4px` 品牌蓝 `#315F9E` / Dark `#A1BFEE` 短胶囊，支持键盘左右键切换）。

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
