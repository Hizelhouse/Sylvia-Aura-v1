/**
 * SYLVIA AURA — PRODUCT CATALOGUE
 * ----------------------------------------------------------------------------
 * This is the single source of truth for the shop. Edit this file to change
 * products; no component code needs to change.
 *
 * To add a product:
 *   1. Drop an image into /public/products/ (3:4 portrait works best).
 *   2. Copy an existing entry below and change the values.
 *   3. Keep the `id` unique and URL-safe (lowercase, hyphens only).
 *
 * ⚠️  ALL PRODUCTS, PRICES AND FRAGRANCE NOTES BELOW ARE DEMONSTRATION DATA.
 *     They are not real offers. Replace them before showing this to customers.
 *     Do not add claims about authenticity, brand ownership or stock levels
 *     unless the business owner has verified them.
 */

export type CategoryId =
  | "womens-fragrances"
  | "mens-fragrances"
  | "unisex-fragrances"
  | "gift-sets";

export type Category = {
  id: CategoryId;
  label: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    id: "womens-fragrances",
    label: "Women's Fragrances",
    blurb: "Floral, powdery and softly spiced compositions.",
  },
  {
    id: "mens-fragrances",
    label: "Men's Fragrances",
    blurb: "Woody, smoky and aromatic structures.",
  },
  {
    id: "unisex-fragrances",
    label: "Unisex Fragrances",
    blurb: "Shared compositions that sit outside the labels.",
  },
  {
    id: "gift-sets",
    label: "Perfume Gift Sets",
    blurb: "Boxed selections for occasions and discovery.",
  },
];

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  /** Price in Naira for the smallest size in `sizes`. */
  price: number;
  /** Optional "was" price for display only. Leave undefined to hide. */
  compareAtPrice?: number;
  shortDescription: string;
  /** Longer copy shown on the product page. */
  description: string;
  /** Path relative to /public. 3:4 portrait. */
  image: string;
  /** Descriptive alt text — required for accessibility. */
  imageAlt: string;
  /** Selectable sizes. First entry is the default. */
  sizes: string[];
  notes?: { top: string[]; heart: string[]; base: string[] };
  /**
   * For gift sets: what is actually in the box. Gift sets have no single
   * fragrance profile, so they show contents instead of top/heart/base.
   * Each entry should match a product name in this file.
   */
  includes?: string[];
  /** Used for the "Best selling" and "Popularity" sort. Higher = more popular. */
  popularity: number;
  /** Marks a product in a seasonal/promotional collection. */
  collection?: "signature" | "evening" | "gifting" | "discovery";
  badge?: string;
};

export const products: Product[] = [
  {
    id: "veil-of-oud",
    name: "Veil of Oud",
    category: "unisex-fragrances",
    price: 48000,
    shortDescription:
      "A warm, resinous oud softened with rose — deep without being heavy.",
    description:
      "An oud built for people who find most oud fragrances too loud. The opening is bright and slightly bitter; the rose arrives softly behind it, and the base settles into resin and dry wood that stays close to the skin. Best worn in the evening, in the cooler months, or whenever you want to be remembered rather than noticed.",
    image: "/products/veil-of-oud.webp",
    imageAlt:
      "A rectangular glass perfume bottle of deep amber liquid with a brushed gold cap, beside dark oud wood and a dried rose petal on a cream backdrop.",
    sizes: ["30ml", "50ml", "100ml"],
    notes: {
      top: ["Saffron", "Bergamot"],
      heart: ["Damask rose", "Patchouli"],
      base: ["Oud", "Amber", "Cedar"],
    },
    popularity: 98,
    collection: "signature",
    badge: "Most loved",
  },
  {
    id: "ivory-bloom",
    name: "Ivory Bloom",
    category: "womens-fragrances",
    price: 32000,
    shortDescription:
      "Jasmine and white musk — clean, luminous and easy to wear every day.",
    description:
      "The fragrance equivalent of ironed cotton. Jasmine is the centre of it, but it is kept honest by a wash of white musk and a green edge that stops it turning sweet. It wears lightly, which makes it the one to reach for on a working day when you want to smell considered rather than perfumed.",
    image: "/products/ivory-bloom.webp",
    imageAlt:
      "A tall frosted-white glass perfume bottle with a slim gold collar, beside a white jasmine blossom on an ivory backdrop.",
    sizes: ["30ml", "50ml", "100ml"],
    notes: {
      top: ["Green mandarin", "Pear"],
      heart: ["Jasmine", "Orange blossom"],
      base: ["White musk", "Sandalwood"],
    },
    popularity: 94,
    collection: "signature",
    badge: "Best seller",
  },
  {
    id: "noir-ember",
    name: "Noir Ember",
    category: "mens-fragrances",
    price: 42000,
    shortDescription:
      "Smoked cedar and black pepper with a slow, dry warmth underneath.",
    description:
      "Dry rather than sweet. Black pepper opens sharply, cedar carries the middle, and a quiet ember-like base of vetiver and tonka keeps it going for hours. This is an evening fragrance that behaves itself in an office — it sits close, and people notice it when they lean in, not when you walk past.",
    image: "/products/noir-ember.webp",
    imageAlt:
      "A squared smoked-black glass perfume bottle with a bronze cap, beside dark volcanic stone on a cream backdrop.",
    sizes: ["50ml", "100ml"],
    notes: {
      top: ["Black pepper", "Cardamom"],
      heart: ["Cedar", "Cypress"],
      base: ["Vetiver", "Tonka bean", "Amber"],
    },
    popularity: 91,
    collection: "evening",
  },
  {
    id: "gift-trio",
    name: "The Signature Trio",
    category: "gift-sets",
    price: 78000,
    compareAtPrice: 88000,
    shortDescription:
      "Three of the most-loved scents in 15ml travel sizes, boxed.",
    description:
      "Ivory Bloom, Veil of Oud and Amber Solstice in 15ml bottles, presented in a rigid ivory box with a suede-lined insert. It is the simplest way to give fragrance to someone whose taste you are not completely sure of, because there are three attempts in the box. The box is reusable, which most gift packaging is not.",
    image: "/products/gift-trio.webp",
    imageAlt:
      "Three small unlabelled perfume bottles in clear, frosted and amber glass presented inside an open ivory gift box.",
    sizes: ["3 × 15ml"],
    includes: ["Ivory Bloom", "Veil of Oud", "Amber Solstice"],
    popularity: 88,
    collection: "gifting",
    badge: "Save 11%",
  },
  {
    id: "amber-solstice",
    name: "Amber Solstice",
    category: "unisex-fragrances",
    price: 38000,
    shortDescription:
      "Honeyed amber and vanilla with a resinous, sun-warmed finish.",
    description:
      "Sweetness handled carefully. Honey and a soft vanilla sit on top of labdanum and benzoin, which give it the warmth of resin rather than the sugar of dessert. It is the fragrance most often described as comforting, and it is the one people ask about when you hug them.",
    image: "/products/amber-solstice.webp",
    imageAlt:
      "A square-shouldered amber glass perfume bottle with a wide champagne-gold cap, beside raw amber resin and a vanilla pod.",
    sizes: ["30ml", "50ml", "100ml"],
    notes: {
      top: ["Honey", "Bitter orange"],
      heart: ["Labdanum", "Benzoin"],
      base: ["Vanilla", "Amber", "Tonka"],
    },
    popularity: 86,
    collection: "signature",
  },
  {
    id: "rose-muse",
    name: "Rose Muse",
    category: "womens-fragrances",
    price: 35000,
    shortDescription:
      "A modern rose — dewy and green at first, powder-soft as it dries.",
    description:
      "Rose, without the dressing table. The start is almost wet, with a green stem quality and a little lychee; the drydown turns quiet and powdery. Wear it when you want something romantic that will not compete with you for the rest of the evening.",
    image: "/products/rose-muse.webp",
    imageAlt:
      "A rounded frosted glass perfume bottle of pale blush liquid with a slim gold cap, beside two pale pink rosebuds.",
    sizes: ["30ml", "50ml"],
    notes: {
      top: ["Lychee", "Green leaves"],
      heart: ["Rose", "Peony"],
      base: ["Musk", "Cashmere wood"],
    },
    popularity: 84,
  },
  {
    id: "neroli-lumiere",
    name: "Neroli Lumière",
    category: "unisex-fragrances",
    price: 30000,
    shortDescription:
      "Neroli and citrus over a clean musk — the brightest thing in the collection.",
    description:
      "The one for hot afternoons. Neroli and petitgrain give it a slightly bitter, soap-clean edge, and a thread of white musk keeps it from smelling like a citrus drink. It is light enough to reapply without becoming too much, and it works on almost anyone.",
    image: "/products/neroli-lumiere.webp",
    imageAlt:
      "A tall slim clear glass perfume bottle of pale gold liquid with a fine collar, beside an orange-blossom sprig.",
    sizes: ["50ml", "100ml"],
    notes: {
      top: ["Bergamot", "Petitgrain"],
      heart: ["Neroli", "Orange blossom"],
      base: ["White musk", "Cedar"],
    },
    popularity: 82,
    collection: "discovery",
  },
  {
    id: "velvet-tonka",
    name: "Velvet Tonka",
    category: "womens-fragrances",
    price: 40000,
    shortDescription:
      "Almond, fig and tonka — sweet, dark and distinctly grown-up.",
    description:
      "Not a young fragrance. Fig and almond give it a soft, jammy richness, and tonka and benzoin hold it down so it never becomes cloying. It is the one to put on before a dinner that will run late, and it lasts through a long evening without a second application.",
    image: "/products/velvet-tonka.webp",
    imageAlt:
      "A faceted octagonal glass perfume bottle of deep plum liquid with a bronze cap, beside a dried fig half and a tonka bean.",
    sizes: ["30ml", "50ml", "100ml"],
    notes: {
      top: ["Fig", "Almond"],
      heart: ["Heliotrope", "Iris"],
      base: ["Tonka bean", "Benzoin", "Patchouli"],
    },
    popularity: 80,
    collection: "evening",
  },
  {
    id: "vetiver-smoke",
    name: "Vetiver Smoke",
    category: "mens-fragrances",
    price: 36000,
    shortDescription:
      "Green vetiver with a charred, mineral edge. Dry and quiet.",
    description:
      "Vetiver, the root itself rather than a softened version of it. There is smoke here but no sweetness — it reads as clean, slightly bitter and a little austere. If you like fragrances that smell like a place rather than a product, this is the clearest example in the collection.",
    image: "/products/vetiver-smoke.webp",
    imageAlt:
      "A cylindrical dark olive-green glass perfume bottle with a matte gunmetal cap, beside dried vetiver root and charred wood.",
    sizes: ["50ml", "100ml"],
    notes: {
      top: ["Grapefruit", "Green cardamom"],
      heart: ["Vetiver", "Violet leaf"],
      base: ["Cedar smoke", "Musk"],
    },
    popularity: 76,
    collection: "discovery",
  },
  {
    id: "cedar-noir",
    name: "Cedar Noir",
    category: "mens-fragrances",
    price: 45000,
    shortDescription:
      "Sharp peppery cedar and dark woods, built for cool evenings.",
    description:
      "The most formal fragrance in the collection. Pepper and a dry cedar open on a dark, woody base that stays close to the skin and lasts well into the night. It is not loud and it is not sweet, which makes it the safest black-tie choice here.",
    image: "/products/cedar-noir.webp",
    imageAlt:
      "A wide rectangular smoked-glass perfume bottle of deep brown liquid with a chunky bronze cap, beside cedar bark and peppercorns.",
    sizes: ["50ml", "100ml"],
    notes: {
      top: ["Black pepper", "Nutmeg"],
      heart: ["Cedar", "Guaiac wood"],
      base: ["Leather", "Amber", "Vetiver"],
    },
    popularity: 74,
    collection: "evening",
  },
  {
    id: "oud-elixir-duo",
    name: "Oud Elixir Duo",
    category: "gift-sets",
    price: 86000,
    compareAtPrice: 96000,
    shortDescription:
      "Two 50ml bottles — one amber, one gold — in a ribboned gift presentation.",
    description:
      "Veil of Oud and Amber Solstice together, in matching 50ml bottles, presented on a deep brown velvet ribbon. It is the option for a significant occasion: a wedding, an anniversary, or a gift where the box matters as much as the contents.",
    image: "/products/oud-elixir-duo.webp",
    imageAlt:
      "Two matching glass perfume bottles of amber and pale gold liquid standing side by side with a dark velvet ribbon.",
    sizes: ["2 × 50ml"],
    includes: ["Veil of Oud", "Amber Solstice"],
    popularity: 68,
    collection: "gifting",
    badge: "Save 10%",
  },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                     */
/* -------------------------------------------------------------------------- */

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategoryId): Product[] {
  return products.filter((p) => p.category === category);
}

export function getCategoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function getCollectionProducts(
  collection: NonNullable<Product["collection"]>,
): Product[] {
  return products.filter((p) => p.collection === collection);
}

/** Fallback image used when a product image fails to load. */
export const FALLBACK_IMAGE = "/products/fallback.webp";
