import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById, getCategoryLabel, products } from "@/data/products";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { Section, SectionLabel } from "@/components/ui/Section";
import { formatNaira } from "@/lib/format";
import { siteConfig } from "@/config/site";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Fragrance not found" };

  return {
    title: product.name,
    description: `${product.shortDescription} ${formatNaira(
      product.price,
      siteConfig.currency,
    )}. Order on WhatsApp.`,
    alternates: { canonical: `/product/${product.id}` },
    openGraph: {
      title: `${product.name} · ${siteConfig.businessName}`,
      description: product.shortDescription,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const sameCategoryA = a.category === product.category ? 1 : 0;
      const sameCategoryB = b.category === product.category ? 1 : 0;
      if (sameCategoryA !== sameCategoryB) return sameCategoryB - sameCategoryA;
      return b.popularity - a.popularity;
    })
    .slice(0, 4);

  return (
    <>
      {/* Breadcrumb */}
      <Section className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[10.5px] uppercase tracking-[0.1em] text-muted">
            <li>
              <Link href="/" className="hover:text-gold-deep">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="hover:text-gold-deep">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/shop?category=${product.category}`}
                className="hover:text-gold-deep"
              >
                {getCategoryLabel(product.category)}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink-soft" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>
      </Section>

      <ProductDetail product={product} />

      {/* Related */}
      <Section className="mt-20 lg:mt-28">
        <SectionLabel>You may also like</SectionLabel>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </Section>
    </>
  );
}
