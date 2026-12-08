import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartLiveRegion } from "@/components/cart/CartLiveRegion";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { siteConfig } from "@/config/site";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sylvia-aura.example.com"),
  title: {
    default: `${siteConfig.businessName} — ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.businessName}`,
  },
  description: siteConfig.shortDescription,
  keywords: [
    "perfume Nigeria",
    "fragrance Lagos",
    "buy perfume online Nigeria",
    "Sylvia Aura",
    "WhatsApp perfume order",
  ],
  openGraph: {
    type: "website",
    title: `${siteConfig.businessName} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
    siteName: siteConfig.businessName,
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} — ${siteConfig.tagline}`,
    description: siteConfig.shortDescription,
  },
  robots: {
    /* Demo site: keep it out of search indexes until real content replaces it. */
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-[11px] focus:uppercase focus:tracking-[0.14em] focus:text-ivory"
        >
          Skip to content
        </a>
        <CartProvider>
          <DemoNotice />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <CartDrawer />
          <CartLiveRegion />
        </CartProvider>
      </body>
    </html>
  );
}
