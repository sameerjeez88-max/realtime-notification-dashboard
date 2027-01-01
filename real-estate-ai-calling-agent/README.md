# Real Estate AI Calling Agent Automation App

![AI Voice Agent](https://img.shields.io/badge/AI-Voice%20Calling%20Agent-0e2a2e) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![WhatsApp](https://img.shields.io/badge/WhatsApp-Summary-25D366) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional real estate AI calling agent app with dummy data in a premium midnight-teal + gold design: Admin/Agent/Manager login, AI calls that qualify every lead by **budget, location and timeline**, lead scoring (Hot/Warm/Cold), site-visit booking, WhatsApp call summary, and missed-call follow-up so no enquiry is ever lost.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/real-estate-ai-calling-agent/demo/index.html)

Demo login is pre-filled. Tap **AI Call** on any lead to watch the calling simulation with live transcript and lead score, book a site visit, send the WhatsApp summary, or add a new lead and qualify it instantly — everything runs on dummy data.

## Features
- Login as Admin, Agent or Manager
- AI outbound call simulation with Urdu/English script + transcript
- Lead qualification: budget fit vs real inventory, preferred location match, purchase timeline
- Lead scoring 0–100 with Hot / Warm / Cold bands and nurture status
- Properties catalogue with type filter (Apartment, House, Plot, Commercial, Farmhouse)
- Site-visit booking with agent double-booking protection + duplicate-visit block
- WhatsApp summary after every call, with visit date, agent and location details
- Missed-call follow-up queue: AI callback + WhatsApp message, attempts tracked
- Duplicate lead protection by phone number
- Dashboard: total/hot leads, AI calls, site visits, missed pending, pipeline value
- White-label branding: agency logo, name, address, colours — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Mobile | React Native / Flutter |
| Frontend | React, Tailwind CSS |
| Database | MySQL (`database/schema.sql` included) |
| AI Calling | Telephony + speech provider ready (opt-in leads only) |
| Notifications | WhatsApp Business API-ready templates |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 13/13 pass (login, property filters, lead add/duplicate block, hot & warm qualification, AI call transcript/summary, site-visit booking, double-booking and duplicate-visit blocks, WhatsApp summary with/without visit, missed-call follow-up, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
