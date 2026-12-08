/**
 * SYLVIA AURA — SITE CONFIGURATION
 * ----------------------------------------------------------------------------
 * This is the ONLY file you need to edit to rebrand this storefront for a new
 * client. Everything visible in the header, footer, contact page and WhatsApp
 * checkout is driven from here.
 *
 * ⚠️  ALL VALUES MARKED "PLACEHOLDER" ARE DEMONSTRATION CONTENT.
 *     Replace them with the real business details before going live.
 */

export type SiteConfig = {
  businessName: string;
  tagline: string;
  shortDescription: string;
  /** Digits only, full international format, no "+" and no leading zero.
   *  Example real format: "2348012345678" (for 0801 234 5678). */
  whatsappNumber: string;
  /** How the number is displayed to customers. */
  whatsappDisplay: string;
  /** Optional second line, e.g. a landline. Set to null to hide. */
  phoneDisplay: string | null;
  email: string;
  instagramHandle: string;
  location: string;
  currency: string;
  /** Delivery note shown in the cart and in the WhatsApp order message. */
  deliveryNote: string;
  /** Shown as a banner across the top of the site. Set to null to hide. */
  demoNotice: string | null;
  /** Marks placeholder values so the UI can flag them. Do not ship with true. */
  usingPlaceholderContactDetails: boolean;
};

export const siteConfig: SiteConfig = {
  businessName: "Sylvia Aura",
  tagline: "Find Your Signature Scent",
  shortDescription:
    "A considered collection of fragrances for women, men and everyone in between — chosen for character, not for the label.",

  // 🚩 PLACEHOLDER — replace with the real WhatsApp business number.
  //    "2340000000000" is deliberately not a valid reachable number.
  whatsappNumber: "2340000000000",
  whatsappDisplay: "+234 000 000 0000 (placeholder)",

  // 🚩 PLACEHOLDER
  phoneDisplay: null,

  // 🚩 PLACEHOLDER
  email: "hello@example.com",

  // 🚩 PLACEHOLDER
  instagramHandle: "sylviaaura",

  // 🚩 PLACEHOLDER
  location: "Lagos, Nigeria — pickup to be confirmed",

  currency: "₦",
  deliveryNote:
    "Delivery is arranged on WhatsApp after your order is reviewed. Cost depends on your location.",

  demoNotice:
    "Demonstration storefront — products, prices and contact details are sample content and are not real offers.",

  usingPlaceholderContactDetails: true,
};

/** Convenience: WhatsApp order message prefix. */
export const ORDER_PREFIX = "New order from the Sylvia Aura website";
