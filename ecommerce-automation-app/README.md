# Ecommerce Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional ecommerce automation app with dummy data in a premium violet/coral design: Admin/Support/Customer login, products with prices, sizes and live availability, order tracking with delivery updates, abandoned cart WhatsApp follow-up, and a CRM shared inbox (WhatsApp, Instagram, Facebook in one place).

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/ecommerce-automation-app/demo/index.html)

Demo login is pre-filled. Try Shop search, size availability, Orders tracking timeline, Cart recovery and Inbox assign/reply — everything runs on dummy data.

## Features
- Login as Admin, Support or Customer
- Products: price, compare-at price, discount %, sizes with stock availability and out-of-stock states
- Search and category filtering
- Cart with size-stock validation and totals
- Order placement, tracking timeline (Processing → Packed → Shipped → Out for Delivery → Delivered)
- Automatic delivery update messages for customers
- Abandoned cart detection with ready WhatsApp follow-up messages and recovery tracking
- CRM shared inbox: WhatsApp/Instagram/Facebook conversations, assign to agent, reply, status
- Sales dashboard: revenue, orders, recoverable cart value, open chats
- White-label branding: store logo, name, address, colours — no code changes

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
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 11/11 pass (login, search, size availability, discount, cart, abandoned follow-up, recovery, order tracking, delivery update, CRM inbox, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
