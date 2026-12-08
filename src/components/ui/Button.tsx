import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.04em] uppercase transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-ivory hover:bg-gold-deep focus-visible:bg-gold-deep border border-ink hover:border-gold-deep",
  dark: "bg-gold-deep text-ivory hover:bg-ink border border-gold-deep hover:border-ink",
  outline:
    "border border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-ivory",
  ghost: "text-ink hover:text-gold-deep underline-offset-4 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "text-[11px] px-4 py-2.5",
  md: "text-[11px] px-6 py-3.5",
  lg: "text-xs px-8 py-4",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className = "",
  children,
  ...rest
}: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth,
  className = "",
  children,
  href,
  ...rest
}: CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href"
  >) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

/** External anchor styled like a button (used for WhatsApp links). */
export function ButtonAnchor({
  variant = "dark",
  size = "md",
  fullWidth,
  className = "",
  children,
  href,
  ...rest
}: CommonProps & ComponentPropsWithoutRef<"a"> & { href: string }) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
