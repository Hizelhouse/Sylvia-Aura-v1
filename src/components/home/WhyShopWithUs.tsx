import { Section, SectionLabel, SectionTitle } from "@/components/ui/Section";

const REASONS = [
  {
    title: "Order without a checkout form",
    body: "Build your bag on the site, then send it straight to WhatsApp with every item, size and price already written out. A person replies and confirms.",
    icon: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20.5l1.6-4.6A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z" />
      </>
    ),
  },
  {
    title: "Sizes before you commit",
    body: "30ml to try, 100ml when you know. Every fragrance is offered in the sizes listed on its page, so you are not forced into a full bottle on the first order.",
    icon: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
  },
  {
    title: "Notes, not adjectives",
    body: "Each product page lists its actual top, heart and base notes. We describe how it smells and when to wear it — not how it will change your life.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 8.5v3.8l2.6 1.7" />
      </>
    ),
  },
  {
    title: "A real person on the other end",
    body: "No automated confirmations and no bots. Your order arrives in a WhatsApp thread with someone who can answer questions about delivery, sizes and stock.",
    icon: (
      <>
        <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" />
        <circle cx="9.5" cy="7.5" r="3.5" />
        <path d="M17 11.5a3 3 0 1 0 0-6" />
      </>
    ),
  },
];

export function WhyShopWithUs() {
  return (
    <Section className="mt-20 lg:mt-28">
      <SectionLabel>Why shop with us</SectionLabel>
      <SectionTitle className="mt-5 max-w-xl">
        Four things we decided to do differently
      </SectionTitle>

      <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map((reason, index) => (
          <div key={reason.title} className="border-t border-line pt-5">
            <div className="flex items-center justify-between">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gold-deep"
                aria-hidden="true"
              >
                {reason.icon}
              </svg>
              <span className="font-serif text-[13px] text-sand">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-4 font-serif text-[1.1rem] leading-snug text-ink">
              {reason.title}
            </h3>
            <p className="mt-2.5 text-[12.5px] leading-[1.7] text-muted">
              {reason.body}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
