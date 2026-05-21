# BIA — Berkat Import Asia

Marketing & catalog site for **Berkat Import Asia** (BIA), an Indonesian importer of automotive replacement parts for commercial light trucks and popular passenger cars. The Tokopedia storefront remains the merchant of record; this site adds the *findability* the Tokopedia etalase view can't do — search by vehicle, organized categories, and faster contact.

- Live Tokopedia store: <https://www.tokopedia.com/berkatimport>
- Vercel deploy: TBD

## Stack

Same shape as the other WTD brand sites (Nudo, Nera):

- Next.js 14 (App Router) + TypeScript
- Tailwind 3
- Static export–compatible (no DB, no auth)
- Hosted on Vercel, auto-deploy on push to `main`

## Brand tokens

| Token | Value | Purpose |
| --- | --- | --- |
| `navy` | `#1E3A8A` | Primary — wordmark, headlines, primary CTA |
| `navy-deep` | `#172554` | Footer, hover state |
| `navy-bright` | `#2563EB` | Accent for badges & highlights |
| `steel` | `#6B7280` | Secondary text, the arrow swoosh under "BIA" |
| `amber` | `#F59E0B` | Industrial accent for badges, "in stock" dots |
| `paper` | `#F8FAFC` | Page background |
| `ink` | `#0F172A` | Body text |

Typography: **Inter** for everything, **IBM Plex Mono** for SKU codes, eyebrows, and stats.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, trust band, vehicle grid, category grid, featured products, CTA |
| `/mobil` | All vehicles, grouped by brand |
| `/mobil/[slug]` | Parts that fit a specific model (e.g. `/mobil/isuzu-elf`) |
| `/kategori` | All categories, grouped by function |
| `/kategori/[slug]` | Products in one category (e.g. `/kategori/tie-rod-end`) |
| `/produk/[slug]` | Product detail — price, fitment, Tokopedia checkout link |
| `/tentang` | About the shop |
| `/kontak` | WhatsApp + email + Tokopedia + location |

## Data sources

Seed data was scraped from the live Tokopedia store on 2026-05-21:

- `lib/categories.ts` — 21 etalase shown in the live store, grouped by function
- `lib/vehicles.ts` — 21 vehicle models inferred from product slugs
- `lib/products.ts` — 8 featured products with prices and Tokopedia deep-links
- `lib/shop.ts` — shop-level stats (rating, followers, badge)

To replace the seed data with a real PIM later, swap these constants — every component reads through `lib/*` helpers.

## Setup

```sh
npm install
npm run dev
```

## TODO before launch

- [ ] Replace `WA_NUMBER` placeholder in `lib/links.ts` with the founder's real WhatsApp number
- [ ] Confirm `CONTACT_EMAIL`
- [ ] Replace the SVG placeholder `Logo` with the real BIA artwork (currently rendered from primitives — close to the Tokopedia avatar but not identical)
- [ ] Add real product photography (the placeholder uses a diagonal-stripe pattern)
- [ ] Expand `PRODUCTS` to cover all ~400 listings, ideally from a CSV export of Tokopedia
- [ ] Replace the **stale Tokopedia cover banner** (currently shows "Wic Kitchen Chili Oil" from a 2020 shop)
