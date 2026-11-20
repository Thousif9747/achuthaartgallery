"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/types";

/**
 * Horizontal product carousel with scroll-snap and arrow buttons
 * (used for Best Sellers / Featured on the home page).
 */
export default function ProductCarousel({ products }: { products: Product[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  function scroll(dir: -1 | 1) {
    trackRef.current?.scrollBy({ left: dir * (trackRef.current.clientWidth * 0.8), behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={update}
        className="scrollbar-hide -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2"
      >
        {products.map((p) => (
          <div key={p.slug} className="w-[220px] shrink-0 snap-start sm:w-[240px] lg:w-[256px]">
            <ProductCard product={p} />
          </div>
        ))}
        {products.length === 0 && (
          <p className="py-8 text-sm text-brown-light">No products to show yet.</p>
        )}
      </div>

      <button
        type="button"
        aria-label="Scroll products backward"
        onClick={() => scroll(-1)}
        disabled={!canLeft}
        className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-gold-deep/30 bg-white p-2.5 text-maroon shadow-card transition hover:bg-cream-dark disabled:opacity-30 lg:block"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Scroll products forward"
        onClick={() => scroll(1)}
        disabled={!canRight}
        className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-gold-deep/30 bg-white p-2.5 text-maroon shadow-card transition hover:bg-cream-dark disabled:opacity-30 lg:block"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

/** Small "View all" pill shown next to section headings. */
export function ViewAllLink({ href, label = "View all" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="shrink-0 rounded-full border border-maroon/25 px-4 py-2 text-xs font-semibold text-maroon transition-colors hover:bg-cream-dark"
    >
      {label}
    </Link>
  );
}
