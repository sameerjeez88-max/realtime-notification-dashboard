# Setup Guide — Jan Seva Kendra Automation

Easy install for a buyer (CSC / Jan Seva Kendra operator):

1. **Database:** Create a MySQL database and import `database/schema.sql` (dummy data included):
   `mysql -u root -p < database/schema.sql`
2. **Branding:** Edit `config/example.json` — Kendra name, logo, address, WhatsApp number, email and colours. No code changes needed (white-label).
3. **Run tests:** `npm test` — verifies login, services, checklists, eligibility, applications, tracking and dashboard.
4. **Open the demo:** `demo/index.html` in any browser (mobile-friendly). Demo login is pre-filled: operator@example.com / Kendra Operator.
5. **Go live:** Connect the Laravel/React/Flutter front end to the MySQL database, replace dummy citizens/services with your real data, and connect WhatsApp/SMS reminders with citizen opt-in.

Notes: Fees, processing days and scheme rules in the demo are examples only — always confirm current government fees and eligibility rules before charging a citizen. This is an independent software product, not an official government portal.
