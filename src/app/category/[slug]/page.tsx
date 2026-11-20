import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";
import JsonLd from "@/components/JsonLd";
import { CATEGORIES, CATEGORY_MAP } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

/** Statically generate one page per category. */
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORY_MAP.get(slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Buy Online in Kolar`,
    description: `${cat.description} Order on WhatsApp from Achyutha Art Gallery, Kolar — delivered across India.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORY_MAP.get(slug);
  if (!cat) notFound();

  const products = getProductsByCategory(slug);

  // JSON-LD: ItemList of products in this category
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${cat.name} — ${siteConfig.name}`,
    itemListElement: products.slice(0, 20).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.siteUrl}/product/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <JsonLd data={itemListJsonLd} />

      {/* Category banner */}
      <div className="border-b border-gold-deep/20 bg-gradient-to-r from-cream-dark via-cream to-cream-dark">
        <nav aria-label="Breadcrumb" className="container-site pt-5 text-xs text-brown-light">
          <ol className="flex items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-maroon hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="hover:text-maroon hover:underline">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-maroon">
              {cat.name}
            </li>
          </ol>
        </nav>
        <div className="container-site py-8">
          <h1 className="font-display text-3xl font-bold text-maroon sm:text-4xl">{cat.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-brown-light sm:text-base">{cat.description}</p>
        </div>
      </div>

      <Suspense fallback={<div className="container-site py-16 text-center text-brown-light">Loading products…</div>}>
        <ShopClient source={products} fixedCategory={slug} heading={cat.name} />
      </Suspense>
    </>
  );
}
