import { ButtonLink } from "@/components/ui/Button";
import { products, categories } from "@/data/products";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative border-b border-line bg-cream/40">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-0 px-0 sm:px-8 sm:py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-12 lg:py-14">
        {/* Copy */}
        <div className="order-1 px-5 pb-10 pt-10 sm:px-0 sm:pb-0 sm:pt-0 lg:order-1 lg:pr-6">
          <p className="eyebrow animate-fade-rise">Nigerian fragrance house</p>

          <h1 className="animate-fade-rise mt-5 font-serif text-[2.6rem] leading-[0.98] tracking-[-0.02em] text-ink sm:text-[3.4rem] lg:text-[4.15rem]">
            Find your
            <br />
            <em className="not-italic text-gold-deep">signature</em> scent
          </h1>

          <p className="animate-fade-rise mt-6 max-w-[42ch] text-[14px] leading-[1.75] text-ink-soft sm:text-[15px]">
            A small, deliberate collection of fragrances for women, men and
            everyone in between. Chosen for character — not for the label on the
            bottle.
          </p>

          <div className="animate-fade-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/shop" size="lg" variant="primary" className="sm:w-auto">
              Shop the collection
            </ButtonLink>
            <ButtonLink href="/about" size="lg" variant="ghost" className="sm:w-auto">
              Our approach →
            </ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-6">
            {[
              "Order on WhatsApp",
              "Sizes from 30ml",
              "Delivery nationwide",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted"
              >
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Image — one portrait composition, shown whole at every breakpoint */}
        <div className="relative order-2 lg:order-1 lg:col-start-2">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-beige sm:aspect-[16/10] lg:aspect-[4/5]">
            <img
              src="/hero-portrait.webp"
              alt="A single glass perfume bottle of deep amber liquid with a brushed gold cap on a warm cream surface."
              width={1200}
              height={1500}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[68%_center] sm:object-[60%_center] lg:object-center"
            />
          </div>
          <div className="absolute bottom-4 left-4 hidden bg-ivory/95 px-4 py-3 backdrop-blur-sm sm:block">
            <p className="text-[9px] uppercase tracking-[0.16em] text-gold-deep">
              {siteConfig.businessName}
            </p>
            <p className="mt-1 font-serif text-[15px] leading-tight text-ink">
              {products.length} fragrances, {categories.length} categories
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
