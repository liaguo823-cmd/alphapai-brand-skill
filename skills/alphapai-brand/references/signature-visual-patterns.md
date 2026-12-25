# AlphaPai 特色视觉与动效风格规范（Signature Visual & Motion Patterns）

这份规范提炼自 AlphaPai / PaiWork 线上真实组件与动效源码，涵盖最具品牌辨识度的三大视觉语言：

1. **ASCII / 点阵头像与图标 + 轻渐变卡片风格**（Featured Data、Skills、Plugins 市场）
2. **What's New 入口胶囊标签 + 4 套自然光影特性弹窗体系**（参考图见 `assets/whats-new/*.webp`）
3. **ASCII Logo 暗黑动效首屏风格**（独立可运行源码见 `templates/web/alphapai-ascii-logo-hero.html`）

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

## 二、What's New 入口胶囊标签 + 4 套自然光影弹窗体系

用于 PaiWork 新对话首屏的轻量上新提醒与多步功能导览，包含 **外层触发胶囊 Tag** 与 **4 张差异化自然光影氛围弹窗**。

### 2.1 外层入口胶囊标签（`See What's new ›` Tag）
- **定位与尺寸**：居中悬浮于空白页顶部（`top: 32px`, `transform: scale(0.9)`），全圆角胶囊（`border-radius: 999px`，`min-width: 160px`，`min-height: 38px`，`padding: 0 6px`，`gap: 5px`）。
- **晴空发光渐变底**：
  `radial-gradient(ellipse at 4% -68%, #90DCFF 0%, transparent 66%), linear-gradient(124deg, #40BCF7 0%, #4AB7FA 38%, #44C5FC 49%, #459FF5 78%, #51A9FA 100%)`
  + 内层斜向青白径向光晕（`#59E7FD`，`rotate(-23deg)`）。
- **右下角稀疏白色点阵星光**：`13 × 8` 点阵贴片（`42×26px`，`opacity: 0.45`，纯白与 `56%` 白双档透明度），与全站 ASCII 点阵语言呼应。
- **字体混搭**：花体手写 `See`（`Mrs Saint Delafield` / `Snell Roundhand`, `30px`）+ `Manrope 600` `15/20px` `What's new` + `13px` 右箭头 `›`（纯白文字配柔和投影 `0 1px 2px rgb(12 67 109 / 40%)`）。
- **Hover 扫光交互**：悬停时饱和度轻提 `saturate(1.08)`，一道 `111°` 透明冰白高光在 `0.86s cubic-bezier(.35, .15, .65, .85)` 内从左向右扫过（减弱动态模式下回退为 `0.35` 静态微光）。

### 2.2 统一弹窗外壳与底部结构（`524px` Modal）
| 模块 | 浅色模式规范 | 深色模式规范 |
|---|---|---|
| **弹窗外框** | 宽 `min(524px, calc(100vw - 32px))`，圆角 `21px`（移动端 `≤430px` 为 `17px`），`1px solid #E8EBEE`，白底 `#FFFFFF`，大扩散阴影 `0 22px 56px -22px rgb(37 50 73 / .38), 0 4px 12px rgb(37 50 73 / .09)` | 边框 `#34343A`，底色 `#1C1C1C`，深色投影 `0 22px 56px -22px rgb(0 0 0 / .65)` |
| **背景遮罩** | `rgb(40 52 73 / .15)` + `backdrop-filter: blur(3px)` | `rgb(0 0 0 / .45)` + `backdrop-filter: blur(3px)` |
| **顶部关闭按钮** | 右上角 `top: 12px; right: 12px`，`34×34px` 圆形毛玻璃按钮：`linear-gradient(155deg, rgb(255 255 255 / .68), rgb(244 249 255 / .38))`，内描边 `inset 0 0 0 1px rgb(255 255 255 / .85)`，`backdrop-filter: blur(9px)`，图标 `#283644` | 同浅色毛玻璃悬浮在顶部视觉舞台上 |
| **下半居中排版** | `padding: 16px 25px 20px`，`Manrope`：主标题 `h3` `22/30px` 字重 `650` 字距 `-0.3px`（`#1C1C1E`）；说明 `p` `14/22px` 最大宽 `412px`（`#62636D`），均启用 `text-wrap: balance` | 主标题 `#F2F2F2`，说明 `#ABABAF` |
| **主 CTA 按钮** | **执行黑胶囊**（`Try it`）：宽 `96px`，高 `40px`，`border-radius: 999px`，`#1C1C1E` 底白字（hover `#343437`），`14/22px` 字重 `580` | `#EDEDEE` 底 `#1C1C1E` 黑字（hover `#D8D8DB`） |
| **底部分页器** | 宽 `96px`，`margin-top: 14px`，左右 `26×26px` 箭头 + 4 点步进（未选中 `4×4px #C4CAD3`，当前项平滑展开为 **`11×4px` 品牌蓝 `#315F9E` 短胶囊**，`transition: width .16s ease`），支持键盘左右键 | 未选中 `#666D78`，当前胶囊 `#A1BFEE` |

### 2.3 四套自然光影视觉舞台全览（`aspect-ratio: 2 / 1`）
4 张弹窗并非千篇一律的纯蓝背景，而是围绕 **「低饱和自然光影底 × 左侧点阵隐喻徽章 × 半透明白玻璃局部 UI」** 构建了 4 种呼应功能气质的自然光影场景（官方样图见 `assets/whats-new/`）：

| 编号与功能 | 文案主副标 | 自然光影氛围底图 | 左侧低对比点阵徽章 | 悬浮半透明玻璃 UI 演示 | 官方参考图 |
|---|---|---|---|---|---|
| **01 · Research modes** | *Go as deep as you need* | **晴空云雾蓝（Sky & Soft Clouds）**：淡天蓝 `#DAE7F4` 柔云光影，清透开阔 | 淡蓝点阵「对称四瓣星花标」（呼应 Deep Research） | 半透明白玻璃输入框 + 向上展开模式菜单（选中 `Deep Research` 用品牌蓝实心 `#315F9E` 白字，配品牌蓝发送箭头） | `assets/whats-new/research-mode.webp` |
| **02 · Enhance prompt** | *Start with a rough question* | **冷白丝绸斜光（Lavender-Blue Silk Rays）**：淡紫蓝冰白斜向柔光折痕，轻盈洁净 | 淡蓝点阵「四芒星尘集群」（主星 + 双伴星，呼应 AI 润色增强） | 居中单张磨砂白玻璃输入框（短问句自动扩写为结构化投研指令 + 撤销钮 + 品牌蓝发送钮） | `assets/whats-new/enhance-prompt.webp` |
| **03 · Cross-verification** | *Double-check before you rely on it* | **清透水波焦散光（Pale Cyan Water Caustics）**：极淡冰青蓝水面光纹折射，象征透明可溯源 | 淡青灰点阵「文档 + 放大镜核验标」（呼应交叉验证） | 偏右玻璃对话卡片（追问气泡 + 核验图标选中态 + `Double-check result / Mostly supported.` 溯源结论） | `assets/whats-new/cross-verification.webp` |
| **04 · Workspace layout** | *A layout that fits how you work* | **暖石棕榈叶影（Warm Stone & Botanical Shadow）**：柔和暖米白墙面 + 右侧虚化棕榈叶光影，沉静舒适 | 暖灰点阵「左右分屏框架标」（呼应布局切换） | 居中玻璃设置卡（`Settings > Configurations / Workspace layout` + 左右分屏线框单选卡，选中卡配 `#315F9E` 细描边与蓝点单选框） | `assets/whats-new/workspace-layout.webp` |

### 2.4 延伸设计任何新 What's New 卡片的四条铁律
1. **低饱和真实光影感**：只用极淡的自然光影底（云雾 / 丝光 / 水纹 / 暖石叶影），绝不用艳丽紫粉渐变或廉价 3D 光球。
2. **左侧必配低对比点阵隐喻标**：在视觉舞台左侧留白处放 1 枚同色系低对比点阵微图形，呼应功能含义并延续品牌点阵基因。
3. **只放 1 个克制裁剪的毛玻璃局部 UI**：白色半透明卡片配 `1px` 白色亮边与柔和长阴影，内部高亮严格用 `#315F9E` 与 `Manrope`，绝不塞整屏后台截图。
4. **单焦点极简底部**：居中短标题 + 1–2 行解释 + 1 枚 `#1C1C1E` 执行黑胶囊按钮 + 胶囊步进分页器。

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
