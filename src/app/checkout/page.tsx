import type { Metadata } from "next";
import { CheckoutClient } from "@/components/cart/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Confirm your details and send your order on WhatsApp.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
