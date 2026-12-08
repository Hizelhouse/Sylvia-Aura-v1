import type { MetadataRoute } from "next";
import { products } from "@/data/products";

/**
 * Replace with the live domain before launch, e.g. "https://sylviaaura.com".
 * Kept in one place so sitemap and metadata cannot drift apart.
 */
const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sylvia-aura.example.com";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  // /cart and /checkout are intentionally excluded: no unique content and
  // they are empty for first-time visitors.
  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/product/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
