import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Section className="py-24 lg:py-32">
      <div className="mx-auto max-w-lg text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-serif text-[2.2rem] leading-tight text-ink sm:text-[2.8rem]">
          That page isn&apos;t here
        </h1>
        <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
          The link may be old, or the fragrance may have been renamed. The
          collection is a good place to start again.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/shop" variant="primary" size="md">
            Shop the collection
          </ButtonLink>
          <ButtonLink href="/" variant="outline" size="md">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
