# Setup Guide — Coaching Attendance Automation

## 1. Database
Import `database/schema.sql` into MySQL (dummy batches, students, attendance and leaves included):
```bash
mysql -u root -p < database/schema.sql
```

## 2. Branding (white-label, no code changes)
Edit `config/example.json` — academy name, logo, address, colours, late grace minutes,
absent-detection delay and late-warning threshold. The same values live in the `settings` table.

## 3. Run the demo
Open `demo/index.html` in any browser. Demo login is pre-filled
(`admin@demo.coaching` / `demo1234`; teacher and parent logins use the same password).

## 4. Tests
```bash
npm test
```
16/16 unit tests cover login, marking, late/absent detection, parent alerts, leave and reports.

## 5. Going live
- Connect QR scanners / biometric devices to the check-in API (`markAttendance`).
- Schedule absent detection 20 minutes after each batch start (`detectAbsentees`).
- Connect WhatsApp Business API / SMS gateway to send `parentAlert` messages.
- Replace dummy students/batches with your academy data; change all demo passwords.
