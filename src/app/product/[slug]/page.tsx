import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import FavoriteButton from "@/components/FavoriteButton";
import ProductPurchase from "@/components/ProductPurchase";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { categoryName, deityName, DEITY_MAP } from "@/lib/categories";
import { getAllProducts, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { siteConfig } from "@/config/site";
import { discountPercent } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

/** Pre-render every product page at build time; unknown slugs render the not-found page. */
export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      title: `${product.name} — ${siteConfig.name}`,
      description: product.shortDescription,
      images: product.images.slice(0, 1),
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const discount = discountPercent(product);
  const inCategory = categoryName(product.category);
  const deity = product.deity && product.deity !== "other" ? DEITY_MAP.get(product.deity) : undefined;

  /* JSON-LD Product schema (SEO) */
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) => `${siteConfig.siteUrl}${img}`),
    description: product.shortDescription,
    material: product.material,
    brand: { "@type": "Brand", name: siteConfig.name },
    sku: product.id || product.slug,
    category: inCategory,
    offers: product.samplePrice ? undefined : {
      "@type": "Offer",
      url: `${siteConfig.siteUrl}/product/${product.slug}`,
      priceCurrency: "INR",
      price: (product.sizes?.length ? Math.min(...product.sizes.map((s) => s.price)) : product.price).toString(),
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
        telephone: siteConfig.phone.tel,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.state,
          postalCode: siteConfig.address.postcode,
          addressCountry: siteConfig.address.country,
        },
      },
    },
  };

  return (
    <>
      <JsonLd data={productJsonLd} />

      <div className="container-site py-6 sm:py-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-brown-light">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-maroon hover:underline">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/category/${product.category}`} className="hover:text-maroon hover:underline">
                {inCategory}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-maroon">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery product={product} />

          {/* Info + purchase */}
          <div>
            {deity && (
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                {deity.symbol} {deityName(product.deity!)}
              </p>
            )}
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-display text-3xl font-bold leading-tight text-maroon sm:text-4xl">{product.name}</h1>
              <FavoriteButton slug={product.slug} name={product.name} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-brown sm:text-base">{product.shortDescription}</p>

            <div className="mt-6">
              <ProductPurchase product={product} />
            </div>

            {/* Specifications */}
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 rounded-2xl border border-gold-deep/20 bg-white p-5 text-sm shadow-card">
              <dt className="text-brown-light">Material</dt>
              <dd className="font-medium text-brown">{product.material}</dd>
              {product.dimensions && (
                <>
                  <dt className="text-brown-light">Dimensions</dt>
                  <dd className="font-medium text-brown">{product.dimensions}</dd>
                </>
              )}
              {product.weight && (
                <>
                  <dt className="text-brown-light">Weight</dt>
                  <dd className="font-medium text-brown">{product.weight}</dd>
                </>
              )}
              {product.sizes?.length ? (
                <>
                  <dt className="text-brown-light">Availability</dt>
                  <dd className="font-medium text-brown">
                    {product.inStock ? "In stock" : "Out of stock"}
                    {discount > 0 && ` · ${discount}% off MRP`}
                  </dd>
                </>
              ) : null}
            </dl>

            {/* Description */}
            <div className="mt-8">
              <h2 className="font-display text-xl font-bold text-maroon">About this piece</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-brown">{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Search tags">
                {product.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-gold-deep/30 bg-cream-dark/60 px-3 py-1 text-xs text-brown"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16">
            <h2 id="related-heading" className="font-display mb-6 text-2xl font-bold text-maroon">
              You may also like
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
