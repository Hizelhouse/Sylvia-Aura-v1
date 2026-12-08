"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { formatNaira } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/**
 * Slide-over bag. Gives immediate feedback after "Add to bag" without
 * navigating away from the catalogue.
 */
export function CartDrawer() {
  const { lines, subtotal, itemCount, drawerOpen, closeDrawer, removeLine, setQuantity } =
    useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  /* Move focus into the panel when it opens, and trap Escape to close. */
  useEffect(() => {
    if (!drawerOpen) return;
    closeButtonRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen, closeDrawer]);

  return (
    <div
      className={`fixed inset-0 z-50 ${drawerOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!drawerOpen}
    >
      {/* Scrim */}
      <div
        onClick={closeDrawer}
        className={`absolute inset-0 bg-ink/35 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-ivory shadow-xl transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-6">
          <h2 className="font-serif text-xl text-ink">
            Your bag{" "}
            <span className="ml-1 font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="-mr-2 flex h-9 w-9 items-center justify-center text-ink hover:text-gold-deep"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-sand" aria-hidden="true">
              <path d="M6 7h12l1.2 13H4.8L6 7Z" />
              <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
            </svg>
            <p className="mt-4 font-serif text-lg text-ink">Your bag is empty</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              Add a fragrance and it will appear here.
            </p>
            <ButtonLink href="/shop" variant="outline" size="sm" className="mt-6" onClick={closeDrawer}>
              Browse the collection
            </ButtonLink>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 sm:px-6">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 border-b border-line/80 py-5">
                  <Link
                    href={`/product/${line.productId}`}
                    onClick={closeDrawer}
                    className="relative aspect-[3/4] w-[68px] shrink-0 overflow-hidden bg-cream"
                  >
                    <ProductImage
                      src={line.image}
                      alt={line.imageAlt}
                      sizes="68px"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${line.productId}`}
                          onClick={closeDrawer}
                          className="block truncate font-serif text-[15px] leading-snug text-ink hover:text-gold-deep"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                          {line.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(line.key)}
                        aria-label={`Remove ${line.name}, ${line.size} from bag`}
                        className="-mt-1 -mr-1 flex h-7 w-7 shrink-0 items-center justify-center text-muted hover:text-danger"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                      <QuantityStepper
                        value={line.quantity}
                        onChange={(q) => setQuantity(line.key, q)}
                        label={`Quantity for ${line.name}, ${line.size}`}
                        compact
                      />
                      <p className="text-[13px] font-medium text-ink">
                        {formatNaira(line.price * line.quantity, siteConfig.currency)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-line bg-cream/60 px-5 py-5 sm:px-6">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Subtotal
                </span>
                <span className="font-serif text-2xl text-ink">
                  {formatNaira(subtotal, siteConfig.currency)}
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                {siteConfig.deliveryNote}
              </p>
              <ButtonLink
                href="/cart"
                variant="primary"
                size="md"
                fullWidth
                className="mt-4"
                onClick={closeDrawer}
              >
                View bag &amp; checkout
              </ButtonLink>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-3 w-full text-center text-[11px] uppercase tracking-[0.14em] text-muted hover:text-ink"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Accessible quantity control, used in the drawer, cart page and product page. */
export function QuantityStepper({
  value,
  onChange,
  label,
  compact = false,
}: {
  value: number;
  onChange: (next: number) => void;
  label: string;
  compact?: boolean;
}) {
  const size = compact ? "h-7 w-7" : "h-10 w-10";
  return (
    <div className="flex items-center border border-line bg-ivory">
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={`Decrease ${label}`}
        className={`${size} flex items-center justify-center text-ink disabled:opacity-30 hover:bg-cream`}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
      <span
        aria-live="polite"
        className={`flex items-center justify-center text-[12px] tabular-nums text-ink ${
          compact ? "w-7" : "w-9"
        }`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= 20}
        aria-label={`Increase ${label}`}
        className={`${size} flex items-center justify-center text-ink disabled:opacity-30 hover:bg-cream`}
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
