# Setup Guide — HR Recruitment Automation

Easy install for a buyer, no code changes needed for branding.

## 1. Database
Import `database/schema.sql` into MySQL (schema + dummy data included):
`mysql -u root -p < database/schema.sql`

## 2. Branding (white-label)
Edit `config/example.json`: company name, logo URL, address, HR email, WhatsApp number and brand colours. Settings screen mein bhi live change ho sakta hai.

## 3. Run tests
`npm test` — 13/13 pass.

## 4. Open the demo
Open `demo/index.html` in a browser, or the Live Demo link in README. Demo login pre-filled hai (hr@example.com / HR Manager).

## 5. Go live checklist
- Replace dummy candidates/jobs with real data
- Connect WhatsApp/Email provider for reminders (opt-in only)
- Set real HR/manager accounts and passwords
- Upload resumes to secure storage
