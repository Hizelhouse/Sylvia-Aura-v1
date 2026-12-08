import Link from "next/link";
import { getCollectionProducts } from "@/data/products";
import { formatNaira } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/**
 * Seasonal / promotional collection band.
 * Swap the `collection` value to feature a different set.
 */
export function SeasonalFeature() {
  const items = getCollectionProducts("gifting");
  const [lead, ...rest] = items;
  if (!lead) return null;

  return (
    <section className="mt-20 bg-cream/70 py-16 lg:mt-28 lg:py-20">
      <Section>
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* Lead product image */}
          <Link
            href={`/product/${lead.id}`}
            className="group relative block aspect-[4/5] overflow-hidden bg-beige"
          >
            <ProductImage
              src={lead.image}
              alt={lead.imageAlt}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-0 top-0 bg-ivory/95 px-3 py-2 text-[9px] uppercase tracking-[0.16em] text-gold-deep">
              Gifting edit
            </span>
          </Link>

          {/* Copy + list */}
          <div>
            <p className="eyebrow">Seasonal collection</p>
            <h2 className="mt-3 font-serif text-[1.9rem] leading-[1.1] text-ink sm:text-[2.4rem] lg:text-[2.75rem]">
              The gifting edit
            </h2>
            <p className="mt-5 max-w-[46ch] text-[14px] leading-[1.75] text-ink-soft">
              Boxed sets and travel sizes for the occasions that call for
              something considered. Each one arrives ready to give, with a card
              you can write yourself.
            </p>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {[lead, ...rest].map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/product/${item.id}`}
                    className="group flex items-center gap-4 py-3.5"
                  >
                    <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-cream">
                      <ProductImage src={item.image} alt={item.imageAlt} sizes="48px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-[15px] text-ink group-hover:text-gold-deep">
                        {item.name}
                      </p>
                      <p className="clamp-2 mt-0.5 text-[11px] leading-relaxed text-muted">
                        {item.shortDescription}
                      </p>
                    </div>
                    <span className="shrink-0 text-[13px] text-ink">
                      {formatNaira(item.price, siteConfig.currency)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <ButtonLink
              href="/shop?category=gift-sets"
              variant="primary"
              size="md"
              className="mt-7"
            >
              Shop gift sets
            </ButtonLink>
          </div>
        </div>
      </Section>
    </section>
  );
}
