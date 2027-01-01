# Setup Guide — Banquet Hall Automation

1. **Database**: MySQL mein `database/schema.sql` import karein — tables + dummy data (halls, packages, enquiries, bookings) khud ban jayega.
   `mysql -u root -p < database/schema.sql`
2. **Branding**: `config/example.json` mein apna hall name, logo path, address, phone/WhatsApp, currency aur colours set karein. Code change nahi karna.
3. **Packages**: Database `packages` table mein per-guest rates aur minimum guests apne hisab se badlein; `extras` mein decor/photography waghera ki prices.
4. **Demo**: `demo/index.html` browser mein kholein — login pre-filled hai (admin@demo.banquet / demo1234).
5. **Tests**: `npm test` chalain — working logic verify ho jayegi.
6. **Production**: Backend Laravel/PHP REST API isi schema par banta hai; WhatsApp confirmation/follow-up templates `src/index.js` mein ready hain, official WhatsApp API se connect karein. Advance percent config se change hota hai (default 30%).
