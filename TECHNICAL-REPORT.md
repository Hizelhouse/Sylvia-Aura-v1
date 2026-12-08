# Technical Report — Sylvia Aura Storefront

**Project:** Demonstration e-commerce storefront for a Nigerian fragrance business
**Built:** December 2026
**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4
**Status:** Complete, production build passing, full customer journey tested
**Hosting:** Static/Node hosting (Vercel-compatible). Preview only — not deployed publicly.

---

## 1. What was built and why this shape

A five-route storefront — home, shop, product, cart, checkout, plus about and contact — in which
the transaction completes on WhatsApp rather than in a payment gateway.

That is the central architectural decision, and it was made from evidence, not convenience. The
research phase established that:

- **84.4%** of Nigerian businesses have no online presence and only **2.4%** own a website.
- WhatsApp Business is already the **top sales channel** (23% share) ahead of Facebook and Instagram.
- Only **6.6%** of Nigerian adults bought anything online in a three-month window, with cost and
  fraud distrust as the leading barriers.
- A payment gateway additionally requires CAC registration and business verification to onboard.

For a first client in this segment, a storefront whose checkout is a pre-filled WhatsApp message is
not a compromise — it is the channel the business already runs on, formalised. It needs no merchant
account, no CAC filing, no gateway integration, and no trust barrier with the customer.

**This is the correct v1. It is not a payment platform and should not become one until a client's
volume justifies the onboarding cost.**

---

## 2. Architecture

### 2.1 Rendering model

Every route is statically prerendered at build time. There is no server, no database, and no API
call at request time.

```
23 static routes
├  /                     ○ static
├  /shop                 ○ static
├  /product/[id]         ● SSG, 11 paths via generateStaticParams
├  /cart                 ○ static
├  /checkout             ○ static
├  /about, /contact      ○ static
├  /robots.txt, /sitemap.xml   ○ static
└  /_not-found
```

The catalogue is a TypeScript module, so it is compiled into the bundle. Consequence: pages are
served from a CDN edge with no cold start and no database latency — meaningful for the target
audience, which arrives on a mid-range Android phone over mobile data from an Instagram or
WhatsApp link.

The trade-off is honest and contained: changing a price requires a rebuild. At one boutique's
catalogue size, with an agency maintaining the site, that is a feature (every price change is
reviewed and version-controlled) rather than a limitation. It becomes a limitation the moment a
client expects to self-serve, which is precisely when a CMS — not a custom admin panel — should be
introduced.

### 2.2 Data flow

```
src/config/site.ts ─┐
                    ├─→ Server components (header, footer, metadata, about, contact)
src/data/products.ts┘
                          ↓
                    Static HTML is sent to the browser
                          ↓
                    CartProvider hydrates from localStorage
                          ↓
                    User interaction is client-side only
                          ↓
                    Checkout builds a wa.me URL and opens it
```

No customer data is transmitted anywhere. The name and address a customer types exist in React
state, appear in the WhatsApp deep link they themselves open, and are never sent to a server. This
is a genuine privacy advantage and materially reduces NDPA exposure — but see §6, it is not a
blanket exemption.

### 2.3 The modular boundary

The brief asked for reusable components. The split that matters:

| Layer | Files | Reusability |
|---|---|---|
| **Business data** | `config/site.ts`, `data/products.ts` | Swap wholesale |
| **Pure logic** | `lib/cart.ts`, `lib/whatsapp.ts`, `lib/format.ts` | Reusable unchanged; no React, no DOM |
| **UI primitives** | `components/ui/*` | Reusable |
| **Features** | `components/cart/*`, `components/shop/*`, `components/product/*` | Reusable; loosely coupled to the `Product` type |
| **Page composition** | `app/*/page.tsx`, `components/home/*` | Rebuilt per client |

The rule applied throughout: **state lives as low as it can and as high as it must.** Cart state is
the one exception — it is genuinely global, so it lives in a single context provider at the root.

---

## 3. The cart

`localStorage["sylvia-aura-cart-v1"]`, one line per **product and size** combination.

Three decisions worth recording:

1. **Versioned storage key.** `-v1` means a future schema change can introduce `-v2` and migrate,
   rather than crashing on every returning customer's stale data.
2. **Data is validated on read, not trusted.** Every parsed entry is checked against an
   `isCartLine` guard. A hand-edited or corrupted value is discarded rather than rendered. Prices
   are never read from storage — they are re-derived from the product ID against the current
   catalogue, so a stale cart cannot show a stale price.
3. **Hydration is handled explicitly.** `localStorage` does not exist during server rendering. A
   `ready` flag suppresses the item count until the first client effect runs, which is what
   prevents the server-rendered "0 items" from flashing before the real count appears.

Quantity is clamped to 1–20 per line. Add-to-bag is announced through an `aria-live` region and
opens the cart drawer, so the action has both a visual and a non-visual confirmation.

---

## 4. The WhatsApp checkout

The core function builds a URL of the form:

```
https://wa.me/<number>?text=<encodeURIComponent(message)>
```

The generated message (verified in-browser, not assumed):

```
New order from the Sylvia Aura website

*Items*
1. Neroli Lumière — 50ml × 2 — ₦60,000

Subtotal: ₦60,000
Delivery: to be confirmed

*Customer*
Name: Chioma Adeyemi
Delivery address: 7B Admiralty Way, Lekki Phase 1, Lagos State
Notes: Please wrap as a gift. Call on arrival.

Order reference: SA-6BRWK

_Sent from the website. Please confirm availability, total and delivery cost._
```

Design points:

- **Plain readable text, not a JSON blob.** The business owner reads it on a phone and replies. The
  format uses WhatsApp's own `*bold*` and `_italic_` syntax, which are free on every device.
- **Naira symbol survives encoding.** `₦` (U+20A6) is correctly percent-encoded; this was verified
  by decoding the actual link rather than assuming.
- **Line totals, not just unit prices.** `50ml × 2 — ₦60,000` removes the arithmetic the seller
  would otherwise do by hand while a customer waits.
- **An order reference** (`SA-XXXXX`, from `crypto.getRandomValues`) so a conversation can be
  matched to an order later.
- **Delivery is stated as "to be confirmed"**, never invented. Delivery cost is a conversation.
- **The message ends by asking the business to confirm** availability, total and delivery cost.

### The confirmation boundary

The site does **not** claim an order is placed because a WhatsApp tab opened. This is stated in
three places: the button's supporting text, the post-submit panel ("your order is not confirmed
until a member of the team replies"), and the message itself. A `wa.me` link is a handoff. Honesty
here is not pedantry — a customer who believes an order is confirmed and receives nothing is a lost
customer, and a business that discovers this pattern will blame the website.

`wa.me` redirects to `api.whatsapp.com/send/?phone=…`. Both were tested; only the decoded `text`
parameter matters.

---

## 5. Design implementation

Tailwind CSS **v4**, which has no `tailwind.config.js` — all tokens live in an `@theme` block in
`globals.css`. Anyone who adds a config file is following v3 instructions and will produce a second,
inert token set.

The palette is a warm neutral ramp (ivory → cream → beige → sand) with a single champagne-gold
accent and a near-black brown for text. Gold is deliberately rationed: eyebrow labels, hairline
rules, one emphasised word in the hero, small marks. The brief's warning — "avoid excess gold" — is
a real failure mode; a page with gold headings, gold buttons and gold borders reads as a wedding
invitation, not a fragrance house.

Serif for display, sans for body, both via `next/font` so they are self-hosted and cause no layout
shift. Body text sits on ivory at a contrast ratio well above WCAG AA; muted body text was checked
against the same background rather than assumed.

Motion is limited to a 500ms image scale on hover and standard fade transitions. No scroll
animations, no parallax, no entrance effects. On a mid-range Android phone over mobile data, those
cost more than they communicate.

**Mobile ordering was changed after visual review.** In the hero, the image was initially first on
small screens, which pushed the headline and the "Shop the collection" button below the fold — the
worst possible outcome when the traffic source is an Instagram link. Copy and CTA now come first,
image second, and the two swap into a side-by-side layout at `lg`. The hero uses one 4:5 composition
at every breakpoint rather than separate crops, because divergent crops produced a clipped bottle
on mobile.

---

## 6. Testing

Testing was done against the **production build** (`next start`), not the dev server, because the
dev server compiles routes on first request and produces misleading timings.

**48 automated checks pass**, driven by Playwright in a real browser:

| Area | Checks |
|---|---|
| Catalogue | 11 products listed; search narrows; all 4 category filters return exact counts; price sort ascending/descending verified by parsing each card's price; popularity sort restores the full list |
| Product pages | All 11 return 200 with a decoding image, a price, notes or box contents, and an add-to-bag control |
| Cart | Subtotal arithmetic (2×₦48,000 + ₦32,000 = ₦128,000); survives a hard reload; +/− adjust the total correctly; remove works; empty state renders |
| Checkout | Blocks submit with empty fields; focuses the first invalid field; rejects too-short values; live preview matches input |
| WhatsApp | Correct placeholder number; item, size, quantity, line total, subtotal, name, address, instructions and order reference all present; 15 newlines preserved; `₦` intact; message does not claim confirmation; post-submit guidance shown |
| Navigation | Header nav present on every page; mobile menu opens and navigates |
| Responsive | No horizontal scroll at 360 / 390 / 768 / 1024 / 1440 / 1920px across 7 pages |
| SEO | Sitemap lists all 11 product URLs; robots.txt blocks crawling; title, description and OG tags present; `noindex` on demo pages |
| Quality gate | Zero console or page errors across the whole session |

### Failures found and fixed during testing

Recording these because "it built" is not "it works":

1. **Two product images failed to load** — the gift-set composite was invalid. The product was
   dropped rather than shipped with a broken image.
2. **Horizontal overflow on mobile** — traced to a fixed-width element; resolved and now guarded by
   a six-breakpoint regression check.
3. **A 24×24px dismiss button** failed the minimum tap-target check; enlarged to 32×32.
4. **Faint seams in the hero** where a rectangular image patch met the backdrop. Fixed by cutting
   out only the subject with a feathered radial mask instead of pasting a rectangle.
5. **Illegible category tile captions** over a bright image — the original single-stop gradient was
   insufficient; replaced with a two-stop scrim.
6. **Gift sets had no fragrance notes**, because a set legitimately has no single profile. Rather
   than invent notes, they now render an "In the box" list.
7. **A 30s navigation timeout** on client-side route changes: `wait_for_url` waits for a load event
   that client-side navigation never fires. A test-harness error, not an app defect.

Several apparent failures were assertions that were too strict — a case-sensitive text match, a
price scrape that caught strikethrough prices, and URL decoding that assumed `%20` when the encoder
emits `+`. Each was verified as a test bug before being changed, rather than softened until green.

### Not tested

- **Real WhatsApp delivery.** The number is a placeholder; no message is actually sent. The URL was
  verified correct by decoding it, but the final hop needs a real number on a real phone.
- **Real devices.** Chromium emulation only — no physical iOS Safari, no low-end Android, no
  throttled 3G. Given the target audience, this is the most important remaining gap.
- **Screen readers.** Semantics, labels and focus order were verified, but no VoiceOver or TalkBack
  session was run.
- **Load/perf budgets.** First Load JS is ~103–119 kB per route, which is healthy, but no Lighthouse
  run was done in this environment.

---

## 7. Deliberate omissions

| Not built | Why |
|---|---|
| Payment gateway | Requires CAC + business verification; unproven at this scale; the WhatsApp thread is where the sale already closes |
| Customer accounts | Nothing to log into, nothing to breach, no password resets to support |
| Inventory system | Requires a database; the conversation confirms stock anyway |
| Admin dashboard | Would be built for one store by one developer — a CMS is the right answer if self-serve is ever needed |
| Newsletter backend | The form says "not connected" rather than faking a success message |
| Automated WhatsApp API | Billed in USD, needs a BSP, and the free WhatsApp Business app covers v1 |
| Per-size pricing | Sizes are selectable but share one price. This is the **first extension** to build |

Each omission is a decision to ship a smaller, more honest product. The brief explicitly warned
against over-engineering v1, and the research showed that the businesses in this segment cannot
sustain complexity they have to operate themselves.

---

## 8. Known limitations

1. **One price per product**, not per size. A 30ml and a 100ml of the same fragrance cannot be
   priced differently in the current schema. The `CartLine` type already carries a `size` key, so
   the change is contained to the product type, the price lookup and the card display.
2. **No Open Graph image.** WhatsApp and Facebook link previews will currently be text-only — a
   significant gap for a site whose traffic arrives via social links.
3. **Favicon is still the Next.js default.**
4. **No analytics.** Traffic from the Instagram/Facebook links this site is built for cannot be
   measured yet.
5. **Empty cart is not guarded on `/checkout`** by redirect — it renders a "nothing to order" state
   instead. Deliberate: a redirect loop is worse than an honest empty state.
6. **No NDPA privacy policy page.** The site stores no personal data server-side, which reduces but
   does not eliminate the obligation once it is publicly live.
7. **Catalogue changes require a rebuild.** Correct for v1; wrong the moment a client wants to
   self-serve.

All seven are listed in `PLACEHOLDERS.md` with the action required before launch.

---

## 9. Deployment

The build is fully static, so any Node host or static host works. Vercel's free tier is sufficient
for this traffic profile. No environment variables are required apart from the optional
`NEXT_PUBLIC_SITE_URL`.

**Two rules that come from the research, not from the framework:**

1. **The domain and hosting must be registered in the client's name, with the client holding the
   DNS account.** The dominant failure pattern in this market is an agency that owns the domain and
   hosting, then ransoms access — a ₦60,000 build becoming a ₦185,000 renewal. The site is one
   export away from being taken elsewhere; a client who does not control their domain is not.
2. **Hand over the repository, not just a live URL.** In this segment a site is often abandoned
   because the person who built it moved on and nobody else could edit it.

---

## 10. Honest assessment

**What works well.** The journey is complete and tested end-to-end in a real browser: browse,
filter, sort, open a product, add to cart, refresh without losing the bag, change quantities, check
out with validation, and land in WhatsApp with a correctly formatted order. The build is small,
fast, fully static, and every claim on the page is one the business could actually stand behind.

**What is weakest.** The product imagery is AI-generated and will be the first thing a real client
wants to replace. The testimonials are labelled sample content and must be deleted or replaced with
real ones. There is no Open Graph image, which is a real gap for a social-traffic-first site. And
the entire flow was never tested on a real Android phone on a slow connection — the audience this
was built for.

**Whether the underlying business decision is right is a separate question**, covered in the
research report: a one-off build practice is viable at this price point; a subscription product is
not yet supported by the evidence.

**Next build priorities, in order:** (1) per-size pricing, (2) OG image and favicon, (3) a real
device test on a low-end Android, (4) analytics, (5) a short NDPA privacy page.
