# Setup Guide
1. Import `database/schema.sql` into MySQL (dummy data included).
2. Copy `config/example.json` and set office name, logo, address, phone and colours (white-label, no code changes).
3. Run `npm test` to verify working logic.
4. Open `demo/index.html` — demo login is pre-filled, all data is dummy.
5. For production: connect Laravel/PHP or Node REST API, real CNIC verification, SMS/WhatsApp gateway and official scheme data only with government authorisation.
