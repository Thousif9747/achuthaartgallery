import type { Metadata } from "next";
import FavoritesPlanner from "@/components/FavoritesPlanner";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = { title: "Favorites & Showroom Visits" };

export default function FavoritesPage() {
  const catalog = getAllProducts().map(({ slug, name, material, dimensions, price, sizes, samplePrice }) => ({
    slug, name, material, dimensions, samplePrice,
    price: sizes?.length ? Math.min(...sizes.map((size) => size.price)) : price,
    sizes: sizes?.map((size) => size.label) ?? [],
  }));
  return (
    <div className="container-site max-w-4xl py-8 sm:py-12">
      <h1 className="mb-6 font-display text-3xl font-bold text-maroon sm:text-4xl">Your Favorites</h1>
      <FavoritesPlanner catalog={catalog} />
    </div>
  );
}
