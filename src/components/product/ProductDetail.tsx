"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/data/products";
import { getCategoryLabel } from "@/data/products";
import { formatNaira, savingPercent } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/cart/CartProvider";
import { QuantityStepper } from "@/components/cart/CartDrawer";
import { Section } from "@/components/ui/Section";
import { buildWhatsAppContactLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { addLine } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  /* Demo pricing: sizes share one price in this build. Replace with a
     per-size price map when the owner supplies real pricing. */
  const unitPrice = product.price;
  const saving = product.compareAtPrice
    ? savingPercent(product.price, product.compareAtPrice)
    : 0;

  const lineInput = {
    productId: product.id,
    name: product.name,
    size,
    price: unitPrice,
    image: product.image,
    imageAlt: product.imageAlt,
  };

  function handleAdd() {
    addLine(lineInput, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  function handleBuyNow() {
    addLine(lineInput, quantity);
    router.push("/cart");
  }

  const enquiry = buildWhatsAppContactLink(
    `Hello ${siteConfig.businessName}, I have a question about ${product.name} (${size}).`,
  );

  return (
    <Section className="pt-6 lg:pt-8">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        {/* Image */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {product.badge && (
            <span className="absolute left-0 top-0 bg-ivory/95 px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-gold-deep">
              {product.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="lg:pt-2">
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
            {getCategoryLabel(product.category)}
          </p>

          <h1 className="mt-2 font-serif text-[2.1rem] leading-[1.05] text-ink sm:text-[2.6rem]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[1.35rem] font-medium text-ink">
              {formatNaira(unitPrice, siteConfig.currency)}
            </span>
            <span className="text-[11px] uppercase tracking-[0.1em] text-muted">
              {size}
            </span>
            {product.compareAtPrice && (
              <>
                <span className="text-[13px] text-muted line-through">
                  {formatNaira(product.compareAtPrice, siteConfig.currency)}
                </span>
                <span className="text-[10px] uppercase tracking-[0.1em] text-gold-deep">
                  Save {saving}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-[13.5px] leading-[1.78] text-ink-soft">
            {product.description}
          </p>

          {/* Size selector */}
          <fieldset className="mt-7">
            <legend className="text-[10px] uppercase tracking-[0.14em] text-muted">
              Size
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={`border px-4 py-2.5 text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    size === option
                      ? "border-ink bg-ink text-ivory"
                      : "border-line bg-ivory text-ink-soft hover:border-ink/50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Quantity + actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-stretch">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.14em] text-muted">
                Qty
              </span>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                label={`Quantity of ${product.name}`}
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                onClick={handleAdd}
              >
                {added ? "Added ✓" : "Add to bag"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="md"
                fullWidth
                onClick={handleBuyNow}
              >
                Buy now
              </Button>
            </div>
          </div>

          <p aria-live="polite" className="sr-only">
            {added ? `${product.name} added to your bag` : ""}
          </p>

          <a
            href={enquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 border border-line bg-cream/60 px-4 py-3 text-[10.5px] uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-gold-deep hover:text-gold-deep"
          >
            Ask a question on WhatsApp
          </a>

          {/* Notes */}
          {product.notes && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-muted">
                Fragrance notes
              </h2>
              <dl className="mt-4 space-y-3">
                {(
                  [
                    ["Top", product.notes.top],
                    ["Heart", product.notes.heart],
                    ["Base", product.notes.base],
                  ] as const
                ).map(([label, values]) => (
                  <div key={label} className="flex gap-4">
                    <dt className="w-14 shrink-0 pt-0.5 text-[10px] uppercase tracking-[0.12em] text-gold-deep">
                      {label}
                    </dt>
                    <dd className="text-[13px] leading-relaxed text-ink-soft">
                      {values.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Gift sets: what is in the box */}
          {product.includes && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-muted">
                In the box
              </h2>
              <ul className="mt-4 space-y-2">
                {product.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-[13px] leading-relaxed text-ink-soft"
                  >
                    <span aria-hidden="true" className="text-gold">
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] leading-relaxed text-muted">
                Each bottle is the fragrance of the same name, in the travel size
                listed above.
              </p>
            </div>
          )}

          {/* Accordions — native details/summary keeps this accessible and JS-free */}
          <div className="mt-8 divide-y divide-line border-y border-line">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                Ordering &amp; delivery
                <span className="text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-5 text-[12.5px] leading-[1.75] text-muted">
                <p>
                  Add your fragrance to the bag and continue to checkout. You
                  will be taken to the order review page, where your items are
                  written into a WhatsApp message.
                </p>
                <p className="mt-2">{siteConfig.deliveryNote}</p>
                <p className="mt-2">
                  Opening WhatsApp does not confirm an order — a member of the
                  team replies to confirm availability, total and delivery cost.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                Sizes &amp; pricing
                <span className="text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-5 text-[12.5px] leading-[1.75] text-muted">
                <p>
                  Available in {product.sizes.join(", ")}. Prices shown are
                  demonstration values for this storefront and are pending
                  confirmation by the business owner.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                Questions before you buy
                <span className="text-muted transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="pb-5 text-[12.5px] leading-[1.75] text-muted">
                <p>
                  Message us on WhatsApp and someone will reply — including
                  advice on which scent suits an occasion if you cannot decide.
                </p>
              </div>
            </details>
          </div>

          <p className="mt-6 text-[10px] leading-relaxed text-muted/80">
            Demonstration content. Product details, prices and imagery are
            samples and do not constitute a real offer. No claims about
            authenticity or brand ownership are made.
          </p>
        </div>
      </div>
    </Section>
  );
}
