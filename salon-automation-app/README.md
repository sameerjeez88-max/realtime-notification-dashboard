# Salon Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional salon automation app with dummy data in a premium blush/plum/gold design: Admin/Manager/Customer login, online booking, smart stylist assignment, WhatsApp confirmation and reminders, check-in, service completion and customer feedback.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/salon-automation-app/demo/index.html)

Demo login is pre-filled. Browse services, book online (stylist auto-assigned or choose your own), see the WhatsApp confirmation, check in, complete and leave feedback — everything runs on dummy data.

## Features
- Login as Admin, Manager or Customer
- Services catalogue with category filter + live search (Hair, Skin, Nails, Makeup)
- Smart stylist assignment: qualified + free + least busy, or customer picks a stylist
- Online booking with double-booking protection per stylist slot
- WhatsApp confirmation message with booking reference
- Automatic reminders list (24h before) with ready WhatsApp messages
- Check-in → complete flow for the front desk
- Customer feedback with 1–5 star rating after completion, duplicate-protected
- Dashboard: services, stylists, bookings, checked-in, revenue, average rating
- White-label branding: salon logo, name, address, colours — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Mobile | React Native / Flutter |
| Frontend | React, Tailwind CSS |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp/SMS-ready templates |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 16/16 pass (login, filters, stylist assignment, booking, double-booking block, WhatsApp confirmation, reminders, check-in, completion, feedback, cancellation, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
