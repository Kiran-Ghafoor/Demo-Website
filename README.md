# Baig Tours Pakistan — Frontend

A Next.js 15 (App Router) + TypeScript + Tailwind CSS frontend for the Baig Tours Pakistan travel booking website.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To build for production:

```bash
npm run build
npm run start
```

This has already been installed and build-tested — `npm run build` completes clean with no type errors.

## What's built (real pages, real components)

- **Home** (`/`) — hero with search bar, stats strip, destinations, featured packages, why-choose-us, CEO section, testimonials, WhatsApp CTA
- **Tours listing** (`/tours`) — filterable by Domestic / International via query params
- **Tour details** (`/tours/[slug]`) — full itinerary, included/excluded, FAQs, sticky booking card, WhatsApp inquiry link. Try `/tours/hunza-skardu-6-days`
- **About** (`/about`) — mission, vision, CEO section
- **Contact** (`/contact`) — contact form (UI only, not wired to an API yet), contact details
- **404** (`/not-found`)
- Shared components: `Navbar`, `Footer`, `Hero`, `TourCard` (the boarding-pass signature card), `DestinationCard`, `StatsStrip`, `WhatsAppFloat`
- Mock data lives in `/data/tours.json` and `/data/destinations.json` — swap this for real Laravel API calls later
- SEO: per-page metadata, semantic headings, breadcrumb on tour detail page
- Accessibility: visible focus states, aria-labels on icon-only buttons, keyboard-navigable

## Not built yet (scope for next round)

- Blog, Blog Details, Gallery, Booking form, Search Results pages
- Admin dashboard (Bookings, Tours, Customers, Reviews, Blogs, SEO, Analytics)
- shadcn/ui component library (not installed — current components are hand-built Tailwind, works the same way, can layer shadcn in later)
- Real photography (destination/hero images are gradient placeholders — swap in `components/Hero.tsx`, `DestinationCard.tsx`, `TourCard.tsx` once you have a CDN)
- Connection to the Laravel REST API (currently reads local JSON in `/data`)
- Contact form submission handling (needs an API route or Laravel endpoint)

Tell me which of these to build next and I'll add it the same way — real, working code, not stubs.

## Brand tokens (in `tailwind.config.ts`)

| Token | Hex |
|---|---|
| charcoal | #1F2937 |
| cream | #FAFAF9 |
| sand | #F1EAD9 |
| gold | #EAB308 |
| gold-dark | #D97706 |
| emerald | #22C55E |
| emerald-dark | #16A34A |
| ink | #111827 |
| muted | #6B7280 |
| danger | #DC2626 |

Fonts: Instrument Serif (display/headlines) + Plus Jakarta Sans (body/UI), loaded via Google Fonts in `app/layout.tsx`.
