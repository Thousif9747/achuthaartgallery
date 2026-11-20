"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/store/favorites";

export default function FavoriteButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const saved = useFavorites((state) => state.slugs.includes(slug));
  const toggle = useFavorites((state) => state.toggle);
  return (
    <button
      type="button"
      aria-label={`Save ${name} to favorites`}
      aria-pressed={saved}
      onClick={() => toggle(slug)}
      className={`grid size-11 shrink-0 place-items-center rounded-full border border-gold-deep/30 bg-cream text-maroon hover:bg-cream-dark ${className}`}
    >
      <Heart size={19} aria-hidden="true" fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
