"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { Section } from "@/components/ui/Section";
import { Button, ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { WhatsAppGlyph } from "@/components/layout/Footer";
import { formatNaira } from "@/lib/format";
import {
  buildOrderLink,
  buildOrderMessage,
  createOrderReference,
} from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

type Field = "name" | "address";
type Errors = Partial<Record<Field, string>>;

const NAME_MIN = 2;
const ADDRESS_MIN = 10;

export function CheckoutClient() {
  const { lines, subtotal, itemCount, ready, clearCart } = useCart();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<Field, boolean>>({
    name: false,
    address: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  /* One reference per checkout attempt, stable across re-renders. */
  useEffect(() => {
    if (!reference) setReference(createOrderReference());
  }, [reference]);

  const orderLink = useMemo(() => {
    if (lines.length === 0 || !reference) return "";
    return buildOrderLink({
      lines,
      subtotal,
      name: name.trim() || "—",
      address: address.trim() || "—",
      instructions,
      reference,
    });
  }, [lines, subtotal, name, address, instructions, reference]);

  const previewMessage = useMemo(() => {
    if (lines.length === 0) return "";
    return buildOrderMessage({
      lines,
      subtotal,
      name: name.trim() || "Your name will appear here",
      address: address.trim() || "Your delivery address will appear here",
      instructions,
      reference: reference ?? "SA-XXXXX",
    });
  }, [lines, subtotal, name, address, instructions, reference]);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < NAME_MIN) {
      next.name = "Please enter your full name.";
    }
    if (address.trim().length < ADDRESS_MIN) {
      next.address =
        "Please enter a delivery address including street, area and city.";
    }
    return next;
  }

  function handleBlur(field: Field) {
    setTouched((current) => ({ ...current, [field]: true }));
    const next = validate();
    setErrors((current) => ({ ...current, [field]: next[field] }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    setTouched({ name: true, address: true });

    if (Object.keys(next).length > 0) {
      const firstInvalid = next.name ? "checkout-name" : "checkout-address";
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitted(true);
    /* Open WhatsApp. This is a request to the business, not a confirmation. */
    window.open(orderLink, "_blank", "noopener,noreferrer");
  }

  if (!ready) {
    return (
      <Section className="py-20">
        <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
          Loading checkout…
        </p>
      </Section>
    );
  }

  if (lines.length === 0) {
    return (
      <Section className="py-20 lg:py-28">
        <div className="mx-auto max-w-md text-center">
          <h1 className="font-serif text-[1.9rem] leading-tight text-ink">
            There is nothing to check out
          </h1>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            Your bag is empty, so there is no order to send yet.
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
          <p className="eyebrow">Step 2 of 2</p>
          <h1 className="mt-2 font-serif text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
            Review &amp; send
          </h1>
        </div>
        <Link
          href="/cart"
          className="text-[11px] uppercase tracking-[0.12em] text-gold-deep hover:underline"
        >
          ← Edit bag
        </Link>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend className="text-[10px] uppercase tracking-[0.16em] text-gold-deep">
              Your details
            </legend>

            {/* Name */}
            <div className="mt-4">
              <label
                htmlFor="checkout-name"
                className="block text-[10px] uppercase tracking-[0.12em] text-muted"
              >
                Full name <span className="text-danger">*</span>
              </label>
              <input
                id="checkout-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                required
                aria-required="true"
                aria-invalid={touched.name && Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
                onChange={(event) => {
                  setName(event.target.value);
                  if (touched.name) {
                    setErrors((current) => ({
                      ...current,
                      name:
                        event.target.value.trim().length < NAME_MIN
                          ? "Please enter your full name."
                          : undefined,
                    }));
                  }
                }}
                onBlur={() => handleBlur("name")}
                className={`mt-2 w-full border bg-ivory px-4 py-3 text-[13.5px] text-ink placeholder:text-muted/60 focus:outline-none ${
                  touched.name && errors.name
                    ? "border-danger focus:border-danger"
                    : "border-line focus:border-ink"
                }`}
                placeholder="e.g. Amaka Okafor"
              />
              {touched.name && errors.name && (
                <p id="error-name" role="alert" className="mt-1.5 text-[11px] text-danger">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Address */}
            <div className="mt-5">
              <label
                htmlFor="checkout-address"
                className="block text-[10px] uppercase tracking-[0.12em] text-muted"
              >
                Delivery address <span className="text-danger">*</span>
              </label>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                autoComplete="street-address"
                value={address}
                required
                aria-required="true"
                aria-invalid={touched.address && Boolean(errors.address)}
                aria-describedby={
                  errors.address ? "error-address" : "hint-address"
                }
                onChange={(event) => {
                  setAddress(event.target.value);
                  if (touched.address) {
                    setErrors((current) => ({
                      ...current,
                      address:
                        event.target.value.trim().length < ADDRESS_MIN
                          ? "Please enter a delivery address including street, area and city."
                          : undefined,
                    }));
                  }
                }}
                onBlur={() => handleBlur("address")}
                className={`mt-2 w-full resize-y border bg-ivory px-4 py-3 text-[13.5px] leading-relaxed text-ink placeholder:text-muted/60 focus:outline-none ${
                  touched.address && errors.address
                    ? "border-danger focus:border-danger"
                    : "border-line focus:border-ink"
                }`}
                placeholder="House number, street, area, city, state"
              />
              {touched.address && errors.address ? (
                <p
                  id="error-address"
                  role="alert"
                  className="mt-1.5 text-[11px] text-danger"
                >
                  {errors.address}
                </p>
              ) : (
                <p id="hint-address" className="mt-1.5 text-[10.5px] text-muted">
                  Include street, area and city so delivery can be quoted
                  accurately.
                </p>
              )}
            </div>

            {/* Instructions */}
            <div className="mt-5">
              <label
                htmlFor="checkout-instructions"
                className="block text-[10px] uppercase tracking-[0.12em] text-muted"
              >
                Additional instructions{" "}
                <span className="text-muted/60">(optional)</span>
              </label>
              <textarea
                id="checkout-instructions"
                name="instructions"
                rows={2}
                value={instructions}
                maxLength={300}
                onChange={(event) => setInstructions(event.target.value)}
                className="mt-2 w-full resize-y border border-line bg-ivory px-4 py-3 text-[13.5px] leading-relaxed text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
                placeholder="Gift wrapping, preferred delivery time, landmark…"
              />
              <p className="mt-1.5 text-right text-[10px] text-muted/70">
                {instructions.length}/300
              </p>
            </div>
          </fieldset>

          {/* Order preview */}
          <div className="mt-8 border border-line bg-cream/40">
            <div className="border-b border-line px-5 py-3">
              <h2 className="text-[10px] uppercase tracking-[0.14em] text-gold-deep">
                What will be sent on WhatsApp
              </h2>
            </div>
            <pre className="max-h-72 overflow-auto whitespace-pre-wrap px-5 py-4 font-sans text-[11.5px] leading-[1.7] text-ink-soft">
              {previewMessage}
            </pre>
          </div>

          <div className="mt-6">
            <Button type="submit" variant="dark" size="lg" fullWidth>
              <WhatsAppGlyph size={15} />
              {submitted ? "Re-open WhatsApp" : "Send order on WhatsApp"}
            </Button>
            <p className="mt-3 text-[10.5px] leading-relaxed text-muted">
              This opens WhatsApp with your order written out.{" "}
              <strong className="font-medium text-ink-soft">
                Your order is not confirmed until a member of the team replies.
              </strong>{" "}
              Nothing is charged on this website.
            </p>
          </div>
        </form>

        {/* Order summary */}
        <aside aria-label="Order summary">
          <div className="border border-line p-6 lg:sticky lg:top-28">
            <h2 className="font-serif text-xl text-ink">
              Your order{" "}
              <span className="font-sans text-[10px] uppercase tracking-[0.12em] text-muted">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </h2>

            <ul className="mt-5 divide-y divide-line">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3 py-3">
                  <div className="relative aspect-[3/4] w-12 shrink-0 overflow-hidden bg-cream">
                    <ProductImage src={line.image} alt={line.imageAlt} sizes="48px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-serif text-[14px] text-ink">
                      {line.name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.1em] text-muted">
                      {line.size} × {line.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-[12.5px] text-ink">
                    {formatNaira(line.price * line.quantity, siteConfig.currency)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-line pt-4 text-[13px]">
              <div className="flex items-baseline justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="text-ink">
                  {formatNaira(subtotal, siteConfig.currency)}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-muted">Delivery</span>
                <span className="text-[12px] text-ink-soft">To be confirmed</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-line pt-2">
                <span className="text-[11px] uppercase tracking-[0.12em] text-ink">
                  Order total
                </span>
                <span className="font-serif text-xl text-ink">
                  {formatNaira(subtotal, siteConfig.currency)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[10.5px] leading-relaxed text-muted">
              {siteConfig.deliveryNote}
            </p>

            {reference && (
              <p className="mt-4 text-[10px] uppercase tracking-[0.12em] text-muted">
                Reference: <span className="text-ink-soft">{reference}</span>
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Post-submit state */}
      {submitted && (
        <div
          role="status"
          className="mt-10 border border-gold/40 bg-cream px-6 py-7 sm:px-8"
        >
          <h2 className="font-serif text-xl text-ink">
            WhatsApp should now be open
          </h2>
          <p className="mt-2 max-w-xl text-[12.5px] leading-relaxed text-ink-soft">
            Press send in WhatsApp to deliver your order to{" "}
            {siteConfig.businessName}. If the tab did not open — some mobile
            browsers block pop-ups — use the button below. Your order is only
            confirmed once the team replies.
          </p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <ButtonAnchor
              href={orderLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              size="md"
            >
              <WhatsAppGlyph size={14} /> Open WhatsApp again
            </ButtonAnchor>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={clearCart}
            >
              Empty bag
            </Button>
            <ButtonLink href="/shop" variant="ghost" size="md">
              Keep shopping
            </ButtonLink>
          </div>
        </div>
      )}
    </Section>
  );
}
