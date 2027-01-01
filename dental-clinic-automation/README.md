# Dental Clinic Automation

![WhatsApp](https://img.shields.io/badge/WhatsApp-Enquiries%20%26%20Reminders-25D366) ![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-Dashboard-61DAFB) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Premium dental clinic automation with functional dummy data: **patient enquiries** from WhatsApp/Instagram instantly notify staff, **appointments** are booked against real dentist slots with double-booking protection, patients **acknowledge** by replying YES, staff **acknowledge** every notification so nothing is missed, and **reminders** go out before the visit plus a 6-month recall.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/dental-clinic-automation/demo/index.html)

Demo login is pre-filled (`dentist@example.com`). Try sending a patient enquiry (a staff notification appears on Home — tap Acknowledge), booking an appointment from available slots, simulating the patient's YES acknowledgement, and changing the clinic name/colour in Settings.

## Features
- Login for dentist / reception / manager roles
- Treatments catalogue with categories, fees, duration and inclusions (checkup, root canal, implants, braces, whitening, kids)
- Patient enquiries from WhatsApp, Instagram, Facebook, phone and walk-in, with instant WhatsApp auto-reply (fee + duration + next step)
- Staff notifications for every new enquiry, booking, patient acknowledgement and cancellation — with **staff acknowledgement** tracking (who saw it, when; pending list on dashboard)
- Appointment booking per dentist/chair with live slot availability and double-booking protection in code and database unique key
- **Patient acknowledgement**: confirmation message asks the patient to reply YES to confirm or RESCHEDULE to change; confirmed visits are marked automatically
- WhatsApp reminders 1 day before and on the appointment day
- 6-month recall reminder after a completed checkup/cleaning
- Enquiry-to-appointment conversion tracking and clinic dashboard KPIs (new enquiries, awaiting patient YES, pending staff acknowledgements, expected revenue)
- White-label branding: clinic logo, name, address, colours, currency, WhatsApp number — no code changes
- MySQL schema with dummy data and easy setup guide

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend | React, Tailwind CSS |
| Database | MySQL |
| Notifications | Official WhatsApp Business API templates |

## Setup
```bash
npm test
mysql -u root -p < database/schema.sql
```
Full guide: [`docs/SETUP.md`](docs/SETUP.md). Configure branding in `config/example.json`.

## Testing
Working logic in `src/index.js`, tests in `src/index.test.js` — **17/17 pass** (login, treatments, enquiry + staff notification, duplicate protection, slot availability, booking, double-booking block, patient acknowledgement YES/RESCHEDULE, staff acknowledgement, reminders, recall, cancel, dashboard).

## Roadmap
- Online consultation fee payment link in WhatsApp confirmation
- Treatment-plan and X-ray report sharing with patients
- Multi-branch clinic support with per-branch chairs

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
