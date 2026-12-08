/**
 * Cart types and pure helpers.
 *
 * Cart state itself lives in `components/cart/CartProvider.tsx`. Keeping the
 * types and the arithmetic here means the same logic can be reused by the
 * cart page, the checkout page, the WhatsApp message builder and any future
 * storefront built from this template.
 */

export type CartLine = {
  /** Composite key: `${productId}__${size}` — one line per product+size pair. */
  key: string;
  productId: string;
  name: string;
  size: string;
  /** Unit price in Naira for the selected size. */
  price: number;
  quantity: number;
  image: string;
  imageAlt: string;
};

export const MAX_QUANTITY = 20;

export function makeLineKey(productId: string, size: string): string {
  return `${productId}__${size}`;
}

export function calculateSubtotal(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.price * line.quantity, 0);
}

export function calculateItemCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function clampQuantity(quantity: number): number {
  if (Number.isNaN(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

/**
 * Validates a value read back from localStorage. Anything malformed is
 * discarded rather than trusted, so a corrupted or hand-edited storage entry
 * cannot crash the storefront.
 */
export function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.key === "string" &&
    typeof line.productId === "string" &&
    typeof line.name === "string" &&
    typeof line.size === "string" &&
    typeof line.price === "number" &&
    Number.isFinite(line.price) &&
    typeof line.quantity === "number" &&
    Number.isFinite(line.quantity) &&
    line.quantity > 0 &&
    typeof line.image === "string"
  );
}
