import type { CategoryMeta, DeityMeta } from "./types";

/** Category display metadata — used for navigation, cards, filters and SEO copy. */
export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "silver",
    name: "Silver Items",
    description: "92.5 sterling silver idols, photo frames and pooja articles.",
    image: "/products/cat-silver.jpg",
  },
  {
    slug: "german-silver",
    name: "German Silver",
    description: "Elegant german silver pooja thalis, diyas and gift sets.",
    image: "/products/cat-german-silver.jpg",
  },
  {
    slug: "brass",
    name: "Brass Items",
    description: "Traditional brass lamps, kalash pots and temple-grade idols.",
    image: "/products/cat-brass.jpg",
  },
  {
    slug: "thanjavur-painting",
    name: "Thanjavur Paintings",
    description: "Hand-made gold-foil Tanjore paintings with teak framing.",
    image: "/products/cat-thanjavur-painting.jpg",
  },
  {
    slug: "kerala-mural",
    name: "Kerala Mural Paintings",
    description: "Classic Kerala mural art on canvas and cloth.",
    image: "/products/cat-kerala-mural.jpg",
  },
  {
    slug: "pooja-idols",
    name: "Pooja Idols",
    description: "Marble-dust, fibre and panchaloha idols for your home temple.",
    image: "/products/cat-pooja-idols.jpg",
  },
  {
    slug: "gifts",
    name: "Gifts",
    description: "Ready-to-gift devotional gift sets for every festival.",
    image: "/products/cat-gifts.jpg",
  },
  {
    slug: "pooja-essentials",
    name: "Pooja Essentials",
    description: "Decorative shankhs, pooja bowls and devotional vessels.",
    image: "/products/cat-brass.jpg",
  },
  {
    slug: "devotional-frames",
    name: "Devotional Frames",
    description: "Framed devotional artwork and illuminated displays for home prayer spaces.",
    image: "/products/cat-thanjavur-painting.jpg",
  },
];

export const CATEGORY_MAP = new Map<string, CategoryMeta>(
  CATEGORIES.map((c) => [c.slug, c]),
);

export function categoryName(slug: string): string {
  return CATEGORY_MAP.get(slug)?.name ?? slug;
}

/** Shop-by-God entries. */
export const DEITIES: DeityMeta[] = [
  { slug: "lakshmi", name: "Goddess Lakshmi", symbol: "🪷" },
  { slug: "venkateswara", name: "Lord Venkateswara (Balaji)", symbol: "🙏" },
  { slug: "ganesha", name: "Lord Ganesha", symbol: "🐘" },
  { slug: "shiva", name: "Lord Shiva", symbol: "🔱" },
  { slug: "krishna", name: "Lord Krishna", symbol: "🪈" },
  { slug: "murugan", name: "Lord Murugan", symbol: "🦚" },
];

export const DEITY_MAP = new Map<string, DeityMeta>(DEITIES.map((d) => [d.slug, d]));

export function deityName(slug: string): string {
  const d = DEITY_MAP.get(slug);
  return d ? d.name : "Devotional";
}

/** Sort options for the shop page */
export const SORT_OPTIONS = [
  { value: "featured", label: "Featured first" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest first" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];
