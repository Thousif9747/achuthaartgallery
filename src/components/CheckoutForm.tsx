"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, ClipboardCopy, Send, ShoppingBag, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/types";
import { useCartStore } from "@/store/cart";
import {
  buildOrderMessage,
  formatOrderDateTime,
  generateOrderId,
  buildOrderUrl,
} from "@/lib/whatsapp";
import type { OrderMessageData } from "@/lib/whatsapp";

/* ── Form schema (zod) ──────────────────────────────────────────────────── */

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix. */
function isValidIndianPhone(raw: string): boolean {
  let d = raw.replace(/\D/g, "");
  if (d.length > 10 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d);
}

const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z.string().trim().refine(isValidIndianPhone, "Enter a valid 10-digit Indian mobile number"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  address: z.string().trim().min(6, "Please enter your full address (house, street, area)"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  pincode: z.string().trim().regex(/^\d{6}$/, "Pincode must be exactly 6 digits"),
  landmark: z.string().trim().optional(),
  notes: z.string().trim().optional(),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

type PlacedOrder = {
  url: string;
  message: string;
  orderId: string;
  shortened: boolean;
};

/* ── Component ───────────────────────────────────────────────────────────── */

export default function CheckoutForm() {
  // `null` while rehydrating (localStorage) — avoids a wrong empty-cart flash.
  const [items, setItems] = useState<CartItem[] | null>(null);
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const itemsRef = useRef<CartItem[]>([]);

  const hydrate = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);

  useEffect(() => {
    setItems(hydrate);
    itemsRef.current = hydrate;
    // Store items are the source of truth; on mount they are ready.
  }, [hydrate]);

  const subtotal = useMemo(
    () => (items ?? []).reduce((sum, it) => sum + it.price * it.quantity, 0),
    [items],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { state: "Karnataka", email: "", landmark: "", notes: "" },
  });

  function onSubmit(values: CheckoutValues) {
    const list = itemsRef.current;
    if (!list.length) return;
    const orderId = generateOrderId();
    const dateText = formatOrderDateTime();
    const base =
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://achyutha-art-gallery.netlify.app";

    const order: OrderMessageData = {
      orderId,
      dateText,
      customer: {
        name: values.name,
        phone: values.phone,
        email: values.email || undefined,
        address: values.address,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
        landmark: values.landmark || undefined,
      },
      items: list.map((it) => ({
        name: it.name,
        size: it.size,
        quantity: it.quantity,
        price: it.price,
        link: `${base}/product/${it.slug}`,
      })),
      subtotal: list.reduce((sum, it) => sum + it.price * it.quantity, 0),
      notes: values.notes || undefined,
    };

    const { url, shortened } = buildOrderUrl(order);
    setPlaced({
      url,
      shortened,
      orderId,
      message: buildOrderMessage(order),
    });
    setSent(false);
    setCopied(false);
  }

  async function copyOrder() {
    if (!placed) return;
    try {
      await navigator.clipboard.writeText(placed.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy your order details from here:", placed.message);
    }
  }

  /* ── States ── */

  if (items === null) {
    return <div className="card h-72 animate-pulse bg-cream-dark/50" aria-hidden="true" />;
  }

  if (sent) {
    return (
      <div className="card mx-auto flex max-w-lg flex-col items-center gap-4 px-8 py-14 text-center">
        <CheckCircle2 className="h-14 w-14 text-[#25d366]" aria-hidden="true" />
        <h2 className="font-display text-2xl font-bold text-maroon">Order sent — thank you! 🙏</h2>
        <p className="text-sm leading-relaxed text-brown">
          Your order <strong>{placed?.orderId}</strong> is with us on WhatsApp. Ragu will confirm
          availability, delivery charges and payment details shortly. Your cart has been cleared.
        </p>
        <Link href="/shop" className="btn-gold mt-2">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-16 text-center">
        <span className="rounded-full bg-cream-dark p-6">
          <ShoppingBag className="h-10 w-10 text-maroon/60" aria-hidden="true" />
        </span>
        <h2 className="font-display text-2xl text-maroon">Nothing to check out yet</h2>
        <p className="text-sm text-brown-light">Add items to your cart to place an order.</p>
        <Link href="/shop" className="btn-gold mt-2">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-start lg:gap-12">
        {/* Delivery form */}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="card min-w-0 p-4 sm:p-6" aria-label="Delivery details">
          <h2 className="font-display mb-1 text-xl font-bold text-maroon">Delivery Details</h2>
          <p className="mb-5 text-xs text-brown-light">
            Your order is sent to us on WhatsApp — we never share these details with anyone.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="label">Full Name *</label>
              <input id="name" autoComplete="name" className="input" aria-invalid={!!errors.name} {...register("name")} />
              {errors.name && <p role="alert" className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="label">Phone *</label>
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98450 12345" className="input" aria-invalid={!!errors.phone} {...register("phone")} />
              {errors.phone && <p role="alert" className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="label">Email (optional)</label>
              <input id="email" type="email" autoComplete="email" className="input" aria-invalid={!!errors.email} {...register("email")} />
              {errors.email && <p role="alert" className="mt-1 text-xs text-red-700">{errors.email.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="address" className="label">Full Address *</label>
              <textarea id="address" rows={3} autoComplete="street-address" className="input resize-vertical" aria-invalid={!!errors.address} {...register("address")} />
              {errors.address && <p role="alert" className="mt-1 text-xs text-red-700">{errors.address.message}</p>}
            </div>
            <div>
              <label htmlFor="city" className="label">City *</label>
              <input id="city" autoComplete="address-level2" className="input" aria-invalid={!!errors.city} {...register("city")} />
              {errors.city && <p role="alert" className="mt-1 text-xs text-red-700">{errors.city.message}</p>}
            </div>
            <div>
              <label htmlFor="state" className="label">State *</label>
              <input id="state" autoComplete="address-level1" className="input" aria-invalid={!!errors.state} {...register("state")} />
              {errors.state && <p role="alert" className="mt-1 text-xs text-red-700">{errors.state.message}</p>}
            </div>
            <div>
              <label htmlFor="pincode" className="label">Pincode *</label>
              <input id="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} className="input" aria-invalid={!!errors.pincode} {...register("pincode")} />
              {errors.pincode && <p role="alert" className="mt-1 text-xs text-red-700">{errors.pincode.message}</p>}
            </div>
            <div>
              <label htmlFor="landmark" className="label">Landmark (optional)</label>
              <input id="landmark" className="input" {...register("landmark")} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="label">Notes / Customization (optional)</label>
              <textarea id="notes" rows={2} placeholder="e.g. Gift wrap it; ship on or before 20 Nov" className="input resize-vertical" {...register("notes")} />
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-green mt-6 w-full !px-3 !py-4 text-center text-sm sm:text-base">
            <WhatsAppIcon className="size-5 shrink-0 sm:size-6" />
            <span>Review Order for WhatsApp</span>
          </button>
          <p className="mt-3 text-center text-xs text-brown-light">
            Your cart stays saved until you press “I’ve sent the order”.
          </p>
        </form>

        {/* Order summary */}
        <aside aria-label="Order summary" className="card min-w-0 p-4 sm:p-6 lg:sticky lg:top-28">
          <h2 className="font-display mb-4 text-xl font-bold text-maroon">Order Summary</h2>
          <ul className="mb-4 space-y-3">
            {items.map((it) => (
              <li key={it.key} className="flex items-center gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-cream-dark">
                  {it.image && <Image src={it.image} alt="" fill sizes="56px" className="object-cover" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-brown">{it.name}</span>
                  <span className="text-xs text-brown-light">
                    {it.quantity} × {formatPrice(it.price)}
                    {it.size ? ` · ${it.size}` : ""}
                  </span>
                </span>
                <span className="text-sm font-semibold text-maroon">
                  {formatPrice(it.price * it.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-gold-deep/25 pt-3">
            <span className="text-sm text-brown-light">Subtotal</span>
            <span className="font-display text-2xl font-bold text-maroon">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-brown-light">
            Delivery charges and the final amount will be confirmed on WhatsApp.
          </p>
        </aside>
      </div>

      {/* Confirmation modal */}
      {placed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-confirm-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4"
        >
          <div className="card relative w-full max-w-md p-7 text-center shadow-card-hover">
            <button
              type="button"
              aria-label="Close"
              onClick={() => setPlaced(null)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-brown-light hover:bg-cream-dark hover:text-maroon"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366]/10">
              <WhatsAppIcon className="h-8 w-8 text-[#1ebe5a]" />
            </span>
            <h3 id="order-confirm-title" className="font-display text-xl font-bold text-maroon">
              Send your order on WhatsApp
            </h3>
            <p className="mt-2 text-sm text-brown">
              Open WhatsApp and tap <strong>Send</strong> to share order <strong>{placed.orderId}</strong>.
              The gallery will confirm availability and delivery.
            </p>
            {placed.shortened && (
              <p className="mt-2 rounded-lg bg-cream-dark px-3 py-2 text-xs text-brown-light">
                (Long carts: product links were trimmed so the message fits WhatsApp — all items and
                quantities are included.)
              </p>
            )}
            <div className="mt-5 grid gap-2.5 text-sm">
              <a href={placed.url} target="_blank" rel="noopener noreferrer" className="btn-green w-full">
                <Send className="h-4 w-4" /> Open WhatsApp
              </a>
              <button type="button" onClick={copyOrder} className="btn-outline w-full">
                <ClipboardCopy className="h-4 w-4" /> {copied ? "Copied!" : "Copy order details"}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setSent(true);
                  setPlaced(null);
                }}
                className="btn-gold w-full"
              >
                I’ve sent the order ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
