<p align="center">
  <img src=".github/assets/logo.png" width="150" alt="KapuyPanel logo">
</p>

<h1 align="center">KapuyPanel: cPanel MCP server for Claude, Codex and Antigravity</h1>

<p align="center">
  <b>Tell your hosting what to do.</b><br>
  A free Windows app that lets AI manage your cPanel hosting in plain words. It asks before every change, until you choose otherwise.
</p>

<p align="center">
  <a href="https://kapuypanel.vercel.app"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="https://github.com/HZSYR/KapuyPanel/releases/latest"><b>Download</b></a> &nbsp;·&nbsp;
  <a href="https://kapuypanel.vercel.app/#how"><b>Live simulation</b></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.13.0-DDA032">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-2E1D10?logo=windows&logoColor=white">
  <img src="https://img.shields.io/badge/Node.js-not%20needed-B9C95A">
  <img src="https://img.shields.io/badge/AI-Claude%20%7C%20Codex%20%7C%20Antigravity-F6CF6B">
  <img src="https://img.shields.io/badge/cPanel%20functions-902-DDA032">
</p>

<p align="center">
  <a href="https://kapuypanel.vercel.app/id/">🇮🇩&nbsp; Bahasa Indonesia</a> &nbsp;·&nbsp; <a href="https://kapuypanel.vercel.app/">🇬🇧&nbsp; English</a> &nbsp;·&nbsp; <a href="https://kapuypanel.vercel.app/zh/">🇨🇳&nbsp; 中文</a>
</p>

<p align="center">
  <a href="https://kapuypanel.vercel.app"><img src=".github/assets/hero.gif" width="860" alt="The KapuyPanel website: requests being typed next to the golden slime mascot"></a>
</p>

---

## What you can ask

> 💬 *“Upload this project to my site.”*
> 💬 *“Why does my site show error 500?”*
> 💬 *“Is there malware on my hosting?”*
> 💬 *“Renew the SSL certificate.”*
> 💬 *“Create a database for the shop.”*
> 💬 *“Analyze my domain — change nothing yet.”*

Your assistant prepares the work. KapuyPanel shows you **exactly what will change** in a window on your own screen and waits for your click. Read‑only actions run right away; anything that changes something asks first.

## How it works

```mermaid
flowchart LR
  You["You<br>ask in plain words"] --> AI["Your AI<br>picks the right function"]
  AI --> K{"KapuyPanel<br>on your PC"}
  K -- "only reads" --> C["Your cPanel<br>does the work"]
  K -- "changes something" --> W["Window on your screen"]
  W -- "Allow" --> C
  W -- "Deny" --> X["Nothing happens"]
  K -- "account access" --> B["Blocked for AI"]
```

Your AI never reaches your hosting directly. KapuyPanel sits in between and decides what happens to each request:

| Request | Example | What happens |
|---|---|---|
| Only reads | “Is my site healthy?” | Runs right away |
| Changes something | “Upload this project” | A window shows what will change and waits for your click. Two minutes without an answer means no. |
| Account access | “Change my cPanel password” | Blocked. Only you can do this, in cPanel. |

**[Try the live simulation](https://kapuypanel.vercel.app/#how)** and click Allow or Deny yourself.

## Features

| | |
|---|---|
| 🪟 **Approval window** | The final yes happens on your screen, where the AI can’t click for you. Allow once, allow 15 minutes, or deny. |
| 🎚️ **AI permissions** | Tired of clicking? Choose ask every time, automatic edits, or full access. |
| 📝 **WordPress** | Install, reinstall, delete, back up and restore. Manage accounts, plugins, themes and posts, even when a plugin breaks the site. |
| 🔌 **SFTP accounts** | Hosting or a VPS without cPanel? Log in with hostname, port, username and password to manage its files and databases. |
| 🗃️ **Database viewer** | Open a database in the app and look through its tables and rows. |
| 🧰 **902 cPanel functions** | Email, DNS, databases, SSL, PHP, cron, backups and more — the same list your AI searches. |
| 🛡️ **Malware check** | Looks over your hosting when your AI opens, up to once a day, and speaks up if something looks wrong. It only reads. |
| 🔒 **Protected login** | Your cPanel details stay protected and private on your own device. |
| 🌐 **Three languages** | The app speaks Indonesian, English and Chinese. |
| ⚡ **No Node.js needed** | Ships as a single app. Download, open, done. |

## A look inside

| | |
|---|---|
| <img src=".github/assets/security.webp" alt="Security page"> | <img src=".github/assets/health.webp" alt="Health check page"> |
| **Security** — what the last scan found, with the exact file | **Health check** — SSL, PHP, disk, logs, email and backups |
| <img src=".github/assets/files.webp" alt="Files page"> | <img src=".github/assets/accounts.webp" alt="Accounts page"> |
| **Files** — browse and upload yourself, no AI required | **Accounts** — log in once; every domain is added for you |

## Download & setup

1. **Download** the latest `KapuyPanel.zip` from the [**Releases**](https://github.com/HZSYR/KapuyPanel/releases) page.
2. **Unzip and open** `KapuyPanel.exe`. Keep both files (`KapuyPanel.exe` and `kapuy-engine.exe`) in the same folder. Nothing else to install.
3. **Log in** to cPanel with the same username and password you use in your browser (an API token works too). No cPanel? Choose **SFTP** and enter the hostname, port, username and password.
4. **Connect your AI** from the app, reopen your editor, and ask for something.

> **First launch:** because the app is new and not yet code‑signed, Windows SmartScreen may show a warning. Click **More info → Run anyway**.

## Security & privacy

- Nothing on your hosting changes without your **Allow** click.
- Your login stays **protected and private** on your own device.
- The security scan only **reads** — nothing is uploaded or modified.
- Your cPanel login is only used to talk to your own hosting.

## Questions

**Can Claude manage my cPanel?** Yes. KapuyPanel runs a cPanel MCP server on your PC and connects it to Claude, Codex and Antigravity.

**Does it work with shared hosting?** Yes, if you can log in to cPanel. Which functions work depends on your hosting plan.

**What if my hosting has no cPanel?** Log in with SFTP. Files and databases work; email, domains, SSL and the WordPress page need cPanel.

**Is it free?** Yes. You bring your own AI tool.

**Something not working?** [Open an issue](https://github.com/HZSYR/KapuyPanel/issues) and say what you asked and what happened. Please leave out passwords and tokens.

## Bahasa Indonesia

KapuyPanel adalah aplikasi Windows gratis untuk **mengelola cPanel pakai AI** (Claude, Codex, Antigravity) dengan bahasa sehari-hari: upload website, buat email dan database, atur DNS dan cron, sampai mencari penyebab error 500. Setiap perubahan menunggu kamu klik **Izinkan**, dan kamu bisa memilih mode Edit otomatis atau Akses penuh kalau capek klik.

1. Unduh `KapuyPanel.zip` dari halaman [Releases](https://github.com/HZSYR/KapuyPanel/releases/latest), lalu ekstrak.
2. Buka `KapuyPanel.exe` dan login ke cPanel, atau pakai SFTP (Hostname, Port, Username, Password) kalau hosting kamu tidak punya cPanel.
3. Sambungkan AI kamu, buka ulang editor, lalu minta sesuatu.

**[Lihat simulasi cara kerjanya](https://kapuypanel.vercel.app/id/#how)**

## 中文

KapuyPanel 是一款免费的 Windows 应用，让你用日常语言通过 AI（Claude、Codex、Antigravity）**管理 cPanel**：上传网站、创建邮箱和数据库、设置 DNS 和定时任务、查找 500 错误的原因。每一项改动都要等你点击**允许**。

1. 从 [Releases](https://github.com/HZSYR/KapuyPanel/releases/latest) 页面下载 `KapuyPanel.zip` 并解压。
2. 打开 `KapuyPanel.exe`，登录 cPanel。如果主机没有 cPanel，可以用 SFTP 登录（主机名、端口、用户名、密码）。
3. 连接你的 AI，重新打开编辑器，然后提出要求。

**[查看工作原理演示](https://kapuypanel.vercel.app/zh/#how)**

If KapuyPanel saves you time, a ⭐ helps other people find it.

## Notes

- Independent project — **not affiliated with cPanel, L.L.C.**
- This repository holds the **website and release builds only**; the application’s source code is not included.
- Website animations use components from [React Bits](https://reactbits.dev).
