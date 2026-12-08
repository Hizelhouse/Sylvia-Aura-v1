import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/shop/ShopClient";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop all fragrances",
  description:
    "Browse every Sylvia Aura fragrance by category, price and popularity. Women's, men's, unisex and gift sets, priced in Naira.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12">
          <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
            Loading the collection…
          </p>
        </div>
      }
    >
      <ShopClient products={products} />
    </Suspense>
  );
}
