import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategoryLabel } from "@/data/products";
import { formatNaira, savingPercent } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { AddToBagButton } from "@/components/cart/AddToBagButton";
import { siteConfig } from "@/config/site";

/**
 * The catalogue card. Deliberately restrained: image, name, category, price.
 * One tap target on the image and name, one explicit add-to-bag action.
 */
export function ProductCard({ product }: { product: Product }) {
  const saving = product.compareAtPrice
    ? savingPercent(product.price, product.compareAtPrice)
    : 0;

  return (
    <article className="group flex flex-col">
      <Link
        href={`/product/${product.id}`}
        className="block focus-visible:outline-offset-4"
        aria-label={`${product.name}, ${formatNaira(product.price, siteConfig.currency)}. View details.`}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-cream">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {product.badge && (
            <span className="absolute left-0 top-0 bg-ivory/95 px-2.5 py-1.5 text-[9px] uppercase tracking-[0.14em] text-gold-deep">
              {product.badge}
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[9px] uppercase tracking-[0.16em] text-muted">
          {getCategoryLabel(product.category)}
        </p>

        <h3 className="mt-1.5 font-serif text-[1.05rem] leading-snug text-ink">
          <Link
            href={`/product/${product.id}`}
            className="block py-0.5 hover:text-gold-deep"
          >
            {product.name}
          </Link>
        </h3>

        <p className="clamp-2 mt-1.5 text-[12px] leading-relaxed text-muted">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-[14px] font-medium text-ink">
            {formatNaira(product.price, siteConfig.currency)}
          </span>
          {product.compareAtPrice && (
            <>
              <span className="text-[12px] text-muted line-through">
                {formatNaira(product.compareAtPrice, siteConfig.currency)}
              </span>
              <span className="text-[10px] uppercase tracking-[0.1em] text-gold-deep">
                Save {saving}%
              </span>
            </>
          )}
        </div>

        <div className="mt-4">
          <AddToBagButton
            product={product}
            size={product.sizes[0]}
            variant="outline"
            buttonSize="sm"
            label="Add to bag"
          />
        </div>
      </div>
    </article>
  );
}
