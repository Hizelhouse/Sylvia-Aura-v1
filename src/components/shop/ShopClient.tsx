"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { CategoryId, Product } from "@/data/products";
import { categories } from "@/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Section } from "@/components/ui/Section";

type SortKey = "popularity" | "price-asc" | "price-desc" | "name";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "popularity", label: "Most popular" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A–Z" },
];

const VALID_CATEGORIES = new Set<string>(categories.map((c) => c.id));

export function ShopClient({ products }: { products: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  /* The URL is the source of truth for category, so links from the homepage
     and footer deep-link correctly and the state survives a refresh. */
  const categoryParam = searchParams.get("category");
  const activeCategory: CategoryId | "all" =
    categoryParam && VALID_CATEGORIES.has(categoryParam)
      ? (categoryParam as CategoryId)
      : "all";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("popularity");

  /* Keep local search in sync if the user navigates with a fresh query string. */
  useEffect(() => {
    setSearch("");
    setSort("popularity");
  }, [categoryParam]);

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();

    let list = products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!term) return true;

      const categoryLabel =
        categories.find((c) => c.id === product.category)?.label.toLowerCase() ??
        "";
      const notes = product.notes
        ? [...product.notes.top, ...product.notes.heart, ...product.notes.base]
            .join(" ")
            .toLowerCase()
        : "";

      return (
        product.name.toLowerCase().includes(term) ||
        product.shortDescription.toLowerCase().includes(term) ||
        categoryLabel.includes(term) ||
        notes.includes(term)
      );
    });

    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list = [...list].sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [products, activeCategory, search, sort]);

  function selectCategory(id: CategoryId | "all") {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    if (id === "all") params.delete("category");
    else params.set("category", id);
    const query = params.toString();
    router.push(query ? `/shop?${query}` : "/shop", { scroll: false });
  }

  const activeLabel =
    activeCategory === "all"
      ? "All fragrances"
      : (categories.find((c) => c.id === activeCategory)?.label ??
        "All fragrances");

  const activeBlurb =
    activeCategory === "all"
      ? `${products.length} fragrances across ${categories.length} categories. Every price is in Naira.`
      : (categories.find((c) => c.id === activeCategory)?.blurb ?? "");

  return (
    <>
      {/* Page header */}
      <Section className="pt-10 pb-7 sm:pt-14">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-3 font-serif text-[2.1rem] leading-[1.05] text-ink sm:text-[2.8rem]">
          {activeLabel}
        </h1>
        <p className="mt-3 max-w-[52ch] text-[13px] leading-relaxed text-muted">
          {activeBlurb}
        </p>
      </Section>

      {/* Controls */}
      <Section className="sticky top-16 z-30 border-y border-line bg-ivory/95 py-3 backdrop-blur-sm sm:top-[72px]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category filters */}
          <div
            className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5"
            role="group"
            aria-label="Filter by category"
          >
            <FilterChip
              active={activeCategory === "all"}
              onClick={() => selectCategory("all")}
            >
              All ({products.length})
            </FilterChip>
            {categories.map((category) => {
              const count = products.filter(
                (p) => p.category === category.id,
              ).length;
              return (
                <FilterChip
                  key={category.id}
                  active={activeCategory === category.id}
                  onClick={() => selectCategory(category.id)}
                >
                  {category.label} ({count})
                </FilterChip>
              );
            })}
          </div>

          {/* Search + sort */}
          <div className="flex items-stretch gap-2">
            <div className="relative flex-1 lg:w-56">
              <label htmlFor="shop-search" className="sr-only">
                Search fragrances
              </label>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or note…"
                className="w-full border border-line bg-ivory py-2.5 pl-9 pr-3 text-[12px] text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="h-full appearance-none border border-line bg-ivory py-2.5 pl-3 pr-8 text-[12px] text-ink focus:border-ink focus:outline-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%236d6156' stroke-width='1.3'/%3E%3C/svg%3E\")",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                }}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </Section>

      {/* Results */}
      <Section className="py-8 lg:py-10">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
            {visible.length} {visible.length === 1 ? "fragrance" : "fragrances"}
            {search.trim() && ` matching “${search.trim()}”`}
          </p>
          {(search.trim() || activeCategory !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                selectCategory("all");
              }}
              className="text-[11px] uppercase tracking-[0.12em] text-gold-deep hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Announce result count changes for screen readers */}
        <p aria-live="polite" className="sr-only">
          {visible.length} products shown.
        </p>

        <ProductGrid products={visible} />
      </Section>
    </>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 whitespace-nowrap border px-3.5 py-2 text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
        active
          ? "border-ink bg-ink text-ivory"
          : "border-line bg-ivory text-ink-soft hover:border-ink/50"
      }`}
    >
      {children}
    </button>
  );
}
