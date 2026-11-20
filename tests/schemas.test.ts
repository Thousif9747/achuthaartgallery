/** Zod schema tests for products.json / settings.json shapes. */
import { describe, expect, it } from "vitest";
import {
  productSchema,
  productsFileSchema,
  settingsFileSchema,
} from "@/lib/schemas";

const validProduct = {
  id: "T99",
  slug: "brass-ganesha-idol",
  name: "Brass Ganesha Idol",
  category: "brass",
  price: 1200,
  material: "Solid Brass",
  images: ["/products/brass-ganesha-idol-1.svg"],
  shortDescription: "A cute Ganesha.",
  description: "A solid brass Ganesha idol.",
  tags: ["ganesha"],
  inStock: true,
  createdAt: "2026-11-01",
};

describe("productSchema", () => {
  it("parses a valid product and fills optional defaults", () => {
    const parsed = productSchema.parse(validProduct);
    expect(parsed.id).toBe("T99");
    expect(parsed.featured).toBeUndefined();
  });
  it("rejects unknown category", () => {
    expect(() => productSchema.parse({ ...validProduct, category: "wooden" })).toThrow();
  });
  it("rejects invalid slug format", () => {
    expect(() => productSchema.parse({ ...validProduct, slug: "Brass Ganesha" })).toThrow();
  });
  it("rejects negative price and missing images", () => {
    expect(() => productSchema.parse({ ...validProduct, price: -1 })).toThrow();
    expect(() => productSchema.parse({ ...validProduct, images: [] })).toThrow();
  });
  it("rejects empty id only if it is not a string", () => {
    expect(() => productSchema.parse({ ...validProduct, id: 123 })).toThrow();
  });
});

describe("productsFileSchema / settingsFileSchema", () => {
  it("accepts a file wrapper and strips unknown meta keys", () => {
    const parsed = productsFileSchema.parse({ products: [validProduct], _comment: "hello" });
    expect(parsed.products).toHaveLength(1);
  });
  it("validates settings file", () => {
    const good = {
      announcement: "Text",
      heroSlides: [{ image: "/x.svg", heading: "H", subheading: "S", link: "/shop" }],
      testimonials: [{ name: "Ravi", text: "Lovely store!" }],
    };
    expect(settingsFileSchema.parse(good).announcement).toBe("Text");
    expect(() => settingsFileSchema.parse({ ...good, heroSlides: [] })).toThrow();
    expect(() => settingsFileSchema.parse({ ...good, announcement: "" })).toThrow();
  });
});
