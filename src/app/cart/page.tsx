import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Your bag",
  description: "Review your fragrances and continue to WhatsApp checkout.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartClient />;
}
