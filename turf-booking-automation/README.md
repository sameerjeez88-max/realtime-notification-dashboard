# Turf Booking Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional turf / futsal / box-cricket booking automation app with dummy data in a premium green stadium design: Admin/Manager/Player login, live slot availability, peak/off-peak pricing, 50% advance payment, booking confirmation with reference, WhatsApp-ready reminders, and cancellation with refund rules.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/turf-booking-automation/demo/index.html)

Demo login is pre-filled. Pick a turf and date to see booked/free slots, book a free slot, pay advance, confirm, and try cancellation — everything runs on dummy data.

## Features
- Login as Admin, Manager or Player
- Turfs: 7-a-side, 5-a-side football and indoor box cricket with surface/floodlights info
- Slot availability grid per turf/date, booked slots blocked (double-booking protection)
- Peak (6–10 PM) and off-peak hourly pricing
- 50% advance payment required before confirmation, balance at venue
- Confirmation message with reference number, WhatsApp-ready
- Match-day reminders list with ready messages
- Cancellation policy: full advance refund 6+ hours before, no refund after
- Dashboard: turfs, bookings, confirmed, pending advance, revenue, advance collected
- White-label branding: arena logo, name, address, colours — no code changes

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
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 15/15 pass (login, peak/off-peak pricing, slot availability, double-booking block, booking, advance minimum, confirmation, reminders, cancellation refunds, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
