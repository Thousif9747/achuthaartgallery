import type { CSSProperties } from "react";
import type { Product } from "./types";
import { formatINR } from "./whatsapp";

export { formatINR as formatPrice };

export function productImageStyle(product: Pick<Product, "imageCrop" | "imageCrops">, index = 0): CSSProperties | undefined {
  const crop = product.imageCrops?.[index] ?? (index === 0 ? product.imageCrop : undefined);
  if (!crop) return;
  return { objectViewBox: `inset(${crop.map((value) => `${value}%`).join(" ")})` } as CSSProperties;
}

/** Discount percentage vs MRP, rounded; 0 when no MRP given. */
export function discountPercent(product: { price: number; mrp?: number }): number {
  if (!product.mrp || product.mrp <= product.price) return 0;
  return Math.round(((product.mrp - product.price) / product.mrp) * 100);
}

/** yyyy-mm-dd compare is enough for sorting ISO date strings. */
export function byNewest(a: Product, b: Product): number {
  return a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0;
}

/** Class-names helper (tiny clsx). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
