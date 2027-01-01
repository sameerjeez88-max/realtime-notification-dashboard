# Setup Guide — Ecommerce Automation App

## 1. Database
Import `database/schema.sql` into MySQL (dummy products, sizes, orders, carts and chats included):
```bash
mysql -u root -p < database/schema.sql
```

## 2. Branding (white-label, no code changes)
Copy `config/example.json` and set your store name, logo, address, phone/WhatsApp, currency and brand colours.

## 3. Run tests
```bash
npm test
```

## 4. Open the demo
Open `demo/index.html` in any browser, or use the Live Demo link in the README. Demo login is pre-filled (Admin / Support / Customer).

## 5. Go live checklist
- Replace dummy products, prices and stock with your catalogue
- Connect WhatsApp Business API for cart follow-ups and delivery updates
- Connect Instagram/Facebook pages to the CRM shared inbox
- Add payment gateway (COD, card, wallet) and courier integration for tracking
