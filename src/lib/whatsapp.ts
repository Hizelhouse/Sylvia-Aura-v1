import { siteConfig, ORDER_PREFIX } from "@/config/site";
import { formatNaira } from "@/lib/format";
import type { CartLine } from "@/lib/cart";

/**
 * Builds the WhatsApp deep link for a general enquiry (no order attached).
 */
export function buildWhatsAppContactLink(
  message = `Hello ${siteConfig.businessName}, I'd like to ask about your fragrances.`,
): string {
  return waLink(message);
}

/**
 * Builds the full order message sent to the business on checkout.
 *
 * The message is deliberately written as a *request to confirm*, never as a
 * confirmation. Opening WhatsApp does not place an order — a human replies.
 */
export type OrderDetails = {
  lines: CartLine[];
  subtotal: number;
  name: string;
  address: string;
  instructions?: string;
  reference: string;
};

export function buildOrderMessage({
  lines,
  subtotal,
  name,
  address,
  instructions,
  reference,
}: OrderDetails): string {
  const itemLines = lines.map(
    (line, index) =>
      `${index + 1}. ${line.name} — ${line.size} × ${line.quantity} — ${formatNaira(
        line.price * line.quantity,
      )}`,
  );

  const parts = [
    `${ORDER_PREFIX}`,
    "",
    "*Items*",
    ...itemLines,
    "",
    `Subtotal: ${formatNaira(subtotal)}`,
    `Delivery: to be confirmed`,
    "",
    "*Customer*",
    `Name: ${name}`,
    `Delivery address: ${address}`,
  ];

  if (instructions?.trim()) {
    parts.push(`Notes: ${instructions.trim()}`);
  }

  parts.push(
    "",
    `Order reference: ${reference}`,
    "",
    "_Sent from the website. Please confirm availability, total and delivery cost._",
  );

  return parts.join("\n");
}

/**
 * Builds the wa.me link. Uses encodeURIComponent so newlines, ₦ symbols and
 * asterisks survive the trip intact on Android, iOS and WhatsApp Web.
 */
export function buildOrderLink(details: OrderDetails): string {
  return waLink(buildOrderMessage(details));
}

function waLink(message: string): string {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Short, human-readable order reference, e.g. "SA-7K2M4". */
export function createOrderReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SA-${code}`;
}

/** Formatted number for display in the UI. */
export function displayWhatsAppNumber(): string {
  return siteConfig.whatsappDisplay;
}
