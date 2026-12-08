import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { CategoryRail } from "@/components/home/CategoryRail";
import { BestSellers } from "@/components/home/BestSellers";
import { SeasonalFeature } from "@/components/home/SeasonalFeature";
import { WhyShopWithUs } from "@/components/home/WhyShopWithUs";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `${siteConfig.businessName} — ${siteConfig.tagline}`,
  description:
    "A considered collection of fragrances for women, men and everyone in between. Browse, build a bag and order on WhatsApp.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryRail />
      <BestSellers />
      <SeasonalFeature />
      <WhyShopWithUs />
      <Testimonials />
      <Newsletter />
    </>
  );
}
