import Link from "next/link";
import { categories, products } from "@/data/products";
import { ProductImage } from "@/components/ui/ProductImage";
import { Section, SectionTitle } from "@/components/ui/Section";

/** Featured collections — one tile per category, image-led. */
export function CategoryRail() {
  return (
    <Section className="mt-20 lg:mt-28">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Featured collections</p>
          <SectionTitle className="mt-3">Where to begin</SectionTitle>
        </div>
        <Link
          href="/shop"
          className="text-[11px] uppercase tracking-[0.14em] text-gold-deep hover:underline"
        >
          View all {products.length} fragrances →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {categories.map((category) => {
          const inCategory = products.filter((p) => p.category === category.id);
          const lead = [...inCategory].sort((a, b) => b.popularity - a.popularity)[0];
          if (!lead) return null;
          return (
            <Link
              key={category.id}
              href={`/shop?category=${category.id}`}
              className="group relative block overflow-hidden bg-cream"
            >
              <div className="relative aspect-[4/5]">
                <ProductImage
                  src={lead.image}
                  alt={lead.imageAlt}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {/* two-stop scrim guarantees legible captions over a bright image */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-ink/10" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-serif text-[1.05rem] leading-tight text-ivory sm:text-xl">
                  {category.label}
                </h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-ivory/75">
                  {inCategory.length}{" "}
                  {inCategory.length === 1 ? "fragrance" : "fragrances"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
