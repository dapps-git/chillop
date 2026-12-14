# Chillop Juicery & Café — Digital Profile

Menu-first digital business card for **Chillop Juicery & Café, Bekal Fort**.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## What's on the page

1. **Menu (first)** – Food / Drinks & Desserts tabs, shown as the original menu card
   (tap to open full screen, zoom with + / −, double-tap or pinch) or as a clean list view.
2. **Profile card** – logo hero, tagline, WhatsApp + Call buttons, phone & Instagram rows,
   Directions + Rate on Google tiles, social icons, Save to Contacts (vCard download).
3. Floating WhatsApp "Order" button after scrolling.

## Editing content

Everything lives in `lib/data.ts`: phone, WhatsApp, Instagram, map links and the full menu
with prices. Menu images are in `public/` (`menu-food.jpg`, `menu-drinks.jpg`, `menu-full.jpg`)
and the logo is `public/chillop-logo.png`.

**Rate us on Google:** no review link was provided, so it opens a Google Maps search for the café.
Replace `rateUs` in `lib/data.ts` with your Google "Write a review" link when you have it.

## Deploy

Push to GitHub and import into Vercel (zero config), or run `npm run build && npm start` on any Node 18.18+ host.
