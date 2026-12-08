import Link from "next/link";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="border border-line bg-cream/40 px-6 py-16 text-center">
        <p className="font-serif text-xl text-ink">Nothing matches that search</p>
        <p className="mx-auto mt-2 max-w-sm text-[13px] leading-relaxed text-muted">
          Try a different word, or clear the filters to see the whole collection.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block border border-ink/30 px-6 py-3 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-ink hover:text-ivory"
        >
          View all fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
