# 🏠 Real Estate Lead Automation

![Real_Estate](https://img.shields.io/badge/Real_Estate-0e7490?style=for-the-badge&logo=homeassistant&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Chatbot](https://img.shields.io/badge/Chatbot-25D366?style=for-the-badge&logo=whatsapp&logoColor=white) ![CRM](https://img.shields.io/badge/CRM-f59e0b?style=for-the-badge&logo=hubspot&logoColor=white) ![Experience](https://img.shields.io/badge/Experience-22%2B_Years-orange?style=for-the-badge) ![Projects](https://img.shields.io/badge/Projects-250%2B-blue?style=for-the-badge)

> Property enquiry chatbot, viewing booking, follow-up reminders and an agent dashboard — so no buyer or tenant enquiry goes cold.

Built by **Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of **FastekDot** (16-member team). Verified track record: FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs, 250+ projects overall.

## ✨ Features
- ✅ Property enquiry chatbot: budget, area, beds, buy/rent captured in one flow
- ✅ Viewing booking with agent calendar slots and double-booking guard
- ✅ Follow-up reminders: same-day, 3-day and weekly nurture sequence
- ✅ Lead scoring: hot / warm / cold by budget fit and response speed
- ✅ Agent dashboard: enquiries, viewings today, qualified leads, pipeline stages

## 🎨 Live Demo — design bina setup ke dekhein

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_in_Browser-success?style=for-the-badge)](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/real-estate-lead-automation/demo/index.html) ![Responsive](https://img.shields.io/badge/Responsive-Mobile_%2B_Desktop-blue?style=for-the-badge) ![Animated](https://img.shields.io/badge/Animated-Yes-purple?style=for-the-badge)

**[▶ Live Demo kholein](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/real-estate-lead-automation/demo/index.html)** — animated multi-page demo: Home dashboard, Leads, Insights aur Settings/Branding screens, tab pill glide, skeleton loading, detail sheet aur hold-to-confirm ke sath. Ya local [`demo/index.html`](demo/index.html) file kholein.

## ⚖️ Platform Rules — zaroor parhein
- Official WhatsApp Business API / website chat with human approval. No spam broadcasts, no scraped numbers, opt-in only.
- Har message publish/send hone se pehle **insan ki approval** lazmi hai; frequency caps code mein shamil hain.
- Demo numbers sirf demo data hain, asal results ka dawa nahi.

## 🏗️ Architecture
```text
real-estate-lead-automation/
├── README.md
├── demo/index.html        # animated multi-page live demo (self-contained)
├── src/index.js           # enquiry validation, follow-up plan, templates, stats
├── src/index.test.js      # unit tests (node --test)
├── config/example.json    # white-label branding example
└── package.json
```

## 🛠️ Tech Stack
| Layer | Technology |
|---|---|
| Runtime | Node.js (zero dependencies) |
| Chat | WhatsApp Business API / website chat widget |
| Backend ready | Laravel / Node.js REST API |
| Demo UI | HTML, CSS, vanilla JS (animated, mobile-first) |
| Tests | node:test |

## 🚀 Setup
```bash
git clone https://github.com/sameerjeez88-max/realtime-notification-dashboard.git
cd realtime-notification-dashboard/real-estate-lead-automation
npm test
# demo: demo/index.html browser mein kholein
```

## 📖 Usage
```js
const { validateEnquiry, followUpPlan, replyTemplate } = require("./src/index.js");
validateEnquiry({ /* budget, area, beds, purpose */ });
followUpPlan(new Date().toISOString());
replyTemplate("greeting", { name: "Ali" });
```

## 🧪 Testing
```bash
npm test   # 4/4 tests
```

## 🗺️ Roadmap
- [ ] Official WhatsApp Business API webhook wiring
- [ ] Google Calendar / CRM sync
- [ ] Urdu + English bilingual templates
- [ ] White-label admin panel (logo, address, colors)

## 👤 Author
**Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of FastekDot, Faisalabad, Pakistan. 22+ years, 250+ projects.

[![Upwork](https://img.shields.io/badge/Upwork-Hire_Me-14a800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-ranayasir.unaux.com-111827?style=for-the-badge&logo=googlechrome&logoColor=white)](https://ranayasir.unaux.com)
