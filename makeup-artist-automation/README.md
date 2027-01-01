# Makeup Artist Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional makeup artist automation app with dummy data in a premium charcoal / rose-gold / ivory design: Artist/Manager/Client login, bridal enquiries with event date and venue location, bridal & party packages with add-ons, instant quotation, 30% advance payment that blocks the wedding date, WhatsApp confirmation, 7-day and 1-day reminders, and follow-ups for unpaid quotations.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/makeup-artist-automation/demo/index.html)

Demo login is pre-filled. Browse packages, send a bridal enquiry (event date + venue), see the live quotation with 30% advance, pay the advance from Bookings to block the date, and check the WhatsApp reminders — everything runs on dummy data.

## Features
- Login as Artist, Manager or Client
- Bridal enquiry form: client, WhatsApp number, event type (Barat / Walima / Mehndi / Engagement), event date, venue / location
- Packages catalogue with category filter + live search (Bridal, Party, Shoot) and per-package inclusions
- Add-ons: extra party makeup and hairstyling per person, bridal trial, outstation travel
- Instant quotation builder: package + add-ons, total, 30% advance to block the date, balance on event day
- Advance payment blocks the date — double-booking protection in app logic and in the database (`blocked_dates` primary key)
- Duplicate enquiry protection (same phone + same date)
- WhatsApp quotation, date-blocked confirmation, 7-day and 1-day reminder templates
- Automatic follow-ups for unpaid quotations so wedding-season leads don't go cold
- Dashboard: enquiries, dates blocked, advance collected, balance due
- White-label branding: studio logo, name, address, colours, advance rate — no code changes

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
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 15/15 pass (login, package filter/search, quotation + advance maths, duplicate and blocked-date protection, advance payment, confirmation, reminders, follow-ups, completion, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
