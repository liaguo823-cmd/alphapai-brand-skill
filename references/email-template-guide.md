# AlphaPai Overseas HTML Email Design & Template Guide

Canonical specification and reusable code (`templates/email/templates.js`) for AlphaPai's overseas product, notification, meeting assistant, and daily research report emails.

---

## 1. Visual System: 4 Approved Email Themes

All emails use a **`640 px` max-width** responsive table layout (`role="presentation"`, inline CSS, MSO conditional wrapper for Outlook, light `color-scheme`).

| Theme ID | Name | Outer Canvas | Header (`176 px` tall) | Brand Mark & Wordmark | Footer |
|---|---|---|---|---|---|
| `classic` | **A · Classic (品牌蓝)** | `#EDF5FF` (`#FFFFFF → #EDF5FF`) | `#315F9E` + `assets/banners/banner-classic-blue.png` (`640×200`, `right top`) | `36×36` `8px`-radius white icon tile + `26px` bold `Alpha` `#FFFFFF` / `Pai` `#B8D5FA` | `#315F9E` bg, `#FFFFFF` `10px` italic text |
| `mist` | **B · Blue Mist (弥散蓝)** | `#EDF5FF` (`#FFFFFF → #EDF5FF`) | `#F2F7FF` + `assets/banners/banner-blue-mist.png` (`right top`) | `36×36` icon tile + `112×36` `alphapai-wordmark-mist.png` (`#203B61` / `#6896D2`) | `#EAF3FF` (`linear-gradient(120deg, #F7FBFF, #DCECFF)`), `#3A5E8B` text |
| `deep` | **C · Deep Blue (深海蓝)** | `#EDF5FF` (`#FFFFFF → #EDF5FF`) | `#142D4F` + `assets/banners/banner-deep-blue.png` (`right top`) | `36×36` icon tile + `26px` bold `Alpha` `#FFFFFF` / `Pai` `#AACDF4` | `#142D4F` (`linear-gradient(120deg, #142D4F, #315F9E)`), `#FFFFFF` text |
| `clean` | **D · Clean White (简洁白)** | `#FFFFFF` (borderless sheet) | `#FFFFFF`, `padding: 40px 40px 44px` | `44×44` `alphapai-avatar-official.png` + `138×44` `alphapai-wordmark-blue.png` | `#FFFFFF` centered, `#5B6474` `12/19px` normal text, `#315F9E` link |

---

## 2. Typography & Content Styling

- **Client-Safe Font Stack**: `Arial, Helvetica, 'PingFang SC', sans-serif` (ensures identical rendering across Apple Mail, Gmail, and Outlook; `Manrope Variable` is loaded only as progressive enhancement for header wordmark).
- **Branded Themes (`classic` / `mist` / `deep`)**:
  - Card shell: `max-width: 640px`, `border: 1px solid #DFE8F4`, `border-radius: 10px`, `#FFFFFF` background.
  - Content padding: `38px 40px 20px` (mobile `<= 600px`: `30px 24px`).
  - Body text: `14px / 23px`, `#59677A`; inline `strong`: `600`, `#314761`; links: `600`, `#315F9E`.
  - Verification code (6-digit OTP): `padding: 21px 12px`, `border: 1px solid #CDDFF3`, `border-radius: 8px`, `background: #F3F8FF`, `color: #233E61`, `40px / 52px`, `700`, `letter-spacing: 10px`, centered.
- **Clean White Theme (`clean`)**:
  - Body text: `16px / 26px`, `#0B0D12`; prompt heading `22px / 30px` `700`; links `#315F9E` `600`.
  - Verification code box: `background: #F5F7FD`, borderless `12px` radius, `48px / 62px` `500`, `letter-spacing: 4px`, `#0B0D12`.
  - Security callout box: `padding: 20px 24px`, `border-radius: 12px`.

---

## 3. Specialized Content Blocks

### 3.1 Report / Daily Brief Data Tables (`.pw-table-chrome` Email Mapping)
Matched directly against AlphaPai's live overseas report table styling:
- **Outer shell**: `border: 1px solid #E4E4E7`, `border-radius: 8px`, `background: #FFFFFF`, horizontal scroll wrapper (`overflow-x: auto`, `table min-width: 500px`).
- **Header (`th`)**: `background: #F4F5F6`, `color: #8C8C8C`, `12px / 20px`, `weight: 500`, `text-transform: uppercase`, `letter-spacing: 0.48px`, `padding: 7px 8px`, `text-align: left`, `vertical-align: top`.
- **Body (`td`)**: `background: #FFFFFF`, `color: #666666`, `12px / 20px`, `padding: 7px 8px`.
- **Separators**: `1px solid #EDEDF0` bottom & right on inner cells; omit bottom border on last row and right border on last column.
- **Report Headings**: H1 `20px / 28px` `700` `#203B61`; section H2 `16px / 24px` `700` `#203B61` (`margin: 28px 0 12px`).
- **Preserve complete rows**: Never add height clamps, hidden rows, or fake app toolbars inside emails.

### 3.2 Meeting Assistant Reply Notification (`assistant` Scenario)
- Fixed sender: `AlphaPai Meeting <meeting_service@alphapai.ai>`; fixed subject: `[AlphaPai] Meeting Notification — Do Not Reply`.
- Structure: `H1` (`16/24px` `600` `#314761`: `AlphaPai Meeting Assistant`) → optional `Referenced meeting` bullet list (omit empty fields; timestamps `yyyy-MM-dd HH:mm:ss` verbatim) → `Your original message` neutral gray card (`#F5F5F5`, `padding: 16px`, `radius: 8px`; fallback text `No original message context available.`) → `AlphaPai reply` soft blue card (`#EFF6FF`, `padding: 16px`, `radius: 8px`).
- Inline images: Use `cid:` MIME attachments only—never raw external/presigned S3 URLs.
- Footer notice: `This is a notification-only email. Do not reply. Continue the conversation in AlphaPai.`

---

## 4. Official Scenario Registry & Code Reuse

`templates/email/templates.js` exports ready-to-run ES module helpers (`EMAIL_DESIGNS`, `EMAIL_TEMPLATES`, `renderEmail(kind, locale, values, designId)`):

| Scenario ID | English / Chinese Label | Default Sender |
|---|---|---|
| `verification` | Email verification code / 邮箱验证码 | `service@alphapai.ai` |
| `invitation` | Organization account invitation / 机构账号邀请 | `service@alphapai.ai` |
| `trial` | Trial expiration notification / 试用到期通知 | `service@alphapai.ai` |
| `reservation` | Meeting reservation reminder / 会议预约提醒 | `meeting_service@alphapai.ai` |
| `recording` / `minutes` | Meeting recording / minutes ready reminder | `meeting_service@alphapai.ai` |
| `assistant` | Meeting assistant reply notification / 会议助手回复通知 | `meeting_service@alphapai.ai` |
| `workspace` / `scheduled` | PaiWork manual email / Scheduled task digest | `noreply@alphapai.ai` |
| `report` | Daily brief / report (tab-delimited table auto-renderer) | `noreply@alphapai.ai` |

### Quick Usage Example (Node.js)
```js
import { renderEmail } from "./templates/email/templates.js"

// Render a Blue Mist daily report email in English
const html = renderEmail("report", "en", {}, "mist")

// Render a Classic verification code email
const otpHtml = renderEmail("verification", "en", { email: "lia@alphapai.ai", code: "482910" }, "classic")
```
> Note: Replace hosted asset URLs in `templates.js` with your production CDN origin or attach `assets/banners/*.png` and `assets/logos/alphapai-avatar-official.png` via MIME CID before production delivery.
