# Nexora — Frontend

Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4 build of the Nexora public site,
based on the provided Stitch design spec.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires internet access on first build/dev run so `next/font` can
fetch Inter and Hanken Grotesk from Google Fonts.

```bash
npm run build   # production build
npm run start   # run the production build
```

## Structure

```
src/
  app/                 routes: / , /products , /referral-program , /about , /faq , /contact
  components/
    ui/                hand-built shadcn-style primitives (Button, Card, Accordion, etc.)
    layout/             Navbar, Footer
    home/                Homepage sections
    shared/              SectionHeading, ProductCard (reused on home + products)
    contact/             ContactForm (client component)
  data/                  static content — edit these files to change copy/numbers
  lib/utils.ts           cn() classname helper
```

Import alias `@/*` maps to `src/*`.

## Scope

Frontend only, per the brief: no auth, no database, no real backend calls, no blockchain
integration. The contact form and newsletter signup are wired up in the UI but don't submit
anywhere yet — see the `// TODO` comments in `contact-form.tsx` and `newsletter-form.tsx`.

## Content changes from the original design spec — please read before launch

The original Stitch spec included some content I did not carry over as-is, because publishing it
without verification would be a compliance and trust problem, not just a copywriting one:

- **Removed fabricated trust badges** ("CertiK Audited," "ISO 27001," "SEC Compliant Framework").
  Don't add these back unless they're real and current — claiming a certification/audit you don't
  have is regulatory exposure, not just marketing.
- **Removed vanity metrics** ("50k+ Registered Users," "$100M+ Total Investments," "$4.2B Total
  Volume," etc.) since they weren't independently verifiable. Replaced with structural facts
  (product count, support hours, founding year). See `src/data/stats.ts` — swap in real, current
  numbers whenever you have them.
- **Team page uses placeholders**, not the original spec's invented names/titles. Fill in
  `src/data/team.ts` with real people before this page goes live.
- **Referral program reworked from multi-level to single-level.** The original spec gated higher
  commission tiers behind "total team volume" (i.e., volume from your referrals' own referrals) —
  a pyramid-style mechanic. This build only pays commission on deposits from people you directly
  refer. See the comment at the top of `src/data/referral.ts` if you want to discuss this further.
- **"Target APY" framing kept, but treat it carefully.** Yield figures in `src/data/products.ts`
  are labelled as targets, not guarantees — keep that distinction in any copy changes, and get
  legal sign-off on specific numbers before publishing.
- **Contact info, address, and team bios are all placeholders** — search for `TODO` / `Add` in
  `src/data/contact.ts` and `src/data/team.ts`.

None of this changed the visual design — colors, typography, layout, and components follow the
provided DESIGN.md and screenshots closely.
