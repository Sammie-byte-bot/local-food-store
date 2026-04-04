# Local Food Stop - Complete Features

## Orders ✅

Orders save to Firestore `orders` collection with full customer details, cart items, pricing, timestamp.

## Account Page ✅

User profile + orders list/status.

## Admin Dashboard ✅

Modern dashboard with:

- Metrics cards
- Revenue line chart
- Category doughnut chart
- Orders table with status updates

**To fix Admin:**

1. Replace `ADMIN_UID` in admin.html line ~340 with your Firebase admin user UID
2. Open `admin.html` - login as admin user

**Firebase Setup:**

- Rules allow read/write for authenticated users
- Test data will appear as you place orders

## Palette

- Primary: `#166534`
- Accent: `#D1FAE5`
- Mode: light

## Firebase Setup

See `FIREBASE_GUIDE.md` for a full explanation of collections, documents, and rules.

1. Firebase Console → Create project → Add Web App → copy config
2. Replace values in `js/firebase-config.js`
3. Enable Auth + Firestore + Storage
4. Apply `firestore.rules` + `storage.rules`

## Deploy

```bash
npm install -g firebase-tools
firebase login && firebase init && firebase deploy
```

#
