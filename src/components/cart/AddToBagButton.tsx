"use client";

import { useCart } from "@/components/cart/CartProvider";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/data/products";

/**
 * Add-to-bag for a chosen size. Used on product cards (with the default size)
 * and on the product detail page (with the selected size).
 */
export function AddToBagButton({
  product,
  size,
  quantity = 1,
  variant = "primary",
  buttonSize = "md",
  fullWidth = true,
  label = "Add to bag",
  openDrawerOnAdd = true,
}: {
  product: Product;
  size: string;
  quantity?: number;
  variant?: "primary" | "outline" | "dark";
  buttonSize?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  label?: string;
  openDrawerOnAdd?: boolean;
}) {
  const { addLine, openDrawer } = useCart();

  return (
    <Button
      type="button"
      variant={variant}
      size={buttonSize}
      fullWidth={fullWidth}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        addLine(
          {
            productId: product.id,
            name: product.name,
            size,
            price: product.price,
            image: product.image,
            imageAlt: product.imageAlt,
          },
          quantity,
        );
        if (openDrawerOnAdd) openDrawer();
      }}
    >
      {label}
    </Button>
  );
}
