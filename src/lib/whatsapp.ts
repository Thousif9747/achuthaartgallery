/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WHATSAPP ORDER MESSAGE BUILDER
 *  All order flow (cart → checkout → WhatsApp) funnels through this file.
 *  The owner's business-crucial number lives in src/config/site.ts — change it
 *  there, never here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** WhatsApp text is 4096 chars, but long URLs get truncated by many apps.
 *  We keep the final wa.me URL comfortably below this limit. */
export const MAX_URL_LENGTH = 1800;

import { siteConfig, whatsappLink } from "@/config/site";
import type { CartItem } from "./types";

/* ── Order shapes ─────────────────────────────────────────────────────────── */

export type OrderCustomer = {
  name: string;
  phone: string;
  /** Optional — omitted from the message when empty */
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  /** Optional — omitted from the message when empty */
  landmark?: string;
};

export type OrderMessageItem = {
  name: string;
  /** Selected size label, skipped in the message when null */
  size: string | null;
  quantity: number;
  price: number;
  /** Absolute product page URL (`https://<site>/product/<slug>`) */
  link?: string;
};

export type OrderMessageData = {
  orderId: string;
  /** Human formatted date, e.g. "05 Nov 2026, 1:07 PM" */
  dateText: string;
  customer: OrderCustomer;
  items: OrderMessageItem[];
  subtotal: number;
  notes?: string;
};

/* ── Formatting helpers ───────────────────────────────────────────────────── */

/** ₹4,500 / ₹1,23,450 — Indian digit grouping, no decimals. */
export function formatINR(value: number): string {
  if (!Number.isFinite(value)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

/** "ACH-20261105-4832" — ACH + YYYYMMDD + 4 random digits. */
export function generateOrderId(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  return `ACH-${y}${m}${d}-${rand}`;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "05 Nov 2026, 1:07 PM" */
export function formatOrderDateTime(date: Date = new Date()): string {
  const h24 = date.getHours();
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const ampm = h24 < 12 ? "AM" : "PM";
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${String(date.getDate()).padStart(2, "0")} ${MONTHS[date.getMonth()]} ${date.getFullYear()}, ${h}:${minutes} ${ampm}`;
}

/* ── Message body ─────────────────────────────────────────────────────────── */

/**
 * Build the fully formatted WhatsApp order message (WhatsApp bold via
 * `*asterisks*`, emojis included). All lines end in plain "\\n" so every
 * Android/iPhone/desktop client renders it identically.
 */
export function buildOrderMessage(
  order: OrderMessageData,
  opts?: { includeLinks: boolean }
): string {
  const includeLinks = opts?.includeLinks ?? true;
  const lines: string[] = [];

  lines.push("🛕 *New Order – Achyutha Art Gallery*");
  lines.push(`Order ID: ${order.orderId}`);
  lines.push(`Date: ${order.dateText}`);
  lines.push("");
  lines.push("👤 *Customer Details*");
  lines.push(`Name: ${order.customer.name}`);
  lines.push(`Phone: ${order.customer.phone}`);
  if (order.customer.email?.trim()) lines.push(`Email: ${order.customer.email.trim()}`);
  lines.push(`Address: ${order.customer.address}`);
  lines.push(`City: ${order.customer.city} | State: ${order.customer.state} | Pincode: ${order.customer.pincode}`);
  if (order.customer.landmark?.trim()) lines.push(`Landmark: ${order.customer.landmark.trim()}`);
  lines.push("");
  lines.push("🛍️ *Order Items*");

  order.items.forEach((item, i) => {
    const sizePart = item.size ? ` (Size: ${item.size})` : "";
    lines.push(`${i + 1}. ${item.name}${sizePart}`);
    lines.push(`   Qty: ${item.quantity} × ${formatINR(item.price)} = ${formatINR(item.price * item.quantity)}`);
    if (includeLinks && item.link) lines.push(`   Link: ${item.link}`);
  });

  lines.push("");
  lines.push(`💰 *Subtotal: ${formatINR(order.subtotal)}*`);
  lines.push("(Delivery charges to be confirmed)");

  if (order.notes?.trim()) {
    lines.push("");
    lines.push(`📝 Notes: ${order.notes.trim()}`);
  }

  lines.push("");
  lines.push("Please confirm availability and payment details. Thank you 🙏");

  return lines.join("\n");
}

/* ── Compact fallback formats (used only when the full message is too long) ── */

/** Same essentials, short labels, no links/notes, no blank lines. (exported for tests/debug) */
export function buildCompactMessage(order: OrderMessageData, ultra = false): string {
  const c = order.customer;
  const lines: string[] = [];
  lines.push(`🛕 *New Order – ${siteConfig.name}*`);
  lines.push(`ID: ${order.orderId} | Date: ${order.dateText}`);
  lines.push(`👤 Name: ${c.name} | Ph: ${c.phone}`);
  if (c.email?.trim()) lines.push(`E: ${c.email.trim()}`);
  lines.push(`Addr: ${c.address}`);
  lines.push(`City: ${c.city} | State: ${c.state} | Pin: ${c.pincode}`);
  if (c.landmark?.trim()) lines.push(`LM: ${c.landmark.trim()}`);
  lines.push("🛍️ *Items*");
  order.items.forEach((item, i) => {
    if (ultra) {
      // Last-ditch ASCII-only listing: name ≤ 20 chars, raw number price (all
      // items + quantities still listed and identifiable by their index).
      const name = item.name.slice(0, 20).replace(/\s+$/, "");
      lines.push(`${i + 1}. ${name} | ${item.quantity} x ${item.price}`);
    } else {
      const size = item.size ? ` (${item.size})` : "";
      lines.push(`${i + 1}. ${item.name}${size} · ${item.quantity}×${formatINR(item.price)}`);
    }
  });
  lines.push(`💰 Subtotal: ${formatINR(order.subtotal)}`);
  lines.push("(Delivery charges to be confirmed)");
  lines.push("Please confirm availability and payment details. Thank you 🙏");
  return lines.join("\n");
}

type UrlResult = { url: string; shortened: boolean };

function urlFor(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/**
 * Build the final wa.me URL. Keeping ALL items and quantities is the priority;
 * if the URL would exceed MAX_URL_LENGTH we shorten gracefully, in this order:
 *   1. drop product links
 *   2. drop the customer notes
 *   3. compact format (short labels, no blank lines)
 *   4. ultra-compact (item names truncated, sizes dropped)
 *   5. as a last resort send the compact message anyway
 */
export function buildOrderUrl(order: OrderMessageData): UrlResult {
  // Full message first.
  let message = buildOrderMessage(order);
  let url = urlFor(message);
  if (url.length <= MAX_URL_LENGTH) return { url, shortened: false };

  // 1. Drop product links — keeps order summary intact.
  message = buildOrderMessage(order, { includeLinks: false });
  url = urlFor(message);
  if (url.length <= MAX_URL_LENGTH) return { url, shortened: true };

  // 2. Drop notes.
  const noNotes = { ...order, notes: undefined };
  message = buildOrderMessage(noNotes, { includeLinks: false });
  url = urlFor(message);
  if (url.length <= MAX_URL_LENGTH) return { url, shortened: true };

  // 3. Compact format (all names + sizes, tight layout).
  message = buildCompactMessage(noNotes);
  url = urlFor(message);
  if (url.length <= MAX_URL_LENGTH) return { url, shortened: true };

  // 4. Ultra-compact (names truncated, sizes dropped — all items & quantities kept).
  message = buildCompactMessage(noNotes, true);
  url = urlFor(message);
  if (url.length <= MAX_URL_LENGTH) return { url, shortened: true };

  // 5. Give up gracefully: items and customer details were never dropped.
  return { url: urlFor(buildCompactMessage(noNotes)), shortened: true };
}

/** Convenience: build the wa.me URL from checkout page state. */
export function checkoutWhatsAppUrl(params: {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  notes?: string;
  items: CartItem[];
  siteUrl?: string;
  /** Pass pre-generated values so the on-screen confirmation shows the same ID. */
  orderId?: string;
  dateText?: string;
}): UrlResult {
  const base = params.siteUrl ?? siteConfig.siteUrl;
  return buildOrderUrl({
    orderId: params.orderId ?? generateOrderId(),
    dateText: params.dateText ?? formatOrderDateTime(),
    customer: {
      name: params.name,
      phone: params.phone,
      email: params.email,
      address: params.address,
      city: params.city,
      state: params.state,
      pincode: params.pincode,
      landmark: params.landmark,
    },
    items: params.items.map((it) => ({
      name: it.name,
      size: it.size,
      quantity: it.quantity,
      price: it.price,
      link: `${base}/product/${it.slug}`,
    })),
    subtotal: params.items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    notes: params.notes,
  });
}

/** Single-product enquiry message (product page button). */
export function productEnquiryMessage(productName: string, productUrl: string): string {
  return `🛕 *Product Enquiry – ${siteConfig.name}*\n\nI'd like to know more about this product:\n${productName}\n\n${productUrl}\n\nIs it in stock? What are the delivery details? 🙏`;
}

/** Generic floating-button message used on every page. */
export const FLOATING_WHATSAPP_MESSAGE = `Hello ${siteConfig.name}, I'd like to know more about your products.`;

/** Re-export so pages import one symbol. */
export { whatsappLink };
