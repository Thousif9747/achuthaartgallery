"use client";

import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

/**
 * Slide-in cart drawer. Opens automatically (via the store) whenever an item
 * is added, and can be opened from the header cart button.
 */
export default function CartDrawer() {
  const { items, isOpen, close, remove, setQuantity } = useCartStore();
  const subtotal = useCartStore((s) => s.subtotal());
  const count = useCartStore((s) => s.count());

  return (
    <Dialog.Root open={isOpen} onOpenChange={(o) => (o ? null : close())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-cream shadow-2xl outline-none data-[state=open]:animate-fade-in"
        >
          <div className="flex items-center justify-between border-b border-gold-deep/30 bg-white px-5 py-4">
            <Dialog.Title className="font-display text-lg font-bold text-maroon">
              Your Pooja Cart {count > 0 && <span className="text-sm font-body font-normal text-brown-light">({count} item{count === 1 ? "" : "s"})</span>}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close cart" className="rounded-full p-2 hover:bg-cream-dark">
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
              <span className="rounded-full bg-cream-dark p-6">
                <ShoppingBag className="h-10 w-10 text-maroon/60" />
              </span>
              <p className="font-display text-xl text-maroon">Your cart is empty</p>
              <p className="text-sm text-brown-light">
                Add silver idols, paintings or brass lamps to begin your pooja collection.
              </p>
              <Dialog.Close asChild>
                <Link href="/shop" className="btn-gold mt-2">
                  Shop Now
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <>
              <ul className="flex-1 divide-y divide-gold-deep/20 overflow-y-auto px-5">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                      {item.image && (
                        <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={close}
                        className="line-clamp-2 text-sm font-semibold text-maroon hover:underline"
                      >
                        {item.name}
                      </Link>
                      {item.size && <p className="mt-0.5 text-xs text-brown-light">Size: {item.size}</p>}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-gold-deep/40 bg-white">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => setQuantity(item.key, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-1.5 pl-2.5 text-maroon disabled:opacity-30"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span aria-live="polite" className="min-w-6 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => setQuantity(item.key, item.quantity + 1)}
                            disabled={item.quantity >= item.maxQuantity}
                            className="p-1.5 pr-2.5 text-maroon disabled:opacity-30"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-maroon">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from cart`}
                            onClick={() => remove(item.key)}
                            className="rounded-full p-1.5 text-brown-light hover:bg-cream-dark hover:text-maroon"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gold-deep/30 bg-white p-5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm text-brown-light">Subtotal</span>
                  <span className="font-display text-xl font-bold text-maroon">{formatPrice(subtotal)}</span>
                </div>
                <p className="mb-4 text-xs leading-relaxed text-brown-light">
                  Delivery charges and the final amount will be confirmed on WhatsApp before payment.
                </p>
                <Dialog.Close asChild>
                  <Link href="/checkout" className="btn-green w-full">
                    <WhatsAppIcon className="h-5 w-5" /> Checkout on WhatsApp
                  </Link>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <Link href="/cart" className="btn-outline mt-2 w-full text-sm">
                    View full cart
                  </Link>
                </Dialog.Close>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
