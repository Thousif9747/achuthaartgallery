"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Home, ShoppingBag, ShoppingCart, Phone } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart";

/**
 * Fixed bottom action bar — Home · Shop · WhatsApp · Cart on every page,
 * every screen size and every device. iPhone safe-area inset is respected.
 * (Desktop keeps the quick-call teaser on the left; phones never see it.)
 */
export default function BottomActionBar() {
  const count = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.open);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-deep/25 bg-white/95 shadow-[0_-6px_24px_rgba(91,26,24,0.14)] backdrop-blur"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-stretch sm:h-16">
        {/* Business teaser — desktop only (keeps call one click away) */}
        <a
          href={telLink}
          aria-label={`Call us at ${siteConfig.phone.number}`}
          className="hidden min-w-0 flex-1 flex-col justify-center border-r border-gold-deep/20 px-4 transition-colors hover:bg-cream-dark lg:flex"
        >
          <span className="truncate font-display text-sm font-bold text-maroon">
            {siteConfig.name}
          </span>
          <span className="flex items-center gap-1 truncate text-[11px] text-brown-light">
            <Phone className="h-3 w-3" aria-hidden="true" /> {siteConfig.phone.number}
          </span>
        </a>

        {/* 1 — Home */}
        <Link
          href="/"
          aria-label="Go to home page"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 border-r border-gold-deep/20 px-2 text-maroon transition-colors hover:bg-cream-dark active:bg-cream-dark lg:flex-none lg:px-6"
        >
          <Home className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]">
            Home
          </span>
        </Link>

        {/* 2 — Shop */}
        <Link
          href="/shop"
          aria-label="Browse all products"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 border-r border-gold-deep/20 px-2 text-maroon transition-colors hover:bg-cream-dark active:bg-cream-dark lg:flex-none lg:px-6"
        >
          <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]">
            Shop
          </span>
        </Link>

        {/* 3 — WhatsApp */}
        <a
          href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 border-r border-gold-deep/20 px-2 text-[#1ebe5a] transition-colors hover:bg-cream-dark active:bg-cream-dark lg:flex-none lg:px-6"
        >
          <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
          <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]">
            WhatsApp
          </span>
        </a>

        {/* 4 — Cart (with live count badge) */}
        <button
          type="button"
          onClick={openCart}
          aria-label={`Open cart — ${count} item${count === 1 ? "" : "s"}`}
          className="relative flex flex-1 flex-col items-center justify-center gap-0.5 bg-maroon px-2 text-gold-light transition-colors hover:bg-maroon-dark active:bg-maroon-dark lg:flex-none lg:px-8"
        >
          <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-wide sm:text-[11px]">
            Cart
          </span>
          {mounted && count > 0 && (
            <span
              aria-hidden="true"
              className="absolute right-2 top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-bold leading-none text-maroon sm:right-3 sm:top-2"
            >
              {count > 99 ? "99+" : count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
