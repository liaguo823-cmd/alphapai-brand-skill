# AlphaPai 品牌视觉与设计规范 Skill（`alphapai-brand`）

这套 Skill 打包了 **AlphaPai（含 PaiWork / PaiMeeting）** 的完整品牌识别、产品 UI 设计规范、矢量 Logo、官方字体，以及可直接复用的 **海外 PPT 母版、海外研报 PDF 模板、海外邮件模板**。

交给任何 AI 工具后，AI 即可直接按 AlphaPai 统一的品牌调性生成 **方案 PPT、研报 PDF、HTML 邮件、Web 原型页面、宣传物料**，不再出现"色号跑偏、字体乱用、按钮乱涂亮蓝、排版像通用模板"的问题。

---

## 一句话一键安装（推荐 · 发给任意 AI 即可）

直接把下面这句话发给你的 AI（Codex / Claude Code / Antigravity / Cursor / OpenClaw）：

> 帮我全局安装这个 AlphaPai 品牌规范 Skill，运行 `npx skills add liaguo823-cmd/alphapai-brand-skill -g -y`（如果没有 npx，也可以直接 `git clone https://github.com/liaguo823-cmd/alphapai-brand-skill.git ~/.agents/skills/alphapai-brand`）。

安装后直接对 AI 说：
> “用 AlphaPai 品牌规范，基于官方 `AlphaPai-Brand-Template.pptx` 母版帮我做一份 8 页的海外产品方案 PPT。”
> “用 AlphaPai 研报 PDF 规范（方案三超紧凑页眉 + v6 排版），把这份 Markdown 转成 A4 PDF。”
> “按 AlphaPai 弥散蓝邮件样式写一封新功能发布 / 日报推送 HTML 邮件。”

---

## 其他使用方式

### 方式二：ChatGPT Projects / Claude Projects / Gemini Gems / PaiWork 知识库
适合日常做方案、写文档、做 PPT 的同学：
1. 新建一个 Project / Gem（例如命名为 **AlphaPai 品牌助手**）。
2. 把 `SKILL.md` 和 `references/` 下全部 6 个 `.md` 文件上传到知识库（如需要直接改模板，也可一并上传 `templates/` 中对应的 `.pptx` 或 `.html`）。
3. 在 Custom Instructions 中粘贴 `references/quick-prompt.md` 的内容，之后每次对话都会自动遵守 AlphaPai 规范。

### 方式三：临时对话 5 秒上手
直接打开 `references/quick-prompt.md`，复制整段品牌指令卡粘贴到任意 AI 对话开头，再发你的需求即可。

---

## 目录清单

```text
alphapai-brand/
├── SKILL.md                               # Agent Skill 标准入口（核心规则 + 场景路由）
├── README.md                              # 本使用指南
├── references/                            # 6 份结构化规范文档
│   ├── brand-identity.md                  # 品牌定位、域名/Slogan、Logo 用法、色板与邮件/PDF 四套视觉风格
│   ├── ui-design-system.md                # AlphaPai / PaiWork / PaiMeeting 产品 UI 设计规范（明暗双色、按钮语义、字号、组件）
│   ├── ppt-template-guide.md              # 海外 PPT 唯一官方 6 页母版规范（AlphaPai-Brand-Template.pptx）
│   ├── pdf-report-guide.md                # 海外研报 PDF 排版规范 v6 + 方案三超紧凑页眉页脚 + 五版对比
│   ├── email-template-guide.md            # 海外邮件模板规范（4 风格 × 7+ 业务场景 + 研报数据表样式）
│   └── quick-prompt.md                    # 一键粘贴给任意 AI 的品牌提示词卡
├── assets/
│   ├── logos/                             # 13 个官方原始矢量 SVG & PNG（浅底渐变、深底纯白反白、纯图形、纯字标、弥散双色、登录页标）
│   ├── qr/                                # 官方二维码（带「Scan to open AlphaPai」卡片版 + 网页页脚专用方形纯码版）
│   ├── banners/                           # 3 张官方背景主图（Classic 品牌蓝 / Blue Mist 弥散蓝 v5 / Deep Blue 深海蓝 v2）
│   └── fonts/                             # 官方嵌入字体（Manrope 400/600/700 + Variable woff2、Source Serif 4 正文与表格专用 opsz:8.5 tnum）+ 开源协议
└── templates/
    ├── ppt/                               # 唯一官方海外可编辑 PPTX 母版（AlphaPai-Brand-Template.pptx，6 页完整版式规范）
    ├── pdf/                               # 方案三超紧凑页眉页脚 HTML + 01~05 五版离线 HTML 模板 + v6 排版样张 PDF + 3× 静态页眉页脚 PNG
    ├── email/                             # 海外邮件渲染源码（templates.js / report-example.js / styles.css）
    └── web/                               # 生成式 HTML 网站官方底部 CTA & 页脚模板（alphapai-web-footer.html）
```

---

## 一句话记住 AlphaPai 品牌调性

- **气质**：克制、专业、投研机构感（Institution-grade clarity），不过度炫技、不用高饱和亮蓝。
- **核心色**：品牌克制蓝 `#315F9E`（深色模式 `#84A4CF`）、品牌深海蓝 `#142D4F`、浅蓝底 `#EAF0F7`；Web UI 最终执行按钮用**黑底白字 `#1C1C1E`**，主题蓝只用于选中/推荐/开启态。
- **核心字体**：品牌/UI/PPT/PDF 标题与表头统一用 **Manrope**；海外长研报 PDF 正文与表格正文用 **Source Serif 4**；邮件正文用 **Arial / Helvetica / PingFang SC**。
- **核心域名与 Slogan**：`www.alphapai.ai` / `alphapai.ai` · `POWERED BY ALPHAPAI AGENT · DEEPER INSIGHTS. BETTER DECISIONS.`
