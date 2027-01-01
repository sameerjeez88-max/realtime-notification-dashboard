# Jewellery Store Automation App

![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-App-blue) ![Flutter](https://img.shields.io/badge/Flutter-Mobile-blue) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional jewellery store automation app with dummy data, in a beige/brown luxury design: customer login and sign-up, product catalogue with category/purity/budget filters and search, wishlist, budget preferences with WhatsApp new-arrival alerts, showroom appointment booking with WhatsApp confirmation, and automatic follow-up reminders.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/jewellery-store-automation/demo/index.html)

Demo login is pre-filled. Browse the catalogue, filter by category, purity and budget, save pieces to your wishlist, set budget preferences, and book a showroom appointment to see the WhatsApp confirmation — everything runs on dummy data. Demo prices are examples only.

## Features
- Login and sign-up for customers, staff role for the showroom team
- Catalogue: rings, necklaces, bangles, earrings, bracelets with purity (22K/21K/18K/925), weight, price and rating
- Filters: category, purity, budget slider and live search
- Wishlist with heart toggle
- Budget preferences: preferred budget and favourite category, new matching pieces sent on WhatsApp
- Showroom appointment booking with slot protection (no double booking)
- WhatsApp confirmation message with appointment reference, plus reminder and post-visit follow-up
- Profile screen with wishlist/appointment counts
- White-label branding: store logo, name, address, WhatsApp number and colours from settings — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend / Mobile | React, Flutter |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp-ready confirmation and reminder templates (opt-in) |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo. Easy one-command style install for a buyer, then settings-based branding.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 12/12 pass (login, sign-up, duplicate block, filters, search, budget preferences, wishlist, appointment, WhatsApp confirmation, slot protection, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
