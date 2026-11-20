import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** robots.txt — disallow /admin (Decap CMS) and cart/checkout noise. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/cart", "/checkout"],
      },
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
