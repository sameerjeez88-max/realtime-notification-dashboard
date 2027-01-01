# Jan Seva Kendra Automation App

![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-App-blue) ![Flutter](https://img.shields.io/badge/Flutter-Mobile-blue) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Premium Jan Seva Kendra (CSC) automation app **in English**, with functional dummy data, in a saffron/amber + green design: operator and citizen login, certificates, PAN card services, government scheme eligibility, document checklists, application submission with reference numbers, status tracking timeline and WhatsApp/SMS reminders.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/jan-seva-kendra-automation/demo/index.html)

Demo login is pre-filled (operator@example.com / Kendra Operator). Browse and search services, open a service to tick the document checklist and submit an application, track a reference number, and check scheme eligibility — everything runs on dummy data. Demo fees and scheme rules are examples only.

## Features
- Login for Kendra Operator and Citizen roles
- 12 services: Birth, Income, Caste and Domicile Certificates, PAN Card new/correction, Voter ID, Ayushman Card, Ration Card, Driving Licence, Passport Appointment, PM-KISAN Registration
- Category filter + live search, fee and processing days per service
- Document checklist per service with missing-document protection
- Application submission with reference number (JSK-2027-xxxx), expected ready date and duplicate protection
- Status tracking timeline: Submitted, Under Review, Documents Verified, Approved, Ready for Collection, Delivered
- Scheme eligibility checker (age, income, occupation): PM-KISAN, Ayushman Bharat, PM Awas, Sukanya Samriddhi, Atal Pension, PM Ujjwala
- WhatsApp/SMS reminder templates on submission and ready-for-collection (opt-in)
- Dashboard: applications, ready count, collections, pending reminders
- White-label branding: Kendra name, logo, address, WhatsApp, email and colours from settings — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend / Mobile | React, Flutter |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp/SMS-ready reminder templates (opt-in) |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo. Easy one-command style install for a buyer, then settings-based branding.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 15/15 pass (login, filters, search, document checklist, eligibility, application submission, duplicate and missing-document protection, tracking, status reminders, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
