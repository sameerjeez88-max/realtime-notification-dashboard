# Setup Guide
1. Clone/download the project.
2. Create MySQL database and import `database/schema.sql` (tables + dummy students).
3. Copy `config/example.json` values: school name, logo, address, phone, colours — no code changes.
4. Run tests: `npm test`
5. Open `demo/index.html` for the functional dummy-data demo, or connect the Laravel/React Native/Flutter app to the REST API.
6. Add teachers, classes, students; connect WhatsApp/SMS provider for absent, homework and exam reminders.
