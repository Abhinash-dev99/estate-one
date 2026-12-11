# EstateOne — Luxury Real Estate & Property Advisory (Indore, MP)

A modern, responsive React + TypeScript real estate application built for a premium property dealer based in **Indore, Madhya Pradesh, India**.

## Tech Stack

- **React 18** + **Vite**
- **TypeScript** (strict mode)
- **Tailwind CSS** (custom luxury palette: Deep Navy `#101C2C`, Champagne Gold `#C69B5B`, Ivory `#F7F5F0`)
- **Framer Motion** (subtle entrance, scroll, hover, and page transitions)
- **React Router DOM v6** (7 dedicated pages)
- **Lucide React** (crisp architectural icons)

## Pages Included

1. **Home (`/`)** — Full-bleed hero with Buy/Rent/Any search bar, Featured Properties, Why Choose Us, Latest Listings, Testimonials, and CTA.
2. **Buy Properties (`/buy`)** — Dynamic search & multi-filter catalog for Indore properties.
3. **Rent Properties (`/rent`)** — Dedicated rental listings with monthly rent filters.
4. **Property Details (`/property/:slug`)** — Interactive image gallery, overview specs, amenities, nearby Indore landmarks, Google Maps embed, and sticky advisor sidebar.
5. **Sell Property (`/sell`)** — Owner valuation & listing request form with WhatsApp integration.
6. **About Us (`/about`)** — Brand narrative, Indore market metrics, and advisory pillars.
7. **Contact Us (`/contact`)** — Vijay Nagar flagship office details, interactive enquiry form, and embedded map.

## Getting Started (VS Code)

1. Extract `estateone-real-estate.zip` and open the `estateone-real-estate` folder in **Visual Studio Code**.
2. Open the integrated terminal (`Ctrl + ~`) and install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Customizing for Live Dealer Data

- **Dealer Contact & WhatsApp Number:** Edit `DEALER_CONFIG` in `src/utils/format.ts`.
- **Property Listings:** Replace or extend the sample Indore listings in `src/data/properties.ts`.
