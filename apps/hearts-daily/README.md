# Hearts Daily — React Native (Expo) App #2

> **Brand:** When Hearts Return (by Fablora Studios)  
> **Target Audience:** Daily readers & viewers looking for peaceful, values-driven 60-second stories and reflection.

## Planned Screens & Modules
1. **Today's Story:** One curated 60-second video/audio film delivered daily with gentle push reminders.
2. **1-Minute Gratitude & Reflection Journal:** Private daily prompts linked to each episode's moral takeaway.
3. **1-Tap Quote Card Studio:** Export clean Apple-styled quote cards for WhatsApp Status & Instagram Stories (with subtle `@when_hearts_return` branding).
4. **Community Stories:** Submit real-life stories and vote on the next animated short.
5. **Subscriptions & Tribute Upsell:** RevenueCat IAP + in-app Custom Family Tribute order flow.

## Backend API
Connects to `backend/` Django REST API:
- `GET /api/v1/episodes/?brand=when-hearts-return`
- `POST /api/v1/stories/submit/`
