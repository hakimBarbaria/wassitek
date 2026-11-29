# Wassitek: event-services marketplace (HTML + CSS + vanilla JS prototype)
Open `index.html` in a browser. No build step, no backend. Data lives in localStorage (key `wassitek_db`); clear it to reset the demo.
Charts (Chart.js), Bootstrap Icons and Google Fonts load from CDNs, so an internet connection is needed for the full look.

## Demo accounts
| Role | Email | Password |
|---|---|---|
| Client | client1@demo.tn | demo123 (client1..client20) |
| Provider | provider1@demo.tn | demo123 (provider1..provider5) |
| Admin | admin@demo.tn | admin123 |

## Structure
- `js/data.js` mock data · `storage.js` DB + helpers · `auth.js` login/signup/guards · `notifications.js` · `shell.js` shared provider/admin navbar, negotiation, account form
- `client.js`, `provider.js`, `admin.js` one controller per role, selected by `body[data-page]`
- `charts.js` Chart.js helper and the trend module (moving average + linear regression, replaceable by a scikit-learn API)
- `chatbot.js` rule-based FAQ bot (landing + client pages)

## Features by role
Client: dashboard, filtered browsing, booking + simulated payment (D17, card, Flouci, Wafacash), history, reviews, recommendations, notifications, contact admin, profile.
Provider: KPIs, service CRUD with image upload, monthly calendar, review replies, demand recommendations, negotiation with admin.
Admin: KPIs, bookings approve/cancel/modify, review moderation, commissions and revenue, charts, provider ranking, trend forecast, CRM (segments, notes, history), promotions with automatic client notifications, client messages, negotiation.

## Roadmap to a real backend
1. Replace `DB` in storage.js with a REST/GraphQL client (same read/write call sites).
2. Replace `Auth` with JWT sessions, hashed passwords and server-side role checks (current guards are client-side only).
3. Real payment gateway (Flouci, D17, bank card) with webhooks; store payment status server-side.
4. Server-side validation, image storage (S3/Cloud) instead of base64, double-booking checks in the database.
5. Push notifications + email; Python/scikit-learn service for forecasts (`Trend.forecast`).
6. Wrap in Capacitor/React Native for the mobile app (layout is already mobile-first).
