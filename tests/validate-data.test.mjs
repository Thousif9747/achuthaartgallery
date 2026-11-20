/**
 * Tests for scripts/validate-data.mjs — the gate that fails `npm run build`
 * on bad catalogue data. Uses the exported pure validators.
 */
import { describe, expect, it } from "vitest";
import { runValidation, validateProduct, validateSettings } from "../scripts/validate-data.mjs";

function validProduct() {
  return {
    id: "T99",
    slug: "brass-ganesha-idol",
    name: "Brass Ganesha Idol",
    category: "brass",
    deity: "ganesha",
    price: 1200,
    material: "Solid Brass",
    images: ["/products/brass-ganesha-idol-1.svg"],
    shortDescription: "A cute Ganesha.",
    description: "A solid brass Ganesha idol.",
    tags: ["ganesha"],
    inStock: true,
    createdAt: "2026-11-01",
  };
}

describe("validateProduct", () => {
  it("accepts a valid product", () => {
    const errors = validateProduct(validProduct(), 0);
    expect(errors).toEqual([]);
  });

  it("flags duplicate slugs and ids", () => {
    const seenSlugs = new Set(["brass-ganesha-idol"]);
    const seenIds = new Set(["T99"]);
    const errors = validateProduct(validProduct(), 1, seenSlugs, seenIds);
    expect(errors.some((e) => e.includes("duplicate slug"))).toBe(true);
    expect(errors.some((e) => e.includes('duplicate id "T99"'))).toBe(true);
  });

  it("flags invalid slug formats", () => {
    for (const bad of ["Brass Ganesha", "Brass_Ganesha", "BRASS", "brass--ganesha", "brassगanesha"]) {
      const errors = validateProduct({ ...validProduct(), slug: bad }, 0);
      expect(errors.some((e) => e.includes("invalid slug")), `slug: ${bad}`).toBe(true);
    }
  });

  it("flags missing or negative price", () => {
    expect(validateProduct({ ...validProduct(), price: undefined }, 0).some((e) => e.includes("missing price"))).toBe(true);
    expect(validateProduct({ ...validProduct(), price: -10 }, 0).some((e) => e.includes("negative"))).toBe(true);
    expect(validateProduct({ ...validProduct(), price: "12900" }, 0).some((e) => e.includes("must be a number"))).toBe(true);
  });

  it("flags unknown category and deity", () => {
    expect(
      validateProduct({ ...validProduct(), category: "wooden" }, 0).some((e) => e.includes('unknown category "wooden"')),
    ).toBe(true);
    expect(validateProduct({ ...validProduct(), deity: "venkatadri" }, 0).some((e) => e.includes("unknown deity"))).toBe(true);
  });

  it("flags an empty images array", () => {
    expect(validateProduct({ ...validProduct(), images: [] }, 0).some((e) => e.includes("empty images array"))).toBe(true);
  });

  it("flags other required fields", () => {
    const errors = validateProduct({ ...validProduct(), name: "", material: null, inStock: undefined, createdAt: "" }, 0);
    expect(errors.some((e) => e.includes("missing name"))).toBe(true);
    expect(errors.some((e) => e.includes("missing material"))).toBe(true);
    expect(errors.some((e) => e.includes("inStock must be true or false"))).toBe(true);
    expect(errors.some((e) => e.includes("missing createdAt"))).toBe(true);
  });

  it("flags bad sizes", () => {
    expect(
      validateProduct({ ...validProduct(), sizes: [{ label: "", price: 100 }] }, 0).some((e) => e.includes("each size needs")),
    ).toBe(true);
    expect(
      validateProduct({ ...validProduct(), sizes: [{ label: "6 inch", price: -5 }] }, 0).some((e) => e.includes("each size needs")),
    ).toBe(true);
  });
});

describe("validateSettings", () => {
  it("accepts good settings", () => {
    expect(
      validateSettings({
        announcement: "Free consultation on WhatsApp",
        heroSlides: [{ image: "/products/hero-1.svg", heading: "Hi", subheading: "Sub", link: "/shop" }],
        testimonials: [{ name: "A", text: "Great" }],
      }),
    ).toEqual([]);
  });
  it("flags missing pieces", () => {
    const errors = validateSettings({ announcement: "", heroSlides: [], testimonials: [] });
    expect(errors.some((e) => e.includes("announcement"))).toBe(true);
    expect(errors.some((e) => e.includes("heroSlides"))).toBe(true);
    expect(errors.some((e) => e.includes("testimonials"))).toBe(false); // empty list is allowed by script
  });
});

describe("runValidation — the real repo data files", () => {
  it("passes for the shipped data", () => {
    let ok = true;
    const result = runValidation({ log: { log: () => {}, error: () => {} } });
    ok = result;
    expect(ok).toBe(true);
  });
});
