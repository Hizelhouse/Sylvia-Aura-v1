import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { Section, SectionTitle } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

/** Top four by popularity score. */
export function BestSellers() {
  const best = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);

  return (
    <Section className="mt-20 lg:mt-28">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Best selling</p>
          <SectionTitle className="mt-3">The ones people return for</SectionTitle>
        </div>
        <p className="max-w-xs text-[12px] leading-relaxed text-muted">
          Ranked by how often each scent is chosen — and reordered.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {best.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <ButtonLink href="/shop" variant="outline" size="md">
          Shop all fragrances
        </ButtonLink>
      </div>
    </Section>
  );
}
