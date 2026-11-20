import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getAllProducts } from "@/lib/products";
import { siteConfig } from "@/config/site";

/** Static sitemap — generated at build time; /admin is intentionally excluded. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;

  const staticPages = [
    { path: "", priority: 1.0 },
    { path: "shop", priority: 0.9 },
    { path: "about", priority: 0.6 },
    { path: "contact", priority: 0.6 },
    { path: "custom-order", priority: 0.6 },
    { path: "shipping", priority: 0.3 },
    { path: "returns", priority: 0.3 },
    { path: "privacy", priority: 0.3 },
    { path: "terms", priority: 0.3 },
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${base}/${p.path}`.replace(/\/$/, ""),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p.priority,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${base}/category/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getAllProducts().map((p) => ({
      url: `${base}/product/${p.slug}`,
      lastModified: new Date(p.createdAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
