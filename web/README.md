# Fabloryn Studios — Website (`web/`)

Apple-themed Next.js web application for **Fabloryn Studios** (*When Hearts Return* & *Baby Mini World — starring Mini & Bobo*). Includes live YouTube channel video syncing, inline YouTube/Instagram Reel video playback, and Google AdSense + Direct Sponsor ad slots.

---

## Prerequisites

- **Node.js** `20+` (recommended `22+`) and **npm**
- Check your versions:
  ```bash
  node -v
  npm -v
  ```

---

## Quick Setup & Run (3 Steps)

### 1. Go to the `web` folder and install dependencies
```bash
cd web
npm install
```

### 2. (Optional) Configure environment variables
If you want the website forms (*Custom Orders, Story Submissions, App Waitlist*) to save directly to your local Django backend:
```bash
cp .env.example .env.local
```
Default `.env.local`:
```env
DJANGO_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
```
- **Google AdSense:** As soon as you add your `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (and update `public/ads.txt`), all 4 `<AdBanner />` placements automatically switch from direct-sponsor promo cards to live Google AdSense ads.
- **Live YouTube & Instagram Videos:** The Screening Room (`#cinema`) automatically calls `/api/videos` to sync the latest real uploads from `@when_hearts_return` and `@MiniWorld-journey`, AND lets you click **"+ Add YouTube / IG Video"** to paste any YouTube Short or Instagram Reel URL for instant inline playback.

### 3. Start the development server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

---

## Useful Commands

| Command | What It Does |
| :--- | :--- |
| `npm run dev` | Starts the local dev server at `http://localhost:3000` |
| `npm run build` | Creates an optimized production build & checks TypeScript |
| `npm run start` | Runs the production build locally |
| `npm run lint` | Runs Next.js ESLint checks |

---

## Quick Customization Guide

- **Brand Name, Social Links, Pricing (USD/PKR), Episodes & Apps:** Edit `src/lib/brand.ts`
- **Logo & Favicon:** Edit `src/components/BrandLogo.tsx` and `src/app/icon.svg`
- **Hero & Showcase Artwork:** Replace images in `public/images/`
  - `when-hearts-return.jpg`
  - `baby-mini-world.jpg`
  - `brand-mini-ad.jpg`
- **Colors & Apple Glass Styles:** Edit `src/app/globals.css`
- **Main Landing Page UI:** Edit `src/components/StudioLanding.tsx` and `src/components/Navbar.tsx`

---

## Troubleshooting

- **Port `3000` already in use?** Run on another port:
  ```bash
  npx next dev -p 3001
  ```
- **Need a clean reinstall?**
  ```bash
  rm -rf node_modules .next
  npm install
  npm run dev
  ```
