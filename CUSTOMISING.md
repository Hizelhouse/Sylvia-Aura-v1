# Customising & reusing this storefront

This project is built to be cloned for the next client, not just to look good once. This guide is
for you (the developer), not the business owner.

---

## The 30-minute rebrand

Four files, in this order.

### 1. `src/config/site.ts` — everything textual about the business

```ts
export const siteConfig: SiteConfig = {
  businessName: "New Client",
  tagline: "Their tagline",
  whatsappNumber: "2348012345678",   // digits only
  whatsappDisplay: "+234 801 234 5678",
  email: "hello@newclient.com",
  instagramHandle: "newclient",
  location: "Benin City, Nigeria",
  deliveryNote: "…",
  demoNotice: null,                  // null removes the demo banner
  usingPlaceholderContactDetails: false,
};
```

Nothing else references the brand name directly — the header, footer, `<title>`, About and
Contact pages all read from here.

### 2. `src/app/globals.css` — the visual identity

All design tokens live in one Tailwind v4 `@theme` block. Change these and the whole site
re-skins; there is no `tailwind.config.js` and no scattered hex codes.

```css
@theme {
  --color-ivory: #fbf8f2;   /* page background */
  --color-cream: #f4eee3;   /* alternating sections */
  --color-beige: #e9dfd0;   /* image placeholders, dividers */
  --color-gold:  #b08d57;   /* accent — keep this restrained */
  --color-ink:   #241f1b;   /* body text */
  …
}
```

Two font variables (`--font-serif-heading`, `--font-sans-body`) are set in `layout.tsx` via
`next/font`. Swap the families there; every heading follows automatically.

> **The accent colour is the easiest thing to get wrong.** The brief for this build was
> "premium, not gold-plated". Gold is used for small marks only — eyebrow labels, rules, one word
> in the hero. If a client asks for more gold, push back once, then give them a tasteful version.

### 3. `src/data/products.ts` — the catalogue

Replace the array. The `Product` type is the contract:

| Field | Required | Notes |
|---|---|---|
| `id` | ✅ | URL-safe, unique — becomes `/product/<id>` |
| `name`, `category`, `price` | ✅ | `price` is a plain number in naira, no formatting |
| `shortDescription` | ✅ | One line, used on cards and in search |
| `description` | ✅ | Product page body |
| `image`, `imageAlt` | ✅ | 3:4 portrait in `public/products/` |
| `sizes` | ✅ | First entry is selected by default |
| `notes` | — | Omit for gift sets |
| `includes` | — | For gift sets: what's in the box |
| `popularity` | ✅ | Drives "Best selling" and the default sort |
| `collection` | — | `signature` / `evening` / `gifting` / `discovery` |
| `badge` | — | Short label, e.g. "Save 11%" |

Adding a category means editing `categories` in the same file — the shop filters, the homepage
category rail and the footer links all derive from it. Nothing is hard-coded.

### 4. `public/products/*.webp` — imagery

3:4 portrait, ≥900×1200, WebP, ideally under 150 KB. Keep lighting and background consistent
across the set; that consistency is most of what makes a storefront look expensive. If a client
sends inconsistent photos, crop to a common ratio and apply the same warm tone curve.

---

## What is genuinely reusable

The pieces designed as components rather than pages — a future build should import these, not
copy-paste them:

| Module | Reuse |
|---|---|
| `lib/cart.ts` | Pure cart arithmetic, framework-free, unit-testable |
| `lib/whatsapp.ts` | Message builder + deep-link. Only `ORDER_PREFIX` and the number are brand-specific |
| `components/cart/CartProvider.tsx` | localStorage cart with validation and a `ready` flag. Drop into any catalogue |
| `components/cart/CartDrawer.tsx` | Accessible modal drawer (focus trap, Esc, scroll lock) |
| `components/cart/CheckoutClient.tsx` | Validated form → preview → handoff pattern |
| `components/shop/ShopClient.tsx` | Search + category filter + sort over a product array |
| `components/product/ProductCard.tsx` | Card with badge, price, quick add |
| `components/ui/ProductImage.tsx` | Image with graceful "unavailable" fallback |
| `components/layout/Header.tsx`, `Footer.tsx` | Nav and footer, config-driven |
| `components/home/*` | Homepage sections, each independently droppable |

**What is *not* reusable without thought:** the product data, the copy, the About page, the colour
tokens, and the homepage section *order* — those should be re-decided per client.

---

## Adapting to a different vertical

The only genuinely perfume-specific parts are the `notes` (top/heart/base) and `sizes` fields.
For other verticals:

| Vertical | Change |
|---|---|
| Skincare / cosmetics | `notes` → `ingredients` or `keyActives`; keep `sizes` |
| Fashion | `sizes` → clothing sizes; add a colour field; `notes` before `includes` |
| Food / drinks | `notes` → `tastingNotes`; add weight/volume |
| Crafts / homeware | `notes` → `materials` and `dimensions`; mostly drop sizes |

A cleaner long-term move, if a third client needs a different shape: extract the type into
`src/data/schema.ts` and give each vertical its own optional attribute block. Do **not** do this on
the second build — wait until you have three and can see the real common core.

---

## Reuse checklist for a new client

- [ ] `site.ts` replaced, `usingPlaceholderContactDetails` honest
- [ ] Colour tokens re-derived from the client's brand (do not default to gold/ivory)
- [ ] Fonts swapped, **licence checked** for the client's commercial use
- [ ] Products replaced; `popularity` and badges reflect reality, not decoration
- [ ] `demoNotice` set to `null`
- [ ] `robots` flipped to index; `NEXT_PUBLIC_SITE_URL` and `metadataBase` set
- [ ] OG image and favicon created
- [ ] WhatsApp number tested from a real phone
- [ ] Domain and hosting registered in the **client's** name
- [ ] Handover: repo access, README, and a written note of what is not included
