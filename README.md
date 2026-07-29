# Remintlist

Marketing site for **Remintlist** — a service that helps companies monetize
their existing email lists through enhanced, managed email marketing, built
around two core differentiators: proprietary in-house email software and
copy patterns proven across thousands of sends.

This is a frontend-only, statically-exportable Next.js site. It has **no
backend, no database, and no API routes** — the only external network call
anywhere in the codebase is a plain `fetch()` POST to
[Formspree](https://formspree.io) from the lead capture form
(`src/components/sections/LeadCaptureForm.tsx`). PayPal checkout is stubbed
out (see [Known placeholders](#known-placeholders--todos-before-going-live)
below).

## Stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — scroll & interaction animation
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) + [drei](https://github.com/pmndrs/drei) + [three.js](https://threejs.org/) — ambient 3D background visuals (Hero only)
- [Lenis](https://lenis.darkroom.engineering/) — smooth scroll

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The app
supports hot reload — edits under `src/` apply instantly.

## Sitemap

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, proprietary-software & proven-patterns sections, ROI calculator teaser, lead capture form (`#lead-form`) |
| `/pricing` | Pricing | Three tiers (Starter/Growth/Scale), Monthly/Quarterly/Yearly billing toggle |
| `/payment` | Order Summary | Reads `?plan=` & `?period=` query params set by the Pricing page CTAs; shows a friendly fallback if visited directly with no params. PayPal button is a disabled placeholder. |
| `/calculator` | Revenue Calculator | Full version of the homepage teaser, same shared formula, step-by-step breakdown |
| `/about` | About | Company story, "How It Works" timeline, brand moment, closing CTA to Pricing |

## Project structure

```
src/
  app/
    page.tsx                  Home (/)
    pricing/page.tsx           Pricing
    payment/page.tsx           Order Summary (reads ?plan=&period=)
    calculator/page.tsx        Revenue Calculator
    about/page.tsx              About
    layout.tsx                  Root layout: fonts, metadata, Navbar/Footer, Lenis provider
    globals.css                  Design tokens, focus states, brand slider, scrollbar
  components/
    ui/                         PayPalButtonPlaceholder.tsx (see TODO below)
    sections/                   One component per page section (Hero, Pricing, PaymentSummary,
                                 RevenueCalculator, About, LeadCaptureForm, etc.)
    3d/                         React Three Fiber ambient hero background
    layout/                     Navbar, Footer, SmoothScrollProvider (Lenis context)
    brand/                      LeafMark, Wordmark, Logo
  lib/
    siteConfig.ts                Site name, tagline, nav links, Formspree endpoint, socials
    pricing.ts                    Single source of truth for pricing tiers & discounts
    calculateRevenue.ts           Single source of truth for the revenue estimate formula
    useAnimatedNumber.ts           Shared rAF-based number tween hook
    format.ts                      Currency formatting helper
public/
  fonts/, images/                Static assets
  favicon.svg                     On-brand favicon (generated from the LeafMark artwork)
```

See [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) for the full color palette,
typography scale, spacing/grid rules, and animation principles used
throughout the site.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

This project has no server-side runtime requirements beyond what Next.js
itself needs, so it can be deployed to any static/Node-friendly host (e.g.
Vercel, Netlify). No environment variables or database provisioning are
required.

## Known placeholders / TODOs before going live

- **PayPal checkout** — `/payment` renders a disabled "Pay with PayPal"
  button via [`src/components/ui/PayPalButtonPlaceholder.tsx`](src/components/ui/PayPalButtonPlaceholder.tsx).
  The component already receives the correct `amount` and `planId` props;
  see the TODO comment block at the top of that file for the exact steps to
  wire up the real PayPal JS SDK when you're ready.
- **Site URL** — `siteConfig.url` in `src/lib/siteConfig.ts` is set to
  `https://remintlist.com` as a placeholder. Update it to the real deployed
  domain (used for Open Graph/canonical URLs).
- **Social links** — `siteConfig.socials` in `src/lib/siteConfig.ts` contains
  placeholder Twitter/LinkedIn URLs. Update or remove before launch.
- **Open Graph share image** — no `/public/images/og-image.png` exists yet;
  see the TODO comment in `src/app/layout.tsx`'s `openGraph` metadata block.
  Without one, shared links fall back to a plain text card.
- **Favicon** — `public/favicon.svg` is a real (non-placeholder) asset
  generated from the site's own LeafMark artwork, so it's usable as-is. The
  legacy `src/app/favicon.ico` is still the default Next.js icon and is only
  kept as a `shortcut` fallback for older browsers — replace it with an
  exported brand `.ico` if you want full parity everywhere.
- **Formspree endpoint** — already live and wired up
  (`siteConfig.formspreeEndpoint`), not a placeholder.
