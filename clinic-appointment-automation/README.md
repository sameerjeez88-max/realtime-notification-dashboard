# Clinic Appointment Automation

![WhatsApp](https://img.shields.io/badge/WhatsApp-Booking-25D366) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-Dashboard-61DAFB) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Premium clinic appointment automation with functional dummy data: patients book on **WhatsApp**, an **availability calendar** blocks double-bookings, **reminders** go out 24h and 2h before, and the owner receives a **daily report**.

> Separate project from `clinic-app-automation` (patient app with categories/chat/ratings). This one focuses on WhatsApp booking flow, calendar availability, reminder queue and daily reporting for reception/owner.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/clinic-appointment-automation/demo/index.html)

Demo login is pre-filled (`admin@example.com`). Try the calendar slot booking, the WhatsApp chat (BOOK → 1 → 2027-01-04 → 11:00 → name → phone), reminders queue, daily report and live branding colour change.

## Features
- Login for admin / doctor / patient roles
- WhatsApp booking conversation: doctor → date → available time → name → phone → confirmation with reference
- Availability calendar (7 days) per doctor with working days, slot times and taken-slot blocking
- Double-booking protection in code and database unique key
- WhatsApp confirmation + reminders 24h and 2h before, cancel/reschedule by reply
- No-show follow-up queue for rebooking messages
- Daily report: total, confirmed, completed, cancelled, no-show, revenue, by doctor, by source (WhatsApp/walk-in/phone)
- Reception dashboard KPIs and doctors-on-duty count
- White-label branding: clinic logo, name, address, colours, currency, WhatsApp number — no code changes
- MySQL schema with dummy data and easy setup guide

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend | React, Tailwind CSS |
| Database | MySQL |
| Notifications | Official WhatsApp Business API templates |

## Setup
```bash
npm test
mysql -u root -p < database/schema.sql
```
Full guide: [`docs/SETUP.md`](docs/SETUP.md). Configure branding in `config/example.json`.

## Testing
Working logic in `src/index.js`, tests in `src/index.test.js` — **12/12 pass** (login, search, calendar availability, double-booking block, WhatsApp flow end-to-end, reminders, cancel/reschedule, daily report, dashboard).

## Roadmap
- Online fee payment link in WhatsApp confirmation
- Doctor leave / holiday calendar
- Multi-branch clinic support

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
