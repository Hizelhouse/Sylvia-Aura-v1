/** Currency and number formatting for the storefront. */

/**
 * Formats a Naira amount using the ₦ symbol and thousands separators,
 * e.g. 48000 -> "₦48,000".
 */
export function formatNaira(amount: number, currency = "₦"): string {
  const rounded = Math.round(amount);
  return `${currency}${rounded.toLocaleString("en-NG")}`;
}

/** Percentage saved between two prices, for "Save X%" badges. */
export function savingPercent(price: number, compareAt: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/** Truncates long descriptions for cards. */
export function truncate(text: string, max = 110): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}…`;
}
