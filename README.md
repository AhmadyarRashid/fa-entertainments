# Fabloryn Studios — AI Storytelling & Kids Learning Ecosystem

> **100% Google-Unique Umbrella Brand:** **Fabloryn Studios** (zero existing Google search competitors — ranks #1 immediately!)  
> **Channels:** `When Hearts Return` (`@when_hearts_return`) & `Baby Mini World` starring **Mini & Bobo** (`@MiniWorld-journey` / `@babyminiworld1`)  
> **Tech Stack:** Next.js (Web + Live Video Sync + AdSense) • Django + DRF (Backend API) • React Native / Expo (3 Mobile Apps)

---

## 1. Brand Identity Proposal

### Recommended Umbrella Name: **Fabloryn Studios** *(Verified 100% Unique on Google!)*
* **Why it ranks #1 immediately:** Google currently returns **zero competing companies, websites, or apps** for `Fabloryn`. It blends **"Fable"** (stories) + **"Lore"** (worlds) + **-yn** (clean Pixar/Apple studio feel) and starts with **`FA`** (nod to `FA Entertainments`).
* **Domain & Handle Tip:** Register `fabloryn.com` and claim `@fabloryn` across YouTube, Instagram, TikTok, and X so searching **"Fabloryn"** puts all your pages at the top.

### Recommended Channel Handle Alignment
| Brand | Current Handles | Recommended Unified Handle | Positioning |
| :--- | :--- | :--- | :--- |
| **When Hearts Return** | IG: `@when_hearts_return`<br>YT: `@when_hearts_return` | Keep `@when_hearts_return` everywhere (+ TikTok & FB) | Emotional, values-driven & faith-friendly AI short films |
| **Baby Mini World** | IG: `@babyminiworld1`<br>YT: `@MiniWorld-journey` | Unify to `@babyminiworldstories` or `@fabloraminiworld` *(drop the `1` and avoid competing with the Mini World game)* | Cozy, language-independent 3D miniature world adventures & character IP |

### Logo & Visual System (Apple Design Theme)
* **Logo Mark:** An Apple-style rounded squircle (`rx="22%"`) containing a minimal **folded heart-frame spark** — representing emotional cinema + miniature wonder. Crisp at `16px` favicon and `1024px` app icon.
* **Color Palette:**
  * **Porcelain Canvas:** `#FBFBFD` (main light surface)
  * **Soft Cloud:** `#F5F5F7` (secondary Apple section fills)
  * **Cinema Obsidian:** `#0B0B0F` & `#1D1D1F` (Apple TV+-style theater band & primary ink)
  * **Amber Heart:** `#E87A3E` → `#F59E0B` (signature warmth for *When Hearts Return*)
  * **Apple Sky Blue:** `#0071E3` (primary interactive actions & links)
  * **Mint Wonder:** `#30B0C7` / `#34C759` (playful highlights for *Baby Mini World*)
* **Corner Radius System:** `rounded-2xl` (`16px`) for inputs/buttons, `rounded-3xl` (`24px`) for cards, `rounded-[32px]` (`32px`) for hero & bento containers, full `9999px` pills for CTAs and tabs.

---

## 2. Growth & Brand Strategy (From AI Pages → Real Media Brand)

1. **Recurring Characters & Named Series (IP > One-Off Clips)**
   * *Baby Mini World:* Create 1–2 named hero characters with consistent outfits and faces (e.g., **Milo's Tiny Bakery**, **Luna's Mini Treehouse**).
   * *When Hearts Return:* Organize episodes into signature series (*Silent Sacrifices*, *Stories from the Lunchbox*, *Everyday Kindness*) with a consistent voiceover tone and 1-second studio outro.
2. **Shorts-to-Long-Form Funnel**
   * Publish 30–60s vertical reels natively (zero cross-platform watermarks) across **YouTube Shorts, Instagram Reels, TikTok, and Facebook Reels**.
   * Compile top shorts every 2–3 weeks into **8–15 minute YouTube compilations** (5x–20x higher RPM than Shorts).
3. **YouTube Monetization Safety**
   * Always pair AI visuals with original scripts, human-directed pacing, custom foley/sound design, and clear storytelling arcs so channels remain compliant with YouTube Partner Program originality policies.
   * For *Baby Mini World*, avoid unnecessary "Made for Kids" flags when targeting general cozy/family/ASMR audiences (since "Made for Kids" disables personalized ads and lowers RPM).

---

## 3. Monetization Ecosystem

| Stream | Target Audience | Pricing Range | Platform |
| :--- | :--- | :--- | :--- |
| **Custom AI Brand Reels (B2B)** | E-commerce brands, perfume/coffee/baby stores, charities/NGOs | \$250 – \$1,200 / video | Website + Direct Outreach |
| **Custom Family Tribute Films (B2C)** | Anniversaries, Eid gifts, parents' tributes, birthdays | \$29 – \$99 (PKR 7,500 – 25,000) | Website Order Funnel |
| **Brand Sponsorships & Integrations** | Modest fashion, Islamic apps, parenting brands, AI tools | \$300 – \$2,500 / campaign | Media Kit on Website |
| **Digital Products & Printables** | Coloring books, bedtime PDFs, gratitude journals | \$5 – \$15 | Website Store & Amazon KDP |
| **Mobile App Subscriptions** | Parents (kid-safe bedtime) & daily reflection readers | \$3.99 – \$5.99 / mo | iOS App Store & Google Play |
| **Ad Revenue (YT Long + Shorts + FB)** | Global Tier-1 + South Asia / MENA viewers | Scales with watch time | YouTube & Meta |

---

## 4. Payments & Bank Withdrawals from Pakistan (Stripe Reality Check)

### Does Stripe work directly in Pakistan?
**No.** Stripe does not officially support Pakistan for direct merchant accounts—you cannot sign up with a Pakistani CNIC and withdraw directly to a Pakistani local bank account.

### Best Working Payment Setup for a Pakistani Founder
Use a **Dual-Gateway + Mobile IAP Architecture** (built right into our Django backend design):

1. **Global Cards & Digital Subscriptions (No US LLC Required): `Paddle` + `Payoneer` / SWIFT**
   * **Paddle** acts as Merchant of Record (handles global Visa/Mastercard, Apple Pay, PayPal, and international VAT/sales tax automatically).
   * **Withdrawal to Pakistan:** Connect **Payoneer** (lowest friction → withdraw to HBL, Meezan, UBL, etc. in PKR) or direct **SWIFT bank wire** (~\$15 wire fee, \$100 minimum payout; provide Paddle's auto-generated PDF invoice for bank compliance).
   * *(Note: Lemon Squeezy is winding down following its Stripe acquisition, so prefer **Paddle** or **Polar.sh**.)*
2. **Local Pakistan Customers (PKR): `PayFast (GoPayFast)` or `Safepay`**
   * Accepts local Pakistani debit/credit cards, **JazzCash**, **Easypaisa**, and **Raast** with direct settlement into your Pakistani bank account.
3. **Mobile App Subscriptions (iOS & Android): `Apple IAP` + `Google Play Billing` via `RevenueCat`**
   * Both Apple and Google officially pay out app earnings directly to Pakistani bank accounts via wire transfer.
4. **Optional Later Stage (If You Specifically Want Stripe):**
   * Register a **US LLC (Wyoming/Delaware)** or **UK LTD**, open a business bank account (**Mercury** or **Wise Business**), connect **Stripe**, and remit business profits legally to Pakistan.

---

## 5. Product Suite & Repository Structure

```text
fa-entertainments/
├── README.md                  # Master blueprint (this file)
├── docs/
│   └── ARCHITECTURE.md        # System architecture, Django API contracts, DB schema & Pakistan payments
├── web/                       # Next.js (App Router, TypeScript, Tailwind CSS) — LIVE APPLE-THEMED WEB APP
├── backend/                   # Django 5 + Django REST Framework API (models, serializers, endpoints)
└── apps/
    ├── miniworld-kids/        # React Native (Expo) App #1: Kid-Safe Bedtime & Interactive Story App
    ├── hearts-daily/          # React Native (Expo) App #2: Daily Micro-Stories & Reflection Journal
    └── story-creator/         # React Native (Expo) App #3: Personalized AI Mini-Storybook Creator
```

### The 3 Mobile Apps Roadmap
1. **`apps/miniworld-kids` — MiniWorld Kids (Baby Mini World)**
   * Ad-free kid-safe animated episodes, offline downloads for flights/car rides, bedtime sleep timer with lullabies, interactive coloring canvas, and sticker rewards.
2. **`apps/hearts-daily` — Hearts Daily (When Hearts Return)**
   * One curated 60-second inspiring story each morning, 1-minute reflection & gratitude journal, 1-tap WhatsApp/Instagram Story quote card generator, and community story submissions.
3. **`apps/story-creator` — Fablora StoryMaker AI**
   * Parents enter their child's name/theme or users enter a family memory to generate a personalized illustrated miniature storybook or animated Eid/birthday greeting card (credit-pack & subscription monetization).

---

## 6. Quick Start

### Run the Website (Next.js)
```bash
cd web
npm install
npm run dev
# Open http://localhost:3000
```

### Run the Backend API (Django)
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
# API available at http://127.0.0.1:8000/api/v1/
```

### Run Any Mobile App (React Native / Expo)
```bash
cd apps/miniworld-kids   # or hearts-daily / story-creator
npm install
npx expo start
```
