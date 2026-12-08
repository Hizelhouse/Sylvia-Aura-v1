# Placeholders — everything that must be replaced before this is a real shop

Every item below is **demonstration content**. The site says so in a banner on every page, on each
product page, in the testimonials section and in the footer — but the banner is not a substitute
for replacing the data.

Status key: 🚩 placeholder · 🟡 needs review · ✅ real

---

## 1. Contact & business identity

File: `src/config/site.ts`

| # | Field | Current value | Status | What's needed |
|---|---|---|---|---|
| 1 | `whatsappNumber` | `2340000000000` | 🚩 | The real WhatsApp Business number, digits only, international format. **This number cannot receive messages.** |
| 2 | `whatsappDisplay` | `+234 000 000 0000 (placeholder)` | 🚩 | Same number, formatted for humans |
| 3 | `email` | `hello@example.com` | 🚩 | Real inbox, ideally on the business domain |
| 4 | `instagramHandle` | `sylviaaura` | 🚩 | Real handle, and confirm the URL in `Footer.tsx` / `contact/page.tsx` |
| 5 | `location` | `Lagos, Nigeria — pickup to be confirmed` | 🚩 | Real city/area, and whether pickup is offered |
| 6 | `phoneDisplay` | `null` | 🚩 | A real phone number, or leave null if WhatsApp only |
| 7 | `businessName` | `Sylvia Aura` | ✅ | Client's actual registered trading name |
| 8 | `tagline` | `Find Your Signature Scent` | ✅ | As briefed |
| 9 | `shortDescription` | 1-sentence brand line | 🟡 | Client should approve the wording |
| 10 | `deliveryNote` | "arranged on WhatsApp after review" | 🟡 | Real delivery policy, cost and coverage |
| 11 | `usingPlaceholderContactDetails` | `true` | 🚩 | Set to `false` **only** once 1–6 are real |
| 12 | `demoNotice` | Banner text | 🚩 | Set to `null` to remove the banner at launch |

> **Number format rule:** `0801 234 5678` → `2348012345678`. Drop the leading zero, add `234`,
> remove spaces and `+`. Test by opening `https://wa.me/2348012345678` on a phone.

---

## 2. Product catalogue

File: `src/data/products.ts` — **11 products, all demo data**

| Item | Status | Notes |
|---|---|---|
| All 11 names | 🚩 | "Veil of Oud", "Ivory Bloom", "Noir Ember", "The Signature Trio", "Amber Solstice", "Rose Muse", "Neroli Lumière", "Velvet Tonka", "Vetiver Smoke", "Cedar Noir", "Oud Elixir Duo" are invented |
| All prices (₦30,000–₦86,000) | 🚩 | Realistic for the Nigerian market but entirely invented |
| `compareAtPrice` / "Save 10%" / "Save 11%" | 🚩 | Invented discount. **Remove entirely** if the client does not genuinely discount — a fake anchor price is a misleading price claim |
| Fragrance notes (top/heart/base) | 🚩 | Invented descriptions. Must come from the actual supplier |
| Sizes (30/50/100ml, 3×15ml, 2×50ml) | 🚩 | Confirm what is actually stocked |
| Descriptions | 🚩 | Written as demo copy. Client should approve tone |
| `popularity` values | 🚩 | Fabricated ranking. Replace with real sales data, or remove "Best selling" and the popularity sort |
| "Most loved" / "Best seller" badges | 🚩 | **Remove unless true** — unsupported popularity claims |
| `imageAlt` text | 🟡 | Describes the demo image; must be rewritten for real photos |

### Product imagery

| File | Status | Notes |
|---|---|---|
| `public/products/*.webp` (10) | 🚩 | AI-generated, unbranded. Replace with the client's own photography |
| `public/hero-portrait.webp` | 🚩 | Composited from `veil-of-oud.webp`. Replace with a real campaign shot |
| `public/hero-wide.webp` | — | No longer referenced; safe to delete |
| `public/hero.webp` | — | No longer referenced; safe to delete |

**Image spec for replacements:** 3:4 portrait, 900×1200 or larger, WebP, under ~150 KB,
no text burnt in, consistent background and lighting across the set.

---

## 3. Copy & content claims

| Location | Status | Issue |
|---|---|---|
| About page — brand story | 🚩 | Deliberately generic. **No founder, founding date, history, awards or credentials are stated** because none were provided. Client must supply real copy or keep it generic |
| Testimonials (3 quotes) | 🚩 | Clearly labelled "Sample testimonials — demonstration content only" in the section. **Never launch with invented reviews.** Replace with real, permissioned quotes or delete the section |
| "Why shop with us" — 4 promises | 🟡 | Written as operational commitments (e.g. "ordered on WhatsApp, confirmed by a person"). Client must be able to honour every one |
| Newsletter | 🚩 | Says "not connected to a mailing list yet". Only wire up if a real backend exists |
| Size / delivery / returns accordions | 🚩 | Placeholder policy text. Must match the client's real terms |
| `ORDER_PREFIX` message greeting | ✅ | Fine to keep |

**Deliberate omissions — do not "fix" these by inventing content:**
no authenticity claims, no "100% original", no brand ownership claims, no stock levels,
no longevity/sillage/projection claims, no "our founder", no founding year, no awards.

---

## 4. Technical / launch settings

| Item | File | Status | Action |
|---|---|---|---|
| `robots: { index: false, follow: false }` | `src/app/layout.tsx` | 🚩 | Change to `index: true` at launch |
| `disallow: "/"` | `src/app/robots.ts` | 🚩 | Restrict to `/cart` and `/checkout` only |
| `BASE_URL` fallback `https://sylvia-aura.example.com` | `src/app/sitemap.ts`, `robots.ts` | 🚩 | Set `NEXT_PUBLIC_SITE_URL` to the real domain |
| `metadataBase` | `src/app/layout.tsx` | 🚩 | Same domain, for absolute OG image URLs |
| Open Graph image | — | 🚩 | **None exists.** Add `src/app/opengraph-image.tsx` or a 1200×630 image, or WhatsApp/Facebook link previews will be blank |
| Favicon | `src/app/favicon.ico` | 🚩 | Still the Next.js default — replace with the client's mark |
| Google Analytics / Meta Pixel | — | 🚩 | Not installed. Needed to measure the IG/FB traffic this site is built for |
| Google Business Profile link | `Footer.tsx` | 🚩 | Not present; worth adding for local search |
| Privacy policy | — | 🚩 | **Not written.** The site collects a name and address in the browser only, but NDPA compliance still warrants a short policy page once it is live |
| Domain & hosting accounts | — | 🚩 | Must be in the **client's** name, not the agency's |

---

## 5. Things that are intentionally absent (v1 scope)

Not placeholders — out of scope by agreement: payment gateway, customer accounts, inventory
tracking, admin dashboard, automated WhatsApp API messaging, email subscriptions, multi-currency,
multi-language.

---

## Pre-launch checklist

- [ ] Real WhatsApp number entered and tested end-to-end from a phone
- [ ] Every product replaced with real stock, real prices, real photos
- [ ] Fake discount badges and "best seller" labels removed
- [ ] Testimonials replaced with real quotes or deleted
- [ ] About page copy approved by the client
- [ ] Size / delivery / returns policy confirmed
- [ ] Demo banner removed (`demoNotice: null`)
- [ ] `usingPlaceholderContactDetails: false`
- [ ] `robots` flipped to index, `robots.ts` relaxed
- [ ] `NEXT_PUBLIC_SITE_URL` and `metadataBase` set to the live domain
- [ ] OG image and favicon added
- [ ] Analytics installed
- [ ] Domain and hosting in the client's name, DNS access handed over
- [ ] `npm run build` passes clean
- [ ] Full journey re-tested on a real phone
