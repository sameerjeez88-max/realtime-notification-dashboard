# CA Firm Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional CA (Chartered Accountant) firm automation app with dummy data in a premium navy/emerald design: Partner/Staff/Client login, ITR + GST + TDS compliance calendar with urgency bands, WhatsApp-ready deadline reminders, client chats, document checklist with missing-document tracking, lead pipeline (New → Won), and GST invoices with payment tracking.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/ca-firm-automation/demo/index.html)

Demo login is pre-filled. Try Compliance filters (ITR/GST/TDS), mark a filing done, move a lead through the pipeline, chat with a client, upload a missing document, and create an invoice — everything runs on dummy data.

## Features
- Login as Partner, Article Assistant or Client
- Compliance calendar: GSTR-1, GSTR-3B, TDS challan, Form 26Q, ITR-2/ITR-6 + Tax Audit, sorted by due date with Urgent / Due Soon bands
- Automatic WhatsApp reminder messages for filings due within 7 days
- Mark Filed with ARN reference, duplicate filing blocked
- Lead pipeline with stage progress bar, pipeline value, duplicate-lead protection
- Client chats per client with quick switching
- Document checklist: Received / Missing / Verified, one-tap demo upload
- Invoices with 18% GST auto-calculation, Sent / Overdue / Paid tracking, outstanding total
- Dashboard KPIs: urgent filings, lead pipeline value, outstanding amount
- White-label branding: firm name, logo, address, colours — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Mobile | React Native / Flutter |
| Frontend | React, Tailwind CSS |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp/SMS-ready templates |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo. Note: actual ITR/GST/TDS filing happens on official government portals — this app automates tracking, reminders, chats and document collection around it.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 14/14 pass (login, urgency bands, compliance sorting/filter, reminders, mark-filed + duplicate block, lead pipeline, missing documents, invoice GST maths, chat, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
