/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PRODUCT CATALOGUE (client + server safe)
 *  products.json is imported directly, so the whole catalogue is bundled
 *  at build time — perfect for a fully static site.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import productsFile from "@/data/products.json";
import settingsFile from "@/data/settings.json";
import Fuse from "fuse.js";
import { byNewest } from "./utils";
import type { Product, SiteSettings } from "./types";
import type { SortValue } from "./categories";

const rawProducts = (productsFile as { products: Product[] }).products;

/** Defensive normalisation: `id` may legitimately be empty (Decap CMS leave-blank); fallback to slug. */
const PRODUCTS: Product[] = rawProducts.map((p) => ({
  ...p,
  // CMS writes "" when the owner picks "not a specific god" — treat as missing.
  deity: p.deity || undefined,
  id: p.id.trim() || p.slug,
}));

export const SETTINGS: SiteSettings = settingsFile as SiteSettings;

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getInStockProducts(): Product[] {
  return PRODUCTS.filter((p) => p.inStock);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.featured && p.inStock).slice(0, limit);
}

export function getBestSellers(limit = 8): Product[] {
  return PRODUCTS.filter((p) => p.bestSeller && p.inStock).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const pool = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.inStock && (p.category === product.category || p.deity === product.deity),
  );
  const sameCategory = pool.filter((p) => p.category === product.category);
  const others = pool.filter((p) => p.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

/** Distinct material names present in the catalogue (for filter checkboxes). */
export function getAllMaterials(): string[] {
  return Array.from(new Set(PRODUCTS.map((p) => p.material))).sort((a, b) => a.localeCompare(b));
}

/* ── Search (Fuse.js, client-side) ────────────────────────────────────────── */

export const fuseOptions = {
  keys: ["name", "tags", "shortDescription", "material", "deity", "category"],
  ignoreLocation: true,
  threshold: 0.4,
};

/** lazily built Fuse index (module singleton). */
let fuse: Fuse<Product> | null = null;
function getFuse(): Fuse<Product> {
  if (!fuse) fuse = new Fuse(PRODUCTS, fuseOptions);
  return fuse;
}

export function searchProducts(query: string): Product[] {
  const q = query.trim();
  if (!q) return [];
  return getFuse()
    .search(q)
    .map((r) => r.item);
}

/* ── Shop filtering (URL-query driven) ────────────────────────────────────── */

export type ShopFilters = {
  category?: string;
  deity?: string;
  materials?: string[];
  minPrice?: number;
  maxPrice?: number;
  query?: string;
};

/**
 * Pure filter + sort implementation. Runs client-side on /shop and
 * /category/[slug] so the same logic powers both pages.
 */
export function filterProducts(
  source: Product[],
  filters: ShopFilters,
  sort: SortValue = "featured",
): Product[] {
  let out = source.filter((p) => {
    if (filters.category && p.category !== filters.category) return false;
    if (filters.deity && p.deity !== filters.deity) return false;
    if (filters.materials && filters.materials.length > 0 && !filters.materials.includes(p.material)) return false;
    if (filters.minPrice !== undefined && p.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && p.price > filters.maxPrice) return false;
    return true;
  });

  const q = filters.query?.trim();
  if (q) {
    // Fuse search, restricted to the incoming set (e.g. one category page).
    const allowed = new Set(source.map((p) => p.slug));
    out = searchProducts(q).filter((p) => allowed.has(p.slug));
  }

  switch (sort) {
    case "price-asc":
      out = [...out].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out = [...out].sort((a, b) => b.price - a.price);
      break;
    case "newest":
      out = [...out].sort(byNewest);
      break;
    default:
      out = [...out].sort((a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false));
  }
  return out;
}
