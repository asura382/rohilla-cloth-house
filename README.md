# Rohilla Cloth House

A premium digital showroom for a physical Indian clothing shop — an editorial, campaign-led presentation site, not an online store. There is no cart, checkout, pricing, stock or shipping anywhere in the experience; every path leads to exploring collections, enquiring on WhatsApp, calling, or visiting the store.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # type-check + production build
npm run preview  # preview the production build
npm run lint
```

## Experience

- Campaign homepage: announcement strip, sticky header with collections mega menu, split editorial hero, marquee, staggered collection discovery, fabric & craft band, fashion edit, dark campaign spotlight, about band, visit benefits, store-visit panel, dark footer.
- Showroom pages: collections index, per-collection look galleries with varied compositions and per-look WhatsApp enquiries (no prices, sizes, filters or sorting), lookbook, about, and visit.
- Enquiries: WhatsApp buttons throughout, call and directions actions, all degrading to an explanatory toast while store details are unconfigured.
- Motion: hero clip-path/line-mask reveal, staggered type, image masking, subtle parallax, hover zooms, page transitions, smooth mobile drawer — all disabled or simplified under `prefers-reduced-motion`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections` | Showroom index |
| `/collections/:category` | `women`, `men`, `ethnic`, `fabrics` |
| `/lookbook` | Lookbook |
| `/about` | About the house |
| `/visit` (and `/contact`) | Visit the store |

## Configuration

- `src/data/site.ts` — store details and contact actions:
  - `whatsapp` — number in international format without symbols (e.g. `919876543210`). Leave empty to keep enquiry buttons in demo-toast mode.
  - `phoneNumber` — dialable number (e.g. `+919876543210`); `phoneDisplay` is the visible text.
  - `directionsUrl` — Google Maps link for "Get directions".
  - `addressLines`, `hours`, `email`, `announcements`, social links.
- `src/data/catalogue.ts` — the four collections and their looks (name, fabric, note, image, alt).
- `src/data/lookbook.ts` — lookbook frames.
- `src/index.css` — Tailwind v4 theme tokens (ivory/espresso/bronze palette, Fraunces + Manrope, easing) and shared component classes.
- `src/lib/motion.ts` — shared motion timing bands.

## Demo notes

- Store address, phone, hours, WhatsApp number and directions are clearly labelled editable placeholders. No history, founding year, awards or inventory claims are made.
- Collections, look names and campaign names are illustrative.
- Photography is a generated editorial campaign set (Indian models, ivory/espresso/bronze grade), stored locally under `public/images` and `public/images/looks` as compressed progressive JPEGs.
- Deploying to a static host requires an SPA rewrite of unknown paths to `index.html` so client routes resolve.
