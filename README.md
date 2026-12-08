# Sylvia Aura — WhatsApp-order storefront

A mobile-first, editorial storefront for a Nigerian fragrance business. Customers browse a
catalogue, build a bag, and send the finished order to WhatsApp with a single tap. No accounts,
no payment gateway, no database.

This is the **first implementation of a reusable storefront system** — see
[`TECHNICAL-REPORT.md`](./TECHNICAL-REPORT.md) for the architecture and
[`CUSTOMISING.md`](./CUSTOMISING.md) for how to clone it for the next client.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Requires Node 18.18+ (tested on Node 20).

---

## The two files that matter

Almost every change a client will ask for lives in one of these:

| File | What it controls |
|---|---|
| `src/config/site.ts` | Business name, tagline, **WhatsApp number**, phone, email, Instagram, location, delivery note, demo banner |
| `src/data/products.ts` | The entire product catalogue — names, categories, prices, sizes, notes, images, popularity |

Nothing else needs editing to rebrand this site.

### Adding a product

1. Put a **3:4 portrait** image in `public/products/` (WebP preferred, ≤120 KB).
2. Copy an existing object in `src/data/products.ts` and edit it.
3. Keep `id` unique and URL-safe (`lower-case-with-hyphens`) — it becomes the URL.
4. `popularity` (any number, higher = more popular) drives the "Best selling" section and the
   default shop sort. `sizes[0]` is the default selected size.

```ts
{
  id: "cedar-noir",
  name: "Cedar Noir",
  category: "mens-fragrances",
  price: 45000,
  shortDescription: "Sharp peppery cedar and dark woods…",
  description: "Longer copy for the product page…",
  image: "/products/cedar-noir.webp",
  imageAlt: "A wide rectangular smoked-glass bottle beside cedar bark.",
  sizes: ["50ml", "100ml"],
  notes: { top: ["Black pepper"], heart: ["Cedar"], base: ["Leather"] },
  popularity: 74,
}
```

### Changing the WhatsApp number

`src/config/site.ts`:

```ts
whatsappNumber: "2348012345678",   // digits only, no +, no leading 0
whatsappDisplay: "+234 801 234 5678",
```

> **For a Lagos number written `0801 234 5678`, the config value is `2348012345678`** —
> drop the leading zero and add `234`.

---

## Project structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Shell: fonts, cart provider, header, footer, drawer
│   ├── page.tsx                # Homepage
│   ├── shop/page.tsx           # Catalogue (search, filter, sort)
│   ├── product/[id]/page.tsx   # Product detail (statically generated)
│   ├── cart/page.tsx           # Bag review
│   ├── checkout/page.tsx       # Form + WhatsApp handoff
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── not-found.tsx
│   └── globals.css             # Design tokens & base styles
├── components/
│   ├── layout/                 # Header, Footer, DemoNotice
│   ├── cart/                   # CartProvider, CartDrawer, CartLiveRegion,
│   │                           #   AddToBagButton, CartClient, CheckoutClient
│   ├── product/                # ProductCard, ProductGrid, ProductDetail
│   ├── home/                   # Hero, CategoryRail, BestSellers,
│   │                           #   SeasonalFeature, WhyShopWithUs,
│   │                           #   Testimonials, Newsletter
│   ├── shop/ShopClient.tsx     # Filtering/sorting UI
│   └── ui/                     # Button, Section, ProductImage
├── config/site.ts              # ⚙️ Business details
├── data/products.ts            # ⚙️ Catalogue
└── lib/
    ├── cart.ts                 # Cart types + pure arithmetic
    ├── format.ts               # Naira formatting
    └── whatsapp.ts             # Order message + deep-link builder
```

---

## How the WhatsApp checkout works

1. Customer adds items (stored in `localStorage`, one line per product **and size**).
2. On `/checkout` they enter a name and delivery address. Both are validated.
3. A live preview shows the **exact** message that will be sent.
4. Pressing **Send order on WhatsApp** opens
   `https://wa.me/<number>?text=<url-encoded order>` in a new tab.
5. The message lists every item, quantity, unit total, subtotal, the customer's details, an order
   reference and an explicit request to confirm.

**The order is not confirmed by opening WhatsApp.** The message asks the business to confirm
availability, total and delivery cost, and the UI says so in three places. This is deliberate:
a `wa.me` link is a handoff, not a transaction.

Nothing is charged on the site and no data leaves the browser.

---

## Configuration reference

| Setting | File | Notes |
|---|---|---|
| Business name / tagline | `src/config/site.ts` | Used in header, footer, metadata |
| WhatsApp number | `src/config/site.ts` | Digits only, international format |
| Email / Instagram / location | `src/config/site.ts` | Shown on contact page and footer |
| Demo banner | `src/config/site.ts` | Set `demoNotice: null` to remove |
| Delivery note | `src/config/site.ts` | Appears in cart, checkout and order message |
| Colours, fonts | `src/app/globals.css` | All design tokens in the `@theme` block |
| SEO title/description | `src/app/layout.tsx` | Per-page titles in each `page.tsx` |
| Search-engine indexing | `src/app/layout.tsx` | Currently `robots: { index: false }` — **flip before launch** |

---

## Placeholders that must be replaced before launch

See [`PLACEHOLDERS.md`](./PLACEHOLDERS.md) for the full list. The short version:

- WhatsApp number (`2340000000000` — will not connect)
- Email (`hello@example.com`), Instagram handle, location
- Every product, price, size and fragrance note (all demonstration data)
- About page copy
- Testimonials (clearly marked as sample content)
- Instagram URL in `src/config/site.ts`
- `robots: { index: false }` → `true` when the site is real

---

## Deployment

### Vercel (recommended — free tier is sufficient)

1. Push the repo to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. Framework is detected automatically.
3. No environment variables are required.
4. Deploy. Add the custom domain under **Settings → Domains**.

### Any Node host

```bash
npm ci
npm run build
npm start          # serves on :3000
```

All pages are statically prerendered, so this also runs fine behind nginx or on a VPS.

### Domain & DNS (Nigeria)

Register `.com.ng` in the **client's** name at a NiRA-accredited registrar (WhoGoHost, QServers,
Truehost) — never in yours. Point an `A`/`CNAME` record at the host and enable the free SSL
certificate. See the delivery checklist in `TECHNICAL-REPORT.md`.

---

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development |
| `npm run build` | Production build (type-checks and lints) |
| `npm start` | Serve the production build |
| `npx tsc --noEmit` | Type-check only |
| `npm run lint` | ESLint |

---

## Known limitations (deliberate, for v1)

- **No database.** Products are a TypeScript file; orders live only in the WhatsApp thread.
- **No payment.** Checkout hands off to WhatsApp by design.
- **No customer accounts.** Nothing to log into, nothing to breach.
- **No admin dashboard.** Editing products means editing one file — fine for one store
  maintained by an agency, not for self-service.
- **No newsletter backend.** The form validates and says it is not connected rather than
  faking success.
- **One price per product.** Sizes are selectable but share a price; a per-size price map is
  the first planned extension (see `TECHNICAL-REPORT.md`).
- **Demo data.** Eleven products, all marked as demonstration content in the UI.

---

## Licence / usage

Built as a demonstration project. Product imagery is original, unbranded and generated for this
build — no third-party trademarks are reproduced.
