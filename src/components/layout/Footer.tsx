import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildWhatsAppContactLink } from "@/lib/whatsapp";
import { categories } from "@/data/products";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line bg-cream">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl text-ink">{siteConfig.businessName}</p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
              {siteConfig.shortDescription}
            </p>
            <a
              href={buildWhatsAppContactLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-gold-deep hover:underline"
            >
              <WhatsAppGlyph />
              Chat on WhatsApp
            </a>
          </div>

          {/* Shop */}
          <nav aria-label="Shop categories">
            <h2 className="eyebrow">Shop</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/shop?category=${category.id}`}
                    className="text-[13px] text-ink-soft transition-colors hover:text-gold-deep"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  className="text-[13px] text-ink-soft transition-colors hover:text-gold-deep"
                >
                  All fragrances
                </Link>
              </li>
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="eyebrow">Company</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/about" className="text-[13px] text-ink-soft hover:text-gold-deep">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13px] text-ink-soft hover:text-gold-deep">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-[13px] text-ink-soft hover:text-gold-deep">
                  Shop
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="eyebrow">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-[13px] text-ink-soft">
              <li>
                <a
                  href={buildWhatsAppContactLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-deep"
                >
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-deep">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://instagram.com/${siteConfig.instagramHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-deep"
                >
                  Instagram @{siteConfig.instagramHandle}
                </a>
              </li>
              <li className="text-muted">{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-muted">
            © {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="max-w-md text-[10px] leading-relaxed text-muted/90">
            Demonstration storefront. Products, prices and contact details shown
            are sample content and are not real offers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.24 8.24 0 0 1 8.23 8.24c0 4.54-3.69 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.86-.87 2.09s.9 2.42 1.02 2.59c.13.17 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.1-.22-.17-.47-.29Z" />
    </svg>
  );
}
