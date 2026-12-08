"use client";

import { useCart } from "@/components/cart/CartProvider";

/**
 * Polite screen-reader announcement for cart changes.
 * Renders nothing visually.
 */
export function CartLiveRegion() {
  const { lastAdded } = useCart();
  return (
    <div aria-live="polite" aria-atomic="true" className="sr-only">
      {lastAdded ?? ""}
    </div>
  );
}
