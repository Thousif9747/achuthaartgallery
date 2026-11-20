import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import ShopClient from "@/components/ShopClient";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop — Silver Idols, Brass Items, Paintings & Pooja Items",
  description:
    "Browse every product at Achyutha Art Gallery, Kolar: hallmarked silver idols, brass lamps, Thanjavur gold-foil paintings, Kerala murals, LED god frames and gift sets.",
};

export default function ShopPage() {
  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="container-site pt-5 text-xs text-brown-light">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-maroon hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-maroon">
            Shop
          </li>
        </ol>
      </nav>

      <Suspense fallback={<ShopSkeleton />}>
        <ShopClient source={getAllProducts()} heading="Shop All Products" />
      </Suspense>
    </>
  );
}

function ShopSkeleton() {
  return (
    <div className="container-site grid gap-8 py-12 lg:grid-cols-[270px_1fr]">
      <div className="card h-[420px] animate-pulse bg-cream-dark/50" aria-hidden="true" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card aspect-square animate-pulse bg-cream-dark/50" />
        ))}
      </div>
    </div>
  );
}
