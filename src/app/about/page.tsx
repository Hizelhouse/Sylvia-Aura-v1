import type { Metadata } from "next";
import Image from "next/image";
import { Section, SectionLabel } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sylvia Aura is a Nigerian fragrance house built around a small, considered collection. Placeholder brand copy for demonstration purposes.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section className="pt-10 pb-4 sm:pt-14">
        <p className="eyebrow">About</p>
        <h1 className="mt-3 max-w-2xl font-serif text-[2.2rem] leading-[1.06] text-ink sm:text-[3rem]">
          A small house, a short list of fragrances
        </h1>
      </Section>

      {/* Editorial image band */}
      <Section className="mt-6">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-beige sm:aspect-[21/9]">
          <Image
            src="/products/amber-solstice.webp"
            alt="A square-shouldered amber glass perfume bottle on a warm cream surface."
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </div>
      </Section>

      <Section width="narrow" className="pt-12 lg:pt-16">
        <div className="space-y-5 text-[14px] leading-[1.85] text-ink-soft">
          <p className="text-[15px] leading-[1.8] text-ink">
            {siteConfig.businessName} is a fragrance business built around a
            simple idea: fewer bottles, chosen more carefully.
          </p>
          <p>
            We keep the collection short on purpose. Rather than stocking
            hundreds of fragrances, we carry a small number across four
            categories — women&apos;s, men&apos;s, unisex and gift sets — so that
            every scent has a reason to be here and someone can advise you
            properly on which one to choose.
          </p>
          <p>
            Each fragrance page lists the actual top, heart and base notes, the
            sizes available and a plain description of how it wears. We would
            rather tell you that a scent is dry and quiet than describe it as
            unforgettable.
          </p>
          <p>
            Ordering is deliberately simple. Build your bag on this site, then
            send it to us on WhatsApp where a person replies, confirms
            availability and quotes delivery.
          </p>
        </div>

        {/* Placeholder notice — remove once real brand copy is supplied */}
        <div className="mt-10 border-l-2 border-gold pl-5">
          <p className="text-[10px] uppercase tracking-[0.14em] text-gold-deep">
            Placeholder copy
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            The text above is sample brand copy supplied with this demonstration
            storefront. It intentionally contains no founder story, business
            history, awards or claims of origin, and should be replaced with the
            business owner&apos;s own words before launch.
          </p>
        </div>
      </Section>

      {/* Values */}
      <Section className="mt-16 lg:mt-24">
        <SectionLabel>How we work</SectionLabel>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {[
            {
              title: "Honest descriptions",
              body: "Notes and wear described plainly. If something is subtle, we say so.",
            },
            {
              title: "Sizes before commitment",
              body: "Smaller bottles and sample sets exist so you can decide with your own nose.",
            },
            {
              title: "A human on WhatsApp",
              body: "Orders, questions and delivery all handled by someone who can answer.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-line pt-5">
              <h2 className="font-serif text-[1.1rem] text-ink">{item.title}</h2>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="mt-16 lg:mt-20">
        <div className="flex flex-col items-start gap-4 border border-line bg-cream/50 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <div>
            <h2 className="font-serif text-xl text-ink">
              Not sure which scent to start with?
            </h2>
            <p className="mt-1.5 text-[12.5px] text-muted">
              Tell us the occasions you are buying for and we will narrow it
              down to two options.
            </p>
          </div>
          <ButtonLink href="/shop" variant="primary" size="md" className="shrink-0">
            Shop the collection
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
