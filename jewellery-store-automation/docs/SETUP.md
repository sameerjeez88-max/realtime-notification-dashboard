# Setup Guide — Jewellery Store Automation

1. Import the database: `mysql -u root -p < database/schema.sql` (dummy data included).
2. Copy `config/example.json` and set your store name, logo, address, WhatsApp number and colours — white-label branding, no code changes needed.
3. Run the tests: `npm test` (12/12 pass).
4. Open `demo/index.html` in any browser to try the app with dummy data (login is pre-filled).
5. For production, connect the Laravel/React/Flutter front end to the MySQL tables and enable WhatsApp confirmation/reminder templates from your own WhatsApp Business account (customer opt-in required).
