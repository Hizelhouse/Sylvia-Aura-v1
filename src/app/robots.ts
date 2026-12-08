import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sylvia-aura.example.com";

/**
 * This build is a demonstration, so crawling is refused outright.
 *
 * BEFORE LAUNCH:
 *   1. Set NEXT_PUBLIC_SITE_URL to the real domain.
 *   2. Change `disallow` below to just the private routes ("/cart", "/checkout").
 *   3. In src/app/layout.tsx change `robots: { index: false }` to `index: true`.
 *
 * All three steps are required — a permissive robots.txt will not override a
 * `noindex` meta tag.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
