# Clinic App Automation

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![Flutter](https://img.shields.io/badge/Flutter-App-skyblue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional clinic appointments app automation with dummy data: login, doctors, categories, appointment booking, interactive chat, ratings, WhatsApp booking confirmations and reminders, and a reception dashboard.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/clinic-app-automation/demo/index.html)

Demo login is pre-filled in the demo. Everything runs with dummy data: search doctors, filter by category, pick a slot, confirm a booking, send a WhatsApp reminder, chat with reception and watch the dashboard update.

## Features
- Login for patient, doctor and reception roles
- Doctor profiles with category, experience, fee and star ratings/reviews
- Clinic categories: General, Cardiology, Dermatology, Pediatrics, Orthopedics, Neurology, Dentistry, Physiotherapy
- Appointment booking with available time slots and double-booking protection
- WhatsApp booking confirmation and appointment reminders (24h and 2h before)
- Interactive clinic chat for booking, fees, timings and report queries
- Reception dashboard: today's queue, confirmed/completed, revenue, doctors on duty
- White-label branding: clinic logo, name, address, colours, currency — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Mobile | React Native / Flutter |
| Frontend | React, Tailwind CSS |
| Database | MySQL |
| Notifications | WhatsApp-ready templates |

## Setup
```bash
npm test
```
Configure branding in `config/example.json`, add doctors, categories and slots, then connect your WhatsApp provider for confirmations and reminders.

## Testing
Working logic in `src/index.js` with unit tests in `src/index.test.js` (login, filtering, ratings, slots, booking clash, WhatsApp texts, dashboard, chat).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
