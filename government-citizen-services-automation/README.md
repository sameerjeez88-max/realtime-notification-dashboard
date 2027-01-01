# Government Citizen Services Automation

![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-App-blue) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional government citizen services automation with dummy data: citizen/officer login, government schemes with eligibility check and required documents, online application with reference number, complaint filing with reference tracking, and emergency alerts.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/government-citizen-services-automation/demo/index.html)

Demo login is pre-filled. Check scheme eligibility, apply, file a complaint and track it by reference — everything runs on dummy data. Demo amounts/schemes are examples only, not official announcements.

## Features
- Login as Citizen or Officer
- Schemes list: social welfare, education, health, agriculture, business loans
- Eligibility checker: income, age, student/farmer status with clear reasons
- Required documents checklist per scheme
- Online application with reference number, duplicate protection and status updates
- Complaints: file by category, get reference number, track status
- Emergency alerts: flood, weather and office notices by area
- Officer dashboard: applications, approved, open complaints, active alerts
- White-label branding: office logo, name, address, colours — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend / Mobile | React, Flutter |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | SMS/WhatsApp-ready templates |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo. Easy one-command style install for a buyer, then settings-based branding.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 11/11 pass (login, eligibility, documents, application, duplicate block, complaint reference/tracking, alerts, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
