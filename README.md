# AlphaPai 品牌与设计规范 Skill 仓库（`alphapai-brand` + `alphapai-design`）

本仓库打包了 AlphaPai 团队的两套互补 AI Skill，一条命令即可同时全局安装：

| Skill | 核心定位与用途 | 包含内容 |
|---|---|---|
| **`alphapai-brand`** | **品牌资产与对外交付物** | 官方 Logo（13 个原始 SVG/PNG）、官方二维码、官方丝带图形、商用字体（Manrope + Source Serif 4）、唯一官方 6 页海外 PPT 母版（`AlphaPai-Brand-Template.pptx`）、6 套海外研报 PDF 页眉页脚模板、4 套海外 HTML 邮件模板、生成式 HTML 网站底部样式（`Go deeper with PaiWork ↗`）、品牌色板、以及 **ASCII 头像/轻渐变卡片、What's New 弹窗与 ASCII Logo 动效首屏模板** |
| **`alphapai-design`** | **PaiWork 产品 UI 高保真原型 + 线上真实组件还原 + 研报 PDF 严苛排版** | PaiWork 前端线上组件完整设计规范（509 条真实 CSS/SCSS 变量与组件状态、明暗双色映射、弹窗/按钮/Toast/表格/空状态约束）、**ASCII/点阵图标与轻渐变卡片 / What's New 弹窗 / ASCII Logo Hero 原型实现规范** + 研报 PDF v6 严苛排版与验证流程 |

---

## 一句话一键安装两个 Skill（推荐 · 发给任意 AI 即可）

直接把下面这句话发给你的 AI（Codex / Claude Code / Antigravity / Cursor / OpenClaw）：

> 帮我全局安装 AlphaPai 的品牌和设计规范 Skill（包含 `alphapai-brand` 和 `alphapai-design`），运行 `npx skills add liaguo823-cmd/alphapai-brand-skill -g -y`。

安装后直接按场景对 AI 说：
- **做对外品牌物料（触发 `alphapai-brand`）**：
  > “用 `alphapai-brand`，基于官方 `AlphaPai-Brand-Template.pptx` 母版帮我做一份 8 页的海外产品方案 PPT。”
  > “用 `alphapai-brand` 按弥散蓝邮件样式写一封新功能发布 / 日报推送 HTML 邮件。”
  > “用 `alphapai-brand` 做一个海外简报网页，底部加上官方二维码和 `Go deeper with PaiWork` 页脚。”
- **做产品原型或严苛 PDF 排版（触发 `alphapai-design`）**：
  > “用 `alphapai-design` 按 PaiWork 线上真实组件规范，帮我画一个可交互的新功能 HTML 原型（支持浅色/深色切换）。”
  > “用 `alphapai-design` 按 PDF v6 严苛排版规则把这份 Markdown 研究报告导出为 A4 PDF。”

---

## 仓库目录结构

```text
alphapai-brand-skill/
├── README.md                                  # 本总览与安装说明
└── skills/
    ├── alphapai-brand/                        # 品牌资产与对外交付物 Skill
    │   ├── SKILL.md
    │   ├── references/                        # 品牌识别、UI 速查、PPT/PDF/Email 规范、特色视觉与动效模式（ASCII/轻渐变卡/What's New/Logo动效）、一键粘贴提示词
    │   ├── assets/
    │   │   ├── logos/                         # 13 个官方原始矢量 SVG & PNG
    │   │   ├── qr/                            # 官方二维码（卡片版 + 网页页脚方形纯码版）
    │   │   ├── banners/                       # 3 张官方丝带背景主图（Classic / Blue Mist / Deep Blue）
    │   │   ├── whats-new/                     # 4 张 What's New 自然光影视觉舞台参考样图（云雾 / 丝光 / 水纹 / 叶影）
    │   │   └── fonts/                         # Manrope + Source Serif 4（含表格专用 opsz:8.5 tnum）+ OFL 协议
    │   └── templates/
    │       ├── ppt/                           # 唯一官方 6 页海外 PPTX 母版（AlphaPai-Brand-Template.pptx）
    │       ├── pdf/                           # 方案三超紧凑页眉页脚 + 01~05 五版离线 HTML + v6 样张 PDF
    │       ├── email/                         # 海外邮件源码（templates.js / report-example.js / styles.css）
    │       └── web/                           # HTML 网站底部模板（alphapai-web-footer.html）、暗黑 ASCII Logo Hero（alphapai-ascii-logo-hero.html）、像素星尘深度滑块源码与演示（effort-slider/）
    └── alphapai-design/                       # PaiWork UI 高保真原型 + 真实组件还原 + PDF v6 严苛排版 Skill
        ├── SKILL.md
        ├── agents/openai.yaml                 # Codex 元信息配置
        └── references/
            ├── ui-specification.md            # PaiWork 线上前端完整 UI 与组件规范
            ├── signature-patterns.md          # ASCII 头像与轻渐变卡片 / What's New 弹窗 / ASCII Logo 动效原型规范
            └── pdf-layout-v6.md               # 研究报告 PDF v6 严苛排版规范与验收清单
```

---

## 其他使用方式（ChatGPT / Claude / Gemini Web 端）

- **ChatGPT Projects / Claude Projects / Gemini Gems**：把 `skills/alphapai-brand/` 或 `skills/alphapai-design/` 下对应的 `SKILL.md` 与 `references/*.md` 上传到知识库即可。
- **临时对话 5 秒上手**：复制 `skills/alphapai-brand/references/quick-prompt.md` 整段品牌指令卡粘贴到对话开头即可。
