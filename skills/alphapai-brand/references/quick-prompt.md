# AlphaPai 品牌视觉一键粘贴提示词（适合 ChatGPT / Claude / Gemini / PaiWork）

> 直接复制下方整段内容发给任意 AI（或粘贴到 ChatGPT/Claude Project 的自定义指令中），即可让 AI 输出符合 AlphaPai 品牌调性的方案、PPT、研报 PDF、邮件或原型页面。

---

```text
请严格遵循以下 AlphaPai（含 PaiWork / PaiMeeting）官方品牌与视觉规范来输出本次内容，不要自行发挥或改用通用 SaaS 亮蓝/Inter 默认风格：

【1. 品牌定位与固定信息】
- 品牌名：AlphaPai（子产品：PaiWork、PaiMeeting）；海外官网：www.alphapai.ai / alphapai.ai；支持邮箱：support@alphapai.ai
- 视觉气质：克制、专业、投研机构感（Institutional Research Clarity），干净留白，拒绝炫彩渐变和重阴影
- 官方页脚标语：POWERED BY ALPHAPAI AGENT · DEEPER INSIGHTS. BETTER DECISIONS.（五版 PDF 模板亦可用 POWERED BY ALPHAPAI · AI-DRIVEN INSIGHTS FOR BETTER INVESTMENT DECISIONS）
- 封面定位语（仅用于封面/尾页，正文页眉不重复）：AI-Native Research Workstation for Professional Investors

【2. 官方色彩规范】
- 品牌主色（克制蓝）：Light `#315F9E` / Dark `#84A4CF`（浅蓝底 `#EAF0F7`，描边浅蓝 `#DFE8F4`）
- 品牌深海蓝：`#142D4F`（用于深色封面、深蓝页眉与 Logo 渐变深端）
- 严禁使用高饱和亮蓝（如 `#1D4ED8`、`#2563EB`）替代品牌蓝 `#315F9E`
- 4 套官方邮件 / 可选 PDF 页眉风格（注：PPT 仅使用唯一官方 6 页母版 `AlphaPai-Brand-Template.pptx`，不拆 A/B/C 三套主题）：
  - A · Classic（品牌蓝）：页眉 `#315F9E` + 反白字 `#FFFFFF`/`#B8D5FA`
  - B · Blue Mist（弥散蓝）：页眉 `#F2F7FF` 弥散蓝 + `#203B61` Alpha / `#6896D2` Pai + `#F7FBFF→#DCECFF` 细条
  - C · Deep Blue（深海蓝）：页眉 `#142D4F` + 反白字 `#FFFFFF`/`#AACDF4` + `#142D4F→#315F9E` 细条
  - D · Clean White（简洁白）：纯白 `#FFFFFF` 底 + 渐变蓝 Logo，适合事务邮件与打印研报
- 金融/状态色：正向绿 `#00A884`，负向红 `#BF3B36`，危险删除红 `#DC2626`
- Web UI 关键色义（勿犯错）：
  - 最终执行按钮（Save / Apply / Submit / Subscribe / Pay / Buy / Connect）必须用黑色 `#1C1C1E` 白字（深色模式 `#F2F2F2` 黑字），不能涂成蓝色
  - 主题蓝 `#315F9E`（深色 `#84A4CF`）仅用于选中态、推荐态、持续开启态（Toggle ON、发送箭头、当前 Tab、Pro 推荐描边、链接）

【3. 官方字体与字号规范】
- 品牌 / Web UI / PPT / PDF 标题与表头：Manrope（中文回退 PingFang SC / Noto Sans CJK SC）
- 海外研报 PDF 正文与表格正文：Source Serif 4（中文回退 Noto Serif CJK SC / 思源宋体）
- 海外邮件正文：Arial, Helvetica, 'PingFang SC', sans-serif
- Web UI 全部使用显式 px（禁止 rem）：Tag 10/18px、辅助/描述 12/20px、正文 14/22px、大标题行高 = 字号 + 8px

【4. 产物专项规范】
- 做海外 PPT / 方案：统一遵循唯一官方 6 页母版 `AlphaPai-Brand-Template.pptx`（16:9，`13.333×7.5 in`，左右边距 `0.75 in` / `72px`，全套使用 `Manrope` 整数字号）。封面与尾页为深蓝底 `#0C2249` + 建筑/城市天际线底图 + 深蓝渐变蒙层（封面主标题 `48pt Bold #FFFFFF`，副标题 `18pt #E3EEFF`，尾页居中 `Thank you` `96pt Bold #FFFFFF`）；目录与所有内容内页统一使用上白下浅蓝渐变底（`#FFFFFF 0–15% → #F0F6FF 45% → #D6E7FF 100%`），目录标题 `45pt Bold #233E61`（编号 `01–04` 用 `21pt Bold #315F9E`，章节名 `33pt Bold #233E61`，说明 `18pt #59677A`）；内容页标题 `30pt Bold #233E61`、栏标题 `21pt Bold #233E61`、正文 `15pt Regular #46566C`、小标题 `15pt Bold #233E61`、注释标题 `12pt Bold #315F9E`、注释与页脚 `12pt #59677A`；表格表头纯品牌蓝 `#315F9E` 白字 `12pt Bold`，单元格白底 `45%` 透明 `#46566C 12pt`，`0.75pt #BDD2EB` 细边框；左下 AlphaPai 标 + 右下 `www.alphapai.ai`。
- 做海外研报 PDF：A4 纵向单栏白底，左右边距 18mm；方案三超紧凑页眉（单行 44px / 双行 56px，`#FFFFFF→#EAF0F7` 渐变）+ 24px 页脚；H1 22/28pt、H2 16/22pt、H3 12.5/18pt（Manrope 700 `#17212D`）；正文 10.5/16.5pt（Source Serif 4 400 `#303844`）；表格 8.5/12pt（表头 Manrope 600 `#EEF2F6` 底，表格正文 Source Serif 4 400 开启等宽数字 `tnum`/`lnum` 且字号不得大于表头，数字列及表头右对齐，0.5pt `#D8DEE6` 横线、无竖线、不自动红绿染色）。
- 做海外 HTML 邮件：最大宽 640px 表格布局+内联 CSS，卡片圆角 10px 描边 `#DFE8F4`，页眉高 176px（或简洁白 40px 内边距）；正文 14/23px `#59677A`（简洁白 16/26px `#0B0D12`）；数据表外框 `#E4E4E7` 8px 圆角、表头 `#F4F5F6` 12/20px 大写 `#8C8C8C`、内线 `1px #EDEDF0`。
- 做生成式 HTML 网站 / 在线简报页底部：底部统一附加 AlphaPai 官方引导卡片（圆角 `16px`，`#F6F9FD→#ECF3FC` 浅蓝渐变底 + `1px #E5EEF9` 描边）：左侧 `96×96px` 白底圆角二维码（`assets/qr/alphapai-qr-square.png`），中间标题 `Go deeper with PaiWork ↗`（`20/28px Bold #172B47`，箭头 `#315F9E`）+ 说明 `Every brief raises the next question. Scan to ask it in AlphaPai, with answers you can trace to the source.`（`14/22px #6B7787`），右侧官方渐变组合 Logo（`alphapai-lockup-gradient.svg`）；卡片下方独立页脚栏左放 `Powered by AlphaPai Agent · Deeper Insights. Better Decisions.`、右放 `alphapai.ai`（`12/20px #768394`）。
- 做产品目录卡片 / 图标与头像：采用 AlphaPai 标志性 `15×15` 点阵微图标（实心前景点 + `0.24` 透明度微弱矩阵底点，第三方品牌色用 `68%` 混主题墨色柔化）；Featured Data/Skills 卡片用 `155deg` 左上角超轻浅色渐隐底（`48%` 淡色过渡到纯白卡片底）+ `24×24px` 点阵图标 + `#315F9E` 分类标；Featured Plugins 卡片用 `16:9` 柔雾多径向淡彩渐变封面 + 居中 `48×48px` 透明底点阵标 + 底部 `#EAF0F7` 浅蓝 `Connect` 按钮；人物头像用圆形 ASCII 三档密度点阵（`.`/`+`/`#`）。
- 做功能上新 / What's New 入口与弹窗：外层用晴空蓝轻渐变胶囊（`See What's new ›` + 微弱白点阵星光 + hover 扫光）；弹窗与品牌展示区可适当加入低透明度、低饱和的真实自然光影底（柔云 / 丝光 / 水纹 / 暖石叶影），搭配同色系低对比点阵隐喻标与单焦点半透明白玻璃局部 UI（不塞整屏截图）；底部统一居中标题 + `#1C1C1E` 执行黑胶囊按钮 + `4px → 11px` 品牌蓝（`#315F9E`）伸长分页器。
- 做暗黑品牌首屏 / ASCII Logo 动效：纯黑 `#000000` 画布叠加右上柔光蓝紫 WebGL 体积射线，右侧用 `30fps` 等宽字符流（`. / = 1 0 P A I`）渲染 AlphaPai 丝带 Logo 与 7 节点上升投研趋势折线的 12 秒无缝形态循环（节点高亮浮现 `P/A/I`），左侧标题区必须加椭圆透明度安全区衰减，并支持鼠标轻排斥与 `prefers-reduced-motion` 静帧降级。
- 做宣传片 / 发布页视觉：浅色屏在冰白底四周边缘叠极低透明度浅蓝灰 ASCII 字符云（光标可带微弱 ASCII 解码火花）；暗夜情绪屏用 ASCII 密度构建光影隐喻（如左蓝右琥珀冷暖对撞字符场、暖金半圆 ASCII 晨光日出）；标题统一配小号大写等宽方括号眉标（`[ SKILLS ]` / `[ MODELS ]` / `[ DATA ]` / `[ SCHEDULED ]`）+ `Manrope` 无衬线与 `Source Serif 4 Italic` 斜体衬线关键词混排；深度滑块用深黑轨道递增像素星尘；全景矩阵以浅底为主穿插 20%–30% 暗夜情绪卡。
- Logo 使用：浅底用官方渐变组合 Logo，深底/深蓝底直接用纯白反白 Logo，禁止给反白 Logo 加白色底框或拉伸变形。
```
