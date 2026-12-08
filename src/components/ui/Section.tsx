import type { ReactNode } from "react";

/**
 * Editorial section wrapper — enforces consistent horizontal rhythm and the
 * max content width used across the storefront.
 */
export function Section({
  children,
  className = "",
  as: Tag = "section",
  id,
  width = "default",
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "footer" | "header";
  id?: string;
  width?: "default" | "narrow" | "wide";
}) {
  const max =
    width === "narrow"
      ? "max-w-3xl"
      : width === "wide"
        ? "max-w-[1100px]"
        : "max-w-[1280px]";
  return (
    <Tag id={id} className={`mx-auto w-full ${max} px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  );
}

/** Small uppercase section label with a hairline. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="eyebrow">{children}</span>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  );
}

/** Serif heading used for all section titles. */
export function SectionTitle({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag
      className={`font-serif text-[1.9rem] leading-[1.1] tracking-[-0.01em] text-ink sm:text-[2.4rem] lg:text-[2.75rem] ${className}`}
    >
      {children}
    </Tag>
  );
}
