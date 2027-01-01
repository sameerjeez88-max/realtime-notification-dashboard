# Setup Guide — Clinic Appointment Automation

## 1. Requirements
- Node.js 18+ (for the logic/demo) or PHP 8.2 + Laravel for production
- MySQL 8
- A WhatsApp Business API provider account (official API only — no unofficial automation)

## 2. Install (easy)
```bash
git clone <this project>
cd clinic-appointment-automation
npm test          # verify working logic (12 tests)
```
Open `demo/index.html` in any browser to try the functional dummy-data demo — no server needed.

## 3. Database
```bash
mysql -u root -p < database/schema.sql
```
This creates the database, tables (users, doctors, appointments, reminders,
whatsapp_sessions, settings) and dummy doctors/appointments.

## 4. Branding (white-label, no code changes)
Edit `config/example.json` or the admin Settings screen:
clinic name, logo, address, phone/WhatsApp, email, currency, timezone,
primary/accent colours, reminder hours (default 24h and 2h).

## 5. Doctors & calendar
Add each doctor with specialty, fee, working days (0=Sun … 6=Sat) and slot
times. The availability calendar is generated automatically and booked
slots are blocked — double-booking is prevented in code and by a unique
database key.

## 6. WhatsApp booking
Point your WhatsApp provider webhook to the booking flow handler
(`whatsappBookingFlow` in `src/index.js`): patient sends **BOOK** →
chooses doctor → date → available time → name → phone → confirmation with
reference number. Patients can reply **CANCEL** or **RESCHEDULE**.

## 7. Reminders & daily report
Run a scheduler every 15 minutes: send due reminders (24h / 2h before) and
at closing time send the owner the daily report (total, confirmed,
completed, cancelled, no-show, revenue, by doctor, by source).

## Notes
- Demo data is dummy data. Replace doctors, fees and patients with real data.
- Use only the official WhatsApp Business API with patient opt-in.
- This system manages appointments; it does not provide medical advice.
