import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  slugs: string[];
  toggle: (slug: string) => void;
};

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) => set(({ slugs }) => ({
        slugs: slugs.includes(slug) ? slugs.filter((saved) => saved !== slug) : [...slugs, slug],
      })),
    }),
    { name: "aag-favorites" },
  ),
);
