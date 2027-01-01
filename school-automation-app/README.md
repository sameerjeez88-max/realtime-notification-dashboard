# School Automation App

![React Native](https://img.shields.io/badge/React%20Native-App-blue) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Functional school automation app with dummy data in a clean blue design: teacher/parent/admin login, student details, attendance, results, notifications, homework and exam reminders, and admission enquiries.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/school-automation-app/demo/index.html)

Demo login is pre-filled. Try Home, Students, Alerts and submit an admission enquiry — everything runs on dummy data.

## Features
- Login as Teacher, Parent, Student or Admin
- Student details: class, section, roll number, guardian, present days
- Attendance marking with absent alerts to parents (WhatsApp/SMS ready)
- Results: subject marks, semester progress, class average and topper
- Notifications centre for attendance, results, homework and exams
- Homework reminders and exam reminders before due dates
- Admission enquiries with status tracking for the school office
- White-label branding: school logo, name, address, colours — no code changes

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
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 10/10 pass (login, attendance, absent alert, results, notifications, homework/exam reminders, enquiries, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
