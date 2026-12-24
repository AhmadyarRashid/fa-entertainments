# Fablora Studios — Technical Architecture & Payment Integration Guide

## 1. High-Level System Architecture

```text
                    ┌─────────────────────────────────────────┐
                    │       Fablora Studios Ecosystem         │
                    └────────────────────┬────────────────────┘
                                         │
        ┌────────────────────────────────┼────────────────────────────────┐
        ▼                                ▼                                ▼
┌───────────────┐              ┌───────────────────┐            ┌───────────────────┐
│ Next.js Web   │              │ 3 React Native    │            │ Creators / Admin  │
│ (App Router)  │              │ Mobile Apps (Expo)│            │ Django Admin UI   │
│ SEO + Store + │              │ iOS & Android     │            │ Episode & Order   │
│ Sponsor Hub   │              │ RevenueCat IAP    │            │ Management        │
└───────┬───────┘              └─────────┬─────────┘            └─────────┬─────────┘
        │                                │                                │
        └────────────────────────────────┼────────────────────────────────┘
                                         ▼
                        ┌────────────────────────────────┐
                        │ Django 5 + Django REST Framework│
                        │ JWT Auth • Order Pipeline      │
                        │ Content CMS • Webhook Router   │
                        └───────┬────────────────┬───────┘
                                │                │
                 ┌──────────────▼──┐          ┌──▼──────────────────────────┐
                 │ PostgreSQL DB   │          │ Cloudflare R2 / Bunny Stream│
                 │ Redis + Celery  │          │ Adaptive HLS Video & Assets │
                 └─────────────────┘          └─────────────────────────────┘
```

## 2. Core Django Data Models (`backend/studio/models.py`)

1. **`BrandChannel`**: Represents each media brand (*When Hearts Return*, *Baby Mini World*, future channels) with handles, theme accent colors, bio, and follower metrics.
2. **`Episode`**: Video/story items tied to a `BrandChannel` (title, series name, duration, video stream URL, thumbnail, written moral/reflection, quote line, kid-safe flag, premium flag).
3. **`CustomOrder`**: Handles both **B2C Family Tribute Films** and **B2B Custom Brand Reels** (client name, email, WhatsApp, package tier, currency `USD`/`PKR`, payment gateway `paddle`/`payfast`/`safepay`, payment status, creative brief, delivery link).
4. **`StorySubmission`**: Community-submitted real-life stories for *When Hearts Return* + voting counter.
5. **`DigitalProduct`**: Coloring books, moral story eBooks, Ramadan journals with signed download URLs.
6. **`AppWaitlist`**: Tracks email/platform interest across all 3 React Native apps (`miniworld_kids`, `hearts_daily`, `story_creator`).

## 3. Payment Gateway Integration Strategy (Pakistan-Friendly)

| Customer Location | Product Type | Recommended Gateway | Settlement to Pakistan |
| :--- | :--- | :--- | :--- |
| **Global (US, UK, EU, GCC)** | Web digital products, custom videos, web subscriptions | **Paddle** (Merchant of Record) | **Payoneer → Local PK Bank** or **Direct SWIFT Wire** |
| **Domestic Pakistan** | PKR custom tribute videos, printables, local brand ads | **PayFast** or **Safepay** (Cards, JazzCash, Easypaisa, Raast) | **Direct PKR settlement** to Pakistani bank |
| **Mobile Apps (Global & PK)** | Monthly/yearly subscriptions & AI story credit packs | **Apple IAP + Google Play Billing** orchestrated by **RevenueCat** | **Direct Wire Transfer** from Apple & Google to PK bank |

### Django Webhook Endpoints
- `POST /api/v1/payments/paddle/webhook/` — Verifies Paddle signature, marks `CustomOrder` paid, unlocks `DigitalProduct` download token.
- `POST /api/v1/payments/payfast/ipn/` — Verifies PayFast Pakistan IPN callback, confirms PKR order.
- `POST /api/v1/payments/revenuecat/webhook/` — Syncs mobile app subscription entitlements across iOS & Android.

## 4. API Endpoints Summary

- `GET /api/v1/brands/` — List active studio brands and metrics
- `GET /api/v1/episodes/?brand=when_hearts_return` — Filtered episodes for web & mobile apps
- `POST /api/v1/orders/` — Create a B2C/B2B custom video or sponsorship inquiry
- `POST /api/v1/stories/submit/` — Submit a real-life story for *When Hearts Return*
- `POST /api/v1/waitlist/` — Join waitlist for any of the 3 mobile apps
- `GET /api/v1/products/` — List digital store items (coloring books, eBooks)

## 5. Production Deployment Checklist

- **Web (`web/`):** Deploy on **Vercel** or **Cloudflare Pages** with custom domain (e.g. `fablorastudios.com`).
- **Backend (`backend/`):** Deploy Django + PostgreSQL + Celery on **Railway**, **Render**, or **DigitalOcean App Platform**.
- **Video Hosting:** Store source files on **Cloudflare R2** (zero egress fees) and stream via **Bunny Stream** or **Cloudflare Stream** for ultra-fast adaptive playback in Next.js and React Native.
- **Mobile Apps (`apps/*`):** Build and submit to iOS App Store & Google Play using **Expo EAS Build**.
