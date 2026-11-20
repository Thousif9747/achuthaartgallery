"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import type { Product } from "@/lib/types";
import { discountPercent, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { siteConfig } from "@/config/site";
import { productEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

/**
 * Product purchase panel: size selector, quantity stepper,
 * Add to Cart / Buy Now / WhatsApp enquiry.
 * Out-of-stock products can never be added — enquiry still possible.
 */
export default function ProductPurchase({ product }: { product: Product }) {
  const sizes = product.sizes ?? [];
  const [selectedSize, setSelectedSize] = useState<string | null>(sizes[0]?.label ?? null);
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);
  const router = useRouter();

  const activePrice = sizes.length
    ? sizes.find((s) => s.label === selectedSize)?.price ?? product.price
    : product.price;
  const mrpActive = product.mrp && product.mrp > product.price ? product.mrp : undefined;
  const discount = discountPercent({ price: activePrice, mrp: product.mrp });
  const enquiryUrl = `${siteConfig.siteUrl}/product/${product.slug}`;

  if (product.samplePrice) {
    return (
      <div className="space-y-3">
        <p className="font-display text-3xl font-bold text-maroon">{formatPrice(product.price)}</p>
        <p className="text-sm text-brown">Sample price. Confirm the final price and availability with the gallery.</p>
        <a href={whatsappLink(productEnquiryMessage(product.name, enquiryUrl))} target="_blank" rel="noopener noreferrer" className="btn-green inline-flex">
          <WhatsAppIcon className="size-5" /> Confirm price on WhatsApp
        </a>
      </div>
    );
  }

  function handleAdd(buyNow = false) {
    if (!product.inStock) return;
    add(product, selectedSize, qty);
    if (buyNow) router.push("/checkout");
  }

  return (
    <div className="space-y-5">
      {/* Price block */}
      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl font-bold text-maroon">{formatPrice(activePrice)}</span>
        {mrpActive && <span className="text-base text-brown-light line-through">{formatPrice(mrpActive)}</span>}
        {discount > 0 && (
          <span className="rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-maroon">{discount}% off</span>
        )}
      </div>

      {/* Size selector */}
      {sizes.length > 0 && (
        <div>
          <p className="label !mb-2 text-sm font-semibold" id="size-label">
            Select size
          </p>
          <div role="radiogroup" aria-labelledby="size-label" className="flex flex-wrap gap-2.5">
            {sizes.map((s) => (
              <button
                key={s.label}
                type="button"
                role="radio"
                aria-checked={s.label === selectedSize}
                onClick={() => setSelectedSize(s.label)}
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  s.label === selectedSize
                    ? "border-maroon bg-maroon text-gold-light"
                    : "border-brown/20 bg-white text-brown hover:border-maroon"
                }`}
              >
                {s.label}
                <span className="ml-2 text-xs opacity-80">{formatPrice(s.price)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-brown" id="qty-label">Quantity</span>
        <div className="inline-flex items-center rounded-full border border-brown/20 bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            className="p-2 pl-3 text-maroon disabled:opacity-30"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span aria-live="polite" aria-labelledby="qty-label" className="min-w-8 text-center font-semibold">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            disabled={qty >= 10}
            className="p-2 pr-3 text-maroon disabled:opacity-30"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Actions */}
      {product.inStock ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => handleAdd(false)} className="btn-gold w-full">
            Add to Cart
          </button>
          <button type="button" onClick={() => handleAdd(true)} className="btn bg-gold-gradient w-full text-maroon-dark hover:brightness-105">
            Buy Now
          </button>
        </div>
      ) : (
        <p className="rounded-xl bg-cream-dark px-4 py-3 text-sm text-brown">
          This item is currently out of stock. Ask us about the next batch on WhatsApp.
        </p>
      )}

      {/* WhatsApp enquiry (always available) */}
      <a
        href={whatsappLink(productEnquiryMessage(product.name, enquiryUrl))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-green w-full"
      >
        <WhatsAppIcon className="h-5 w-5" />
        {product.inStock ? "Enquire on WhatsApp" : "Ask when back in stock"}
      </a>

      <p className="text-center text-xs text-brown-light">
        Orders are confirmed personally on WhatsApp — pay after you see photos and delivery details.
      </p>
    </div>
  );
}
