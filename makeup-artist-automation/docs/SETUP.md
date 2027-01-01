# Setup Guide — Makeup Artist Automation

## 1. Database
1. MySQL mein `database/schema.sql` import karein — tables ke sath dummy data (packages, add-ons, sample enquiries) bhi aa jayega:
   `mysql -u root -p < database/schema.sql`
2. `blocked_dates` table ki primary key event date hai, is liye ek din par sirf ek bride ki date block ho sakti hai — double booking database level par ruk jati hai.

## 2. Branding (White-Label)
`config/example.json` copy kar ke apni studio details lagayein: studio name, logo, address, phone/WhatsApp, email, colours aur advance rate (default 30%). Code change karne ki zaroorat nahi.

## 3. Demo chalana
`demo/index.html` browser mein kholein — login pre-filled hai (artist@example.com / demo1234). Packages browse karein, bridal enquiry bhejein, quotation dekhein, Bookings tab se advance pay kar ke date block karein aur reminders check karein. Sab dummy data par chalta hai.

## 4. Tests
`npm test` — working logic (`src/index.js`) ke 15 unit tests: login, packages, quotation + advance maths, duplicate/blocked-date protection, advance payment, confirmation, reminders, follow-ups, dashboard.

## 5. Production notes
- WhatsApp messages ready templates hain; asal sending ke liye official WhatsApp Business API connect karein aur client ki opt-in consent lein.
- Advance payment ke liye apna payment gateway (bank transfer / JazzCash / EasyPaisa / card) connect karein; payment confirm hote hi date automatically block ho jati hai.
- Passwords production mein hashed store karein (schema mein `password_hash` column hai).
