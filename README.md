<p align="center">
  <a href="https://wabulkai.in/v2/landing">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/wabulkai/wabulkai-api-docs/main/assets/logo-wordmark-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/wabulkai/wabulkai-api-docs/main/assets/logo-wordmark-light.png" />
      <img alt="WABulk AI" src="https://raw.githubusercontent.com/wabulkai/wabulkai-api-docs/main/assets/logo-wordmark-light.png" width="280" />
    </picture>
  </a>
</p>

<h1 align="center">WABulk AI — Google Sheets WhatsApp Bulk Sender</h1>

<p align="center">
  <a href="https://wabulkai.in/v2/landing"><img alt="Website" src="https://img.shields.io/badge/Website-wabulkai.in-10b981?style=flat-square" /></a>
  <a href="https://wabulkai.in/v2/register"><img alt="7-Day Free Trial" src="https://img.shields.io/badge/7--Day%20Free%20Trial-Start%20Now-facc15?style=flat-square" /></a>
  <a href="https://github.com/wabulkai/wabulkai-api-docs"><img alt="API Docs" src="https://img.shields.io/badge/REST%20API-Docs-06b6d4?style=flat-square" /></a>
  <a href="https://www.youtube.com/@WABulkAI"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-@WABulkAI-ef4444?style=flat-square&logo=youtube" /></a>
  <a href="https://www.facebook.com/wabulkai"><img alt="Facebook" src="https://img.shields.io/badge/Facebook-@wabulkai-1877f2?style=flat-square&logo=facebook" /></a>
  <a href="https://www.instagram.com/wabulkai/"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-@wabulkai-e4405f?style=flat-square&logo=instagram" /></a>
  <a href="https://x.com/wabulkai"><img alt="X" src="https://img.shields.io/badge/X-@wabulkai-000000?style=flat-square&logo=x" /></a>
</p>

> Send personalized, **anti-ban safe WhatsApp messages directly from Google Sheets** (works on Windows, Mac, Linux & Web — no Excel required!) using **Google Apps Script** and the **WABulk AI REST API**.

---

## 🚀 Quick Setup (3 Minutes)

1. **Create a free account** at [wabulkai.in/v2/register](https://wabulkai.in/v2/register) *(7-Day Free Trial, no credit card required)*, connect your WhatsApp number, and copy your `x-api-key` from **Developer Hub → API Keys**.
2. **Open a new Google Sheet** → go to **Extensions → Apps Script** → delete any existing code → paste the contents of **[`Code.gs`](./Code.gs)** → click **Save**.
3. **Reload the Google Sheet** → click the new top menu **`WABulk AI → Setup Template Sheet`**.
4. Paste your API Key into cell **`B3`**, add contacts starting from **Row 9**, then run **`WABulk AI → Send Pending Messages`**!

> **Note:** Google Apps Script executions have a ~6-minute time limit per run. Simply re-run **Send Pending Messages** to continue — rows already marked **`Sent`** are skipped automatically!

---

## 🌐 Official Links & Support

- **REST API Docs:** [github.com/wabulkai/wabulkai-api-docs](https://github.com/wabulkai/wabulkai-api-docs)
- **Excel Sender (VBA):** [github.com/wabulkai/wabulkai-excel-sender](https://github.com/wabulkai/wabulkai-excel-sender)
- **Pricing:** ₹299/month (India) | **$5 USD/month** (Global) • 0% AI Markup • 0% Per-Message Fee
- **Support:** `support@wabulkai.in` • WhatsApp: `+91 8016181551`

## License
Released under the [MIT License](./LICENSE).
