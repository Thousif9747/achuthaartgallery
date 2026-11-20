"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

/** Full-page cart (the slide-in drawer version lives in components/CartDrawer). */
export default function CartView() {
  const { items, remove, setQuantity, clear } = useCartStore();
  const subtotal = useCartStore((s) => s.subtotal());

  if (items.length === 0) {
    return (
      <div className="card mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="rounded-full bg-cream-dark p-6">
          <ShoppingBag className="h-10 w-10 text-maroon/60" aria-hidden="true" />
        </span>
        <h2 className="font-display text-2xl text-maroon">Your cart is empty</h2>
        <p className="text-sm text-brown-light">
          Browse silver idols, paintings, brass lamps and gift sets to fill it up.
        </p>
        <Link href="/shop" className="btn-gold mt-2">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      {/* Items */}
      <section aria-label="Cart items">
        <ul className="divide-y divide-gold-deep/20">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 py-5">
              <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white shadow-card sm:h-28 sm:w-28">
                {item.image && <Image src={item.image} alt="" fill sizes="(max-width:640px) 96px, 112px" className="object-cover" />}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/product/${item.slug}`} className="line-clamp-2 font-semibold text-maroon hover:underline">
                      {item.name}
                    </Link>
                    {item.size && <p className="mt-0.5 text-xs text-brown-light">Size: {item.size}</p>}
                    <p className="mt-0.5 text-xs text-brown-light">{formatPrice(item.price)} each</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.key)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-brown-light transition-colors hover:bg-cream-dark hover:text-maroon"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="inline-flex items-center rounded-full border border-gold-deep/40 bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity(item.key, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="p-1.5 pl-3 text-maroon disabled:opacity-30"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-7 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity(item.key, item.quantity + 1)}
                      disabled={item.quantity >= item.maxQuantity}
                      className="p-1.5 pr-3 text-maroon disabled:opacity-30"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-display text-lg font-bold text-maroon">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={clear}
          className="mt-4 text-xs font-semibold text-brown-light underline-offset-4 hover:text-maroon hover:underline"
        >
          Clear cart
        </button>
      </section>

      {/* Summary */}
      <aside aria-label="Order summary" className="card sticky top-28 h-fit self-start p-6">
        <h2 className="font-display text-xl font-bold text-maroon">Order Summary</h2>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-brown-light">Subtotal</span>
          <span className="font-display text-2xl font-bold text-maroon">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-2 rounded-xl bg-cream-dark px-3.5 py-2.5 text-xs leading-relaxed text-brown">
          🚚 Delivery charges and the final amount will be confirmed on WhatsApp before payment —
          you never pay blind.
        </p>
        <Link href="/checkout" className="btn-green mt-5 w-full">
          <WhatsAppIcon className="h-5 w-5" /> Proceed to Checkout
        </Link>
        <Link href="/shop" className="btn-outline mt-2 w-full text-sm">
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
