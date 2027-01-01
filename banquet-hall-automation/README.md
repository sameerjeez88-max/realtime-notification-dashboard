# Banquet Hall Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional banquet hall automation app with dummy data in a premium burgundy/gold design: Admin/Sales/Customer login, halls with capacity, per-guest packages, event date + guest + budget based quotation, booking with double-booking protection, advance calculation and WhatsApp-ready follow-ups.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/banquet-hall-automation/demo/index.html)

Demo login is pre-filled. Try Packages, change guests/budget/extras in Quote to see the total update live, confirm a booking, and check Follow-ups — everything runs on dummy data.

## Features
- Login as Admin, Sales or Customer
- Halls with guest capacity and date availability check (clash + capacity blocked)
- Packages: Silver, Gold, Platinum, Royal Signature — per-guest pricing, minimum guests, inclusions
- Budget-based package recommendation
- Quotation builder: event date, guests, budget, extras (decor, photography, live counter, valet), discount, 30% advance
- Booking confirmation with reference number and status pipeline (New → Quotation Sent → Booked → Advance Paid → Completed)
- Enquiry capture and automatic follow-up list with ready WhatsApp messages
- Dashboard: halls, bookings, revenue, advance collected, pending follow-ups
- White-label branding: hall logo, name, address, colours — no code changes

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
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 13/13 pass (login, budget recommendation, availability, clash/capacity block, quotation maths, discount, enquiry, booking, double-booking block, follow-ups, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
