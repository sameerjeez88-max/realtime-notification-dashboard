# Setup Guide — CA Firm Automation

## 1. Database
```bash
mysql -u root -p < database/schema.sql
```
Schema dummy clients, compliance tasks, leads, documents aur invoices ke sath aata hai.

## 2. Branding (white-label)
`config/example.json` mein firm ka naam, logo, address, phone/WhatsApp, email aur colours set karein — code change nahi karna.

## 3. Demo chalana
`demo/index.html` browser mein kholein. Login pre-filled hai (partner@example.com / demo123). Compliance, Leads, Chats, Documents, Invoices — sab dummy data par functional hai.

## 4. Tests
```bash
npm test
```

## 5. Production notes
- Passwords hash karke store karein (bcrypt), demo password change karein.
- WhatsApp reminders ke liye official WhatsApp Business API / approved template use karein, client consent ke sath.
- ITR/GST/TDS filing hamesha official portals (incometax.gov.in, gst.gov.in, TRACES) par hoti hai — ye app tracking, reminders aur document collection automate karta hai, filing khud nahi karta.
- Client PAN/GSTIN data encrypted rakhein, role-based access dein.
