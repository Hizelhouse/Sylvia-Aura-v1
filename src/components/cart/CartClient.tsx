"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/cart/CartDrawer";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatNaira } from "@/lib/format";
import { siteConfig } from "@/config/site";

export function CartClient() {
  const { lines, subtotal, itemCount, ready, removeLine, setQuantity, clearCart } =
    useCart();

  /* Avoid rendering an empty-cart state before localStorage has been read,
     otherwise a refresh would flash "empty" for a frame. */
  if (!ready) {
    return (
      <Section className="py-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
          Loading your bag…
        </p>
      </Section>
    );
  }

  if (lines.length === 0) {
    return (
      <Section className="py-20 lg:py-28">
        <div className="mx-auto max-w-md text-center">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            className="mx-auto text-sand"
            aria-hidden="true"
          >
            <path d="M6 7h12l1.2 13H4.8L6 7Z" />
            <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
          </svg>
          <h1 className="mt-6 font-serif text-[1.9rem] leading-tight text-ink">
            Your bag is empty
          </h1>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            Nothing in here yet. Browse the collection and add a fragrance —
            you can always remove it later.
          </p>
          <ButtonLink href="/shop" variant="primary" size="md" className="mt-8">
            Browse the collection
          </ButtonLink>
        </div>
      </Section>
    );
  }

  return (
    <Section className="py-10 lg:py-14">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="eyebrow">Step 1 of 2</p>
          <h1 className="mt-2 font-serif text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
            Your bag
          </h1>
        </div>
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
        {/* Lines */}
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {lines.map((line) => (
              <li key={line.key} className="flex gap-4 py-5 sm:gap-6">
                <Link
                  href={`/product/${line.productId}`}
                  className="relative aspect-[3/4] w-[76px] shrink-0 overflow-hidden bg-cream sm:w-[92px]"
                >
                  <ProductImage
                    src={line.image}
                    alt={line.imageAlt}
                    sizes="92px"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/product/${line.productId}`}
                        className="block font-serif text-[1.05rem] leading-snug text-ink hover:text-gold-deep"
                      >
                        {line.name}
                      </Link>
                      <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-muted">
                        {line.size}
                      </p>
                      <p className="mt-1 text-[12px] text-muted">
                        {formatNaira(line.price, siteConfig.currency)} each
                      </p>
                    </div>
                    <p className="shrink-0 text-[14px] font-medium text-ink">
                      {formatNaira(line.price * line.quantity, siteConfig.currency)}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(q) => setQuantity(line.key, q)}
                      label={`Quantity for ${line.name}, ${line.size}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeLine(line.key)}
                      className="text-[10.5px] uppercase tracking-[0.12em] text-muted underline-offset-4 hover:text-danger hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/shop"
              className="text-[11px] uppercase tracking-[0.12em] text-gold-deep hover:underline"
            >
              ← Continue shopping
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="text-[10.5px] uppercase tracking-[0.12em] text-muted hover:text-danger"
            >
              Empty bag
            </button>
          </div>
        </div>

        {/* Summary */}
        <aside aria-label="Order summary">
          <div className="border border-line bg-cream/50 p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-xl text-ink">Summary</h2>

            <dl className="mt-5 space-y-3 text-[13px]">
              <div className="flex items-baseline justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd className="text-ink">
                  {formatNaira(subtotal, siteConfig.currency)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between">
                <dt className="text-muted">Delivery</dt>
                <dd className="text-[12px] text-ink-soft">
                  Confirmed on WhatsApp
                </dd>
              </div>
              <div className="rule my-1" />
              <div className="flex items-baseline justify-between">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-ink">
                  Total
                </dt>
                <dd className="font-serif text-2xl text-ink">
                  {formatNaira(subtotal, siteConfig.currency)}
                </dd>
              </div>
            </dl>

            <p className="mt-3 text-[11px] leading-relaxed text-muted">
              Delivery is quoted separately once your location is known.
            </p>

            <ButtonLink
              href="/checkout"
              variant="primary"
              size="md"
              fullWidth
              className="mt-6"
            >
              Continue to checkout
            </ButtonLink>

            <p className="mt-4 text-[10.5px] leading-relaxed text-muted/90">
              Next step: add your name and delivery address. Your order is then
              written into a WhatsApp message for you to send.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
