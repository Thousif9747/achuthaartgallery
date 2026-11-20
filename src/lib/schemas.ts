/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ZOD SCHEMAS for src/data/products.json and src/data/settings.json.
 *  Used at runtime (defensive parsing) and in tests. The build script
 *  scripts/validate-data.mjs performs the same checks with more
 *  human-readable error output and fails `npm run build` on bad data.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { z } from "zod";

const CATEGORY_VALUES = [
  "silver",
  "german-silver",
  "brass",
  "thanjavur-painting",
  "kerala-mural",
  "pooja-idols",
  "pooja-essentials",
  "devotional-frames",
  "gifts",
] as const;

const DEITY_VALUES = [
  "lakshmi",
  "venkateswara",
  "ganesha",
  "shiva",
  "krishna",
  "murugan",
  "other",
] as const;

/** lowercase letters/numbers with single dashes, e.g. `brass-kuthu-vilakku` */
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const sizeOptionSchema = z.object({
  label: z.string().trim().min(1, "Size label is required (e.g. \"6 inch\")"),
  price: z.number().int("Size price must be a whole number").nonnegative("Size price cannot be negative"),
});

const imageCropSchema = z.tuple([z.number(), z.number(), z.number(), z.number()])
  .refine(([top, right, bottom, left]) => [top, right, bottom, left].every((value) => value >= 0)
    && top + bottom < 100 && left + right < 100, "Crop must leave part of the image visible");

export const productSchema = z.object({
  id: z.string().trim().default(""),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(SLUG_REGEX, "Slug must be lowercase letters/numbers with dashes (e.g. brass-ganesha-idol)"),
  name: z.string().trim().min(1, "Name is required"),
  category: z.enum(CATEGORY_VALUES),
  deity: z.enum(DEITY_VALUES).optional(),
  price: z.number().nonnegative("Price cannot be negative").int("Price must be a whole number"),
  mrp: z.number().nonnegative("MRP cannot be negative").int("MRP must be a whole number").optional(),
  samplePrice: z.boolean().optional(),
  material: z.string().trim().min(1, "Material is required"),
  sizes: z.array(sizeOptionSchema).optional(),
  dimensions: z.string().trim().optional(),
  weight: z.string().trim().optional(),
  images: z.array(z.string().trim().min(1, "Image path cannot be empty")).min(1, "At least one image is required"),
  imageCrop: imageCropSchema.optional(),
  imageCrops: z.array(imageCropSchema).optional(),
  shortDescription: z.string().trim().min(1, "shortDescription is required"),
  description: z.string().trim().min(1, "description is required"),
  tags: z.array(z.string().trim()),
  featured: z.boolean().optional(),
  bestSeller: z.boolean().optional(),
  inStock: z.boolean(),
  createdAt: z.string().trim().min(1, "createdAt is required (ISO date, e.g. 2026-11-01)"),
});

export const productsFileSchema = z.object({
  products: z.array(productSchema),
});

export const heroSlideSchema = z.object({
  image: z.string().trim().min(1, "Hero slide image is required"),
  heading: z.string().trim().min(1, "Hero slide heading is required"),
  subheading: z.string().trim().min(1, "Hero slide subheading is required"),
  link: z.string().trim().min(1, "Hero slide link is required"),
});

export const testimonialSchema = z.object({
  name: z.string().trim().min(1, "Testimonial name is required"),
  text: z.string().trim().min(1, "Testimonial text is required"),
});

export const settingsFileSchema = z.object({
  announcement: z.string().trim().min(1, "Announcement text is required"),
  heroSlides: z.array(heroSlideSchema).min(1, "At least one hero slide is required"),
  testimonials: z.array(testimonialSchema).min(1, "At least one testimonial is required (an empty list hides the section)"),
});

export type ParsedProduct = z.infer<typeof productSchema>;
export type ParsedSettings = z.infer<typeof settingsFileSchema>;
