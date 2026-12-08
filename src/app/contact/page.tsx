import type { Metadata } from "next";
import { Section, SectionLabel } from "@/components/ui/Section";
import { ButtonAnchor } from "@/components/ui/Button";
import { WhatsAppGlyph } from "@/components/layout/Footer";
import { buildWhatsAppContactLink } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sylvia Aura on WhatsApp, by email or Instagram. Placeholder contact details for demonstration.",
  alternates: { canonical: "/contact" },
};

const DETAILS = [
  {
    label: "WhatsApp",
    value: siteConfig.whatsappDisplay,
    hint: "Fastest reply. Orders are confirmed here.",
    href: buildWhatsAppContactLink(),
    external: true,
  },
  {
    label: "Phone",
    value: siteConfig.phoneDisplay ?? "Not supplied yet",
    hint: "Placeholder — no second line is configured.",
    href: siteConfig.phoneDisplay ? `tel:${siteConfig.phoneDisplay}` : undefined,
    external: false,
  },
  {
    label: "Email",
    value: siteConfig.email,
    hint: "Placeholder address — replace before launch.",
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    label: "Instagram",
    value: `@${siteConfig.instagramHandle}`,
    hint: "Placeholder handle.",
    href: `https://instagram.com/${siteConfig.instagramHandle}`,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <Section className="py-10 lg:py-16">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-3 max-w-xl font-serif text-[2.2rem] leading-[1.06] text-ink sm:text-[3rem]">
        Talk to us before you order
      </h1>
      <p className="mt-4 max-w-[52ch] text-[13.5px] leading-[1.8] text-muted">
        Questions about a scent, a size or delivery? WhatsApp is the quickest
        way to reach us — someone replies, usually within the day.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        {/* Details */}
        <div>
          <SectionLabel>Ways to reach us</SectionLabel>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {DETAILS.map((detail) => (
              <div key={detail.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.14em] text-gold-deep">
                  {detail.label}
                </dt>
                <dd className="min-w-0 flex-1">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      {...(detail.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="break-words text-[13.5px] text-ink underline-offset-4 hover:text-gold-deep hover:underline"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="text-[13.5px] text-muted">{detail.value}</span>
                  )}
                  <p className="mt-0.5 text-[11px] text-muted">{detail.hint}</p>
                </dd>
              </div>
            ))}

            <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
              <dt className="w-24 shrink-0 text-[10px] uppercase tracking-[0.14em] text-gold-deep">
                Location
              </dt>
              <dd className="min-w-0 flex-1">
                <span className="text-[13.5px] text-ink">{siteConfig.location}</span>
                <p className="mt-0.5 text-[11px] text-muted">
                  Placeholder. Pickup and delivery areas to be confirmed.
                </p>
              </dd>
            </div>
          </dl>
        </div>

        {/* WhatsApp card */}
        <aside>
          <div className="border border-line bg-cream/60 p-6 sm:p-8">
            <WhatsAppGlyph size={22} />
            <h2 className="mt-4 font-serif text-xl leading-snug text-ink">
              Message us on WhatsApp
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.75] text-muted">
              Ask about a fragrance, check delivery to your area, or send the
              contents of your bag and we will confirm the total.
            </p>
            <ButtonAnchor
              href={buildWhatsAppContactLink(
                `Hello ${siteConfig.businessName}, I'd like to ask about your fragrances.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              size="md"
              fullWidth
              className="mt-5"
            >
              <WhatsAppGlyph size={14} /> Open WhatsApp
            </ButtonAnchor>

            <p className="mt-4 border-t border-line pt-4 text-[10.5px] leading-relaxed text-muted">
              The number above is a{" "}
              <strong className="font-medium text-ink-soft">placeholder</strong>{" "}
              and will not connect. Replace{" "}
              <code className="rounded bg-ivory px-1 py-0.5 text-[10px]">
                whatsappNumber
              </code>{" "}
              in{" "}
              <code className="rounded bg-ivory px-1 py-0.5 text-[10px]">
                src/config/site.ts
              </code>{" "}
              with the real business number before publishing.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
