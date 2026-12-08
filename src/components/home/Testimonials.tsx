import { Section, SectionTitle } from "@/components/ui/Section";

/**
 * ⚠️ DEMO CONTENT — these testimonials are illustrative and were written for
 * this demonstration storefront. They are not real customer reviews.
 * Replace with verified customer feedback before going live, or delete the
 * section entirely.
 */
const TESTIMONIALS = [
  {
    quote:
      "I asked which of the two ouds would suit an evening wedding and got a straight answer instead of a sales pitch. The 30ml was the right place to start.",
    name: "Demo review — A.",
    detail: "Sample testimonial, 30ml Veil of Oud",
  },
  {
    quote:
      "Ordering on WhatsApp took about a minute. Everything I'd put in the bag was already typed out, so there was no back-and-forth about sizes.",
    name: "Demo review — T.",
    detail: "Sample testimonial, Discovery Set",
  },
  {
    quote:
      "The notes on the page were accurate. It smells like the description, which is more than I can say for most places I've bought from online.",
    name: "Demo review — N.",
    detail: "Sample testimonial, 50ml Noir Ember",
  },
];

export function Testimonials() {
  return (
    <section className="mt-20 bg-ink py-16 text-ivory lg:mt-28 lg:py-20">
      <Section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow !text-gold-soft">Customer notes</p>
            <SectionTitle className="mt-3 text-ivory">
              What people say
            </SectionTitle>
          </div>
          <p className="max-w-[30ch] text-[10px] uppercase leading-relaxed tracking-[0.12em] text-ivory/45">
            Sample content for demonstration — replace with verified reviews
          </p>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure key={item.name} className="border-t border-ivory/20 pt-5">
              <blockquote className="font-serif text-[1.05rem] leading-[1.55] text-ivory/90">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-gold-soft">
                  {item.name}
                </p>
                <p className="mt-1 text-[11px] text-ivory/45">{item.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </section>
  );
}
