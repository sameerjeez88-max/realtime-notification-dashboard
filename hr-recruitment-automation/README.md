# HR Recruitment Automation App

![Laravel](https://img.shields.io/badge/Laravel-11-red) ![React](https://img.shields.io/badge/React-App-blue) ![Flutter](https://img.shields.io/badge/Flutter-Mobile-blue) ![MySQL](https://img.shields.io/badge/MySQL-Database-blue) ![White Label](https://img.shields.io/badge/White--Label-Client%20Branding-green)

Premium HR recruitment automation app with functional dummy data, in an indigo/violet + cyan design: HR and hiring-manager login, open jobs, candidates with resumes and match scores, shortlisting, interview slot booking with reminders, document checklist, offer letters and onboarding task tracking.

## Live Demo
[Open Live Demo](https://raw.githack.com/sameerjeez88-max/realtime-notification-dashboard/main/hr-recruitment-automation/demo/index.html)

Demo login is pre-filled (hr@example.com / HR Manager). Browse candidates, search and filter by stage, shortlist a candidate, book an interview slot to see the reminder, complete the document checklist, send an offer and start onboarding — everything runs on dummy data. Demo salaries are examples only.

## Features
- Login for HR Manager and Hiring Manager roles
- Open jobs with department, location, openings and salary range
- Candidates with resume file, skills, experience and match score
- Search + pipeline stage filter (applied, shortlisted, interview, offer, hired)
- One-tap shortlisting with candidate notification (demo)
- Interview slot booking with double-booking protection and WhatsApp/Email reminder template
- Document checklist: CV, CNIC, degree, experience letter
- Offer letter sending with reference number and duplicate protection
- Onboarding checklist with progress bar (offer signed, documents, laptop/accounts, team intro, training)
- White-label branding: company name, logo, address, HR email, WhatsApp number and colours from settings — no code changes

## Tech Stack
| Layer | Technology |
|---|---|
| Backend | Laravel / PHP, REST API |
| Frontend / Mobile | React, Flutter |
| Database | MySQL (`database/schema.sql` included) |
| Notifications | WhatsApp/Email-ready reminder templates (opt-in) |

## Setup
See `docs/SETUP.md`: import the MySQL schema (dummy data included), set branding in `config/example.json`, run `npm test`, open the demo. Easy one-command style install for a buyer, then settings-based branding.

## Testing
Working logic in `src/index.js`, unit tests in `src/index.test.js` — 13/13 pass (login, filters, search, shortlist, interview booking, slot protection, documents, offer, duplicate block, onboarding progress, dashboard).

## Author
Rana Yasir, Founder FastekDot. 22+ years, 250+ projects, FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs.

[![Upwork](https://img.shields.io/badge/Upwork-Hire%20Me-green)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-Visit-blue)](https://ranayasir.unaux.com)
