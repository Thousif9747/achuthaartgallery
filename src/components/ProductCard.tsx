"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { discountPercent, formatPrice, productImageStyle } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import FavoriteButton from "./FavoriteButton";

/**
 * Reusable product card — links to the product page, shows price/MRP/discount,
 * stock state, and a quick-add button when the product has no size variants
 * (with sizes we let the customer choose on the product page).
 */
export default function ProductCard({
  product,
  priority = false,
  showProductLink = false,
}: {
  product: Product;
  priority?: boolean;
  showProductLink?: boolean;
}) {
  const discount = discountPercent(product);
  const add = useCartStore((s) => s.add);
  const canQuickAdd = product.inStock && !product.samplePrice && !product.sizes?.length;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="card group relative flex h-full flex-col overflow-hidden border border-transparent transition-shadow hover:shadow-card-hover"
    >
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-cream-dark"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={product.images[0]}
          alt=""
          fill
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          priority={priority}
          style={productImageStyle(product)}
          className={`object-contain px-2 pb-2 sm:px-3 sm:pb-3 ${
            product.bestSeller || !product.inStock || discount > 0 ? "pt-9" : "pt-2 sm:pt-3"
          }`}
        />
        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1.5">
          {product.bestSeller && (
            <span className="rounded-full bg-maroon px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gold-light">
              Best Seller
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-full bg-brown px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-cream">
              Out of Stock
            </span>
          )}
        </div>
        {discount > 0 && (
          <span className="absolute right-2 top-2 rounded-full bg-gold px-2 py-1 text-[10px] font-bold text-maroon">
            {discount}% off
          </span>
        )}
        {!product.inStock && <span className="absolute inset-0 bg-white/55" aria-hidden="true" />}
      </Link>

      {/* Info */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="mb-1 flex items-center justify-between gap-1">
          <p className="text-[11px] uppercase tracking-wider text-brown-light">{product.material}</p>
          <FavoriteButton slug={product.slug} name={product.name} />
        </div>
        <h3 className="mb-2 text-sm font-semibold leading-snug text-maroon sm:font-display sm:text-base">
          {showProductLink ? product.name : (
            <Link href={`/product/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          )}
        </h3>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-maroon sm:text-lg">
              {product.samplePrice && <span className="block text-xs font-medium">Sample price</span>}
              {formatPrice(product.sizes?.length ? Math.min(...product.sizes.map((s) => s.price)) : product.price)}
            </span>
            {product.mrp && product.mrp > product.price && (
              <span className="text-xs text-brown-light line-through">{formatPrice(product.mrp)}</span>
            )}
          </div>
          {product.sizes?.length ? (
            <p className="mt-1 text-[11px] text-brown-light">{product.sizes.length} sizes available</p>
          ) : (
            <span className="sr-only">
              {product.inStock ? "In stock" : "Currently out of stock"}
            </span>
          )}
        </div>
        {showProductLink && (
          <Link
            href={`/product/${product.slug}`}
            aria-label={`View ${product.name}`}
            className="mt-4 inline-flex min-h-11 items-center self-start border-t border-maroon/15 text-sm font-semibold text-maroon underline underline-offset-4"
          >
            View Product
          </Link>
        )}
      </div>

      {/* Quick add */}
      {canQuickAdd && !showProductLink && (
        <button
          type="button"
          onClick={() => add(product)}
          aria-label={`Add ${product.name} to cart`}
          className="absolute bottom-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-gold-light shadow-card transition-transform hover:scale-110 sm:bottom-4 sm:right-4"
        >
          <Plus className="h-5 w-5" />
        </button>
      )}
    </motion.article>
  );
}
