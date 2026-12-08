"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/components/cart/CartProvider";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount, openDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Close the mobile menu whenever the route changes. */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-ivory/95 backdrop-blur-sm"
          : "border-transparent bg-ivory"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="-ml-2 flex h-10 w-10 items-center justify-center text-ink lg:hidden"
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M3 7h18M3 12h18M3 17h18" />
            </svg>
          )}
        </button>

        {/* Wordmark */}
        <Link
          href="/"
          className="flex flex-col items-center leading-none lg:items-start"
          aria-label={`${siteConfig.businessName} — home`}
        >
          <span className="font-serif text-[1.35rem] tracking-[0.02em] text-ink sm:text-[1.5rem]">
            {siteConfig.businessName}
          </span>
          <span className="mt-1 hidden text-[9px] uppercase tracking-[0.28em] text-muted sm:block">
            Fragrance
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-[11px] uppercase tracking-[0.16em] transition-colors hover:text-gold-deep ${
                      active ? "text-gold-deep" : "text-ink-soft"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Cart */}
        <button
          type="button"
          onClick={openDrawer}
          className="relative -mr-2 flex h-10 items-center gap-2 px-2 text-ink transition-colors hover:text-gold-deep"
          aria-label={`Open bag, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
            <path d="M6 7h12l1.2 13H4.8L6 7Z" />
            <path d="M9 7V5.5a3 3 0 0 1 6 0V7" />
          </svg>
          <span className="hidden text-[11px] uppercase tracking-[0.16em] sm:inline">
            Bag
          </span>
          {itemCount > 0 && (
            <span
              className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold-deep px-1 text-[10px] font-medium text-ivory sm:static sm:ml-1"
              aria-hidden="true"
            >
              {itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <div id="mobile-nav" className="border-t border-line bg-ivory lg:hidden">
          <nav aria-label="Mobile" className="px-5 py-2 sm:px-8">
            <ul>
              {NAV.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <li key={item.href} className="border-b border-line/70 last:border-0">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block py-4 font-serif text-xl ${
                        active ? "text-gold-deep" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
