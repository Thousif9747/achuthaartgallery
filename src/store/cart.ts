/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CART STORE — Zustand + persist middleware (localStorage, key "aag-cart").
 *  Supports size variants; out-of-stock guard happens at the Product page
 *  (the only place products can be added from).
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Product } from "@/lib/types";

type CartState = {
  items: CartItem[];
  /** Whether the slide-in drawer is open */
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (product: Product, size?: string | null, quantity?: number) => void;
  remove: (key: string) => void;
  setQuantity: (key: string, quantity: number) => void;
  clear: () => void;
  /** Derived helpers (computed, not stored) */
  count: () => number;
  subtotal: () => number;
};

function itemKey(productId: string, size?: string | null) {
  return size ? `${productId}__${size}` : productId;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),

      add: (product, selectedSize = null, quantity = 1) => {
        // Out-of-stock items can never be added.
        if (!product.inStock || product.samplePrice) return;

        // Resolve the price: a size defines its own price, otherwise the product price.
        const size = selectedSize ?? null;
        let price = product.price;
        if (product.sizes?.length) {
          const match = product.sizes.find((s) => s.label === size) ?? product.sizes[0];
          price = match.price;
          if (!size) selectedSize = match.label;
        }
        const key = itemKey(product.id, selectedSize || size);

        set((state) => {
          const existing = state.items.find((it) => it.key === key);
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((it) =>
                it.key === key
                  ? {
                      ...it,
                      quantity: Math.min(it.quantity + quantity, it.maxQuantity),
                      price,
                    }
                  : it,
              ),
            };
          }
          const item: CartItem = {
            key,
            slug: product.slug,
            name: product.name,
            image: product.images[0] ?? "",
            size: selectedSize || size,
            price,
            quantity: Math.max(1, quantity),
            // Keep a sane cap per size variant (stock exactness is confirmed on WhatsApp).
            maxQuantity: 10,
          };
          return { isOpen: true, items: [...state.items, item] };
        });
      },

      remove: (key) =>
        set((state) => ({ items: state.items.filter((it) => it.key !== key) })),

      setQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items
            .map((it) =>
              it.key === key
                ? { ...it, quantity: Math.max(1, Math.min(quantity, it.maxQuantity)) }
                : it,
            )
            // if somehow reduced to 0 we keep min 1 — removal is explicit
        })),

      clear: () => set({ items: [] }),

      count: () => get().items.reduce((n, it) => n + it.quantity, 0),
      subtotal: () => get().items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    }),
    {
      name: "aag-cart",
      storage: createJSONStorage(() => localStorage),
      // Persist only the items; drawer open-state stays transient.
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
