# Setup Guide — Real Estate AI Calling Agent

## 1. Database
```bash
mysql -u root -p < database/schema.sql
```
Creates the `real_estate_ai_agent` database with users, properties, agents, leads, AI calls, site visits, missed calls and WhatsApp message tables plus dummy data. Unique constraints block duplicate active leads (same phone) and double-booked agent visit slots.

## 2. Branding (white-label, no code changes)
Edit `config/example.json`: agency name, logo, address, phone/WhatsApp, currency and brand colours. The client logo/name appear on call scripts, WhatsApp summaries and visit confirmations automatically.

## 3. Run tests / demo
```bash
npm test
```
Open `demo/index.html` in a browser (or the Live Demo link in README). Demo login is pre-filled: admin@example.com / demo1234. Add a lead and the AI call simulation qualifies it live.

## 4. AI calling + WhatsApp (production)
Connect an AI voice provider (e.g. a telephony + speech stack) for outbound calls and the official WhatsApp Business API for summaries/reminders. Leads must opt in (ad form, website, or missed-call callback request) — no cold spam calling, respect calling hours and do-not-call requests. Call recordings/transcripts are stored per lead for the sales team.
