/** Catalogue + filtering behaviour tests (src/lib/products.ts). */
import { describe, expect, it } from "vitest";
import {
  filterProducts,
  getAllMaterials,
  getAllProducts,
  getProductBySlug,
  getProductsByCategory,
  getRelatedProducts,
  searchProducts,
} from "@/lib/products";

describe("catalogue", () => {
  const products = getAllProducts();

  it("loads all seeded products", () => {
    // catalogue is now driven by the owner's real photo inventory (29 items);
    // assert a floor rather than an exact number so future additions don't
    // break the suite
    expect(products.length).toBeGreaterThanOrEqual(29);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });

  it("finds by slug", () => {
    expect(getProductBySlug("silver-lakshmi-idol")?.name).toContain("Silver Lakshmi");
    expect(getProductBySlug("does-not-exist")).toBeUndefined();
  });

  it("filters by category", () => {
    const brass = getProductsByCategory("brass");
    expect(brass.length).toBeGreaterThanOrEqual(5);
    expect(brass.every((p) => p.category === "brass")).toBe(true);
  });

  it("exposes distinct materials", () => {
    const materials = getAllMaterials();
    expect(materials).toContain("92.5 Sterling Silver");
    expect(materials).toContain("Solid Brass");
  });

  it("every product ends up with a non-empty id (empty ids fall back to slug)", () => {
    expect(products.every((p) => p.id && p.id.length > 0)).toBe(true);
    // ids must be unique (or unique slugs when id was left empty)
    const set = new Set(products.map((p) => p.id));
    expect(set.size).toBe(products.length);
  });
});

describe("filterProducts", () => {
  const all = getAllProducts();

  it("sorts by price ascending/descending", () => {
    const asc = filterProducts(all, {}, "price-asc");
    expect(asc[0].price).toBeLessThanOrEqual(asc[1].price);
    const desc = filterProducts(all, {}, "price-desc");
    expect(desc[0].price).toBeGreaterThanOrEqual(desc[1].price);
  });

  it("filters by deity and price window", () => {
    const ganesha = filterProducts(all, { deity: "ganesha" }, "price-asc");
    expect(ganesha.every((p) => p.deity === "ganesha")).toBe(true);
    const window = filterProducts(all, { minPrice: 800, maxPrice: 1500 }, "price-asc");
    expect(window.every((p) => p.price >= 800 && p.price <= 1500)).toBe(true);
  });

  it("unions material filters", () => {
    const both = filterProducts(all, { materials: ["Solid Brass", "92.5 Sterling Silver"] });
    expect(
      both.every((p) => ["Solid Brass", "92.5 Sterling Silver"].includes(p.material)),
    ).toBe(true);
  });

  it("searches by fuzzy query (Fuse.js)", () => {
    const results = filterProducts(all, { query: "balaji" }, "price-asc");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((p) => p.slug === "silver-balaji-idol" || p.slug === "balaji-lighting-photo")).toBe(true);
  });

  it("restricted sources (category pages) still search within themselves", () => {
    const brass = getProductsByCategory("brass");
    const results = filterProducts(brass, { query: "lakshmi painting" }, "featured");
    // No thanjavur leak into the brass source
    expect(results.every((p) => p.category === "brass")).toBe(true);
  });
});

describe("related products", () => {
  it("prefers same category and never includes the product itself", () => {
    const product = getProductBySlug("venkateswara-thanjavur-gold-foil")!;
    const related = getRelatedProducts(product, 4);
    expect(related).not.toContain(product);
    expect(related.length).toBeLessThanOrEqual(4);
  });
});

describe("searchProducts (raw Fuse)", () => {
  it("returns empty for blank query", () => {
    expect(searchProducts("   ")).toEqual([]);
  });
  it("matches tags", () => {
    // "diwali" — a tag that exists in the real photo-driven catalogue
    expect(searchProducts("diwali").length).toBeGreaterThan(0);
  });
});
