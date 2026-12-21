# SHIVAYANA GREENS — Farm-to-Kitchen Microgreens

Web application for **Shivayana Greens**, a Bangalore-based microgreens cultivator supplying cafes, restaurants, hotels, chefs, and commercial kitchens.

## Business & Catalog Overview

- **Brand:** SHIVAYANA GREENS (`FARM-TO-KITCHEN MICROGREENS`)
- **Service Area:** Bangalore, India
- **FSSAI Reg. No.:** `21226178000947`
- **Phone / WhatsApp:** `+91 70266 38395`
- **Email:** `shivayanagreens@gmail.com`

### Features

- **11-Variety Microgreens Catalog:** Searchable and filterable by flavor profile (`White Radish`, `Purple Radish (Sango)`, `Yellow Mustard`, `Sunflower Shoots`, `Pea Shoots`, `Fenugreek (Methi)`, `Turnip`, `Kohlrabi (Purple)`, `Brown Millet`, `Red Amaranthus`, `Chef’s Signature Mix`), with 100g punnet and 250g bulk pricing in ₹.
- **HoReCa Wholesale Rate Card & Terms:** Commercial & ordering terms displayed upfront with a **View Wholesale Price List** popup modal (responsive card layout on mobile, full rate table on desktop; 500g standard MOQ with kitchen trial orders welcome, 5% off > 1 kg, 10% off + complimentary delivery > 3 kg, 8-day advance confirmation, harvest to order & delivered within 12 hours of harvest, 7–10 day chilled shelf life, 4-hour quality reporting).
- **Wholesale Inquiry Cart & Dispatch:** Persistent `localStorage` inquiry cart with schema validation, live weight, MOQ, and volume-discount calculations, plus a validated wholesale quote form with direct WhatsApp, email, Excel-ready `.csv` download, and optional Google Sheets recording (for both form submissions and direct Inquiry Cart WhatsApp orders).
- **About Us, Quality Standards & Packaging:** Harvest-to-order philosophy, quality & cultivation standards, and standardized 50g & 100g pack formats.
- **Logo Formation Intro & Reveal Page:** 3.0-second cropped `720×720` brand animation (`public/logo-reveal.mp4`) on `#F1EDE3` with **SHIVAYANA GREENS** popping in at 1.25s, shown as an initial session intro overlay and replayable at `/logo-reveal`.
- **Bespoke Cultivation & Growing Process:** Dedicated sections for custom cultivation, chef applications, and the 6-step farm-to-kitchen workflow.
- **Performance & Accessibility:** Optimized `.webp` editorial and product photography (including dedicated Red Amaranthus and multi-variety Chef’s Signature Mix photography), smooth mobile hamburger menu navigation, lazy-loaded secondary routes, keyboard/Escape modal handling, and mobile-first responsive layouts verified across 320px–1920px viewports.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Router v7
- Vitest + Playwright (Unit, E2E & Viewport QA)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint

# Run unit tests (pricing, cart persistence, validation, WhatsApp/email)
npm test

# Run real-browser Playwright E2E and 9-viewport responsive QA
npm run test:e2e
```

## Branch Workflow

- `main`: Active developer branch
- `production`: Production release branch

## Remote Preview & Deployment Notes

- `vite.config.ts` allows `.ngrok-free.dev` and `.ngrok.io` hosts for remote tunneling (`npm run preview` + `ngrok http 4173`).
- **Google Sheets Order Recording (Zero Backend):** Copy `.env.example` to `.env` and set `VITE_GOOGLE_SHEETS_WEBHOOK_URL` following [docs/GOOGLE_SHEETS_SETUP.md](docs/GOOGLE_SHEETS_SETUP.md).
- Before deploying to production, replace the placeholder domain in `public/sitemap.xml` and `public/robots.txt` with your verified domain and configure SPA fallback rewrites to `/index.html`.

## Project Structure

```text
src/
├── components/   # Navbar, Hero, BrandStory, ProductCatalog, InquiryCart, LogoIntroOverlay, Footer, etc.
├── data/         # Official businessInfo.ts and products.ts
├── hooks/        # useInquiryCart.ts (with localStorage validation)
├── pages/        # Home, Products, ProductDetails, WholesaleInquiry, LogoReveal (code-split)
└── utils/        # pricing.ts, validation.ts, whatsapp.ts, spreadsheet.ts
docs/
└── GOOGLE_SHEETS_SETUP.md
tests/
├── unit/         # pricing.test.ts (Vitest)
└── e2e/          # qa.spec.mjs (Playwright Chromium E2E & viewport suite)
public/
├── images/       # Optimized WebP editorial and product photography
├── brand-logo.png
├── logo-reveal.mp4
├── robots.txt
└── sitemap.xml
```
