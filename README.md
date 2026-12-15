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
- **HoReCa Wholesale Rate Card & Terms:** Full pricing table and commercial terms (500g standard MOQ with kitchen trial orders welcome, 5% off > 1 kg, 10% off + complimentary delivery > 3 kg, 8-day advance confirmation, 12-hour harvest-to-dispatch, 7–10 day chilled shelf life, 4-hour quality reporting).
- **Wholesale Inquiry Cart & Dispatch:** Persistent inquiry cart with live weight, MOQ, and volume-discount calculations, plus validated wholesale quote form with direct WhatsApp and email dispatch.
- **Bespoke Cultivation & Growing Process:** Dedicated sections for custom cultivation, chef applications, and the 6-step farm-to-kitchen workflow.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Framer Motion
- Lucide React
- React Router v7

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## Project Structure

```text
src/
├── components/   # Navbar, Hero, BrandStory, ProductCatalog, InquiryCart, ContactSection, Footer, etc.
├── data/         # Official businessInfo.ts and products.ts
├── hooks/        # useInquiryCart.ts
├── pages/        # Home, Products, ProductDetails, WholesaleInquiry
└── utils/        # pricing.ts, validation.ts, whatsapp.ts
public/
├── images/       # Editorial and product photography
├── favicon.svg
├── robots.txt
└── sitemap.xml
```
