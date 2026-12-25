# AlphaPai 指定源码设计规范

基准：PaiWork 前端线上组件源码基线（develop / ca09e0f0c812f0a4ae8dd60a50e298fdc3f11674）。源码与部署版本是否一致尚未核验。本规范替换此前基于 pai 原型的推测版本。

## 主题同名映射

| 名称 | 浅色 | 深色 | 作用域 / 依据 |
|---|---|---|---|
| $font-b-1 | #222222 | #f2f2f2 | 编译期变量；原始定义 var(--pai-text)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:102` |
| $font-b-2 | #3f3f46 | #d4d4d8 | 编译期变量；原始定义 var(--pai-text-secondary)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:103` |
| $font-b-3 | #666666 | #a1a1aa | 编译期变量；原始定义 var(--pai-text-muted)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:104` |
| $font-b-4 | #8c8c8c | #8c8c8c | 编译期变量；原始定义 var(--pai-text-faint)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:105` |
| $font-b-5 | #dddfe1 | #52525b | 编译期变量；原始定义 var(--pai-border-strong)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:106` |
| $font-b-6 | #a5a8af | #8c8c8c | 编译期变量；原始定义 var(--pai-text-disabled)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:107` |

## 真实组件

### 实际字体 · 中文 / 英文 / 数字

继承线上 UI 的 Manrope Variable / Arial / Helvetica / sans-serif 字体栈，展示 400 / 500 / 600 / 700 字重和中文回退。保留原构建期字号归一化；未将普通标题改成 Poppins。



- `src/styles/typography.scss`
- `src/styles/main.scss`
- `src/main.js`
- `scripts/ui-font-scale.mjs`

### 操作按钮 · 变体与禁用

直接使用 OutlineButton。Cancel 为 ghost，无边框；Save 为 solid。包含描边、文字、品牌软底、危险操作与禁用态。

- height: {"xs":"28px","sm":"30px","md":"32px","lg":"36px"}
- paddingX: {"xs":"11px","sm":"10px","md":"12px","lg":"14px"}
- radius: 8px; primary/text 6px
- border: 1px solid var(--pai-border); ghost/text none
- font: source 11px -> build 12px/20px
- gap: 3px
- ghost: transparent; var(--pai-text-muted); dark uses --pai-text-secondary; hover --pai-bg-hover-soft
- solid: background and border --pai-text; text --pai-background
- disabled: default opacity .6; ghost .5; solid border/bg --pai-border text --pai-text-disabled

- `src/components/OutlineButton.vue`

### 操作按钮 · 尺寸

原组件 xs / sm / md / lg 对应 28 / 30 / 32 / 36px；下方为 block。

- height: {"xs":"28px","sm":"30px","md":"32px","lg":"36px"}
- paddingX: {"xs":"11px","sm":"10px","md":"12px","lg":"14px"}
- radius: 8px; primary/text 6px
- border: 1px solid var(--pai-border); ghost/text none
- font: source 11px -> build 12px/20px
- gap: 3px
- ghost: transparent; var(--pai-text-muted); dark uses --pai-text-secondary; hover --pai-bg-hover-soft
- solid: background and border --pai-text; text --pai-background
- disabled: default opacity .6; ghost .5; solid border/bg --pai-border text --pai-text-disabled

- `src/components/OutlineButton.vue`

### 旧业务 CustomButton

保留线上另一套现有按钮及其原始状态；不会将它替代当前弹窗按钮。

- radius: 8px
- padding: {"mini":"6px15px","small":"8px15px","medium":"9px20px","larger":"11px31px"}
- font: 14px; larger16px
- primary: --pai-primary / --pai-primary-foreground

- `src/components/custom-button/index.vue`

### 图标按钮

默认、active、open、disabled、sm。实际 CSS 中 sm 与 md 均为 26px，按代码展示。悬停可查看原 Tooltip。

- size: CSS sm=26×26px, md=26×26px
- radius: 8px
- icon: 14px
- color: --pai-text-muted
- hover/open: color-mix(--pai-bg-hover 60%, transparent); text --pai-text
- active: color-mix(--pai-primary 10%, transparent); text --pai-accent-text; hover 15%
- disabled: opacity .55
- delay: 200ms
- offset: 6px
- arrow: false
- radius: 12px
- padding: 6px 10px
- font: 12px; normalized line-height20px
- surface: --pai-tooltip-bg/border/text/shadow/blur

- `src/components/IconButton.vue`
- `src/components/IconTip.vue`

### Input / Textarea · Element Plus 底座

线上使用的 Element Plus 输入底座与原主题覆盖：空、已填、清除、禁用、多行。业务专用输入另见重命名弹窗与 GitHub 表单。



- `src/styles/element/input.scss`
- `src/styles/element-theme-bridge.scss`

### Checkbox / Radio · Element Plus 底座

原 Element Plus 组件与仓库覆盖；复选框保持中性勾选，radio-button 使用原主题映射。



- `src/styles/element/checkbox.scss`
- `src/styles/element/radio-button.scss`
- `src/styles/element-theme-bridge.scss`

### 业务复选 / 单选 · 原始图片组件

直接加载仓库切图，包含未选、选中、半选、禁用和单选；保留线上与 Element Plus 并存的实现。

- size: 12px default
- labelGap: 6px
- states: checkbox unchecked/checked/indeterminate/disabled; radio unchecked/checked

- `src/components/icon-checkbox/index.vue`
- `src/components/icon-checkbox/assets/checkbox-checked.png`
- `src/components/icon-checkbox/assets/radio-checked.png`

### 设置选择器

inline、field、disabled 三种用法，点击可查看原下拉面板及选中态。

- trigger: 36px height; inline border0 padding0 7px; field border1px --pai-border padding0 11px
- radius: 8px
- panel: fixed z3200 padding4px radius8px; lightborder #dedee3 dark #353539; --pai-card
- option: min-height32px padding6px10px gap12px radius8px; 12px ->20px; selected weight600; hover --pai-bg-hover

- `src/views/main/setting/components/SettingsInlineSelect.vue`

### 设置开关行

原设置行与 Element Plus 开关，包含开启、禁用和加载。

- row: min-height64px padding11px0 gap14px
- iconBox: 36×36px radius8px
- title: source13px ->14px weight500
- description: source11px ->12px line20px
- switchOff: light #d8d8dc dark #3a3a3f
- switchOn: --theme-blue-100

- `src/views/main/setting/components/SettingsToggleRow.vue`
- `src/styles/element/switch.scss`

### 全局 Tag

blue / gray / green / red 四种现有主题，包含大写字距与 suffix；组件本身切换主题，不另画一套。

- font: 10px/18px weight600; suffix400; uppercase letter-spacing .5px
- radius: 8px
- padding: 0 4px
- light: {"blue":["#eaf0f7","var(--color-Font1-Primary, #1f2937)"],"gray":["#f4f5f6","#666"],"green":["#e0f5f0","var(--pai-positive)"],"red":["#f9e7e6","var(--pai-destructive)"]}
- dark: {"blue":["rgba(49,95,158,.4)","#f0f0f0"],"gray":["#262626","#f0f0f0"],"green":["#2a2a2a","var(--pai-positive)"],"red":["#2a2a2a","#e06e68"]}

- `src/components/Tag.vue`
- `src/styles/typography.scss`

### Tooltip

直接保持原 Tooltip 可见，展示圆角、毛玻璃、阴影、颜色与 6px 偏移；原组件无箭头。

- delay: 200ms
- offset: 6px
- arrow: false
- radius: 12px
- padding: 6px 10px
- font: 12px; normalized line-height20px
- surface: --pai-tooltip-bg/border/text/shadow/blur

- `src/components/IconTip.vue`
- `src/styles/element/tooltip.scss`

### Popover

初始展开原 IconPopover；内容使用原设置开关行。点击外部或触发按钮可关闭。

- width: 288px default; compact auto
- radius: 8px
- padding: 12px; compact4px; noPadding0
- border: 1px --pai-border
- surface: --pai-card / --pai-text
- shadow: --pai-shadow-popover; compact --pai-shadow-sm
- row: min-height64px padding11px0 gap14px
- iconBox: 36×36px radius8px
- title: source13px ->14px weight500
- description: source11px ->12px line20px
- switchOff: light #d8d8dc dark #3a3a3f
- switchOn: --theme-blue-100

- `src/components/IconPopover.vue`
- `src/styles/element/popover.scss`
- `src/views/main/setting/components/SettingsToggleRow.vue`

### 真实表单弹窗 · Rename conversation

线上重命名弹窗原组件、原文案。初始打开，支持编辑与字数限制；Cancel 无边框，Save 反相填充。示例保存仅关闭当前预览。

- height: {"xs":"28px","sm":"30px","md":"32px","lg":"36px"}
- paddingX: {"xs":"11px","sm":"10px","md":"12px","lg":"14px"}
- radius: 8px; primary/text 6px
- border: 1px solid var(--pai-border); ghost/text none
- font: source 11px -> build 12px/20px
- gap: 3px
- ghost: transparent; var(--pai-text-muted); dark uses --pai-text-secondary; hover --pai-bg-hover-soft
- solid: background and border --pai-text; text --pai-background
- disabled: default opacity .6; ghost .5; solid border/bg --pai-border text --pai-text-disabled
- panel: max-width460px padding24px; border1px --pai-border-nested; radius12px; bg --pai-card
- confirm: max-width384px padding20px
- overlay: --pai-overlay + --pai-overlay-blur; z2000/confirm4000
- title: source17px/1.35 weight600 -> build17px/25px
- textarea: 120px fixed height; padding8px12px; border1px --pai-border; radius8px; 14px/22px
- placeholder: --pai-text-faint
- focus: --pai-ring
- footer: gap8px margin18px; ghost Cancel + solid Save

- `src/views/main/paiwork/components/work-chat/components/history/WorkChatRenameDialog.vue`
- `src/views/main/paiwork/components/aside/work-tree/dialog/WorkModal.vue`
- `src/components/OutlineButton.vue`

### 确认弹窗

384px 真实确认弹窗容器，原遮罩、边框、阴影与按钮。示例文案通过公开 props 传入；Cancel / Save 均直接用原组件。

- height: {"xs":"28px","sm":"30px","md":"32px","lg":"36px"}
- paddingX: {"xs":"11px","sm":"10px","md":"12px","lg":"14px"}
- radius: 8px; primary/text 6px
- border: 1px solid var(--pai-border); ghost/text none
- font: source 11px -> build 12px/20px
- gap: 3px
- ghost: transparent; var(--pai-text-muted); dark uses --pai-text-secondary; hover --pai-bg-hover-soft
- solid: background and border --pai-text; text --pai-background
- disabled: default opacity .6; ghost .5; solid border/bg --pai-border text --pai-text-disabled
- panel: max-width384px padding20px radius12px border1px --pai-border; background --pai-card
- overlay: fixed z4000 padding24px; --pai-dialog-overlay blur4px
- title: 14px weight600
- description: source13px ->14px; margin8px
- actions: gap8px margin-top16px; ghost+solid or danger-solid
- dark: panel #1c1c1c border #353539 title #f2f2f2

- `src/components/confirm-dialog/ConfirmDialog.vue`
- `src/components/OutlineButton.vue`

### Toast · 成功

线上紧凑 Toast，成功色仅用于原图标；没有添加整块绿色背景。可关闭。

- position: fixed top24px centered; z11000
- minHeight: 42px
- maxWidth: min(420px,86vw)
- padding: 9px 12px
- gap: 9px
- radius: 10px
- light: white bg, #e5e7eb border, #27272a text
- dark: #242424 bg, --pai-border border, #f2f2f2 text
- icons: {"success":"#52c41a","info":"#1890ff","error":"#f5222d"}
- close: 18×18px; icon11px; radius5px
- font: 12px weight500; build lineheight20px

- `src/components/toast/toast.vue`

### Toast · 信息

线上 info Toast 原组件与原图标。源码支持 success、info、error 三种。

- position: fixed top24px centered; z11000
- minHeight: 42px
- maxWidth: min(420px,86vw)
- padding: 9px 12px
- gap: 9px
- radius: 10px
- light: white bg, #e5e7eb border, #27272a text
- dark: #242424 bg, --pai-border border, #f2f2f2 text
- icons: {"success":"#52c41a","info":"#1890ff","error":"#f5222d"}
- close: 18×18px; icon11px; radius5px
- font: 12px weight500; build lineheight20px

- `src/components/toast/toast.vue`

### Toast · 错误

线上 error Toast 原组件。未添加源码不存在的 warning 变体。

- position: fixed top24px centered; z11000
- minHeight: 42px
- maxWidth: min(420px,86vw)
- padding: 9px 12px
- gap: 9px
- radius: 10px
- light: white bg, #e5e7eb border, #27272a text
- dark: #242424 bg, --pai-border border, #f2f2f2 text
- icons: {"success":"#52c41a","info":"#1890ff","error":"#f5222d"}
- close: 18×18px; icon11px; radius5px
- font: 12px weight500; build lineheight20px

- `src/components/toast/toast.vue`

### 空状态

真实 AlphaPai logo 浮雕动效与默认空状态文案，不添加虚线框或新建按钮。

- mark: 54×40px original logo; two-layer relief animation
- title: 14px weight600
- caption: source11px -> build12px; with title source13px ->14px
- spacing: 9px; title+caption8px
- maxWidth: 420px
- dark: source dark logo filter and text --pai-text-disabled

- `src/components/pai/NoData.vue`
- `src/assets/images/alphapai-logo.svg`

### 加载圆环

原 LoadingIcon，16 / 24 / 32px，主题轨道与前景色使用原变量。

- default: 16×16px border2px
- track: --pai-loading-track
- foreground: --pai-loading
- animation: rotation 1s linear infinite

- `src/components/status-view/loading-icon.vue`
- `src/styles/element/loading.scss`

### 机构头像与回退

原 40px 头像容器，展示有效名称的首字母回退与空容器；不请求外部头像。

- size: 40×40px
- radius: 8px
- light: rgb(241 242 244) bg rgb(34 34 34) text
- dark: #2a2a2a bg #f2f2f2 text
- font: 14px weight500
- image: object-fit cover; fallback first Unicode character

- `src/components/InstitutionAvatar.vue`

### 会议详情 Tabs

Insights / Speakers / Transcript 原页签组件，点击切换 active；保留原 1px 下划线。

- gap: 20px
- wrapperPadding: 0 24px
- tabPadding: 16px0 12px
- font: 14px weight500
- light: inactive #9ca3af active/hover #1f2937
- dark: inactive #a1a1aa active/hover #fff
- indicator: 1px bottom6px; active textcolor

- `src/views/main/meetings/components/detail/content/past/DetailTabs.vue`

### 会议指标表格

直接渲染 MetricsTable，数据为本地夹具；列标题、涨跌色、描边和字体均由原组件输出。

- tableFont: 12px
- header: source10px ->12px weight300 uppercase tracking.04em
- cellPadding: 8px12px
- divider: --pai-border;dark #2a2a2a
- rise: --pai-positive
- fall: --pai-destructive
- textLight: #1f2937 / #64748b
- textDark: #f2f2f2 / #a1a1aa

- `src/views/main/meetings/components/detail/content/past/insights/MetricsTable.vue`

### 股票概览 Widget 卡片

原 WidgetCard 只有描边和阴影，不额外铺底色；slot 内直接复用原区块和 Tag。

- font: 10px/18px weight600; suffix400; uppercase letter-spacing .5px
- radius: 8px
- padding: 0 4px
- light: {"blue":["#eaf0f7","var(--color-Font1-Primary, #1f2937)"],"gray":["#f4f5f6","#666"],"green":["#e0f5f0","var(--pai-positive)"],"red":["#f9e7e6","var(--pai-destructive)"]}
- dark: {"blue":["rgba(49,95,158,.4)","#f0f0f0"],"gray":["#262626","#f0f0f0"],"green":["#2a2a2a","var(--pai-positive)"],"red":["#2a2a2a","#e06e68"]}
- title: 14px weight600
- desc: 12px/19px ->20px;margin5px
- headMargin: 16px;compact12px
- divider: #e7e7ea;dark #2a2a2e
- paddingTop: 26px;compact20px;first none
- padding: 16px
- border: 1px --pai-border; dark #333
- radius: 8px
- shadow: --pai-shadow-sm
- background: none; inherits canvas

- `src/views/main/paiwork/components/stock-overview/components/WidgetCard.vue`
- `src/views/main/setting/components/SettingsSection.vue`
- `src/components/Tag.vue`

### 输入区引用栏

原 38px 引用栏、品牌圆形图标和关闭按钮；可关闭并恢复。



- `src/views/main/paiwork/components/work-chat/components/input/components/ComposerReferenceBar.vue`

### 已导入 Skill 卡片

真实 Skill 卡片与 24×14px 业务开关；展示有描述、无描述、开启和禁用状态，不触发后端。



- `src/views/main/paiwork/components/import-skill/ImportedSkillCard.vue`

### GitHub 导入表单

原表单、官方双色 GitHub logo、说明和校验；可输入触发原错误态，不发起导入请求。



- `src/views/main/paiwork/components/import-skill/GithubImportTab.vue`
- `src/views/main/paiwork/assets/brand/github/invertocat-black.svg`
- `src/views/main/paiwork/assets/brand/github/invertocat-white.svg`

### 上下文容量圆环

0%、50%、80%、100% 原组件状态。悬停显示实际 token 数量提示，不自绘进度条。

- button: 26×26px radius7px
- ring: 11px diameter 2px track
- used: --pai-text-muted
- unused: --pai-text-disabled
- tooltip: radius8px padding9px14px max-width280px; delay150ms; z10060

- `src/views/main/paiwork/components/work-chat/components/input/components/ContextTokenRing.vue`

### 会议业务状态

完整七种原会议状态：圆点与动态文字按组件原实现显示，与全局 Tag 分开。

- font: 12px
- gap: 6px
- dot: 6×6px
- statusColors: {"upcoming/canceled":"--pai-text-muted","bot_ready":"--pai-positive","transcripted":"--pai-primary; dark #ededed","recording_failed":"--pai-destructive"}
- loading: in_progress/resources_busy animated text shimmer, no dot

- `src/views/main/meetings/components/list/MeetingStatusLabel.vue`
- `src/views/main/meetings/config/status.js`

### 设置区块与分隔线

原 first / compact 区块、标题、说明、分隔线以及真实嵌套控件。

- trigger: 36px height; inline border0 padding0 7px; field border1px --pai-border padding0 11px
- radius: 8px
- panel: fixed z3200 padding4px radius8px; lightborder #dedee3 dark #353539; --pai-card
- option: min-height32px padding6px10px gap12px radius8px; 12px ->20px; selected weight600; hover --pai-bg-hover
- row: min-height64px padding11px0 gap14px
- iconBox: 36×36px radius8px
- title: source13px ->14px weight500
- description: source11px ->12px line20px
- switchOff: light #d8d8dc dark #3a3a3f
- switchOn: --theme-blue-100
- title: 14px weight600
- desc: 12px/19px ->20px;margin5px
- headMargin: 16px;compact12px
- divider: #e7e7ea;dark #2a2a2e
- paddingTop: 26px;compact20px;first none

- `src/views/main/setting/components/SettingsSection.vue`
- `src/views/main/setting/components/SettingsToggleRow.vue`
- `src/views/main/setting/components/SettingsInlineSelect.vue`

### 会议类型选择器

上传音频和录制会议共用的真实选择器；展示已选、placeholder 与禁用，点击可打开原面板。



- `src/views/main/meetings/components/recording/MeetingTypeSelect.vue`
- `src/styles/fields.scss`

### 引用内容业务 Tag

executive_attend / xcf / deep_research 原 Tag。该历史组件实际圆角 2px，照实保留，没有擅自改成全局 Tag。



- `src/views/main/paiwork/components/reference/tag-item.vue`

### Drive 同步目录树

真实递归目录行与原批量选择逻辑，包含展开、收起、选中和半选。数据仅为本地树，不连接云盘。



- `src/views/main/paiwork/components/aside/drive/DriveSyncTreeNode.vue`
- `src/views/main/paiwork/utils/workbench/treeBatchSelection.js`

### 工作树 / 插件操作菜单

原更多操作菜单；点击或悬停省略号可展开 Rename / Duplicate / Delete。菜单使用原浮层定位、文字和危险项颜色。



- `src/views/main/paiwork/components/aside/skills-tree/PluginsMoreMenu.vue`

### 打开文档导航菜单

原 All 文档导航菜单；点击或悬停 All 展开，支持搜索、选中、关闭单个和全部文档。列表使用本地示例数据。



- `src/views/main/paiwork/components/work-editor/component/TabFilterMenu.vue`

### 列表展开 / 收起

线上列表使用的 Show more / Show less 原控件。该源码未找到通用数字分页组件，不替换为自拟分页设计。



- `src/views/main/paiwork/components/aside/skills-tree/PluginsShowMore.vue`

### Skill 导入进度浮条

真实导入进行中浮条，展示原加载图标、2 / 5 进度计数及展开入口。保留原组件布局，不伪造额外进度条。

- default: 16×16px border2px
- track: --pai-loading-track
- foreground: --pai-loading
- animation: rotation 1s linear infinite

- `src/views/main/paiwork/components/import-skill/ImportSkillFloatingBar.vue`
- `src/components/status-view/loading-icon.vue`

### 上下文容量警告

原业务警告横幅与原文案，80% 用量、本地关闭；不与原 Toast 类型混用。



- `src/views/main/paiwork/components/work-chat/components/input/components/TokensTipsBanner.vue`

### 真实日期范围与快捷选项

原日期范围面板、日历、快捷日期和 Reset / Apply。初始范围为本地夹具；保留原时区与默认设置逻辑，偏好接口由展示宿主禁用。



- `src/views/main/paiwork/components/widgets/date-filter/DoubleDateRangePanelWithOptions.vue`
- `src/views/main/paiwork/components/widgets/date-filter/PaiDateRangeCalendar.vue`

### 真实 Skill 上传区域 · 只读展示

原上传拖放区、文件图形、格式说明与说明区。仅展示：外层捕获阻止选择、拖入、键盘和变更事件；宿主同时禁用业务请求，不上传文件。



- `src/views/main/paiwork/components/import-skill/UploadTab.vue`
- `src/views/main/paiwork/components/import-skill/UploadFileTypeIcons.vue`

### 真实导入进度条 · 静态展示

原 ParseProgressView 与原 8px 进度条。使用源码支持的 enableSyncPoll=false 静态模式；40% 为本地展示夹具，不发起轮询或导入。



- `src/views/main/paiwork/components/import-skill/ParseProgressView.vue`

## 基础说明

### 来源与完整性

PaiWork 前端源码基线 / develop / ca09e0f0c812f0a4ae8dd60a50e298fdc3f11674。509 条为声明与基础属性记录，包含局部作用域；不是 509 个全局 Token。保留源码名称，null 表示该侧没有可确认的声明或引用未定义。

依据：src/styles/theme.scss; src/styles/typography.scss; src/views/main/paiwork/styles/themes/default/variables/_color.scss

### 同名主题映射

$font-b-1 至 $font-b-6 在两种主题下保留原名，依次引用 --pai-text、secondary、muted、faint、border-strong、disabled。$font-b-5 当前也用于描边与滚动条，不能另行定义为纯文字级别。

依据：src/views/main/paiwork/styles/themes/default/variables/_color.scss:100; vite.config.js:344

### 全局字体与真实样例

body、Element Plus 和表单控件使用 Manrope Variable。展示 Aa Bb 0123456789 · 产品设计规范的 400 / 500 / 600 / 700 实际字样。Poppins 已加载且声明 --app-font-display，但当前 src 中没有组件引用该变量，不能标为通用标题字体。

依据：src/main.js:22; src/styles/main.scss:11; src/styles/main.scss:29; src/styles/main.scss:41; src/styles/typography.scss:4; src/layout/MainLayout.vue:50

### 正文与代码字体

在线文档和 Skill 正文另有 PingFang SC / system-ui / 楷体等局部字体栈；partly 文档使用 KaiTi_Custom 起始的字体栈。会议认证页从 Inter 开始，代码块使用系统等宽字体。应各自渲染样例，不能覆盖为全局 UI 字体。

依据：src/views/main/paiwork/components/work-editor/document/index.vue:2292; src/views/main/paiwork/components/work-editor/document/index.vue:2308; src/views/main/paiwork/components/plugins/styles/skill-prose.scss:6; src/views/home/meeting-certification/pages/index.vue:501; src/styles/code-highlight.scss:24

### 生产字号转换

PostCSS 将显式 Tag 的小于 13px 值转为 10/18；其他小于 13px 转为 12/20，13px 转为 14/22，14px 以上向上取整且行高为字号+8px。data-ui-action 强制 12/20。再叠加用户偏好的 0–4px 差值；var()/calc() 与排除子树不作同样转换。必须展示编译后结果。

依据：postcss.config.js:1; scripts/ui-font-scale.mjs:47; scripts/ui-font-scale.mjs:132; src/styles/typography.scss:67; src/styles/typography.scss:80; src/utils/uiFontSize.js:12

### 圆角按真实组件区分

当前共享 dialog/message-box 为 12px，dropdown/popover 为 8px，glass tooltip 为 12px，checkbox 为 4px，ms-tag 为 3px。认证页局部控件为 10px，会议认证页为 12px / 9px。不存在所有组件统一 8px 的全局规则。

依据：src/styles/element/dialog.scss:4; src/styles/element/dropdown.scss:9; src/styles/element/popover.scss:12; src/styles/pai-glass-tooltip.scss:5; src/styles/element/checkbox.scss:22; src/styles/typography.scss:43; src/views/home/auth/auth-theme.scss:35; src/views/home/meeting-certification/pages/index.vue:552

### 真实覆盖优先级

主题以 html.light-root / html:not(.dark) 和 html.dark 切换，Element Plus bridge 最后导入，syncHtmlThemeClass 还会写关键 inline 变量。深色 --el-overlay-color-lighter 最终为 rgb(0 0 0 / 0.5)，覆盖样式表中的 0.3。认证页与组件局部变量须保留各自选择器。

依据：src/main.js:30; src/styles/element-theme-bridge.scss:1; src/utils/theme.js:5; src/utils/theme.js:18; src/utils/theme.js:53; src/store/theme.js:4

## 全部基础记录

| 名称 | 浅色 | 深色 | 作用域 / 依据 |
|---|---|---|---|
| --theme-blue-10 | #eaf0f7 | #eaf0f7 | 全局；浅色声明 #eaf0f7；深色声明 #eaf0f7 `src/styles/theme.scss:8` |
| --theme-blue-20 | #d6e1ef | #d6e1ef | 全局；浅色声明 #d6e1ef；深色声明 #d6e1ef `src/styles/theme.scss:9` |
| --theme-blue-30 | #c1d2e7 | #c1d2e7 | 全局；浅色声明 #c1d2e7；深色声明 #c1d2e7 `src/styles/theme.scss:10` |
| --theme-blue-40 | #adc2df | #adc2df | 全局；浅色声明 #adc2df；深色声明 #adc2df `src/styles/theme.scss:11` |
| --theme-blue-50 | #98b3d7 | #98b3d7 | 全局；浅色声明 #98b3d7；深色声明 #98b3d7 `src/styles/theme.scss:12` |
| --theme-blue-60 | #84a4cf | #84a4cf | 全局；浅色声明 #84a4cf；深色声明 #84a4cf `src/styles/theme.scss:13` |
| --theme-blue-70 | #6f94c7 | #6f94c7 | 全局；浅色声明 #6f94c7；深色声明 #6f94c7 `src/styles/theme.scss:14` |
| --theme-blue-80 | #5b85bf | #5b85bf | 全局；浅色声明 #5b85bf；深色声明 #5b85bf `src/styles/theme.scss:15` |
| --theme-blue-90 | #4675b6 | #4675b6 | 全局；浅色声明 #4675b6；深色声明 #4675b6 `src/styles/theme.scss:16` |
| --theme-blue-100 | #315f9e | #406495 | 全局；浅色声明 #315f9e；深色声明 #406495 `src/styles/theme.scss:17`; `src/styles/theme.scss:213` |
| --theme-blue-content-dark | #84a4cf | #84a4cf | 全局；浅色声明 #84a4cf；深色声明 #84a4cf `src/styles/theme.scss:20` |
| --pai-ms-link | #315f9e | #406495 | 全局；浅色声明 var(--theme-blue-100)；深色声明 var(--theme-blue-100) `src/styles/theme.scss:22` |
| --avatar-default-bg | #55739f | #55739f | 全局；浅色声明 #55739f；深色声明 #55739f `src/styles/theme.scss:24` |
| --pai-overlay | rgb(0 0 0 / 0.3) | rgb(0 0 0 / 0.3) | 全局；浅色声明 rgb(0 0 0 / 0.3)；深色声明 rgb(0 0 0 / 0.3) `src/styles/theme.scss:26` |
| --pai-overlay-blur | 4px | 4px | 全局；浅色声明 4px；深色声明 4px `src/styles/theme.scss:27` |
| --pai-positive | #00a884 | #00a884 | 全局；浅色声明 #00a884；深色声明 #00a884 `src/styles/theme.scss:29` |
| --pai-negative | #bf3b36 | #bf3b36 | 全局；浅色声明 #bf3b36；深色声明 #bf3b36 `src/styles/theme.scss:30` |
| --pai-loading | #71717a | #71717a | 全局；浅色声明 #71717a；深色声明 #71717a `src/styles/theme.scss:32` |
| --pai-loading-track | #e4e4e7 | #333333 | 全局；浅色声明 #e4e4e7；深色声明 #333333 `src/styles/theme.scss:33`; `src/styles/theme.scss:339` |
| --pai-checkbox-radius | 4px | 4px | 全局；浅色声明 4px；深色声明 4px `src/styles/theme.scss:35` |
| --pai-search-mark-bg | #fff3bf | #fff3bf | 全局；浅色声明 #fff3bf；深色声明 #fff3bf `src/styles/theme.scss:37` |
| --pai-search-mark-text | #1f2937 | #1f2937 | 全局；浅色声明 #1f2937；深色声明 #1f2937 `src/styles/theme.scss:38` |
| --pai-search-mark-active-bg | #ffd60a | #ffd60a | 全局；浅色声明 #ffd60a；深色声明 #ffd60a `src/styles/theme.scss:39` |
| --primary | 215 53% 41% | 215 40% 42% | 全局；浅色声明 215 53% 41%；深色声明 215 40% 42% `src/styles/theme.scss:44`; `src/styles/theme.scss:215` |
| --primary-foreground | 0 0% 100% | 0 0% 100% | 全局；浅色声明 0 0% 100%；深色声明 0 0% 100% `src/styles/theme.scss:45`; `src/styles/theme.scss:216` |
| --pai-primary | #315f9e | #406495 | 全局；浅色声明 var(--theme-blue-100)；深色声明 var(--theme-blue-100) `src/styles/theme.scss:46`; `src/styles/theme.scss:217` |
| --pai-primary-foreground | #ffffff | #ffffff | 全局；浅色声明 #ffffff；深色声明 #ffffff `src/styles/theme.scss:48`; `src/styles/theme.scss:218` |
| --pai-primary-light | #4a7bc4 | #4675b6 | 全局；浅色声明 #4a7bc4；深色声明 var(--theme-blue-90) `src/styles/theme.scss:49`; `src/styles/theme.scss:220` |
| --pai-navy | #002a54 | #f2f2f2 | 全局；浅色声明 #002a54；深色声明 #f2f2f2 `src/styles/theme.scss:50`; `src/styles/theme.scss:221` |
| --pai-accent-soft | #eaf0f7 | rgb(64 100 149 / 0.2) | 全局；浅色声明 var(--theme-blue-10)；深色声明 rgb(64 100 149 / 0.2) `src/styles/theme.scss:55`; `src/styles/theme.scss:227` |
| --pai-accent-soft-hover | #d6e1ef | rgb(64 100 149 / 0.3) | 全局；浅色声明 var(--theme-blue-20)；深色声明 rgb(64 100 149 / 0.3) `src/styles/theme.scss:56`; `src/styles/theme.scss:228` |
| --pai-accent-text | #315f9e | #84a4cf | 全局；浅色声明 var(--theme-blue-100)；深色声明 var(--theme-blue-content-dark) `src/styles/theme.scss:57`; `src/styles/theme.scss:229` |
| --pai-accent-text-hover | #4a7bc4 | #98b3d7 | 全局；浅色声明 var(--pai-primary-light)；深色声明 var(--theme-blue-50) `src/styles/theme.scss:58`; `src/styles/theme.scss:230` |
| --pai-accent-border | #315f9e | #5b85bf | 全局；浅色声明 var(--theme-blue-100)；深色声明 var(--theme-blue-80) `src/styles/theme.scss:59`; `src/styles/theme.scss:231` |
| --pai-selection | #eaf0f7 | #84a4cf | 全局；浅色声明 var(--theme-blue-10)；深色声明 var(--theme-blue-content-dark) `src/styles/theme.scss:60`; `src/styles/theme.scss:232` |
| --pai-text-strong | #0b1830 | #f2f2f2 | 全局；浅色声明 #0b1830；深色声明 #f2f2f2 `src/styles/theme.scss:63`; `src/styles/theme.scss:234` |
| --pai-text | #222222 | #f2f2f2 | 全局；浅色声明 #222222；深色声明 #f2f2f2 `src/styles/theme.scss:64`; `src/styles/theme.scss:235` |
| --pai-text-secondary | #3f3f46 | #d4d4d8 | 全局；浅色声明 #3f3f46；深色声明 #d4d4d8 `src/styles/theme.scss:65`; `src/styles/theme.scss:236` |
| --pai-text-muted | #666666 | #a1a1aa | 全局；浅色声明 #666666；深色声明 #a1a1aa `src/styles/theme.scss:66`; `src/styles/theme.scss:237` |
| --pai-text-faint | #8c8c8c | #8c8c8c | 全局；浅色声明 #8c8c8c；深色声明 #8c8c8c `src/styles/theme.scss:67`; `src/styles/theme.scss:238` |
| --pai-text-read | #969696 | #737373 | 全局；浅色声明 #969696；深色声明 #737373 `src/styles/theme.scss:68`; `src/styles/theme.scss:239` |
| --pai-text-disabled | #a5a8af | #8c8c8c | 全局；浅色声明 #a5a8af；深色声明 #8c8c8c `src/styles/theme.scss:69`; `src/styles/theme.scss:242` |
| --pai-text-rail | #666666 | #a1a1aa | 全局；浅色声明 #666666；深色声明 #a1a1aa `src/styles/theme.scss:71`; `src/styles/theme.scss:243` |
| --pai-border | #eaeaec | #3f3f46 | 全局；浅色声明 #eaeaec；深色声明 #3f3f46 `src/styles/theme.scss:74`; `src/styles/theme.scss:247` |
| --pai-border-soft | #eaeaec | #3f3f46 | 全局；浅色声明 #eaeaec；深色声明 #3f3f46 `src/styles/theme.scss:75`; `src/styles/theme.scss:248` |
| --pai-border-muted | #e5e5e5 | #3f3f46 | 全局；浅色声明 #e5e5e5；深色声明 #3f3f46 `src/styles/theme.scss:76`; `src/styles/theme.scss:249` |
| --pai-border-strong | #dddfe1 | #52525b | 全局；浅色声明 #dddfe1；深色声明 #52525b `src/styles/theme.scss:77`; `src/styles/theme.scss:251` |
| --pai-border-nested | #eaeaec | #2a2a2a | 全局；浅色声明 #eaeaec；深色声明 #2a2a2a `src/styles/theme.scss:79`; `src/styles/theme.scss:253` |
| --control-border | #e4e4e7 | #333333 | 全局；浅色声明 #e4e4e7；深色声明 #333333 `src/styles/theme.scss:84`; `src/styles/theme.scss:255` |
| --control-border-hover | #c7c7cc | #52525b | 全局；浅色声明 #c7c7cc；深色声明 #52525b `src/styles/theme.scss:85`; `src/styles/theme.scss:256` |
| --control-border-selected | #71717a | #71717a | 全局；浅色声明 #71717a；深色声明 #71717a `src/styles/theme.scss:86`; `src/styles/theme.scss:257` |
| --control-selected-bg | #f7f7f8 | #242424 | 全局；浅色声明 #f7f7f8；深色声明 #242424 `src/styles/theme.scss:87`; `src/styles/theme.scss:258` |
| --pai-checkbox-checked-bg | #1c1c1e | #f2f2f2 | 全局；浅色声明 #1c1c1e；深色声明 #f2f2f2 `src/styles/theme.scss:90`; `src/styles/theme.scss:259` |
| --pai-checkbox-checked-icon | #ffffff | #1c1c1e | 全局；浅色声明 #ffffff；深色声明 #1c1c1e `src/styles/theme.scss:91`; `src/styles/theme.scss:260` |
| --pai-shell | #fbfbfc | #1c1c1c | 全局；浅色声明 #fbfbfc；深色声明 #1c1c1c `src/styles/theme.scss:95`; `src/styles/theme.scss:265` |
| --pai-bg | #fbfbfc | #1c1c1c | 全局；浅色声明 var(--pai-shell)；深色声明 var(--pai-shell) `src/styles/theme.scss:96`; `src/styles/theme.scss:266` |
| --pai-background | #ffffff | #111111 | 全局；浅色声明 #ffffff；深色声明 #111111 `src/styles/theme.scss:98`; `src/styles/theme.scss:268` |
| --pai-card | #ffffff | #1c1c1c | 全局；浅色声明 #ffffff；深色声明 #1c1c1c `src/styles/theme.scss:99`; `src/styles/theme.scss:269` |
| --pai-bg-nested | #f7f7f8 | #161616 | 全局；浅色声明 #f7f7f8；深色声明 #161616 `src/styles/theme.scss:101`; `src/styles/theme.scss:270` |
| --pai-composer | #ffffff | #161616 | 全局；浅色声明 var(--pai-card)；深色声明 var(--pai-bg-nested) `src/styles/theme.scss:103`; `src/styles/theme.scss:273` |
| --pai-composer-tray | #f7f7f8 | #1c1c1c | 全局；浅色声明 var(--pai-bg-nested)；深色声明 var(--pai-card) `src/styles/theme.scss:104`; `src/styles/theme.scss:274` |
| --pai-composer-tray-border | #eaeaec | #333333 | 全局；浅色声明 var(--pai-border)；深色声明 #333333 `src/styles/theme.scss:105`; `src/styles/theme.scss:275` |
| --pai-bg-secondary | #f4f5f6 | #262626 | 全局；浅色声明 #f4f5f6；深色声明 #262626 `src/styles/theme.scss:106`; `src/styles/theme.scss:276` |
| --pai-bg-hover | #ececef | #2a2a2a | 全局；浅色声明 #ececef；深色声明 #2a2a2a `src/styles/theme.scss:108`; `src/styles/theme.scss:277` |
| --pai-bg-hover-soft | rgb(236 236 239 / 0.6) | rgb(42 42 42 / 0.6) | 全局；浅色声明 rgb(236 236 239 / 0.6)；深色声明 rgb(42 42 42 / 0.6) `src/styles/theme.scss:110`; `src/styles/theme.scss:279` |
| --pai-list-hover | #f4f4f5 | #2a2a2a | 全局；浅色声明 #f4f4f5；深色声明 #2a2a2a `src/styles/theme.scss:112`; `src/styles/theme.scss:281` |
| --pai-list-active | #e4e4e7 | #333333 | 全局；浅色声明 #e4e4e7；深色声明 #333333 `src/styles/theme.scss:113`; `src/styles/theme.scss:282` |
| --pai-bg-active | #f7f7f8 | #1e1e1e | 全局；浅色声明 #f7f7f8；深色声明 #1e1e1e `src/styles/theme.scss:115`; `src/styles/theme.scss:284` |
| --pai-accent | #f1f2f4 | #2e2e2e | 全局；浅色声明 #f1f2f4；深色声明 #2e2e2e `src/styles/theme.scss:117`; `src/styles/theme.scss:286` |
| --pai-bg-muted | #f4f5f6 | #262626 | 全局；浅色声明 var(--pai-bg-secondary)；深色声明 var(--pai-bg-secondary) `src/styles/theme.scss:118`; `src/styles/theme.scss:287` |
| --pai-input | #e8eef7 | #3f3f46 | 全局；浅色声明 #e8eef7；深色声明 #3f3f46 `src/styles/theme.scss:120`; `src/styles/theme.scss:289` |
| --pai-meeting-selection-rail | #98b3d7 | #84a4cf | 全局；浅色声明 var(--theme-blue-50)；深色声明 var(--theme-blue-60) `src/styles/theme.scss:122`; `src/styles/theme.scss:291` |
| --pai-meeting-selected | transparent | transparent | 全局；浅色声明 transparent；深色声明 transparent `src/styles/theme.scss:124`; `src/styles/theme.scss:292` |
| --pai-destructive | #bf3b36 | #bf3b36 | 全局；浅色声明 #bf3b36；深色声明 #bf3b36 `src/styles/theme.scss:126`; `src/styles/theme.scss:294` |
| --pai-destructive-foreground | #ffffff | #ffffff | 全局；浅色声明 #ffffff；深色声明 #ffffff `src/styles/theme.scss:127`; `src/styles/theme.scss:295` |
| --pai-destructive-soft | #fff1f0 | #3a1e1c | 全局；浅色声明 #fff1f0；深色声明 #3a1e1c `src/styles/theme.scss:128`; `src/styles/theme.scss:297` |
| --pai-positive-soft | #cfe8da | #1f3a2c | 全局；浅色声明 #cfe8da；深色声明 #1f3a2c `src/styles/theme.scss:130`; `src/styles/theme.scss:298` |
| --pai-negative-soft | #f1d6d3 | #3a201e | 全局；浅色声明 #f1d6d3；深色声明 #3a201e `src/styles/theme.scss:131`; `src/styles/theme.scss:299` |
| --pai-success | #15be53 | #15be53 | 全局；浅色声明 #15be53；深色声明 #15be53 `src/styles/theme.scss:132`; `src/styles/theme.scss:300` |
| --pai-warning | #f67c2a | #f6a42a | 全局；浅色声明 #f67c2a；深色声明 #f6a42a `src/styles/theme.scss:133`; `src/styles/theme.scss:301` |
| --pai-warning-soft | #fff7f0 | #33240f | 全局；浅色声明 #fff7f0；深色声明 #33240f `src/styles/theme.scss:134`; `src/styles/theme.scss:302` |
| --pai-tab-active | #1f2937 | #f2f2f2 | 全局；浅色声明 #1f2937；深色声明 #f2f2f2 `src/styles/theme.scss:136`; `src/styles/theme.scss:305` |
| --pai-tab-inactive | #a1a1aa | #8c8c8c | 全局；浅色声明 #a1a1aa；深色声明 #8c8c8c `src/styles/theme.scss:137`; `src/styles/theme.scss:306` |
| --pai-tab-underline | #1f2937 | #f2f2f2 | 全局；浅色声明 #1f2937；深色声明 #f2f2f2 `src/styles/theme.scss:138`; `src/styles/theme.scss:307` |
| --pai-ring | #c6c6c9 | #6b6b6b | 全局；浅色声明 #c6c6c9；深色声明 #6b6b6b `src/styles/theme.scss:140`; `src/styles/theme.scss:309` |
| --pai-find-bg | #f9d77e | #fff3bf | 全局；浅色声明 #f9d77e；深色声明 var(--pai-search-mark-bg) `src/styles/theme.scss:142`; `src/styles/theme.scss:311` |
| --pai-find-text | inherit | #1f2937 | 全局；浅色声明 inherit；深色声明 var(--pai-search-mark-text) `src/styles/theme.scss:143`; `src/styles/theme.scss:312` |
| --pai-find-active-bg | #f2b84b | #ffd60a | 全局；浅色声明 #f2b84b；深色声明 var(--pai-search-mark-active-bg) `src/styles/theme.scss:144`; `src/styles/theme.scss:313` |
| --pai-find-active-ring | #315f9e | transparent | 全局；浅色声明 var(--theme-blue-100)；深色声明 transparent `src/styles/theme.scss:145`; `src/styles/theme.scss:314` |
| --pai-scrollbar-thumb | #e2e8f0 | #52525b | 全局；浅色声明 #e2e8f0；深色声明 #52525b `src/styles/theme.scss:147`; `src/styles/theme.scss:316` |
| --pai-scrollbar-thumb-hover | #cbd5e1 | #71717a | 全局；浅色声明 #cbd5e1；深色声明 #71717a `src/styles/theme.scss:148`; `src/styles/theme.scss:317` |
| --pai-scrollbar-track | transparent | transparent | 全局；浅色声明 transparent；深色声明 transparent `src/styles/theme.scss:149`; `src/styles/theme.scss:318` |
| --pai-table-frame | #e4e4e7 | #333333 | 全局；浅色声明 #e4e4e7；深色声明 #333333 `src/styles/theme.scss:151`; `src/styles/theme.scss:320` |
| --pai-table-stroke | #ededf0 | #2a2a2a | 全局；浅色声明 #ededf0；深色声明 #2a2a2a `src/styles/theme.scss:152`; `src/styles/theme.scss:321` |
| --pai-table-shell-bg | #ffffff | #161616 | 全局；浅色声明 #ffffff；深色声明 #161616 `src/styles/theme.scss:153`; `src/styles/theme.scss:322` |
| --pai-shadow-sm | 0 1px 2px rgb(0 0 0 / 0.04) | 0 1px 2px rgb(0 0 0 / 0.3) | 全局；浅色声明 0 1px 2px rgb(0 0 0 / 0.04)；深色声明 0 1px 2px rgb(0 0 0 / 0.3) `src/styles/theme.scss:155`; `src/styles/theme.scss:324` |
| --pai-shadow-md | 0 1px 3px rgb(0 0 0 / 0.03), 0 8px 24px rgb(0 0 0 / 0.06) | 0 4px 16px rgb(0 0 0 / 0.35) | 全局；浅色声明 0 1px 3px rgb(0 0 0 / 0.03), 0 8px 24px rgb(0 0 0 / 0.06)；深色声明 0 4px 16px rgb(0 0 0 / 0.35) `src/styles/theme.scss:156`; `src/styles/theme.scss:325` |
| --pai-shadow-lg | 0 2px 6px rgb(0 0 0 / 0.03), 0 16px 40px rgb(0 0 0 / 0.08) | 0 8px 32px rgb(0 0 0 / 0.45) | 全局；浅色声明 0 2px 6px rgb(0 0 0 / 0.03), 0 16px 40px rgb(0 0 0 / 0.08)；深色声明 0 8px 32px rgb(0 0 0 / 0.45) `src/styles/theme.scss:157`; `src/styles/theme.scss:326` |
| --pai-shadow-popover | 0 8px 24px rgb(15 23 42 / 0.14) | 0 10px 28px rgb(0 0 0 / 0.38) | 全局；浅色声明 0 8px 24px rgb(15 23 42 / 0.14)；深色声明 0 10px 28px rgb(0 0 0 / 0.38) `src/styles/theme.scss:158`; `src/styles/theme.scss:327` |
| --pai-tooltip-bg | linear-gradient(135deg, rgb(255 255 255 / 0.48), rgb(255 255 255 / 0.24)) | rgb(42 42 42 / 0.95) | 全局；浅色声明 linear-gradient(135deg, rgb(255 255 255 / 0.48), rgb(255 255 255 / 0.24))；深色声明 rgb(42 42 42 / 0.95) `src/styles/theme.scss:161`; `src/styles/theme.scss:329` |
| --pai-tooltip-bg-solid | #ffffff | #1c1c1c | 全局；浅色声明 #ffffff；深色声明 var(--pai-card) `src/styles/theme.scss:162`; `src/styles/theme.scss:330` |
| --pai-tooltip-border | rgb(255 255 255 / 0.6) | rgb(255 255 255 / 0.1) | 全局；浅色声明 rgb(255 255 255 / 0.6)；深色声明 rgb(255 255 255 / 0.1) `src/styles/theme.scss:163`; `src/styles/theme.scss:331` |
| --pai-tooltip-text | #172033 | #ffffff | 全局；浅色声明 #172033；深色声明 #ffffff `src/styles/theme.scss:164`; `src/styles/theme.scss:332` |
| --pai-tooltip-text-muted | #64748b | #a1a1aa | 全局；浅色声明 #64748b；深色声明 #a1a1aa `src/styles/theme.scss:165`; `src/styles/theme.scss:333` |
| --pai-tooltip-blur | blur(28px) saturate(200%) | blur(28px) | 全局；浅色声明 blur(28px) saturate(200%)；深色声明 blur(28px) `src/styles/theme.scss:166`; `src/styles/theme.scss:334` |
| --pai-tooltip-shadow | inset 0 1px 0 rgb(255 255 255 / 0.72), 0 16px 42px rgb(15 23 42 / 0.14) | 0 10px 28px rgb(0 0 0 / 0.38) | 全局；浅色声明 inset 0 1px 0 rgb(255 255 255 / 0.72), 0 16px 42px rgb(15 23 42 / 0.14)；深色声明 0 10px 28px rgb(0 0 0 / 0.38) `src/styles/theme.scss:167`; `src/styles/theme.scss:335` |
| --pai-dialog-overlay | rgb(0 0 0 / 0.3) | rgb(0 0 0 / 0.3) | 全局；浅色声明 var(--pai-overlay)；深色声明 rgb(0 0 0 / 0.3) `src/styles/theme.scss:169`; `src/styles/theme.scss:337` |
| --text-primary | #1f2329 | #f5f6f7 | 全局；浅色声明 #1f2329；深色声明 #f5f6f7 `src/styles/theme.scss:172`; `src/styles/theme.scss:342` |
| --text-gray | #646a73 | #bbbfc4 | 全局；浅色声明 #646a73；深色声明 #bbbfc4 `src/styles/theme.scss:173`; `src/styles/theme.scss:343` |
| --text-red | #c9352b | #ff7b75 | 全局；浅色声明 #c9352b；深色声明 #ff7b75 `src/styles/theme.scss:174`; `src/styles/theme.scss:344` |
| --text-orange | #a64b00 | #ffab66 | 全局；浅色声明 #a64b00；深色声明 #ffab66 `src/styles/theme.scss:175`; `src/styles/theme.scss:345` |
| --text-yellow | #805a00 | #f5c451 | 全局；浅色声明 #805a00；深色声明 #f5c451 `src/styles/theme.scss:176`; `src/styles/theme.scss:346` |
| --text-green | #237b1b | #75d66a | 全局；浅色声明 #237b1b；深色声明 #75d66a `src/styles/theme.scss:177`; `src/styles/theme.scss:347` |
| --text-blue | #245bdb | #82a7fc | 全局；浅色声明 #245bdb；深色声明 #82a7fc `src/styles/theme.scss:178`; `src/styles/theme.scss:348` |
| --text-purple | #6425d0 | #c6a5fc | 全局；浅色声明 #6425d0；深色声明 #c6a5fc `src/styles/theme.scss:179`; `src/styles/theme.scss:349` |
| --editor-bg-gray-light | #f5f6f7 | #262626 | 全局；浅色声明 #f5f6f7；深色声明 #262626 `src/styles/theme.scss:180`; `src/styles/theme.scss:350` |
| --editor-bg-red-light | #fde2e2 | #3b2020 | 全局；浅色声明 #fde2e2；深色声明 #3b2020 `src/styles/theme.scss:181`; `src/styles/theme.scss:351` |
| --editor-bg-orange-light | #ffead5 | #3a2a1b | 全局；浅色声明 #ffead5；深色声明 #3a2a1b `src/styles/theme.scss:182`; `src/styles/theme.scss:352` |
| --editor-bg-yellow-light | #fff5cc | #352f18 | 全局；浅色声明 #fff5cc；深色声明 #352f18 `src/styles/theme.scss:183`; `src/styles/theme.scss:353` |
| --editor-bg-green-light | #ddf7e4 | #1f3522 | 全局；浅色声明 #ddf7e4；深色声明 #1f3522 `src/styles/theme.scss:184`; `src/styles/theme.scss:354` |
| --editor-bg-blue-light | #e1eaff | #1f2d46 | 全局；浅色声明 #e1eaff；深色声明 #1f2d46 `src/styles/theme.scss:185`; `src/styles/theme.scss:355` |
| --editor-bg-purple-light | #ece2fe | #302241 | 全局；浅色声明 #ece2fe；深色声明 #302241 `src/styles/theme.scss:186`; `src/styles/theme.scss:356` |
| --editor-bg-gray | #dee0e3 | #333333 | 全局；浅色声明 #dee0e3；深色声明 #333333 `src/styles/theme.scss:187`; `src/styles/theme.scss:357` |
| --editor-bg-gray-strong | #bbbfc4 | #52525b | 全局；浅色声明 #bbbfc4；深色声明 #52525b `src/styles/theme.scss:188`; `src/styles/theme.scss:358` |
| --editor-bg-red | #f54a45 | #7a2e2b | 全局；浅色声明 #f54a45；深色声明 #7a2e2b `src/styles/theme.scss:189`; `src/styles/theme.scss:359` |
| --editor-bg-orange | #ff8800 | #7a4a14 | 全局；浅色声明 #ff8800；深色声明 #7a4a14 `src/styles/theme.scss:190`; `src/styles/theme.scss:360` |
| --editor-bg-yellow | #ffc60a | #6b5a16 | 全局；浅色声明 #ffc60a；深色声明 #6b5a16 `src/styles/theme.scss:191`; `src/styles/theme.scss:361` |
| --editor-bg-green | #34c724 | #2e6330 | 全局；浅色声明 #34c724；深色声明 #2e6330 `src/styles/theme.scss:192`; `src/styles/theme.scss:362` |
| --editor-bg-blue | #3370ff | #294c7a | 全局；浅色声明 #3370ff；深色声明 #294c7a `src/styles/theme.scss:193`; `src/styles/theme.scss:363` |
| --editor-bg-purple | #7f3bf5 | #55358a | 全局；浅色声明 #7f3bf5；深色声明 #55358a `src/styles/theme.scss:194`; `src/styles/theme.scss:364` |
| --el-color-primary | #315f9e | #406495 | 全局；浅色声明 var(--pai-primary)；深色声明 #406495；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:196`; `src/styles/theme.scss:370`; `src/styles/element-theme-bridge.scss:22`; `src/utils/theme.js:14` |
| --el-color-primary-foreground | #ffffff | #ffffff | 全局；浅色声明 var(--pai-primary-foreground)；深色声明 var(--pai-primary-foreground) `src/styles/theme.scss:197`; `src/styles/theme.scss:371`; `src/styles/element-theme-bridge.scss:23` |
| --el-color-primary-light-3 | #5d7eb4 | #4675b6 | 全局；浅色声明 #5d7eb4；深色声明 var(--theme-blue-90) `src/styles/theme.scss:198`; `src/styles/theme.scss:374`; `src/styles/element-theme-bridge.scss:24` |
| --el-border-color | #eaeaec | #3f3f46 | 全局；浅色声明 var(--pai-border)；深色声明 #3f3f46；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:199`; `src/styles/theme.scss:405`; `src/styles/element-theme-bridge.scss:55`; `src/utils/theme.js:13` |
| --el-input-focus-border-color | #c6c6c9 | #6b6b6b | 全局；浅色声明 var(--pai-ring)；深色声明 var(--pai-ring) `src/styles/theme.scss:200`; `src/styles/theme.scss:384`; `src/styles/element-theme-bridge.scss:34` |
| --el-overlay-color | rgb(0 0 0 / 0.5) | rgb(0 0 0 / 0.55) | 全局；浅色声明 rgb(0 0 0 / 0.5)；深色声明 rgb(0 0 0 / 0.55)；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:202`; `src/styles/theme.scss:413`; `src/styles/element-theme-bridge.scss:62`; `src/utils/theme.js:16` |
| --el-overlay-color-light | rgb(0 0 0 / 0.4) | rgb(0 0 0 / 0.45) | 全局；浅色声明 rgb(0 0 0 / 0.4)；深色声明 rgb(0 0 0 / 0.45)；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:203`; `src/styles/theme.scss:414`; `src/styles/element-theme-bridge.scss:63`; `src/utils/theme.js:17` |
| --el-overlay-color-lighter | rgb(0 0 0 / 0.3) | rgb(0 0 0 / 0.5) | 全局；浅色声明 var(--pai-dialog-overlay)；深色声明 rgb(0 0 0 / 0.5)；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:204`; `src/styles/theme.scss:415`; `src/styles/element-theme-bridge.scss:64`; `src/utils/theme.js:18` |
| --el-mask-color | rgb(255 255 255 / 0.72) | rgb(14 14 14 / 0.45) | 全局；浅色声明 rgb(255 255 255 / 0.72)；深色声明 rgb(14 14 14 / 0.45)；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:206`; `src/styles/theme.scss:411`; `src/styles/element-theme-bridge.scss:60`; `src/utils/theme.js:15` |
| --el-mask-color-extra-light | rgb(255 255 255 / 0.3) | rgb(14 14 14 / 0.28) | 全局；浅色声明 rgb(255 255 255 / 0.3)；深色声明 rgb(14 14 14 / 0.28) `src/styles/theme.scss:207`; `src/styles/theme.scss:412`; `src/styles/element-theme-bridge.scss:61` |
| --el-color-primary-light-5 | 未定义 | #2e4461 | 全局；浅色声明 None；深色声明 #2e4461 `src/styles/theme.scss:375`; `src/styles/element-theme-bridge.scss:25` |
| --el-color-primary-light-7 | 未定义 | #263448 | 全局；浅色声明 None；深色声明 #263448 `src/styles/theme.scss:376`; `src/styles/element-theme-bridge.scss:26` |
| --el-color-primary-light-8 | 未定义 | #212c3b | 全局；浅色声明 None；深色声明 #212c3b `src/styles/theme.scss:377`; `src/styles/element-theme-bridge.scss:27` |
| --el-color-primary-light-9 | 未定义 | #1d242e | 全局；浅色声明 None；深色声明 #1d242e `src/styles/theme.scss:378`; `src/styles/element-theme-bridge.scss:28` |
| --el-color-primary-dark-2 | 未定义 | #335077 | 全局；浅色声明 None；深色声明 #335077 `src/styles/theme.scss:379`; `src/styles/element-theme-bridge.scss:29` |
| --el-color-danger | 未定义 | #bf3b36 | 全局；浅色声明 None；深色声明 var(--pai-destructive) `src/styles/theme.scss:380`; `src/styles/element-theme-bridge.scss:30` |
| --el-color-error | 未定义 | #bf3b36 | 全局；浅色声明 None；深色声明 var(--pai-destructive) `src/styles/theme.scss:381`; `src/styles/element-theme-bridge.scss:31` |
| --el-color-success | 未定义 | #15be53 | 全局；浅色声明 None；深色声明 var(--pai-success) `src/styles/theme.scss:382`; `src/styles/element-theme-bridge.scss:32` |
| --el-color-warning | 未定义 | #f6a42a | 全局；浅色声明 None；深色声明 var(--pai-warning) `src/styles/theme.scss:383`; `src/styles/element-theme-bridge.scss:33` |
| --el-bg-color-page | 未定义 | #1c1c1c | 全局；浅色声明 None；深色声明 #1c1c1c；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:386`; `src/styles/element-theme-bridge.scss:36`; `src/utils/theme.js:6` |
| --el-bg-color | 未定义 | #1c1c1c | 全局；浅色声明 None；深色声明 #1c1c1c；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:387`; `src/styles/element-theme-bridge.scss:37`; `src/utils/theme.js:7` |
| --el-bg-color-overlay | 未定义 | #1c1c1c | 全局；浅色声明 None；深色声明 #1c1c1c；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:388`; `src/styles/element-theme-bridge.scss:38`; `src/utils/theme.js:8` |
| --el-fill-color-blank | 未定义 | #1c1c1c | 全局；浅色声明 None；深色声明 #1c1c1c；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:389`; `src/styles/element-theme-bridge.scss:39`; `src/utils/theme.js:9` |
| --el-fill-color-extra-light | 未定义 | #161616 | 全局；浅色声明 None；深色声明 var(--pai-bg-nested) `src/styles/theme.scss:390`; `src/styles/element-theme-bridge.scss:40` |
| --el-fill-color-lighter | 未定义 | #1e1e1e | 全局；浅色声明 None；深色声明 var(--pai-bg-active) `src/styles/theme.scss:391`; `src/styles/element-theme-bridge.scss:41` |
| --el-fill-color-light | 未定义 | #262626 | 全局；浅色声明 None；深色声明 var(--pai-bg-secondary) `src/styles/theme.scss:392`; `src/styles/element-theme-bridge.scss:42` |
| --el-fill-color | 未定义 | #2a2a2a | 全局；浅色声明 None；深色声明 var(--pai-bg-hover) `src/styles/theme.scss:393`; `src/styles/element-theme-bridge.scss:43` |
| --el-fill-color-dark | 未定义 | #2e2e2e | 全局；浅色声明 None；深色声明 var(--pai-accent) `src/styles/theme.scss:394`; `src/styles/element-theme-bridge.scss:44` |
| --el-fill-color-darker | 未定义 | #52525b | 全局；浅色声明 None；深色声明 var(--pai-border-strong) `src/styles/theme.scss:395`; `src/styles/element-theme-bridge.scss:45` |
| --el-text-color-primary | 未定义 | #f2f2f2 | 全局；浅色声明 None；深色声明 #f2f2f2；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:397`; `src/styles/element-theme-bridge.scss:47`; `src/utils/theme.js:10` |
| --el-text-color-regular | 未定义 | #d4d4d8 | 全局；浅色声明 None；深色声明 #d4d4d8；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:398`; `src/styles/element-theme-bridge.scss:48`; `src/utils/theme.js:11` |
| --el-text-color-secondary | 未定义 | #a1a1aa | 全局；浅色声明 None；深色声明 #a1a1aa；深色实际由 syncHtmlThemeClass inline 覆盖 `src/styles/theme.scss:399`; `src/styles/element-theme-bridge.scss:49`; `src/utils/theme.js:12` |
| --el-text-color-placeholder | 未定义 | #8c8c8c | 全局；浅色声明 None；深色声明 var(--pai-text-faint) `src/styles/theme.scss:400`; `src/styles/element-theme-bridge.scss:50` |
| --el-text-color-disabled | 未定义 | #8c8c8c | 全局；浅色声明 None；深色声明 var(--pai-text-disabled) `src/styles/theme.scss:401`; `src/styles/element-theme-bridge.scss:51` |
| --el-border-color-darker | 未定义 | #52525b | 全局；浅色声明 None；深色声明 var(--pai-border-strong) `src/styles/theme.scss:403`; `src/styles/element-theme-bridge.scss:53` |
| --el-border-color-dark | 未定义 | #52525b | 全局；浅色声明 None；深色声明 var(--pai-border-strong) `src/styles/theme.scss:404`; `src/styles/element-theme-bridge.scss:54` |
| --el-border-color-light | 未定义 | #3f3f46 | 全局；浅色声明 None；深色声明 var(--pai-border) `src/styles/theme.scss:406`; `src/styles/element-theme-bridge.scss:56` |
| --el-border-color-lighter | 未定义 | #2a2a2a | 全局；浅色声明 None；深色声明 var(--pai-table-stroke) `src/styles/theme.scss:407`; `src/styles/element-theme-bridge.scss:57` |
| --el-border-color-extra-light | 未定义 | #2a2a2a | 全局；浅色声明 None；深色声明 var(--pai-table-stroke) `src/styles/theme.scss:408`; `src/styles/element-theme-bridge.scss:58` |
| --app-font-family | 'Manrope Variable', Arial, Helvetica, sans-serif | 'Manrope Variable', Arial, Helvetica, sans-serif | 全局；浅色声明 'Manrope Variable', Arial, Helvetica, sans-serif；深色声明 'Manrope Variable', Arial, Helvetica, sans-serif `src/styles/typography.scss:4` |
| --app-font-display | 'Poppins', Arial, Helvetica, sans-serif | 'Poppins', Arial, Helvetica, sans-serif | 全局；浅色声明 'Poppins', Arial, Helvetica, sans-serif；深色声明 'Poppins', Arial, Helvetica, sans-serif `src/styles/typography.scss:5` |
| --pai-font-normal | 400 | 400 | 全局；浅色声明 400；深色声明 400 `src/styles/typography.scss:6` |
| --pai-font-medium | 500 | 500 | 全局；浅色声明 500；深色声明 500 `src/styles/typography.scss:7` |
| --pai-font-semibold | 600 | 600 | 全局；浅色声明 600；深色声明 600 `src/styles/typography.scss:8` |
| --pai-font-bold | 700 | 700 | 全局；浅色声明 700；深色声明 700 `src/styles/typography.scss:9` |
| --pai-text-tag | 10px | 10px | 全局；浅色声明 10px；深色声明 10px `src/styles/typography.scss:12` |
| --pai-text-xs | 12px | 12px | 全局；浅色声明 12px；深色声明 12px `src/styles/typography.scss:13` |
| --pai-text-sm | 12px | 12px | 全局；浅色声明 12px；深色声明 12px `src/styles/typography.scss:14` |
| --pai-text-base | 14px | 14px | 全局；浅色声明 14px；深色声明 14px `src/styles/typography.scss:15` |
| --pai-text-md | 14px | 14px | 全局；浅色声明 14px；深色声明 14px `src/styles/typography.scss:16` |
| --pai-text-lg | 20px | 20px | 全局；浅色声明 20px；深色声明 20px `src/styles/typography.scss:17` |
| --pai-text-display | 40px | 40px | 全局；浅色声明 40px；深色声明 40px `src/styles/typography.scss:18` |
| --pai-leading-tight | 1.25 | 1.25 | 全局；浅色声明 1.25；深色声明 1.25 `src/styles/typography.scss:19` |
| --pai-leading-normal | 1.5 | 1.5 | 全局；浅色声明 1.5；深色声明 1.5 `src/styles/typography.scss:20` |
| --pai-leading-relaxed | 1.6 | 1.6 | 全局；浅色声明 1.6；深色声明 1.6 `src/styles/typography.scss:21` |
| --el-font-family | 'Manrope Variable', Arial, Helvetica, sans-serif | 'Manrope Variable', Arial, Helvetica, sans-serif | 全局；浅色声明 var(--app-font-family)；深色声明 var(--app-font-family) `src/styles/main.scss:11` |
| --app-header-h | 56px | 56px | 全局；浅色声明 56px；深色声明 56px `src/styles/main.scss:12` |
| --app-sidebar-w | 220px | 220px | 全局；浅色声明 220px；深色声明 220px `src/styles/main.scss:13` |
| --app-sidebar-w-collapsed | 64px | 64px | 全局；浅色声明 64px；深色声明 64px `src/styles/main.scss:14` |
| --lightningcss-light | initial |  | 全局；浅色声明 initial；深色声明  `src/styles/element-theme-bridge.scss:13`; `src/styles/element-theme-bridge.scss:19` |
| --lightningcss-dark |  | initial | 全局；浅色声明 ；深色声明 initial `src/styles/element-theme-bridge.scss:14`; `src/styles/element-theme-bridge.scss:20` |
| $white | #ffffff | #1c1c1c | 编译期变量；原始定义 var(--pai-card)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:4` |
| $background-color | #f4f5f6 | #262626 | 编译期变量；原始定义 var(--pai-bg-secondary)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:5` |
| $background-color-1 | rgb(221, 223, 225, 0.6) | rgb(221, 223, 225, 0.6) | 编译期变量；原始定义 rgb(221, 223, 225, 0.6)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:6` |
| $border-color | #dddfe1 | #52525b | 编译期变量；原始定义 var(--pai-border-strong)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:7` |
| $border-color-3 | #eaeaec | #3f3f46 | 编译期变量；原始定义 var(--pai-border)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:8` |
| $border-color-4 | #ececef | #2a2a2a | 编译期变量；原始定义 var(--pai-bg-hover)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:9` |
| $border-color-6 | #eaeaec | #3f3f46 | 编译期变量；原始定义 var(--pai-border)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:10` |
| $border-color-5 | #eaeaec | #3f3f46 | 编译期变量；原始定义 var(--pai-border)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:11` |
| $border-color-2 | #eaeaec | #3f3f46 | 编译期变量；原始定义 var(--pai-border)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:12` |
| $color-bg-1 | #f4f5f6 | #262626 | 编译期变量；原始定义 var(--pai-bg-secondary)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:13` |
| $color-bg-3 | #f4f5f6 | #262626 | 编译期变量；原始定义 var(--pai-bg-secondary)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:14` |
| $color-bg-4 | #ececef | #2a2a2a | 编译期变量；原始定义 var(--pai-bg-hover)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:15` |
| $color-bg-6 | #8791bc | #8791bc | 编译期变量；原始定义 #8791bc；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:16` |
| $color-bg-5 | #f7f7f8 | #161616 | 编译期变量；原始定义 var(--pai-bg-nested)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:17` |
| $color-bg-7 | #f7f7f8 | #161616 | 编译期变量；原始定义 var(--pai-bg-nested)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:18` |
| $color-bg-8 | rgba(25, 26, 29, 0.85) | rgba(25, 26, 29, 0.85) | 编译期变量；原始定义 rgba(25, 26, 29, 0.85)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:19` |
| $third | #f6a42a | #f6a42a | 编译期变量；原始定义 #f6a42a；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:20` |
| $theme-b--4 | #0c1a30 | #0c1a30 | 编译期变量；原始定义 #0c1a30；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:23` |
| $theme-b--3 | #142845 | #142845 | 编译期变量；原始定义 #142845；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:24` |
| $theme-b--2 | #1f3d68 | #1f3d68 | 编译期变量；原始定义 #1f3d68；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:25` |
| $theme-b--1 | #274e83 | #274e83 | 编译期变量；原始定义 #274e83；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:26` |
| $theme-b-1 | #315f9e | #406495 | 编译期变量；原始定义 var(--theme-blue-100)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:27` |
| $theme-b-2 | #4a7bc4 | #4a7bc4 | 编译期变量；原始定义 #4a7bc4；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:28` |
| $theme-b-3 | #6f97c9 | #6f97c9 | 编译期变量；原始定义 #6f97c9；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:29` |
| $theme-b-4 | #a3bcd9 | #a3bcd9 | 编译期变量；原始定义 #a3bcd9；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:30` |
| $theme-b-5 | #d0ddec | #d0ddec | 编译期变量；原始定义 #d0ddec；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:31` |
| $theme-b-5-1 | #dfe8f2 | #dfe8f2 | 编译期变量；原始定义 #dfe8f2；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:32` |
| $theme-b-6 | #eaf0f7 | rgb(64 100 149 / 0.2) | 编译期变量；原始定义 var(--pai-accent-soft)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:33` |
| $red--4 | #570a18 | #570a18 | 编译期变量；原始定义 #570a18；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:36` |
| $red--3 | #7d0f1f | #7d0f1f | 编译期变量；原始定义 #7d0f1f；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:37` |
| $red--2 | #a31c2c | #a31c2c | 编译期变量；原始定义 #a31c2c；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:38` |
| $red--1 | #c92c39 | #c92c39 | 编译期变量；原始定义 #c92c39；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:39` |
| $red-1 | #ef404a | #ef404a | 编译期变量；原始定义 #ef404a；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:40` |
| $red-2 | #fc6d6f | #fc6d6f | 编译期变量；原始定义 #fc6d6f；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:41` |
| $red-3 | #ff9896 | #ff9896 | 编译期变量；原始定义 #ff9896；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:42` |
| $red-4 | #ffc2bf | #ffc2bf | 编译期变量；原始定义 #ffc2bf；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:43` |
| $red-5 | #ffdddb | #ffdddb | 编译期变量；原始定义 #ffdddb；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:44` |
| $red-5-1 | #ffe8e7 | #ffe8e7 | 编译期变量；原始定义 #ffe8e7；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:45` |
| $red-6 | #fff1f0 | #fff1f0 | 编译期变量；原始定义 #fff1f0；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:46` |
| $green--4 | #032112 | #032112 | 编译期变量；原始定义 #032112；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:49` |
| $green--3 | #084724 | #084724 | 编译期变量；原始定义 #084724；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:50` |
| $green--2 | #126e38 | #126e38 | 编译期变量；原始定义 #126e38；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:51` |
| $green--1 | #1f944c | #1f944c | 编译期变量；原始定义 #1f944c；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:52` |
| $green-1 | #30bb61 | #30bb61 | 编译期变量；原始定义 #30bb61；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:53` |
| $green-2 | #54c778 | #54c778 | 编译期变量；原始定义 #54c778；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:54` |
| $green-3 | #7bd494 | #7bd494 | 编译期变量；原始定义 #7bd494；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:55` |
| $green-4 | #a6e0b5 | #a6e0b5 | 编译期变量；原始定义 #a6e0b5；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:56` |
| $green-5 | #d5eddb | #d5eddb | 编译期变量；原始定义 #d5eddb；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:57` |
| $green-5-1 | #e1f5e6 | #e1f5e6 | 编译期变量；原始定义 #e1f5e6；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:58` |
| $green-6 | #ebfaee | #ebfaee | 编译期变量；原始定义 #ebfaee；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:59` |
| $purple--4 | #13023d | #13023d | 编译期变量；原始定义 #13023d；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:62` |
| $purple--3 | #230563 | #230563 | 编译期变量；原始定义 #230563；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:63` |
| $purple--2 | #390e8a | #390e8a | 编译期变量；原始定义 #390e8a；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:64` |
| $purple--1 | #541ab0 | #541ab0 | 编译期变量；原始定义 #541ab0；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:65` |
| $purple-1 | #722ad7 | #722ad7 | 编译期变量；原始定义 #722ad7；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:66` |
| $purple-2 | #9352e3 | #9352e3 | 编译期变量；原始定义 #9352e3；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:67` |
| $purple-3 | #b47df0 | #b47df0 | 编译期变量；原始定义 #b47df0；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:68` |
| $purple-4 | #d5acfc | #d5acfc | 编译期变量；原始定义 #d5acfc；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:69` |
| $purple-5 | #edd6ff | #edd6ff | 编译期变量；原始定义 #edd6ff；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:70` |
| $purple-5-1 | #f4e5ff | #f4e5ff | 编译期变量；原始定义 #f4e5ff；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:71` |
| $purple-6 | #f9f0ff | #f9f0ff | 编译期变量；原始定义 #f9f0ff；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:72` |
| $orange--4 | #5c1901 | #5c1901 | 编译期变量；原始定义 #5c1901；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:75` |
| $orange--3 | #824525 | #824525 | 编译期变量；原始定义 #824525；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:76` |
| $orange--2 | #a8400c | #a8400c | 编译期变量；原始定义 #a8400c；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:77` |
| $orange--1 | #cf5b19 | #cf5b19 | 编译期变量；原始定义 #cf5b19；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:78` |
| $orange-1 | #f67c2a | #f6a42a | 编译期变量；原始定义 var(--pai-warning)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:79` |
| $orange-2 | #ff9e54 | #ff9e54 | 编译期变量；原始定义 #ff9e54；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:80` |
| $orange-3 | #ffba7d | #ffba7d | 编译期变量；原始定义 #ffba7d；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:81` |
| $orange-4 | #ffd2a6 | #ffd2a6 | 编译期变量；原始定义 #ffd2a6；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:82` |
| $orange-5 | #ffe8cf | #ffe8cf | 编译期变量；原始定义 #ffe8cf；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:83` |
| $orange-5-1 | #ffeedc | #ffeedc | 编译期变量；原始定义 #ffeedc；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:84` |
| $orange-6 | #fff8f0 | #fff8f0 | 编译期变量；原始定义 #fff8f0；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:85` |
| $gold--4 | #603301 | #603301 | 编译期变量；原始定义 #603301；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:88` |
| $gold--3 | #bc7a16 | #bc7a16 | 编译期变量；原始定义 #bc7a16；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components；原文件重复声明 $gold--3，Sass 后值 #bc7a16 生效 `src/views/main/paiwork/styles/themes/default/variables/_color.scss:90` |
| $gold--2 | #e19f17 | #e19f17 | 编译期变量；原始定义 #e19f17；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:91` |
| $gold-1 | #fcbb3a | #fcbb3a | 编译期变量；原始定义 #fcbb3a；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:92` |
| $gold-2 | #fdcd5c | #fdcd5c | 编译期变量；原始定义 #fdcd5c；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:93` |
| $gold-3 | #fddc7f | #fddc7f | 编译期变量；原始定义 #fddc7f；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:94` |
| $gold-4 | #fee8a2 | #fee8a2 | 编译期变量；原始定义 #fee8a2；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:95` |
| $gold-5 | #fef3c5 | #fef3c5 | 编译期变量；原始定义 #fef3c5；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:96` |
| $gold-5-1 | #fef3c5 | #fef3c5 | 编译期变量；原始定义 #fef3c5；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:97` |
| $gold-6 | #fffbe8 | #fffbe8 | 编译期变量；原始定义 #fffbe8；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:98` |
| $font-b-1 | #222222 | #f2f2f2 | 编译期变量；原始定义 var(--pai-text)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:102` |
| $font-b-2 | #3f3f46 | #d4d4d8 | 编译期变量；原始定义 var(--pai-text-secondary)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:103` |
| $font-b-3 | #666666 | #a1a1aa | 编译期变量；原始定义 var(--pai-text-muted)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:104` |
| $font-b-4 | #8c8c8c | #8c8c8c | 编译期变量；原始定义 var(--pai-text-faint)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:105` |
| $font-b-5 | #dddfe1 | #52525b | 编译期变量；原始定义 var(--pai-border-strong)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:106` |
| $font-b-6 | #a5a8af | #8c8c8c | 编译期变量；原始定义 var(--pai-text-disabled)；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:107` |
| $theme-bg-1 | #011035 | #011035 | 编译期变量；原始定义 #011035；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:110` |
| $theme-bg-2 | #1b2a4e | #1b2a4e | 编译期变量；原始定义 #1b2a4e；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:111` |
| $theme-bg-3 | #2e344f | #2e344f | 编译期变量；原始定义 #2e344f；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:112` |
| $theme-bg-4 | #4f5673 | #4f5673 | 编译期变量；原始定义 #4f5673；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:113` |
| $app-header-height | 50px | 50px | 编译期变量；原始定义 50px；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:115` |
| $app-left-side-width | 58px | 58px | 编译期变量；原始定义 58px；由 vite.config.js additionalData 注入 PaiWork 组件和 src/components `src/views/main/paiwork/styles/themes/default/variables/_color.scss:116` |
| --rail-icon-idle | #666666 | #a1a1aa | 局部选择器 .app-rail；浅色原始 #666666；深色原始 var(--pai-text-rail) `src/layout/AppRail.vue:434`; `src/layout/AppRail.vue:445` |
| --rail-icon-idle-expanded | #6b7280 | #a1a1aa | 局部选择器 .app-rail；浅色原始 #6b7280；深色原始 var(--pai-text-rail) `src/layout/AppRail.vue:435`; `src/layout/AppRail.vue:446` |
| --rail-icon-active | #222222 | #ffffff | 局部选择器 .app-rail；浅色原始 var(--pai-text)；深色原始 #ffffff `src/layout/AppRail.vue:436`; `src/layout/AppRail.vue:447` |
| --rail-hover-bg | rgba(236, 236, 239, 0.6) | rgba(42, 42, 42, 0.6) | 局部选择器 .app-rail；浅色原始 rgba(236, 236, 239, 0.6)；深色原始 rgba(42, 42, 42, 0.6) `src/layout/AppRail.vue:437`; `src/layout/AppRail.vue:448` |
| --rail-active-bg-collapsed | #ececef | #2a2a2a | 局部选择器 .app-rail；浅色原始 #ececef；深色原始 #2a2a2a `src/layout/AppRail.vue:438`; `src/layout/AppRail.vue:449` |
| --rail-active-bg-collapsed-hover | #ececef | #2a2a2a | 局部选择器 .app-rail；浅色原始 #ececef；深色原始 #2a2a2a `src/layout/AppRail.vue:439`; `src/layout/AppRail.vue:450` |
| --rail-active-bg-expanded | #ececef | #2a2a2a | 局部选择器 .app-rail；浅色原始 #ececef；深色原始 #2a2a2a `src/layout/AppRail.vue:440`; `src/layout/AppRail.vue:451` |
| --el-checkbox-border-radius | 4px | 4px | 局部选择器 .el-checkbox；浅色原始 var(--pai-checkbox-radius, 4px)；深色原始 var(--pai-checkbox-radius, 4px) `src/styles/element/checkbox.scss:12` |
| --el-checkbox-checked-bg-color | #1c1c1e | #f2f2f2 | 局部选择器 .el-checkbox；浅色原始 var(--pai-checkbox-checked-bg)；深色原始 var(--pai-checkbox-checked-bg) `src/styles/element/checkbox.scss:13`; `src/styles/element/checkbox.scss:26` |
| --el-checkbox-checked-input-border-color | #1c1c1e | #f2f2f2 | 局部选择器 .el-checkbox；浅色原始 var(--pai-checkbox-checked-bg)；深色原始 var(--pai-checkbox-checked-bg) `src/styles/element/checkbox.scss:14`; `src/styles/element/checkbox.scss:27` |
| --el-checkbox-checked-icon-color | #ffffff | #1c1c1e | 局部选择器 .el-checkbox；浅色原始 var(--pai-checkbox-checked-icon)；深色原始 var(--pai-checkbox-checked-icon) `src/styles/element/checkbox.scss:15`; `src/styles/element/checkbox.scss:28` |
| --el-checkbox-input-border-color | #d4d4d8 | #52525b | 局部选择器 .el-checkbox；浅色原始 #d4d4d8；深色原始 #52525b `src/styles/element/checkbox.scss:16`; `src/styles/element/checkbox.scss:29` |
| --el-checkbox-input-border-color-hover | #8c8c8c | #8c8c8c | 局部选择器 .el-checkbox；浅色原始 var(--pai-text-faint)；深色原始 var(--pai-text-faint) `src/styles/element/checkbox.scss:17` |
| --el-button-text-color | #ffffff | #ffffff | 局部选择器 .el-button--primary；浅色原始 var(--el-color-primary-foreground, #fff)；深色原始 var(--el-color-primary-foreground, #fff) `src/styles/element/button.scss:3` |
| --el-button-hover-text-color | #ffffff | #ffffff | 局部选择器 .el-button--primary；浅色原始 var(--el-color-primary-foreground, #fff)；深色原始 var(--el-color-primary-foreground, #fff) `src/styles/element/button.scss:4` |
| --el-button-active-text-color | #ffffff | #ffffff | 局部选择器 .el-button--primary；浅色原始 var(--el-color-primary-foreground, #fff)；深色原始 var(--el-color-primary-foreground, #fff) `src/styles/element/button.scss:5` |
| --el-box-shadow-light | none | none | 局部选择器 .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark；浅色原始 none；深色原始 none `src/styles/element/popover.scss:5` |
| --el-box-shadow | none | none | 局部选择器 .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark；浅色原始 none；深色原始 none `src/styles/element/popover.scss:6` |
| --el-popover-border-color | #eaeaec | #3f3f46 | 局部选择器 .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark；浅色原始 var(--pai-border)；深色原始 var(--pai-border) `src/styles/element/popover.scss:7` |
| --el-input-focus-border | #c6c6c9 | #6b6b6b | 局部选择器 html .el-input, html .el-textarea；浅色原始 var(--pai-ring)；深色原始 var(--pai-ring) `src/styles/element/input.scss:9` |
| --el-input-focus-border-color | #c6c6c9 | #6b6b6b | 局部选择器 html .el-input, html .el-textarea；浅色原始 var(--pai-ring)；深色原始 var(--pai-ring) `src/styles/element/input.scss:10` |
| --el-switch-off-color | #d8d8dc | #3a3a3f | 局部选择器 .el-switch；浅色原始 #d8d8dc；深色原始 #3a3a3f `src/styles/element/switch.scss:9`; `src/styles/element/switch.scss:16` |
| --el-switch-on-color | 未定义 | #406495 | 局部选择器 .el-switch；浅色原始 None；深色原始 var(--theme-blue-100) `src/styles/element/switch.scss:13` |
| --el-radio-button-checked-bg-color | #315f9e | #406495 | 局部选择器 .el-radio-button；浅色原始 var(--el-color-primary)；深色原始 var(--el-color-primary) `src/styles/element/radio-button.scss:4` |
| --el-radio-button-checked-border-color | #315f9e | #406495 | 局部选择器 .el-radio-button；浅色原始 var(--el-color-primary)；深色原始 var(--el-color-primary) `src/styles/element/radio-button.scss:5` |
| --el-radio-button-checked-text-color | #ffffff | #ffffff | 局部选择器 .el-radio-button；浅色原始 var(--el-color-primary-foreground, #fff)；深色原始 var(--el-color-primary-foreground, #fff) `src/styles/element/radio-button.scss:6` |
| --page | #f2f2f2 | #020304 | 局部选择器 .meeting-cert-page；浅色原始 #f2f2f2；深色原始 #020304 `src/views/home/meeting-certification/pages/index.vue:504`; `src/views/home/meeting-certification/pages/index.vue:582` |
| --bd-base | #f4f4f4 | #020304 | 局部选择器 .meeting-cert-page；浅色原始 #f4f4f4；深色原始 #020304 `src/views/home/meeting-certification/pages/index.vue:505`; `src/views/home/meeting-certification/pages/index.vue:583` |
| --text | #1a1a1a | #ededed | 局部选择器 .meeting-cert-page；浅色原始 #1a1a1a；深色原始 #ededed `src/views/home/meeting-certification/pages/index.vue:506`; `src/views/home/meeting-certification/pages/index.vue:584` |
| --secondary | #555555 | #a3a3a3 | 局部选择器 .meeting-cert-page；浅色原始 #555555；深色原始 #a3a3a3 `src/views/home/meeting-certification/pages/index.vue:507`; `src/views/home/meeting-certification/pages/index.vue:585` |
| --muted | #6f6f6f | #8c8c8c | 局部选择器 .meeting-cert-page；浅色原始 #6f6f6f；深色原始 #8c8c8c `src/views/home/meeting-certification/pages/index.vue:508`; `src/views/home/meeting-certification/pages/index.vue:586` |
| --faint | #8a8a8a | #6b6b6b | 局部选择器 .meeting-cert-page；浅色原始 #8a8a8a；深色原始 #6b6b6b `src/views/home/meeting-certification/pages/index.vue:509`; `src/views/home/meeting-certification/pages/index.vue:587` |
| --surface | rgba(0, 0, 0, 0.04) | rgba(255, 255, 255, 0.05) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.04)；深色原始 rgba(255, 255, 255, 0.05) `src/views/home/meeting-certification/pages/index.vue:510`; `src/views/home/meeting-certification/pages/index.vue:588` |
| --hover | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.1) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.08)；深色原始 rgba(255, 255, 255, 0.1) `src/views/home/meeting-certification/pages/index.vue:511`; `src/views/home/meeting-certification/pages/index.vue:589` |
| --surface-hover | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.1) | 局部选择器 .meeting-cert-page；浅色原始 var(--hover)；深色原始 var(--hover) `src/views/home/meeting-certification/pages/index.vue:512`; `src/views/home/meeting-certification/pages/index.vue:590` |
| --border | rgba(0, 0, 0, 0.1) | rgba(255, 255, 255, 0.09) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.1)；深色原始 rgba(255, 255, 255, 0.09) `src/views/home/meeting-certification/pages/index.vue:513`; `src/views/home/meeting-certification/pages/index.vue:591` |
| --border-strong | rgba(0, 0, 0, 0.4) | rgba(255, 255, 255, 0.28) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.4)；深色原始 rgba(255, 255, 255, 0.28) `src/views/home/meeting-certification/pages/index.vue:514`; `src/views/home/meeting-certification/pages/index.vue:592` |
| --frame-edge | rgba(0, 0, 0, 0.035) | rgba(255, 255, 255, 0.025) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.035)；深色原始 rgba(255, 255, 255, 0.025) `src/views/home/meeting-certification/pages/index.vue:515`; `src/views/home/meeting-certification/pages/index.vue:593` |
| --frame-bottom | rgba(0, 0, 0, 0.09) | rgba(255, 255, 255, 0.08) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.09)；深色原始 rgba(255, 255, 255, 0.08) `src/views/home/meeting-certification/pages/index.vue:516`; `src/views/home/meeting-certification/pages/index.vue:594` |
| --top-control-bg | rgba(0, 0, 0, 0.035) | rgba(255, 255, 255, 0.045) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.035)；深色原始 rgba(255, 255, 255, 0.045) `src/views/home/meeting-certification/pages/index.vue:517`; `src/views/home/meeting-certification/pages/index.vue:595` |
| --top-control-active | rgba(0, 0, 0, 0.09) | rgba(255, 255, 255, 0.1) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.09)；深色原始 rgba(255, 255, 255, 0.1) `src/views/home/meeting-certification/pages/index.vue:518`; `src/views/home/meeting-certification/pages/index.vue:596` |
| --top-control-edge | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.08) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.08)；深色原始 rgba(255, 255, 255, 0.08) `src/views/home/meeting-certification/pages/index.vue:519`; `src/views/home/meeting-certification/pages/index.vue:597` |
| --top-control-inset | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.12) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.08)；深色原始 rgba(255, 255, 255, 0.12) `src/views/home/meeting-certification/pages/index.vue:520`; `src/views/home/meeting-certification/pages/index.vue:598` |
| --top-control-shadow | rgba(0, 0, 0, 0.08) | rgba(0, 0, 0, 0.32) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.08)；深色原始 rgba(0, 0, 0, 0.32) `src/views/home/meeting-certification/pages/index.vue:521`; `src/views/home/meeting-certification/pages/index.vue:599` |
| --focus-outline | rgba(0, 0, 0, 0.72) | rgba(255, 255, 255, 0.8) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.72)；深色原始 rgba(255, 255, 255, 0.8) `src/views/home/meeting-certification/pages/index.vue:522`; `src/views/home/meeting-certification/pages/index.vue:600` |
| --focus-ring | rgba(0, 0, 0, 0.12) | rgba(255, 255, 255, 0.16) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.12)；深色原始 rgba(255, 255, 255, 0.16) `src/views/home/meeting-certification/pages/index.vue:523`; `src/views/home/meeting-certification/pages/index.vue:601` |
| --control-focus-bg | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.1) | 局部选择器 .meeting-cert-page；浅色原始 var(--hover)；深色原始 var(--hover) `src/views/home/meeting-certification/pages/index.vue:524`; `src/views/home/meeting-certification/pages/index.vue:602` |
| --control-focus-ring | rgba(0, 0, 0, 0.12) | rgba(255, 255, 255, 0.16) | 局部选择器 .meeting-cert-page；浅色原始 var(--focus-ring)；深色原始 var(--focus-ring) `src/views/home/meeting-certification/pages/index.vue:525`; `src/views/home/meeting-certification/pages/index.vue:603` |
| --menu-bg | #ffffff | #161616 | 局部选择器 .meeting-cert-page；浅色原始 #ffffff；深色原始 #161616 `src/views/home/meeting-certification/pages/index.vue:526`; `src/views/home/meeting-certification/pages/index.vue:604` |
| --popover-bg | #ffffff | #161616 | 局部选择器 .meeting-cert-page；浅色原始 var(--menu-bg)；深色原始 var(--menu-bg) `src/views/home/meeting-certification/pages/index.vue:527`; `src/views/home/meeting-certification/pages/index.vue:605` |
| --popover-shadow | rgba(0, 0, 0, 0.35) | rgba(0, 0, 0, 0.35) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.35)；深色原始 rgba(0, 0, 0, 0.35) `src/views/home/meeting-certification/pages/index.vue:528`; `src/views/home/meeting-certification/pages/index.vue:606` |
| --option-selected | rgba(0, 0, 0, 0.04) | rgba(255, 255, 255, 0.05) | 局部选择器 .meeting-cert-page；浅色原始 var(--surface)；深色原始 var(--surface) `src/views/home/meeting-certification/pages/index.vue:529`; `src/views/home/meeting-certification/pages/index.vue:607` |
| --option-hover | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.1) | 局部选择器 .meeting-cert-page；浅色原始 var(--hover)；深色原始 var(--hover) `src/views/home/meeting-certification/pages/index.vue:530`; `src/views/home/meeting-certification/pages/index.vue:608` |
| --scrollbar | rgba(0, 0, 0, 0.18) | rgba(255, 255, 255, 0.16) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.18)；深色原始 rgba(255, 255, 255, 0.16) `src/views/home/meeting-certification/pages/index.vue:531`; `src/views/home/meeting-certification/pages/index.vue:609` |
| --label | #555555 | #a3a3a3 | 局部选择器 .meeting-cert-page；浅色原始 var(--secondary)；深色原始 var(--secondary) `src/views/home/meeting-certification/pages/index.vue:532`; `src/views/home/meeting-certification/pages/index.vue:610` |
| --placeholder | #a0a0a0 | #5c5c5c | 局部选择器 .meeting-cert-page；浅色原始 #a0a0a0；深色原始 #5c5c5c `src/views/home/meeting-certification/pages/index.vue:533`; `src/views/home/meeting-certification/pages/index.vue:611` |
| --step-active-bg | #171719 | #f0f0f0 | 局部选择器 .meeting-cert-page；浅色原始 #171719；深色原始 #f0f0f0 `src/views/home/meeting-certification/pages/index.vue:534`; `src/views/home/meeting-certification/pages/index.vue:612` |
| --step-active-text | #ffffff | #0a0a0a | 局部选择器 .meeting-cert-page；浅色原始 #ffffff；深色原始 #0a0a0a `src/views/home/meeting-certification/pages/index.vue:535`; `src/views/home/meeting-certification/pages/index.vue:613` |
| --step-done-border | rgba(0, 0, 0, 0.34) | rgba(255, 255, 255, 0.45) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.34)；深色原始 rgba(255, 255, 255, 0.45) `src/views/home/meeting-certification/pages/index.vue:536`; `src/views/home/meeting-certification/pages/index.vue:614` |
| --step-done-bg | rgba(0, 0, 0, 0.09) | rgba(255, 255, 255, 0.13) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.09)；深色原始 rgba(255, 255, 255, 0.13) `src/views/home/meeting-certification/pages/index.vue:537`; `src/views/home/meeting-certification/pages/index.vue:615` |
| --primary-bg | #1a1a1a | #f2f2f2 | 局部选择器 .meeting-cert-page；浅色原始 #1a1a1a；深色原始 #f2f2f2 `src/views/home/meeting-certification/pages/index.vue:538`; `src/views/home/meeting-certification/pages/index.vue:616` |
| --primary-hover | #2d2d2d | #ffffff | 局部选择器 .meeting-cert-page；浅色原始 #2d2d2d；深色原始 #ffffff `src/views/home/meeting-certification/pages/index.vue:539`; `src/views/home/meeting-certification/pages/index.vue:617` |
| --primary-border | #1a1a1a | #f2f2f2 | 局部选择器 .meeting-cert-page；浅色原始 #1a1a1a；深色原始 #f2f2f2 `src/views/home/meeting-certification/pages/index.vue:540`; `src/views/home/meeting-certification/pages/index.vue:618` |
| --primary-text | #ffffff | #0a0a0a | 局部选择器 .meeting-cert-page；浅色原始 #ffffff；深色原始 #0a0a0a `src/views/home/meeting-certification/pages/index.vue:541`; `src/views/home/meeting-certification/pages/index.vue:619` |
| --spinner-track | rgba(255, 255, 255, 0.3) | rgba(10, 10, 10, 0.25) | 局部选择器 .meeting-cert-page；浅色原始 rgba(255, 255, 255, 0.3)；深色原始 rgba(10, 10, 10, 0.25) `src/views/home/meeting-certification/pages/index.vue:542`; `src/views/home/meeting-certification/pages/index.vue:620` |
| --spinner-head | #ffffff | #0a0a0a | 局部选择器 .meeting-cert-page；浅色原始 #ffffff；深色原始 #0a0a0a `src/views/home/meeting-certification/pages/index.vue:543`; `src/views/home/meeting-certification/pages/index.vue:621` |
| --quiet-hover | rgba(0, 0, 0, 0.045) | rgba(255, 255, 255, 0.04) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.045)；深色原始 rgba(255, 255, 255, 0.04) `src/views/home/meeting-certification/pages/index.vue:544`; `src/views/home/meeting-certification/pages/index.vue:622` |
| --icon-hover | rgba(0, 0, 0, 0.055) | rgba(255, 255, 255, 0.06) | 局部选择器 .meeting-cert-page；浅色原始 rgba(0, 0, 0, 0.055)；深色原始 rgba(255, 255, 255, 0.06) `src/views/home/meeting-certification/pages/index.vue:545`; `src/views/home/meeting-certification/pages/index.vue:623` |
| --danger | #b42318 | #f87171 | 局部选择器 .meeting-cert-page；浅色原始 #b42318；深色原始 #f87171 `src/views/home/meeting-certification/pages/index.vue:546`; `src/views/home/meeting-certification/pages/index.vue:624` |
| --danger-border | #b42318 | #f87171 | 局部选择器 .meeting-cert-page；浅色原始 var(--danger)；深色原始 var(--danger) `src/views/home/meeting-certification/pages/index.vue:547`; `src/views/home/meeting-certification/pages/index.vue:625` |
| --danger-ring | rgba(180, 35, 24, 0.12) | rgba(248, 113, 113, 0.14) | 局部选择器 .meeting-cert-page；浅色原始 rgba(180, 35, 24, 0.12)；深色原始 rgba(248, 113, 113, 0.14) `src/views/home/meeting-certification/pages/index.vue:548`; `src/views/home/meeting-certification/pages/index.vue:626` |
| --success | #176b4a | #d6f5e7 | 局部选择器 .meeting-cert-page；浅色原始 #176b4a；深色原始 #d6f5e7 `src/views/home/meeting-certification/pages/index.vue:549`; `src/views/home/meeting-certification/pages/index.vue:627` |
| --success-bg | rgba(23, 107, 74, 0.07) | rgba(114, 224, 177, 0.08) | 局部选择器 .meeting-cert-page；浅色原始 rgba(23, 107, 74, 0.07)；深色原始 rgba(114, 224, 177, 0.08) `src/views/home/meeting-certification/pages/index.vue:550`; `src/views/home/meeting-certification/pages/index.vue:628` |
| --success-border | rgba(23, 107, 74, 0.18) | rgba(114, 224, 177, 0.18) | 局部选择器 .meeting-cert-page；浅色原始 rgba(23, 107, 74, 0.18)；深色原始 rgba(114, 224, 177, 0.18) `src/views/home/meeting-certification/pages/index.vue:551`; `src/views/home/meeting-certification/pages/index.vue:629` |
| --radius-control | 12px | 12px | 局部选择器 .meeting-cert-page；浅色原始 12px；深色原始 12px `src/views/home/meeting-certification/pages/index.vue:552` |
| --radius-small | 9px | 9px | 局部选择器 .meeting-cert-page；浅色原始 9px；深色原始 9px `src/views/home/meeting-certification/pages/index.vue:553` |
| --ease | cubic-bezier(0.22, 1, 0.36, 1) | cubic-bezier(0.22, 1, 0.36, 1) | 局部选择器 .meeting-cert-page；浅色原始 cubic-bezier(0.22, 1, 0.36, 1)；深色原始 cubic-bezier(0.22, 1, 0.36, 1) `src/views/home/meeting-certification/pages/index.vue:554` |
| --page | #f2f2f2 | #020304 | 局部选择器 .auth-vertical-page；浅色原始 #f2f2f2；深色原始 #020304 `src/views/home/auth/auth-theme.scss:5`; `src/views/home/auth/auth-theme.scss:68` |
| --bd-base | #f4f4f4 | #020304 | 局部选择器 .auth-vertical-page；浅色原始 #f4f4f4；深色原始 #020304 `src/views/home/auth/auth-theme.scss:6`; `src/views/home/auth/auth-theme.scss:69` |
| --text | #1a1a1a | #ededed | 局部选择器 .auth-vertical-page；浅色原始 #1a1a1a；深色原始 #ededed `src/views/home/auth/auth-theme.scss:7`; `src/views/home/auth/auth-theme.scss:70` |
| --sec | #555555 | #a3a3a3 | 局部选择器 .auth-vertical-page；浅色原始 #555555；深色原始 #a3a3a3 `src/views/home/auth/auth-theme.scss:8`; `src/views/home/auth/auth-theme.scss:71` |
| --muted | #6f6f6f | #8c8c8c | 局部选择器 .auth-vertical-page；浅色原始 #6f6f6f；深色原始 #8c8c8c `src/views/home/auth/auth-theme.scss:9`; `src/views/home/auth/auth-theme.scss:72` |
| --faint | #8a8a8a | #6b6b6b | 局部选择器 .auth-vertical-page；浅色原始 #8a8a8a；深色原始 #6b6b6b `src/views/home/auth/auth-theme.scss:10`; `src/views/home/auth/auth-theme.scss:73` |
| --placeholder | #a0a0a0 | #5c5c5c | 局部选择器 .auth-vertical-page；浅色原始 #a0a0a0；深色原始 #5c5c5c `src/views/home/auth/auth-theme.scss:11`; `src/views/home/auth/auth-theme.scss:74` |
| --surface | rgba(0, 0, 0, 0.04) | rgba(255, 255, 255, 0.05) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.04)；深色原始 rgba(255, 255, 255, 0.05) `src/views/home/auth/auth-theme.scss:13`; `src/views/home/auth/auth-theme.scss:75` |
| --hover | rgba(0, 0, 0, 0.08) | rgba(255, 255, 255, 0.1) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.08)；深色原始 rgba(255, 255, 255, 0.1) `src/views/home/auth/auth-theme.scss:14`; `src/views/home/auth/auth-theme.scss:76` |
| --border | rgba(0, 0, 0, 0.1) | rgba(255, 255, 255, 0.09) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.1)；深色原始 rgba(255, 255, 255, 0.09) `src/views/home/auth/auth-theme.scss:15`; `src/views/home/auth/auth-theme.scss:77` |
| --border-strong | rgba(0, 0, 0, 0.4) | rgba(255, 255, 255, 0.28) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.4)；深色原始 rgba(255, 255, 255, 0.28) `src/views/home/auth/auth-theme.scss:16`; `src/views/home/auth/auth-theme.scss:78` |
| --focus-ring | rgba(0, 0, 0, 0.12) | rgba(255, 255, 255, 0.16) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.12)；深色原始 rgba(255, 255, 255, 0.16) `src/views/home/auth/auth-theme.scss:17`; `src/views/home/auth/auth-theme.scss:79` |
| --danger | #b42318 | #f87171 | 局部选择器 .auth-vertical-page；浅色原始 #b42318；深色原始 #f87171 `src/views/home/auth/auth-theme.scss:18`; `src/views/home/auth/auth-theme.scss:80` |
| --danger-ring | rgba(180, 35, 24, 0.12) | rgba(248, 113, 113, 0.14) | 局部选择器 .auth-vertical-page；浅色原始 rgba(180, 35, 24, 0.12)；深色原始 rgba(248, 113, 113, 0.14) `src/views/home/auth/auth-theme.scss:19`; `src/views/home/auth/auth-theme.scss:81` |
| --primary-bg | #1a1a1a | #f2f2f2 | 局部选择器 .auth-vertical-page；浅色原始 #1a1a1a；深色原始 #f2f2f2 `src/views/home/auth/auth-theme.scss:20`; `src/views/home/auth/auth-theme.scss:82` |
| --primary-hover | #2d2d2d | #ffffff | 局部选择器 .auth-vertical-page；浅色原始 #2d2d2d；深色原始 #ffffff `src/views/home/auth/auth-theme.scss:21`; `src/views/home/auth/auth-theme.scss:83` |
| --primary-border | #1a1a1a | #f2f2f2 | 局部选择器 .auth-vertical-page；浅色原始 #1a1a1a；深色原始 #f2f2f2 `src/views/home/auth/auth-theme.scss:22`; `src/views/home/auth/auth-theme.scss:84` |
| --primary-text | #ffffff | #0a0a0a | 局部选择器 .auth-vertical-page；浅色原始 #ffffff；深色原始 #0a0a0a `src/views/home/auth/auth-theme.scss:23`; `src/views/home/auth/auth-theme.scss:85` |
| --step-active-bg | #1a1a1a | #ffffff | 局部选择器 .auth-vertical-page；浅色原始 #1a1a1a；深色原始 #ffffff `src/views/home/auth/auth-theme.scss:24`; `src/views/home/auth/auth-theme.scss:86` |
| --step-active-text | #ffffff | #000000 | 局部选择器 .auth-vertical-page；浅色原始 #ffffff；深色原始 #000000 `src/views/home/auth/auth-theme.scss:25`; `src/views/home/auth/auth-theme.scss:87` |
| --step-done-bg | rgba(0, 0, 0, 0.07) | rgba(255, 255, 255, 0.1) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.07)；深色原始 rgba(255, 255, 255, 0.1) `src/views/home/auth/auth-theme.scss:26`; `src/views/home/auth/auth-theme.scss:88` |
| --step-done-border | rgba(0, 0, 0, 0.28) | rgba(255, 255, 255, 0.38) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.28)；深色原始 rgba(255, 255, 255, 0.38) `src/views/home/auth/auth-theme.scss:27`; `src/views/home/auth/auth-theme.scss:89` |
| --step-done-text | rgba(0, 0, 0, 0.72) | rgba(255, 255, 255, 0.82) | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.72)；深色原始 rgba(255, 255, 255, 0.82) `src/views/home/auth/auth-theme.scss:28`; `src/views/home/auth/auth-theme.scss:90` |
| --menu-bg | #ffffff | #161616 | 局部选择器 .auth-vertical-page；浅色原始 #ffffff；深色原始 #161616 `src/views/home/auth/auth-theme.scss:29`; `src/views/home/auth/auth-theme.scss:91` |
| --success-fg | #047857 | #6ee7b7 | 局部选择器 .auth-vertical-page；浅色原始 #047857；深色原始 #6ee7b7 `src/views/home/auth/auth-theme.scss:30`; `src/views/home/auth/auth-theme.scss:92` |
| --success-border | rgba(4, 120, 87, 0.25) | rgba(52, 211, 153, 0.2) | 局部选择器 .auth-vertical-page；浅色原始 rgba(4, 120, 87, 0.25)；深色原始 rgba(52, 211, 153, 0.2) `src/views/home/auth/auth-theme.scss:31`; `src/views/home/auth/auth-theme.scss:93` |
| --success-bg | rgba(4, 120, 87, 0.07) | rgba(52, 211, 153, 0.07) | 局部选择器 .auth-vertical-page；浅色原始 rgba(4, 120, 87, 0.07)；深色原始 rgba(52, 211, 153, 0.07) `src/views/home/auth/auth-theme.scss:32`; `src/views/home/auth/auth-theme.scss:94` |
| --accent | #7e6bdf | #a78bfa | 局部选择器 .auth-vertical-page；浅色原始 #7e6bdf；深色原始 #a78bfa `src/views/home/auth/auth-theme.scss:33`; `src/views/home/auth/auth-theme.scss:95` |
| --accent-bg | rgba(126, 107, 223, 0.06) | rgba(167, 139, 250, 0.12) | 局部选择器 .auth-vertical-page；浅色原始 rgba(126, 107, 223, 0.06)；深色原始 rgba(167, 139, 250, 0.12) `src/views/home/auth/auth-theme.scss:34`; `src/views/home/auth/auth-theme.scss:96` |
| --radius-control | 10px | 10px | 局部选择器 .auth-vertical-page；浅色原始 10px；深色原始 10px `src/views/home/auth/auth-theme.scss:35` |
| --loading-mask | rgba(242, 242, 242, 0.85) | rgba(2, 3, 4, 0.72) | 局部选择器 .auth-vertical-page；浅色原始 rgba(242, 242, 242, 0.85)；深色原始 rgba(2, 3, 4, 0.72) `src/views/home/auth/auth-theme.scss:36`; `src/views/home/auth/auth-theme.scss:97` |
| --pai-scrollbar-thumb | #e2e8f0 | #52525b | 局部选择器 .auth-vertical-page；浅色原始 #e2e8f0；深色原始 #52525b `src/views/home/auth/auth-theme.scss:38`; `src/views/home/auth/auth-theme.scss:99` |
| --pai-scrollbar-track | transparent | transparent | 局部选择器 .auth-vertical-page；浅色原始 transparent；深色原始 transparent `src/views/home/auth/auth-theme.scss:39`; `src/views/home/auth/auth-theme.scss:100` |
| --pai-dialog-overlay | rgba(0, 0, 0, 0.4) | 未定义 | 局部选择器 .auth-vertical-page；浅色原始 rgba(0, 0, 0, 0.4)；深色原始 None `src/views/home/auth/auth-theme.scss:98` |
| --el-dropdown-menuItem-hover-fill | #f4f4f5 | #2a2a2a | 局部选择器 .work-editor-tab-context-menu.el-dropdown__popper / .el-dropdown-menu__item；浅色原始 var(--pai-list-hover)；深色原始 var(--pai-list-hover) `src/views/main/paiwork/components/work-editor/index.vue:1877` |
| --el-dropdown-menuItem-hover-color | #222222 | #f2f2f2 | 局部选择器 .work-editor-tab-context-menu.el-dropdown__popper / .el-dropdown-menu__item；浅色原始 var(--pai-text)；深色原始 var(--pai-text) `src/views/main/paiwork/components/work-editor/index.vue:1878` |
| --excel-diff-cards-pad-x | 0px | 0px | 局部选择器 .suggestion-cards-layer；浅色原始 0px；深色原始 0px `src/views/main/paiwork/components/work-editor/excel/components/DiffActionsPanel.vue:1000` |
| --excel-diff-cards-pad-y | 0px | 0px | 局部选择器 .suggestion-cards-layer；浅色原始 0px；深色原始 0px `src/views/main/paiwork/components/work-editor/excel/components/DiffActionsPanel.vue:1001` |
| --excel-diff-cards-pad-top | 0 | 0 | 局部选择器 .suggestion-cards-layer；浅色原始 0；深色原始 0 `src/views/main/paiwork/components/work-editor/excel/components/DiffActionsPanel.vue:1002` |
| --el-popover-bg-color | transparent | transparent | 局部选择器 .custom-drag-handle-popover.el-popper；浅色原始 transparent；深色原始 transparent `src/views/main/paiwork/components/work-editor/document/components/EditorDragHandle.vue:485` |
| --el-popover-border-color | transparent | transparent | 局部选择器 .custom-drag-handle-popover.el-popper；浅色原始 transparent；深色原始 transparent `src/views/main/paiwork/components/work-editor/document/components/EditorDragHandle.vue:486` |
| --el-box-shadow-light | none | none | 局部选择器 .custom-drag-handle-popover.el-popper；浅色原始 none；深色原始 none `src/views/main/paiwork/components/work-editor/document/components/EditorDragHandle.vue:487` |
| --el-box-shadow | none | none | 局部选择器 .custom-drag-handle-popover.el-popper；浅色原始 none；深色原始 none `src/views/main/paiwork/components/work-editor/document/components/EditorDragHandle.vue:488` |
| --tt-inline-code-bg-color | #ececef | #2a2a2a | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-bg-hover, #ececef)；深色原始 var(--pai-bg-hover, #2a2a2a) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:5`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:15` |
| --tt-inline-code-text-color | #222222 | #f2f2f2 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-text, #222222)；深色原始 var(--pai-text, #f2f2f2) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:6`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:16` |
| --tt-inline-code-border-color | #eaeaec | #3f3f46 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-border, #eaeaec)；深色原始 var(--pai-border, #3f3f46) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:7`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:17` |
| --tt-codeblock-bg | #f4f5f6 | #262626 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-bg-secondary, #f4f5f6)；深色原始 var(--pai-bg-secondary, #262626) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:8`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:18` |
| --tt-codeblock-text | #222222 | #f2f2f2 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-text, #222222)；深色原始 var(--pai-text, #f2f2f2) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:9`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:19` |
| --tt-codeblock-border | #eaeaec | #3f3f46 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-border, #eaeaec)；深色原始 var(--pai-border, #3f3f46) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:10`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:20` |
| --tt-codeblock-toolbar-bg | #f4f5f6 | #262626 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-bg-secondary, #f4f5f6)；深色原始 var(--pai-bg-secondary, #262626) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:11`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:21` |
| --tt-codeblock-toolbar-text | #666666 | #a1a1aa | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-text-muted, #666666)；深色原始 var(--pai-text-muted, #a1a1aa) `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:12`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:22` |
| --tt-codeblock-bg | transparent | transparent | 局部选择器 .is-code .tiptap.ProseMirror；浅色原始 transparent；深色原始 transparent `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:26` |
| --tt-codeblock-border | transparent | transparent | 局部选择器 .is-code .tiptap.ProseMirror；浅色原始 transparent；深色原始 transparent `src/views/main/paiwork/components/work-editor/document/tiptap-node/code-block-node/code-block-node.scss:27` |
| --horizontal-rule-color | #eaeaec | #3f3f46 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-a-200, var(--pai-border, #dedee3))；深色原始 var(--tt-gray-dark-a-200, var(--pai-border, #333)) `src/views/main/paiwork/components/work-editor/document/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss:3`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss:6` |
| --tt-selection-color | #FFE8E7 | #ffc2bf | 局部选择器 .tiptap.ProseMirror / .tiptap-ai-suggestion--selected, .tiptap-ai-suggestion-diff--selected；浅色原始 #FFE8E7；深色原始 var(--tt-ai-diff-bg) `src/views/main/paiwork/components/work-editor/document/tiptap-node/diff-node/diff-node.scss:33`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/diff-node/diff-node.scss:172` |
| --tt-ai-diff-fg | 未定义 | #7d0f1f | 局部选择器 .tiptap.ProseMirror；浅色原始 None；深色原始 #7d0f1f `src/views/main/paiwork/components/work-editor/document/tiptap-node/diff-node/diff-node.scss:167` |
| --tt-ai-diff-bg | 未定义 | #ffc2bf | 局部选择器 .tiptap.ProseMirror；浅色原始 None；深色原始 #ffc2bf `src/views/main/paiwork/components/work-editor/document/tiptap-node/diff-node/diff-node.scss:168` |
| --tt-collaboration-carets-label | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-900)；深色原始 var(--tt-gray-dark-100)；light 含未解析引用 var(--tt-gray-light-900)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-gray-dark-100)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:2`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:12` |
| --link-text-color | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-brand-color-500)；深色原始 var(--tt-brand-color-400)；light 含未解析引用 var(--tt-brand-color-500)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-brand-color-400)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:3`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:13` |
| --thread-text | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-900)；深色原始 var(--tt-gray-dark-900)；light 含未解析引用 var(--tt-gray-light-900)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-gray-dark-900)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:4`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:14` |
| --placeholder-color | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-a-400)；深色原始 var(--tt-gray-dark-a-400)；light 含未解析引用 var(--tt-gray-light-a-400)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-gray-dark-a-400)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:5`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:15` |
| --thread-bg-color | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-color-yellow-inc-2)；深色原始 var(--tt-color-yellow-dec-2)；light 含未解析引用 var(--tt-color-yellow-inc-2)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-color-yellow-dec-2)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:6`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:16` |
| --tiptap-ai-insertion-color | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-brand-color-600)；深色原始 var(--tt-brand-color-400)；light 含未解析引用 var(--tt-brand-color-600)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-brand-color-400)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:9`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/paragraph-node/paragraph-node.scss:18` |
| --tt-mermaid-bg | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-a-50)；深色原始 var(--tt-gray-dark-a-50)；light 含未解析引用 var(--tt-gray-light-a-50)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-gray-dark-a-50)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:4`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:18` |
| --tt-mermaid-border | 未定义 | 未定义 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--tt-gray-light-a-200)；深色原始 var(--tt-gray-dark-a-200)；light 含未解析引用 var(--tt-gray-light-a-200)，源码未声明被引用基础变量，值留 null；dark 含未解析引用 var(--tt-gray-dark-a-200)，源码未声明被引用基础变量，值留 null `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:5`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:19` |
| --tt-mermaid-text | #191a1d | #f2f2f2 | 局部选择器 .tiptap.ProseMirror；浅色原始 #191a1d；深色原始 #f2f2f2 `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:8`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:20` |
| --tt-mermaid-line | #585a5f | #a1a1aa | 局部选择器 .tiptap.ProseMirror；浅色原始 #585a5f；深色原始 #a1a1aa `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:9`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:21` |
| --tt-mermaid-accent | #548dff | #548dff | 局部选择器 .tiptap.ProseMirror；浅色原始 #548dff；深色原始 #548dff `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:10`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:22` |
| --tt-mermaid-contrast-bg | #ffffff | #1a1a1e | 局部选择器 .tiptap.ProseMirror；浅色原始 #ffffff；深色原始 #1a1a1e `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:11`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:23` |
| --tt-mermaid-journey-0 | #a6c9ff | #4675b6 | 局部选择器 .tiptap.ProseMirror；浅色原始 #a6c9ff；深色原始 #4675b6 `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:12`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:24` |
| --tt-mermaid-journey-1 | #d5acfc | #8b6bb8 | 局部选择器 .tiptap.ProseMirror；浅色原始 #d5acfc；深色原始 #8b6bb8 `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:13`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:25` |
| --tt-mermaid-journey-2 | #dddfe1 | #4a4a50 | 局部选择器 .tiptap.ProseMirror；浅色原始 #dddfe1；深色原始 #4a4a50 `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:14`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:26` |
| --tt-mermaid-face-border | #fddc7f | #7a6a3a | 局部选择器 .tiptap.ProseMirror；浅色原始 #fddc7f；深色原始 #7a6a3a `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:15`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/mermaid-block-node/mermaid-block-node.scss:27` |
| --tt-checklist-bg-color | #ffffff | #1c1c1c | 局部选择器 .tiptap.ProseMirror；浅色原始 #ffffff；深色原始 var(--pai-card, #1c1c1c) `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:5`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:13` |
| --tt-checklist-bg-active-color | #1c1c1e | #f2f2f2 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-checkbox-checked-bg)；深色原始 var(--pai-checkbox-checked-bg) `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:6`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:14` |
| --tt-checklist-border-color | #8c8c8c | #71717a | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-text-faint)；深色原始 #71717a `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:7`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:15` |
| --tt-checklist-border-active-color | #1c1c1e | #f2f2f2 | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-checkbox-checked-bg)；深色原始 var(--pai-checkbox-checked-bg) `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:8`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:16` |
| --tt-checklist-check-icon-color | #ffffff | #1c1c1e | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-checkbox-checked-icon)；深色原始 var(--pai-checkbox-checked-icon) `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:9`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:17` |
| --tt-checklist-text-active | #666666 | #a1a1aa | 局部选择器 .tiptap.ProseMirror；浅色原始 var(--pai-text-muted)；深色原始 var(--pai-text-muted, #888888) `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:10`; `src/views/main/paiwork/components/work-editor/document/tiptap-node/list-node/list-node.scss:18` |
| --tt-codeblock-bg | #f4f5f6 | #262626 | 局部选择器 .pw-skill-prose；浅色原始 var(--pai-bg-secondary, #f4f5f6)；深色原始 var(--pai-bg-secondary, #262626) `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:199`; `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:320` |
| --tt-codeblock-text | #222222 | #f2f2f2 | 局部选择器 .pw-skill-prose；浅色原始 var(--pai-text, #222222)；深色原始 var(--pai-text, #f2f2f2) `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:200`; `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:321` |
| --tt-codeblock-border | #eaeaec | #3f3f46 | 局部选择器 .pw-skill-prose；浅色原始 var(--pai-border, #eaeaec)；深色原始 var(--pai-border, #3f3f46) `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:201`; `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:322` |
| --tt-codeblock-toolbar-bg | #f4f5f6 | #262626 | 局部选择器 .pw-skill-prose；浅色原始 var(--pai-bg-secondary, #f4f5f6)；深色原始 var(--pai-bg-secondary, #262626) `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:202`; `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:323` |
| --tt-codeblock-toolbar-text | #666666 | #a1a1aa | 局部选择器 .pw-skill-prose；浅色原始 var(--pai-text-muted, #666666)；深色原始 var(--pai-text-muted, #a1a1aa) `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:203`; `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:324` |
| --el-switch-on-color | #315f9e | #406495 | 局部选择器 .imported-skill-card / :deep(.el-switch)；浅色原始 var(--pai-primary)；深色原始 var(--pai-primary) `src/views/main/paiwork/components/import-skill/ImportedSkillCard.vue:224` |
| --el-switch-off-color | #a5a8af | #8c8c8c | 局部选择器 .imported-skill-card / :deep(.el-switch)；浅色原始 var(--pai-text-disabled)；深色原始 var(--pai-text-disabled) `src/views/main/paiwork/components/import-skill/ImportedSkillCard.vue:225` |
| --pp-opening-base | #222222 | #f2f2f2 | 局部选择器 .chat-empty-fs-help；浅色原始 var(--pai-text)；深色原始 var(--pai-text) `src/views/main/paiwork/components/work-chat/components/chat/Empty.vue:314` |
| --pp-opening-base | #315f9e | #406495 | 局部选择器 .chat-empty-hi-line；浅色原始 var(--theme-blue-100)；深色原始 var(--theme-blue-100) `src/views/main/paiwork/components/work-chat/components/chat/Empty.vue:321` |
| --pp-opening-base | #222222 | #f2f2f2 | 局部选择器 .chat-empty-help；浅色原始 var(--pai-text)；深色原始 var(--pai-text) `src/views/main/paiwork/components/work-chat/components/chat/Empty.vue:334` |
| --el-input-border-color | #eaeaec | #3f3f46 | 局部选择器 .work-chat-rename-dialog__textarea / :deep(.el-textarea)；浅色原始 var(--pai-border)；深色原始 var(--pai-border) `src/views/main/paiwork/components/work-chat/components/history/WorkChatRenameDialog.vue:92` |
| --el-input-hover-border-color | #eaeaec | #3f3f46 | 局部选择器 .work-chat-rename-dialog__textarea / :deep(.el-textarea)；浅色原始 var(--pai-border)；深色原始 var(--pai-border) `src/views/main/paiwork/components/work-chat/components/history/WorkChatRenameDialog.vue:93` |
| --el-input-focus-border-color | #c6c6c9 | #6b6b6b | 局部选择器 .work-chat-rename-dialog__textarea / :deep(.el-textarea)；浅色原始 var(--pai-ring)；深色原始 var(--pai-ring) `src/views/main/paiwork/components/work-chat/components/history/WorkChatRenameDialog.vue:94` |
| --run-log-row-h | 32px | 32px | 局部选择器 .run-log-row；浅色原始 32px；深色原始 32px `src/views/main/paiwork/components/work-chat/components/history/task.vue:2677` |
| --run-log-row-h | auto | auto | 局部选择器 .my-tasks-panel--aside / .my-tasks-aside-run-log / .run-log-row；浅色原始 auto；深色原始 auto `src/views/main/paiwork/components/work-chat/components/history/task.vue:3223` |
| --el-input-focus-border | #c6c6c9 | #6b6b6b | 局部选择器 .node-label-input；浅色原始 var(--pai-ring)；深色原始 var(--pai-ring) `src/views/main/paiwork/components/aside/work-tree/TreeNode.vue:1274` |
| --el-input-focus-border-color | #c6c6c9 | #6b6b6b | 局部选择器 .node-label-input；浅色原始 var(--pai-ring)；深色原始 var(--pai-ring) `src/views/main/paiwork/components/aside/work-tree/TreeNode.vue:1275` |
| --pp-opening-base | #315f9e | #406495 | 局部选择器 .assistant-landing-meet-line；浅色原始 var(--theme-blue-100)；深色原始 var(--theme-blue-100) `src/views/main/meetings/components/assistant/AssistantLanding.vue:159` |
| --pp-opening-base | #1c1c1e | #f2f2f2 | 局部选择器 .assistant-landing-brand；浅色原始 #1c1c1e；深色原始 #f2f2f2 `src/views/main/meetings/components/assistant/AssistantLanding.vue:170`; `src/views/main/meetings/components/assistant/AssistantLanding.vue:174` |
| --el-checkbox-text-color | #666666 | #a1a1aa | 局部选择器 .qr-tip-remind；浅色原始 var(--pai-text-muted)；深色原始 var(--pai-text-muted) `src/views/main/meetings/components/recording/QuickRecordTipDialog.vue:58` |
| --el-checkbox-checked-text-color | #666666 | #a1a1aa | 局部选择器 .qr-tip-remind；浅色原始 var(--pai-text-muted)；深色原始 var(--pai-text-muted) `src/views/main/meetings/components/recording/QuickRecordTipDialog.vue:59` |
| body → font-family | 'Manrope Variable', Arial, Helvetica, sans-serif | 'Manrope Variable', Arial, Helvetica, sans-serif | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/main.scss:29` |
| body :is(button, input, textarea, select, optgroup) → font-family | inherit | inherit | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/main.scss:41` |
| .ms-tag → border-radius | 3px | 3px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/typography.scss:43` |
| .el-dialog, .el-message-box → border-radius | 12px | 12px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/dialog.scss:4` |
| .el-popper.el-dropdown__popper.pai-status-dropdown-popper, .pai-status-dropdown-popper.el-popper, .pai-status-dropdown-popper → border-radius | 8px !important | 8px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/dropdown.scss:9` |
| .el-popper.el-dropdown__popper.pai-status-dropdown-popper, .pai-status-dropdown-popper.el-popper, .pai-status-dropdown-popper / .el-scrollbar, .el-scrollbar__view → border-radius | inherit | inherit | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/dropdown.scss:20` |
| .pai-status-dropdown.el-dropdown-menu, .status-bar-dropdown-menu.el-dropdown-menu → border-radius | 8px !important | 8px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/dropdown.scss:29` |
| .pai-status-dropdown.el-dropdown-menu, .status-bar-dropdown-menu.el-dropdown-menu / .el-dropdown-menu__item → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/dropdown.scss:39` |
| .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark → border-radius | 8px !important | 8px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/popover.scss:12` |
| .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark / &.pai-popover--compact, &.pai-popover-compact → border-radius | 8px !important | 8px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/popover.scss:29` |
| .pai-popover.el-popover.el-popper, .pai-popover.el-popper.is-light, .pai-popover.el-popper.is-dark / &.pai-popover--compact, &.pai-popover-compact → font-family | 'Manrope Variable', Arial, Helvetica, sans-serif | 'Manrope Variable', Arial, Helvetica, sans-serif | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/popover.scss:32` |
| .pai-tooltip.el-popper → border-radius | 12px !important | 12px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/tooltip.scss:7` |
| .el-popper.is-dark:not(.pai-tooltip):not(.pai-tooltip--wrap) → border-radius | 12px !important | 12px !important | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/tooltip.scss:51` |
| .el-checkbox__inner → border-radius | 4px | 4px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/element/checkbox.scss:22` |
| .pai-glass-tooltip → border-radius | 12px | 12px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/pai-glass-tooltip.scss:5` |
| *::-webkit-scrollbar-thumb → border-radius | 9999px | 9999px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/scrollbar.scss:18` |
| .pai-scrollbar / &::-webkit-scrollbar-thumb → border-radius | 9999px | 9999px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/scrollbar.scss:37` |
| @mixin pai-upcoming-date-trigger → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/fields.scss:27` |
| @mixin pai-upcoming-select-trigger → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/fields.scss:60` |
| @mixin pai-meeting-selection-rail / &::before → border-radius | 0 | 0 | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/fields.scss:99` |
| @mixin doc-code-size / .tiptap.ProseMirror, .pw-skill-prose, .large-doc-preview / .code-block-pre, .code-block-pre code, pre[class*='language-'], code[class*='language-'] → font-family | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace | ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace | 源码属性，不是新增 Token；保持该组件局部值 `src/styles/code-highlight.scss:24` |
| .pw-md / blockquote → border-radius | 0 4px 4px 0 | 0 4px 4px 0 | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:62` |
| .pw-md / code → font-family | 'SFMono-Regular', Menlo, Consolas, monospace | 'SFMono-Regular', Menlo, Consolas, monospace | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:66` |
| .pw-md / code → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:69` |
| .pw-md / pre → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:77` |
| .pw-md / table → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:95` |
| .pw-md / img → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:133` |
| .pw-split-resizer-line → border-radius | 999px | 999px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:170` |
| .pp-scroll::-webkit-scrollbar-thumb → border-radius | 9999px | 9999px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:198` |
| .pw-table-chrome → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:462` |
| .pw-table-chrome__actions → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:485` |
| .pw-table-chrome__btn → border-radius | 5px | 5px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:511` |
| .pw-table-chrome__tip → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:539` |
| .pw-table-clamp → border-radius | inherit | inherit | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:651` |
| .pw-table-fullscreen__panel → border-radius | 12px | 12px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:721` |
| .pw-table-fullscreen__circle-btn → border-radius | 50% !important | 50% !important | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:753` |
| .pw-table-fullscreen__tip → border-radius | 12px | 12px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:787` |
| .pw-table-fullscreen__body, .pw-table-fullscreen__body.pp-scroll → border-radius | inherit | inherit | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:807` |
| .pw-table-fullscreen__body .ref-link → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:895` |
| .pw-table-fullscreen__body .ref-link-private → border-radius | 8px | 8px | 源码属性，不是新增 Token；保持该组件局部值 `src/views/main/paiwork/styles/paiwork.scss:917` |
| .auth-vertical-page → font-family | 'Manrope Variable', Arial, Helvetica, sans-serif, Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif | 'Manrope Variable', Arial, Helvetica, sans-serif, Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/home/auth/auth-theme.scss:50` |
| .meeting-cert-page → font-family | Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif | Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/home/meeting-certification/pages/index.vue:564` |
| .pw-skill-prose → font-family | PingFang SC, system-ui, '楷体', 'Kaiti SC', 'KaiTi', serif | PingFang SC, system-ui, '楷体', 'Kaiti SC', 'KaiTi', serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/main/paiwork/components/plugins/styles/skill-prose.scss:6` |
| .kaiti / &:not(.partly) / :deep(.ProseMirror) → font-family | PingFang SC, system-ui, '楷体', 'Kaiti SC', 'KaiTi', serif | PingFang SC, system-ui, '楷体', 'Kaiti SC', 'KaiTi', serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/main/paiwork/components/work-editor/document/index.vue:2292` |
| .kaiti / &.partly / :deep(.ProseMirror) → font-family | 'KaiTi_Custom', Times New Roman, system-ui, Helvetica, Arial, sans-serif | 'KaiTi_Custom', Times New Roman, system-ui, Helvetica, Arial, sans-serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/main/paiwork/components/work-editor/document/index.vue:2308` |
| .detail-qa-badge → font-family | Arial, sans-serif | Arial, sans-serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/main/meetings/components/detail/content/past/qa/index.vue:111` |
| .compact-notice-toast → font-family | 'PingFang SC', sans-serif | 'PingFang SC', sans-serif | 实际 font-family；样例应使用此值渲染 Aa Bb 0123456789 · 字体示例 `src/views/main/paiwork/components/work-chat/components/CompactNoticeToast.vue:25` |


## 常用组件状态矩阵

| 组件 | 必须覆盖的状态 |
|---|---|
| Input / Textarea | 默认、hover、focus、已填、placeholder、disabled、readonly、error、清除 |
| Select / Dropdown | 默认、hover、focus/open、选中、无结果、disabled |
| Button | default、hover、active、focus-visible、disabled、loading |
| Checkbox | 未选、hover、focus、选中、半选、disabled |
| Radio | 未选、hover、focus、选中、disabled |
| Confirm / Message | 默认、成功、信息、警告、错误、关闭 |
| Toast | success、info、error、自动消失、手动关闭 |
| Dialog | 打开、输入中、校验错误、Save disabled、Cancel、Save、关闭 |
| 复合组件 | 默认、hover、active/selected、展开/open、loading、disabled、error |
