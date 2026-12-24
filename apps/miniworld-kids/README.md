# MiniWorld Kids — React Native (Expo) App #1

> **Brand:** Baby Mini World (by Fablora Studios)  
> **Target Audience:** Parents & families seeking calm, ad-free, safe animated screen time.

## Planned Screens & Modules
1. **Home Theater (Apple TV-inspired Kids UI):** Curated ad-free episodes grouped by mood (*Bedtime, Bakery Adventures, Nature, Quiet Time*).
2. **Offline Travel Vault:** Download episodes locally for car rides and flights.
3. **Interactive Coloring Canvas:** Tap-to-fill and freehand coloring pages featuring Milo and miniature-world scenes.
4. **Bedtime Sleep Timer:** Gentle lullaby ambient loops with automatic screen fade-out.
5. **Parent Gate & Subscriptions:** RevenueCat (Apple IAP + Google Play Billing) — \$4.99/mo or \$29.99/yr Family Pass.

## Backend API
Connects to `backend/` Django REST API:
- `GET /api/v1/episodes/?brand=baby-mini-world`
- `POST /api/v1/payments/revenuecat/webhook/`
