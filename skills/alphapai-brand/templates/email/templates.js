import { REPORT_EXAMPLE } from "./report-example.js"

// Canonical AlphaPai overseas email copy (English & Chinese).
// Keep source wording and placeholders intact.
const FOOTER = {
  en: "This is an automated message from AlphaPai. Please do not reply to this email.",
  zh: "这是由 AlphaPai 自动发送的邮件。请勿回复此邮件。",
}
const EMAIL_FONT = "Arial,Helvetica,'PingFang SC',sans-serif"
const ASSET_BASE = "https://raw.githubusercontent.com/liaguo823-cmd/alphapai-brand-skill/main/skills/alphapai-brand/assets"
const BRAND_FONT = `${ASSET_BASE}/fonts/Manrope-Variable-Latin.woff2`
const BRAND_BACKGROUND = `${ASSET_BASE}/banners/banner-classic-blue.png`
const ASSISTANT_NOTICE = "This is a notification-only email. Do not reply. Continue the conversation in AlphaPai."
const ASSISTANT_EXAMPLE = Object.freeze({
  meeting: { title: "NVIDIA Q3 FY2027 Earnings Call", start_time: "2026-10-18 05:00:00", ticker: "NVDA", platform: "Zoom", meeting_type: "Earnings Call" },
  original_message: "What did management say about data center revenue guidance for next quarter?",
  assistant_reply: "Management guided next-quarter data center revenue to grow sequentially, citing continued demand for Blackwell systems and expanding supply. They noted that gross margin is expected to remain in the mid-70s range.",
  question_images: [], reply_images: [],
})

export const EMAIL_DESIGNS = Object.freeze([
  { id: "classic", en: "A · Classic", zh: "A · 品牌蓝", background: BRAND_BACKGROUND, header: "#315F9E", alpha: "#ffffff", pai: "#B8D5FA", footer: "#315F9E", footerText: "#ffffff", footerGradient: "" },
  { id: "mist", en: "B · Blue mist", zh: "B · 弥散蓝", background: `${ASSET_BASE}/banners/banner-blue-mist.png`, header: "#F2F7FF", alpha: "#203B61", pai: "#6896D2", footer: "#EAF3FF", footerText: "#3A5E8B", footerGradient: "linear-gradient(120deg,#f7fbff 0%,#dcecff 100%)" },
  { id: "deep", en: "C · Deep blue", zh: "C · 深海蓝", background: `${ASSET_BASE}/banners/banner-deep-blue.png`, header: "#142D4F", alpha: "#ffffff", pai: "#AACDF4", footer: "#142D4F", footerText: "#ffffff", footerGradient: "linear-gradient(120deg,#142d4f 0%,#315f9e 100%)" },
  { id: "clean", en: "D · Clean white", zh: "D · 简洁白", background: "", header: "#FFFFFF", alpha: "#0B0D12", pai: "#2A66F6", footer: "#FFFFFF", footerText: "#5B6474", footerGradient: "" },
].map(design => Object.freeze(design)))

export function getEmailDesign(id = "classic") {
  return EMAIL_DESIGNS.find(design => design.id === id) || EMAIL_DESIGNS[0]
}

export const EMAIL_TEMPLATES = [
  {
    id: "verification", group: 0, caseNumber: 1,
    en: {
      label: "Email verification code", subject: "Your AlphaPai verification code: {{code}}", footer: FOOTER.en,
      body: `Hi {{email}},

Your AlphaPai verification code is:

# {{code}}

This code is valid for **5 minutes**. Please enter it on the verification page to continue.

For your security:

- Never share this code with anyone. AlphaPai will **never** ask for your verification code via email, phone, or chat.
- If you did not request this code, please ignore this email — your account remains secure.

Need help? Contact us at **support@alphapai.ai** or visit our Help Center at https://www.alphapai.ai/support.

Best regards, **The AlphaPai Team**`,
    },
    zh: {
      label: "邮箱验证码", subject: "你的 AlphaPai 验证码：{{code}}", footer: FOOTER.zh,
      body: `你好，{{email}}：

你的 AlphaPai 验证码是：

# {{code}}

此验证码在 **5 分钟**内有效。请在验证页面输入，以继续操作。

为了你的安全：

- 切勿与任何人分享此验证码。AlphaPai **绝不会**通过邮件、电话或聊天向你索取验证码。
- 如果你未申请此验证码，请忽略本邮件 — 你的账号仍然安全。

需要帮助？请通过 **support@alphapai.ai** 联系我们，或访问帮助中心 https://www.alphapai.ai/support。

祝好，**AlphaPai 团队**`,
    },
  },
  {
    id: "invitation", group: 0, caseNumber: 2,
    en: {
      label: "Organization account invitation", subject: "You've been invited to join {{organization_name}} on AlphaPai", footer: FOOTER.en,
      body: `Hi there,

Good news — **{{organization_name}}** has created an AlphaPai account for you.

**Your account details:**

- Login email: **{{email}}**
- Organization: **{{organization_name}}**

**How to get started (takes less than a minute):**

1. Go to https://www.alphapai.ai/login
2. Enter your email address above and choose **"Log in with verification code"**
3. We'll send a 6-digit code to this inbox — enter it and you're in

No password setup is required. Once logged in, you'll have access to your organization's workspace and all features included in your plan.

If you aren't expecting this invitation or have any questions, please contact your organization's administrator, or reach us at **support@alphapai.ai**.

Welcome aboard! **The AlphaPai Team**`,
    },
    zh: {
      label: "机构账号邀请", subject: "你已受邀在 AlphaPai 上加入 {{organization_name}}", footer: FOOTER.zh,
      body: `你好：

好消息 — **{{organization_name}}** 已为你创建了 AlphaPai 账号。

**你的账号信息：**

- 登录邮箱：**{{email}}**
- 所属机构：**{{organization_name}}**

**如何开始使用（不到一分钟）：**

1. 前往 https://www.alphapai.ai/login
2. 输入上述邮箱地址，并选择 **“验证码登录”**
3. 我们会向此邮箱发送一个 6 位验证码 — 输入后即可登录

无需设置密码。登录后，你即可访问所属机构的工作区，以及你的方案包含的所有功能。

如果你未预期收到此邀请或有任何疑问，请联系所属机构的管理员，或通过 **support@alphapai.ai** 联系我们。

欢迎加入！**AlphaPai 团队**`,
    },
  },
  {
    id: "trial", group: 1, caseNumber: 3,
    en: {
      label: "Trial expiration notification", subject: "Your AlphaPai trial has ended — keep your momentum with Pro", footer: FOOTER.en,
      body: `Hi {{user_name}},

Your AlphaPai free trial ended on **{{trial_end_date}}**. We hope you enjoyed exploring what AlphaPai can do for you.

**Your account has moved to the Free plan**, which means:

- Some premium features are now limited or unavailable
- Your data and history remain safely stored — nothing has been deleted

**Upgrade to Pro to unlock:**

- Full access to all premium features
- Higher usage limits
- Priority customer support

👉 **Upgrade now:** https://www.alphapai.ai/pricing

If you have questions about plans or billing, we're happy to help — contact us at **support@alphapai.ai** or visit https://www.alphapai.ai/support.

Thanks for trying AlphaPai! **The AlphaPai Team**`,
    },
    zh: {
      label: "试用到期通知", subject: "你的 AlphaPai 试用已结束 — 升级 Pro，继续前进", footer: FOOTER.zh,
      body: `你好，{{user_name}}：

你的 AlphaPai 免费试用已于 **{{trial_end_date}}** 结束。希望你喜欢探索 AlphaPai 能为你带来的帮助。

**你的账号已转为 Free 方案**，这意味着：

- 部分高级功能现已受限或不可用
- 你的数据和历史记录仍然安全保存 — 没有任何内容被删除

**升级 Pro 即可解锁：**

- 完整访问所有高级功能
- 更高的使用额度
- 优先客户支持

👉 **立即升级：** https://www.alphapai.ai/pricing

如果你对方案或账单有疑问，我们很乐意提供帮助 — 请通过 **support@alphapai.ai** 联系我们，或访问 https://www.alphapai.ai/support。

感谢你试用 AlphaPai！**AlphaPai 团队**`,
    },
  },
  {
    id: "reservation", group: 2, caseNumber: 4, sender: "meeting_service@alphapai.ai",
    en: {
      label: "Meeting reservation reminder", subject: "Re: Original Email Subject from the User",
      body: `✅ Got it! Your meeting reservation is successful😊

----------------------------------------- Original Email -----------------------------------------

{{original_email}}`,
    },
    zh: {
      label: "会议预约提醒", subject: "回复：用户原始邮件主题",
      body: `✅ 收到！你的会议预约成功😊

----------------------------------------- 原始邮件 -----------------------------------------

{{original_email}}`,
    },
  },
  // Unspecified scenarios remain blank; assistant uses the supplied notice below.
  // The sending service or user owns dynamic content; do not invent messages.
  ...[
    { id: "recording", group: 2, caseNumber: 5, sender: "meeting_service@alphapai.ai", labels: ["Meeting recording reminder", "会议录制提醒"] },
    { id: "minutes", group: 2, caseNumber: 6, sender: "meeting_service@alphapai.ai", labels: ["Meeting minutes ready reminder", "会议纪要生成提醒"] },
    { id: "assistant", group: 3, caseNumber: 7, senderName: "AlphaPai Meeting", sender: "meeting_service@alphapai.ai", labels: ["Meeting assistant reply notification", "会议助手回复通知"] },
    { id: "workspace", group: 4, caseNumber: 8, sender: "noreply@alphapai.ai", labels: ["PaiWork manual email", "Paiwork 手动发信"] },
    { id: "scheduled", group: 4, caseNumber: null, sender: "noreply@alphapai.ai", labels: ["Scheduled task digest", "定时任务推送"] },
  ].map(({ labels, ...template }) => template.id === "assistant" ? ({
    ...template, format: "meeting-assistant",
    en: { label: labels[0], subject: "[AlphaPai] Meeting Notification — Do Not Reply", body: "{{assistant_reply}}", footer: ASSISTANT_NOTICE },
    zh: { label: labels[1], subject: "[AlphaPai] Meeting Notification — Do Not Reply", body: "{{assistant_reply}}", footer: ASSISTANT_NOTICE },
  }) : ({
    ...template,
    en: { label: labels[0], subject: "{{subject}}", body: "{{body}}", pending: true },
    zh: { label: labels[1], subject: "{{subject}}", body: "{{body}}", pending: true },
  })),
  {
    id: "report", group: 4, caseNumber: null, sender: "noreply@alphapai.ai", format: "report",
    en: { label: "Daily brief / report", subject: "{{subject}}", body: "{{body}}" },
    zh: { label: "日报 / 报告", subject: "{{subject}}", body: "{{body}}" },
  },
]

// Five business domains plus the daily report template.
// Keep the separately requested scheduled-task template accessible by its old URL.
export const PRD_EMAIL_TEMPLATES = EMAIL_TEMPLATES.filter(template => template.id !== "scheduled")

export function normalizeLocale(locale = "en") {
  return /^zh(?:-|_|$)/i.test(locale) ? "zh" : "en"
}

export function getEmail(kind = "verification", locale = "en", values = {}) {
  const template = EMAIL_TEMPLATES.find(item => item.id === kind) || EMAIL_TEMPLATES[0]
  const assistantDefaults = Object.keys(values).length ? { meeting: null, original_message: null, assistant_reply: "", question_images: [], reply_images: [] } : ASSISTANT_EXAMPLE
  const vars = { code: "962777", ...(template.id === "report" ? { subject: REPORT_EXAMPLE.split("\n")[0], body: REPORT_EXAMPLE } : {}), ...(template.id === "assistant" ? assistantDefaults : {}), ...values }
  if (!/^\d{6}$/.test(vars.code)) throw new Error("Verification code must contain exactly six digits")
  const fill = value => {
    if (typeof value === "string") return value.replace(/\{\{(\w+)\}\}/g, (placeholder, key) => String(vars[key] ?? placeholder))
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fill(item)]))
    return value
  }
  return { id: template.id, format: template.format, senderName: template.senderName || "AlphaPai", sender: template.sender || "service@alphapai.ai", ...fill(template[normalizeLocale(locale)]), ...(template.id === "assistant" ? { meeting: vars.meeting, original_message: vars.original_message, assistant_reply: vars.assistant_reply, question_images: vars.question_images, reply_images: vars.reply_images } : {}) }
}

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char])
const textStyle = "margin:0 0 16px;color:#59677a;font-size:14px;line-height:23px;overflow-wrap:anywhere;word-break:break-word;"

// Format only source emphasis and known AlphaPai links after escaping all input.
// Raw HTML and arbitrary Markdown links are never executed.
function renderInline(text, clean = false) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, `<strong style="font-weight:600;color:${clean ? "#0B0D12" : "#314761"};">$1</strong>`)
    .replace(/https:\/\/www\.alphapai\.ai(?:\/(?:support|login|pricing))?/g, url => `<a href="${url}" target="_blank" rel="noopener" style="color:${clean ? "#315F9E" : "#315f9e"};font-weight:600;">${url}</a>`)
    .replace(/support@alphapai\.ai/g, `<a href="mailto:support@alphapai.ai" style="color:${clean ? "#315F9E" : "#315f9e"};font-weight:600;">support@alphapai.ai</a>`)
}

function renderBody(body, verification, clean = false) {
  const blocks = body.split(/\n\n+/)
  const bodyStyle = clean ? "margin:0 0 20px;color:#0B0D12;font-size:16px;line-height:26px;overflow-wrap:anywhere;word-break:break-word;" : textStyle
  return blocks.map((block, index) => {
    if (clean && verification) {
      if (index > 0 && /^(?:For your security:|为了你的安全：)$/.test(blocks[index - 1])) return ""
      if (/^(?:For your security:|为了你的安全：)$/.test(block) && blocks[index + 1]?.split("\n").every(line => /^- /.test(line))) {
        return `<div class="email-security" style="margin:28px 0;padding:20px 24px;border-radius:12px;"><p style="${bodyStyle}margin-bottom:8px;font-weight:600;">${renderInline(block, true)}</p>${renderBody(blocks[index + 1], false, true)}</div>`
      }
      if (/^# \d{6}$/.test(block)) return `<div class="verification-code" style="margin:24px 0;padding:24px 12px;border:0;border-radius:12px;background:#F5F7FD;color:#0B0D12;font-family:${EMAIL_FONT};font-size:48px;line-height:62px;font-weight:500;letter-spacing:4px;text-align:center;">${escapeHtml(block.slice(2))}</div>`
      if (index === 1) return `<p style="${bodyStyle}font-size:22px;line-height:30px;font-weight:700;">${renderInline(block, true)}</p>`
    }
    if (verification && /^# \d{6}$/.test(block)) return `<div class="verification-code" style="margin:24px 0;padding:21px 12px;border:1px solid #cddff3;border-radius:8px;background:#f3f8ff;color:#233e61;font-family:${EMAIL_FONT};font-size:40px;line-height:52px;font-weight:700;letter-spacing:10px;text-align:center;">${escapeHtml(block.slice(2))}</div>`
    if (!clean && verification && index === 1) return `<p class="verification-prompt" style="${bodyStyle.replace("color:#59677a;", "color:#314761;")}font-size:16px;line-height:25px;font-weight:600;">${renderInline(block)}</p>`
    const lines = block.split("\n")
    const unordered = lines.every(line => /^- /.test(line))
    const ordered = lines.every(line => /^\d+\. /.test(line))
    if (unordered || ordered) {
      const tag = ordered ? "ol" : "ul"
      return `<${tag} style="${bodyStyle}padding-left:22px;">${lines.map(line => `<li style="margin:6px 0;padding-left:3px;">${renderInline(line.replace(/^(?:- |\d+\. )/, ""), clean)}</li>`).join("")}</${tag}>`
    }
    return `<p style="${bodyStyle}">${lines.map(line => renderInline(line, clean)).join("<br>")}</p>`
  }).join("\n")
}

function renderAssistantNotice(mail) {
  const title = text => `<h2 style="margin:24px 0 12px;color:#314761;font-size:14px;line-height:23px;font-weight:600;">${escapeHtml(text)}</h2>`
  const images = (items, role) => (Array.isArray(items) ? items : []).flatMap(item => {
    const cid = typeof item?.cid === "string" ? item.cid.replace(/^cid:/i, "") : ""
    if (!/^[A-Za-z0-9][A-Za-z0-9._@+-]{0,199}$/.test(cid)) return []
    return [`<img class="assistant-inline-image" src="cid:${cid}" alt="${escapeHtml(item.alt || role)}" style="display:block;max-width:100%;height:auto;margin:12px 0 0;border:0;">`]
  }).join("")
  const questionImages = images(mail.question_images, "Original message image")
  const replyImages = images(mail.reply_images, "AlphaPai reply image")
  const question = typeof mail.original_message === "string" ? mail.original_message : ""
  const reply = typeof mail.assistant_reply === "string" ? mail.assistant_reply : ""
  const fields = [["Title", "title"], ["Start time", "start_time"], ["Ticker", "ticker"], ["Platform", "platform"], ["Meeting type", "meeting_type"]]
  const meetingRows = mail.meeting && typeof mail.meeting === "object" ? fields.flatMap(([label, key]) => {
    let value = mail.meeting[key]
    if (value == null || !String(value).trim()) return []
    value = String(value)
    if (key === "start_time") value = value.match(/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}/)?.[0].replace("T", " ") || value
    return [`<li style="margin:4px 0;"><strong style="font-weight:600;">${label}:</strong> ${escapeHtml(value)}</li>`]
  }).join("") : ""
  const text = value => escapeHtml(value).replace(/\r?\n/g, "<br>")
  return `<div class="assistant-notice"><h1 style="margin:0 0 24px;color:#314761;font-size:16px;line-height:24px;font-weight:600;">AlphaPai Meeting Assistant</h1>${meetingRows ? `<section class="assistant-meeting">${title("Referenced meeting")}<ul style="${textStyle}padding-left:22px;">${meetingRows}</ul></section>` : ""}${title("Your original message")}<div class="assistant-question" style="padding:16px;border-radius:8px;background:#f5f5f5;color:#59677a;font-size:14px;line-height:23px;overflow-wrap:anywhere;">${text(question.trim() ? question : questionImages ? "" : "No original message context available.")}${questionImages}</div>${title("AlphaPai reply")}<div class="assistant-answer" style="padding:16px;border-radius:8px;background:#eff6ff;color:#59677a;font-size:14px;line-height:23px;overflow-wrap:anywhere;">${text(reply)}${replyImages}</div></div>`
}

// Overseas live .pw-table-chrome styles, resolved to email-safe inline values.
function renderReportTable(rows, clean) {
  const cells = (row, header, lastRow = false) => row.map((cell, column) => {
    const tag = header ? "th" : "td"
    const border = `border-bottom:${lastRow ? "0" : "1px solid #ededf0"};border-right:${column === row.length - 1 ? "0" : "1px solid #ededf0"};`
    const type = header ? "background:#f4f5f6;color:#8c8c8c;font-size:12px;line-height:20px;font-weight:500;text-transform:uppercase;letter-spacing:0.48px;" : "background:#ffffff;color:#666666;"
    return `<${tag}${header ? ' scope="col"' : ""} style="padding:7px 8px;${border}text-align:left;vertical-align:top;${type}">${renderInline(cell, clean)}</${tag}>`
  }).join("")
  return `<div class="report-table-shell" style="width:100%;margin:12px 0 2px;overflow:hidden;border:1px solid #e4e4e7;border-radius:8px;background:#ffffff;"><div class="report-table-scroll" style="width:100%;max-width:100%;overflow-x:auto;"><table class="report-table" cellpadding="0" cellspacing="0" style="width:100%;min-width:500px;border-collapse:separate;border-spacing:0;word-break:normal;overflow-wrap:normal;font-size:12px;line-height:20px;text-align:left;"><thead><tr>${cells(rows[0], true)}</tr></thead><tbody>${rows.slice(1).map((row, index) => `<tr>${cells(row, false, index === rows.length - 2)}</tr>`).join("")}</tbody></table></div></div>`
}

function renderReport(body, clean = false) {
  const lines = String(body).split("\n")
  const output = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (!line.trim()) continue
    if (line.includes("\t")) {
      const rows = []
      while (i < lines.length && lines[i].includes("\t")) rows.push(lines[i++].split("\t"))
      i--
      output.push(renderReportTable(rows, clean))
    } else if (i === 0) {
      output.push(`<h1 class="report-title" style="margin:0 0 16px;color:#203B61;font-size:20px;line-height:28px;font-weight:700;">${renderInline(line, clean)}</h1>`)
    } else if (/^[A-F]\. /.test(line)) {
      output.push(`<h2 class="report-section" style="margin:28px 0 12px;color:#203B61;font-size:16px;line-height:24px;font-weight:700;">${renderInline(line, clean)}</h2>`)
    } else {
      output.push(`<p style="${textStyle}">${renderInline(line, clean)}</p>`)
    }
  }
  return `<div class="email-report">${output.join("\n")}</div>`
}

function renderCleanEmail(mail, zh, blankBody, footer) {
  return `<!doctype html><html lang="${zh ? "zh-CN" : "en"}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escapeHtml(mail.subject)}</title><style>@font-face{font-family:'Manrope Variable';font-style:normal;font-weight:200 800;font-display:swap;src:url('${BRAND_FONT}') format('woff2');}html,body{margin:0;padding:0;}*{box-sizing:border-box;}a:focus-visible{outline:2px solid #315F9E;outline-offset:3px;}@media(max-width:600px){.email-header{padding:32px 24px 36px!important;}.email-content{padding:0 24px 20px!important;}.email-footer{padding:24px 24px 36px!important;}.verification-code{font-size:34px!important;line-height:46px!important;letter-spacing:3px!important;}.email-security{padding:20px!important;}}@media(max-width:380px){.email-header{padding-left:20px!important;padding-right:20px!important;}.email-content{padding-left:20px!important;padding-right:20px!important;}.email-footer{padding-left:20px!important;padding-right:20px!important;}}</style></head>
<body class="email-clean" style="margin:0;background-color:#FFFFFF;color:#0B0D12;font-family:${EMAIL_FONT};">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;">${escapeHtml(mail.subject)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF;"><tr><td class="email-canvas" align="center" style="padding:0;">
<!--[if mso]><table role="presentation" width="640" align="center"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;table-layout:fixed;background:#FFFFFF;">
<tr><td class="email-header" bgcolor="#FFFFFF" style="padding:40px 40px 44px;background-color:#FFFFFF;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="padding:0 8px 0 0;vertical-align:middle;"><img src="${ASSET_BASE}/logos/alphapai-avatar-official.png" alt="" width="44" height="44" style="display:block;width:44px;height:44px;object-fit:contain;border:0;"></td><td style="vertical-align:middle;"><img src="${ASSET_BASE}/logos/alphapai-wordmark-blue.png" alt="AlphaPai" width="138" height="44" style="display:block;width:138px;height:44px;max-width:100%;border:0;"></td></tr></table></td></tr>
<tr><td class="email-content${blankBody ? " email-content-empty" : ""}"${blankBody ? ' height="300"' : ""} style="padding:0 40px 20px;${blankBody ? "height:300px;" : ""}color:#0B0D12;font-size:16px;line-height:26px;overflow-wrap:anywhere;word-break:break-word;">
${blankBody ? "" : mail.format === "meeting-assistant" ? renderAssistantNotice(mail) : mail.format === "report" ? renderReport(mail.body, true) : renderBody(mail.body, mail.id === "verification", true)}
</td></tr>
<tr><td class="email-footer" bgcolor="#FFFFFF" style="padding:24px 40px 40px;background-color:#FFFFFF;color:#5B6474;text-align:center;font-size:12px;line-height:19px;font-style:normal;">
<p style="margin:0;color:#5B6474;font-size:12px;line-height:19px;font-style:normal;">${escapeHtml(footer)}</p>
<p style="margin:12px 0 0;color:#5B6474;font-size:12px;line-height:19px;font-style:normal;">AlphaPai · <a href="https://www.alphapai.ai" target="_blank" rel="noopener" style="color:#315F9E;font-weight:600;">https://www.alphapai.ai</a></p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`
}

export function renderEmail(kind = "verification", locale = "en", values = {}, designId = "classic") {
  const mail = getEmail(kind, locale, values)
  const design = getEmailDesign(designId)
  const zh = normalizeLocale(locale) === "zh"
  const blankBody = mail.pending && (!mail.body.trim() || mail.body.trim() === "{{body}}")
  const footer = mail.footer || FOOTER[zh ? "zh" : "en"]
  if (design.id === "clean") return renderCleanEmail(mail, zh, blankBody, footer)
  const mobileArtwork = design.id === "classic" ? "@media(max-width:600px){.email-header{background-size:cover!important;background-position:30% top!important;}}" : "@media(max-width:600px){.email-header{background-size:cover!important;background-position:25% top!important;}}"
  const brandPlacement = design.id === "mist" ? ".email-header{background-position:right top!important;}@media(max-width:600px){.email-header{background-position:25% top!important;}}" : ""
  return `<!doctype html><html lang="${zh ? "zh-CN" : "en"}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escapeHtml(mail.subject)}</title><style>@font-face{font-family:'Manrope Variable';font-style:normal;font-weight:200 800;font-display:swap;src:url('${BRAND_FONT}') format('woff2');}html,body{margin:0;padding:0;}*{box-sizing:border-box;}a{color:#315f9e;}a:focus-visible{outline:2px solid #315f9e;outline-offset:3px;}.email-footer a:focus-visible{outline-color:${design.footerText};}@media(max-width:600px){.email-canvas{padding:24px 12px!important;}.email-content{padding:30px 24px!important;}.email-header{height:148px!important;padding:28px 24px!important;background-size:540px 169px!important;}.verification-code{font-size:34px!important;letter-spacing:7px!important;}.email-footer{padding:22px 24px!important;}}@media(max-width:380px){.email-canvas{padding:16px 8px!important;}.email-content{padding:26px 20px!important;}.verification-code{font-size:30px!important;letter-spacing:5px!important;}}${mobileArtwork}${brandPlacement}</style></head>
<body style="margin:0;background-color:#edf5ff;font-family:${EMAIL_FONT};">
<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;">${escapeHtml(mail.subject)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#edf5ff;background-image:linear-gradient(180deg,#ffffff 0%,#edf5ff 100%);"><tr><td class="email-canvas" align="center" style="padding:40px 28px 36px;">
<!--[if mso]><table role="presentation" width="640" align="center"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;${mail.format === "report" ? "table-layout:fixed;" : ""}border:1px solid #dfe8f4;border-radius:10px;background:#ffffff;overflow:hidden;">
<tr><td class="email-header" height="176" valign="middle" bgcolor="${design.header}" background="${design.background}" style="height:176px;padding:38px 40px;background-color:${design.header};background-image:url('${design.background}');background-position:right top;background-repeat:no-repeat;background-size:640px 200px;border-radius:9px 9px 0 0;">
<table role="presentation" class="email-brand" cellpadding="0" cellspacing="0"><tr><td width="46" style="width:46px;padding:0 10px 0 0;vertical-align:middle;"><img class="email-brand-icon" src="${ASSET_BASE}/logos/alphapai-avatar-official.png" alt="" width="36" height="36" style="display:block;width:36px;height:36px;background:#ffffff;border-radius:8px;border:0;"></td><td style="vertical-align:middle;white-space:nowrap;">${design.id === "mist" ? `<img class="email-brand-wordmark" src="${ASSET_BASE}/logos/alphapai-wordmark-mist.png" alt="AlphaPai" width="112" height="36" style="display:block;width:112px;height:36px;border:0;">` : `<p style="margin:0;font-size:26px;line-height:34px;font-weight:700;letter-spacing:-1px;color:${design.alpha};">Alpha<span style="color:${design.pai};">Pai</span></p>`}</td></tr></table></td></tr>
<tr><td class="email-content${blankBody ? " email-content-empty" : ""}"${blankBody ? ' height="300"' : ""} style="padding:38px 40px 20px;${blankBody ? "height:300px;" : ""}overflow-wrap:anywhere;word-break:break-word;">
${blankBody ? "" : mail.format === "meeting-assistant" ? renderAssistantNotice(mail) : mail.format === "report" ? renderReport(mail.body) : renderBody(mail.body, mail.id === "verification")}
</td></tr>
<tr><td class="email-footer" bgcolor="${design.footer}" style="padding:22px 40px;background-color:${design.footer};${design.footerGradient ? `background-image:${design.footerGradient};` : ""}color:${design.footerText};border-radius:0 0 9px 9px;">
<p style="margin:0;color:${design.footerText};font-size:10px;line-height:17px;font-style:italic;">${escapeHtml(footer)}</p>
<p style="margin:12px 0 0;font-size:10px;line-height:17px;color:${design.footerText};font-style:italic;">AlphaPai · <a href="https://www.alphapai.ai" target="_blank" rel="noopener" style="color:${design.footerText};font-weight:600;">https://www.alphapai.ai</a></p>
</td></tr></table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`
}
