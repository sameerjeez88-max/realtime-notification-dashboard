# Coaching Attendance Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![WhatsApp](https://img.shields.io/badge/WhatsApp-Parent%20Alerts-25D366) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional coaching academy attendance automation app with dummy data in a premium violet/pink design: Admin/Teacher/Parent login, digital attendance (QR / biometric / manual), automatic absent detection, WhatsApp parent alerts, leave applications with approval, and late follow-up warnings.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/coaching-attendance-automation/demo/index.html)

Demo login is pre-filled. Mark a student in with a late check-in time, run absent detection, apply/approve leave — everything runs on dummy data.

## Features
- Login as Admin, Teacher or Parent
- Batches with subject, teacher, class time, days and room (Class 10 Maths, Class 12 Physics, MDCAT Biology)
- Digital attendance by QR, biometric or manual check-in; duplicate marking blocked
- Late detection with 10-minute grace after class start
- **Absent detection**: 20 minutes after class start, students with no check-in are auto-marked Absent (approved leave respected)
- **WhatsApp parent alerts** for absent and late, with ready message templates
- Leave applications with duplicate protection and admin approve/reject
- Late follow-up: warning list at 3+ lates with parent message
- Student attendance report with percentage
- Dashboard: students, present, late, absent, on leave, alerts sent, pending leaves
- White-label branding: academy logo, name, address, colours — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Mobile | React Native / Flutter |
| Frontend | React, Tailwind CSS |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp/SMS-ready parent alert templates |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 16/16 pass (login, batch students, search, present/late marking, duplicate block, absent detection timing + leave handling, parent alerts, leave apply/approve/duplicate, late follow-up, report percentage, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
