# 🔐 Check My Password

> **Real-time password strength analysis with entropy calculation, breach suggestions, and visual feedback — 100% client-side, zero data transmitted.**

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/vanilla-JS-f7df1e?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/your-username/check-my-password/pulls)
[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-%23DA552E?logo=producthunt&logoColor=white)](https://www.producthunt.com/posts/check-my-password)

**→ [check-my-password.com](https://check-my-password.com)**

---

## 🧠 Overview

Check My Password is a privacy-first, zero-dependency web tool that analyzes password strength in real time — right in your browser. Everything runs client-side: your password never touches a server, never gets logged, never leaves your device.

It evaluates your password across **six security criteria**, calculates **Shannon entropy** to estimate **crack time**, and provides **instant visual feedback** with a color-coded strength bar. Need a better password? The built-in **cryptographically random password generator** creates strong, high-entropy passwords with a single click.

A complete **[password security guide](https://check-my-password.com/guide)** — covering entropy, common attacks, two-factor authentication, and best practices — is included and available in English and French.

---

## ✨ Features

- ✅ **Real-time strength analysis** — score out of 100 with color-coded bar (weak → very strong)
- ✅ **Entropy-based crack time estimation** — from seconds to millions of years
- ✅ **Six criteria checklist** — length, uppercase, lowercase, numbers, special characters, common-password detection (top 100+ list)
- ✅ **Privacy first** — 100 % client-side JavaScript; nothing is stored, sent, or logged
- ✅ **Built-in password generator** — cryptographically secure, 20-char default, Fisher-Yates shuffled
- ✅ **One-click copy** — copy generated passwords to clipboard with visual feedback
- ✅ **i18n support** — English and French, with Schema.org HowTo and FAQ structured data
- ✅ **Responsive design** — works on desktop, tablet, and mobile
- ✅ **Password security guide** — comprehensive `/guide/` with English and French versions
- ✅ **Ad-supported** — free to use, supported by non-intrusive Google AdSense placements

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Markup** | Vanilla HTML5 with Schema.org microdata (HowTo, FAQPage, QA) |
| **Styling** | Pure CSS — dark theme, glass-morphism header, responsive layout |
| **Logic** | Vanilla JavaScript (ES6) — no frameworks, no npm, no build step |
| **i18n** | Custom lightweight translator — JSON key-value pairs, runtime switching |
| **Analytics** | None. Zero telemetry, zero cookies for tracking |
| **Ads** | Google AdSense (non-intrusive, respects user privacy) |
| **Deployment** | Static site — any web server, CDN, or GitHub Pages |

Everything is **vanilla**. No React, no Vue, no jQuery, no build tools, no server runtime. The entire tool is a single HTML file + one CSS file + two JS files (checker + translator). The guide is a separate HTML page.

---

## 🚀 Local Development

```bash
git clone https://github.com/your-username/check-my-password.com.git
cd check-my-password.com
# Open index.html in your browser — that's it.
# Or serve locally:
python3 -m http.server 8000
# → http://localhost:8000
```

No `npm install`, no build step, no environment variables. Open the file and hack.

---

## 📂 Project Structure

```
check-my-password.com/
├── index.html               # Main password checker tool
├── 404.html                 # Custom 404 page
├── css/
│   └── style.css            # All styles (dark theme, responsive, animations)
├── js/
│   ├── password-checker.js  # Core engine: checks, entropy, generator, copy
│   └── translator.js        # i18n system: English & French translations
├── img/
│   └── logo.png             # Site logo
├── guide/
│   ├── index.html           # Password security guide (English)
│   └── fr.html              # Password security guide (French)
├── legal/
│   ├── privacy.html         # Privacy policy
│   ├── mentions-legales.html # Legal notice (French)
│   └── terms.html           # Terms of use
├── README.md                # This file
└── LICENSE                  # MIT License
```

---

## 🖥 Screenshots

| Desktop | Mobile |
|---------|--------|
| _[Add screenshot here — dark theme with strength bar at 80%]_ | _[Add screenshot here — same tool collapsed to mobile width]_ |

---

## 🏆 Product Hunt

Check My Password was featured on **Product Hunt**.  

[**View on Product Hunt →**](https://www.producthunt.com/posts/check-my-password)

---

## 🤝 Contributing

Contributions are welcome! This is a small, focused tool — PRs that keep it **lightweight, fast, and privacy-preserving** are especially appreciated.

- **Bug reports** — open an issue with the password (or enough context) that triggers the bug
- **Feature requests** — open an issue describing the use case
- **Translations** — add a new locale to `js/translator.js` and a corresponding guide page
- **Common password list** — if you have a curated breach dataset, PR an update to the `COMMON_PASSWORDS` set

---

## 📜 License

MIT © 2026 Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

---

<div align="center">
  <strong><a href="https://check-my-password.com">check-my-password.com</a></strong> —  
  <em>Your password, your privacy. Check it locally.</em>
</div>