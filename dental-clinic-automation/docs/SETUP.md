# Setup Guide — Dental Clinic Automation

## 1. Database
1. MySQL mein `database/schema.sql` import karein — tables ke sath dummy data (treatments, dentists, staff, sample enquiries/appointments/notifications) bhi aa jayega:
   `mysql -u root -p < database/schema.sql`
2. `appointments` table par `uniq_dentist_slot (dentist_id, appointment_date, appointment_time)` unique key hai, is liye ek dentist ka ek slot do martaba book nahi ho sakta — double booking database level par ruk jati hai.
3. `staff_notifications` table mein `acknowledged_by` / `acknowledged_at` se pata chalta hai kis staff ne notification dekh kar acknowledge ki; pending notifications dashboard par nazar aati hain.

## 2. Branding (White-Label)
`config/example.json` copy kar ke apni clinic details lagayein: clinic name, logo, address, phone/WhatsApp, email, currency aur colours. Code change karne ki zaroorat nahi.

## 3. Demo chalana
`demo/index.html` browser mein kholein — login pre-filled hai (dentist@example.com / demo1234). Treatments browse karein, patient enquiry bhejein (staff notification banegi, Home tab se Acknowledge karein), Appointments tab se slot select kar ke booking karein, phir "Patient YES" se patient acknowledgement simulate karein aur reminders check karein. Sab dummy data par chalta hai.

## 4. Tests
`npm test` — working logic (`src/index.js`) ke 17 unit tests: login, treatments, enquiry + staff notification, duplicate protection, slot availability, booking, double-booking block, patient acknowledgement (YES/RESCHEDULE), staff acknowledgement, reminders, 6-month recall, cancel, dashboard.

## 5. Production notes
- WhatsApp messages ready templates hain; asal sending ke liye official WhatsApp Business API connect karein aur patient ki opt-in consent lein. Patient ka "YES" reply webhook se `patientAcknowledge()` ko call karega.
- Staff notifications dashboard ke ilawa WhatsApp/email par bhi bheji ja sakti hain; acknowledgement dashboard se record hoti hai taake koi enquiry miss na ho.
- Passwords production mein hashed store karein (schema mein `password_hash` column hai).
- Patient medical records ke liye alag secure module aur access control rakhein; ye automation front-desk enquiries/appointments ke liye hai.
