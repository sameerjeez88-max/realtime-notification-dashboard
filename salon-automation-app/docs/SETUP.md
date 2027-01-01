# Setup Guide — Salon Automation App

## 1. Database
```bash
mysql -u root -p < database/schema.sql
```
Creates the `salon_automation` database with services, stylists, bookings, feedback and reminders tables plus dummy data. The unique slot constraint prevents double-booking the same stylist.

## 2. Branding (white-label, no code changes)
Edit `config/example.json`: salon name, logo, address, phone/WhatsApp, currency and brand colours. The client logo/name appear on confirmations, reminders and invoices automatically.

## 3. Run tests / demo
```bash
npm test
```
Open `demo/index.html` in a browser (or the Live Demo link in README). Demo login is pre-filled: admin@example.com / demo1234.

## 4. WhatsApp
Confirmation and reminder messages are WhatsApp-ready templates. Connect the official WhatsApp Business API (or send manually from the dashboard) — customers opt in at booking, no spam.
