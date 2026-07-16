# Rumah Kitchen — Implementation Plan

This is a standalone project for **Rumah Kitchen**, a South-East Asian restaurant
and takeaway inside Yeperenye Shopping Centre, Alice Springs NT. This repository
(`younisjaved01/rumah_kitchen`) contains no code or assets from any other
business. It was scaffolded fresh with `create-next-app` on 2026-07-16; the only
pre-existing file was a one-line placeholder `README.md` referencing an unrelated
template name, which has been replaced as part of this build.

Design is **structurally inspired** by the presentation style of warong.com.au
(menu-first navigation, food-led hero, services/location/reviews sections) but
all copy, layout details, colour system, components and code are original and
written for Rumah Kitchen.

## 1. Tech Stack

- Next.js 16 (App Router), TypeScript, React 19
- Tailwind CSS v4 (CSS-variable based theme via `@theme` in `globals.css`)
- Framer Motion for animation (client components only, `prefers-reduced-motion` aware)
- Lucide React for icons
- `next/font` (Google Fonts) for typography
- React Hook Form + Zod for the Catering and Contact forms
- No database. No server framework beyond Next.js route handlers (used only for
  the optional Formspree proxy / mailto fallback logic).

## 2. Information Architecture

```
app/
  layout.tsx            root layout, fonts, metadata, JSON-LD
  page.tsx               Home
  menu/page.tsx           Full Menu
  about/page.tsx          About
  catering/page.tsx       Catering
  contact/page.tsx        Contact
  privacy/page.tsx        Privacy policy
  accessibility/page.tsx  Accessibility statement
  globals.css             theme tokens, base styles
  sitemap.ts
  robots.ts
  not-found.tsx

components/
  layout/   Header, MobileNav, Footer, AnnouncementBar, StickyMobileCta
  home/     Hero, PopularDishes, AboutPreview, WhyRumahKitchen, Services,
            Gallery, Reviews, LocationSection, InstagramSection, FinalCta
  menu/     MenuHeader, CategoryFilter, MenuSearch, DietaryFilters, MenuGrid,
            MenuCard, SpiceIndicator, DietaryTag, EmptyState
  forms/    ContactForm, CateringForm, FormField primitives, FormStatus
  shared/   SectionHeading, Container, Badge, DevBadge, Lightbox
  ui/       Button, IconCard, Reveal (motion wrapper)

data/
  business.ts   single source of truth for all business info
  menu.ts        typed menu data (placeholder items, clearly marked)
  gallery.ts     gallery image data
  reviews.ts     review data contract (empty by default)

lib/
  validation/    zod schemas (contact, catering)
  utils/         cn(), formatPhone, openingHoursStatus()
  seo/           metadata + JSON-LD builders

public/
  images/{hero,menu,gallery,about,branding}/  (placeholders + .keep + guide)
  icons/
```

## 3. Business Data Model (`data/business.ts`)

Single file holding: name, taglines (both, flagged as unofficial/editable),
description, phone (raw + formatted + tel: href), address (structured), Google
Maps link (placeholder, one variable), Instagram URL, opening hours (structured,
used both for display and for a computed "open now" status), services list,
`cateringConfirmed: false` flag, nav items, SEO defaults, and a placeholder
contact-form recipient. Every component reads from here — no repeated literals.

## 4. Menu Data Model (`data/menu.ts`)

Strongly typed `MenuItem` (id, name, description, category, price?, image,
featured?, vegetarian?, vegan?, glutenFree?, spiceLevel 0-3?, available?). All
sample items are placeholders with an explicit `PLACEHOLDER_NOTICE` constant and
a dev-only `<DevBadge>` shown on cards when `process.env.NODE_ENV ===
"development"`. No invented prices — items without a price render "Ask in
store".

## 5. Design System

CSS variables in `app/globals.css` under `@theme inline`, mapped from `:root`
custom properties so they're trivially swappable:
`--color-chilli`, `--color-cream`, `--color-charcoal`, `--color-turmeric`,
`--color-leaf`. Display font (expressive) for headings via `next/font/google`
(Playfair Display or similar), body font (clean sans, e.g. Inter) — both loaded
through `next/font` with `variable` CSS vars, no layout shift. Rounded-xl cards,
generous spacing, one subtle repeating SVG motif used sparingly (divider /
section background), never as decoration overload.

## 6. Build Order (phases)

1. Foundations — this plan, business/menu/gallery/reviews data, global styles,
   fonts, utils, layout shell (Header incl. mobile drawer, Footer,
   AnnouncementBar).
2. Home page sections in order (Hero → Popular Dishes → About Preview → Why
   Rumah Kitchen → Services → Gallery → Reviews → Location → Instagram →
   Final CTA).
3. Menu page (search, category filter, dietary filter, spice indicator, empty
   state).
4. About, Catering (form + validation + Formspree/mailto abstraction), Contact
   (form + honeypot + states) pages.
5. SEO (metadata, JSON-LD, sitemap, robots), accessibility pass, performance
   pass (image sizing, lazy loading, reduced motion).
6. Documentation (README, CONTENT_CHECKLIST, IMAGE_REPLACEMENT_GUIDE,
   DEPLOYMENT_GUIDE), lint/type-check/build, fix all errors.

## 7. Placeholder & Integrity Policy

- No invented prices, reviews, emails, certifications, founding year, owner/chef
  names, or confirmed services beyond what's listed in the brief.
- Reviews section ships with a "coming soon" state and a documented data
  contract for real reviews later.
- Catering page uses enquiry-only language; `cateringConfirmed` flag in
  `data/business.ts` gates future "confirmed service" copy.
- All placeholder photography lives under `public/images/**` with descriptive
  filenames and is documented in `IMAGE_REPLACEMENT_GUIDE.md`.
- Contact/catering forms fail safely (no backend) with a clear mailto fallback
  and optional Formspree env var — never silently pretend to send.

## 8. Acceptance

`npm run lint`, `npm run build` (type-checking happens during build with
TypeScript strict mode) must pass with zero errors before the work is
considered done, per the phase-6 checklist in the brief.
