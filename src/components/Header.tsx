"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Heart, Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import AnnouncementBar from "./AnnouncementBar";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { CATEGORIES } from "@/lib/categories";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/custom-order", label: "Custom Orders" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Visit Showroom" },
];

export default function Header() {
  const [megaOpen, setMegaOpen] = useState<"categories" | null>(null);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const megaRef = useRef<HTMLDivElement | null>(null);

  // Close any open mega-menu on outside click / Escape
  useEffect(() => {
    if (!megaOpen) return;
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [megaOpen]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
    setQuery("");
  }

  return (
    <>
      <AnnouncementBar />
      <header className="divine-header sticky top-0 z-40 shadow-card">
        <div className="container-site flex h-16 items-center gap-3 sm:h-[72px] sm:gap-6">
          <Logo priority />

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden flex-1 items-center gap-1 lg:flex">
            <NavDropdown
              id="categories"
              open={megaOpen}
              setOpen={setMegaOpen}
              label="Collections"
              containerRef={megaRef}
              panel={
                <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      onClick={() => setMegaOpen(null)}
                      className="group/item flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-cream-dark"
                    >
                      <span className="relative h-12 w-12 overflow-hidden rounded-lg">
                        <Image src={cat.image} alt="" fill sizes="48px" className="object-cover" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-maroon group-hover/item:underline">
                          {cat.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-brown-light">{cat.description}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              }
            />
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-brown transition-colors hover:bg-cream-dark hover:text-maroon"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Search (desktop) */}
          <form
            role="search"
            onSubmit={submitSearch}
            className="ml-auto hidden max-w-xs flex-1 items-center xl:flex"
          >
            <label htmlFor="header-search" className="sr-only">
              Search products
            </label>
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light" />
              <input
                id="header-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search silver, brass, Balaji…"
                className="input !py-2 pl-9"
              />
            </div>
          </form>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-1.5 xl:ml-0">
            <a
              href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="hidden rounded-full p-2.5 text-maroon transition-colors hover:bg-cream-dark hover:text-[#25d366] sm:block"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
            <a
              href={telLink}
              aria-label={`Call us at ${siteConfig.phone.number}`}
              className="hidden rounded-full p-2.5 text-maroon transition-colors hover:bg-cream-dark md:block"
            >
              <Phone className="h-5 w-5" />
            </a>
            <Link href="/favorites" aria-label="Your favorites" className="grid size-11 place-items-center rounded-full text-maroon hover:bg-cream-dark">
              <Heart size={21} aria-hidden="true" />
            </Link>
            <CartButton />
            {/* Mobile hamburger */}
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="rounded-full p-2.5 text-maroon transition-colors hover:bg-cream-dark lg:hidden"
                >
                  <Menu className="h-6 w-6" />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-fade-in" />
                <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-cream shadow-2xl outline-none data-[state=open]:animate-fade-in">
                  <div className="flex items-center justify-between border-b border-gold-deep/30 p-4">
                    <Dialog.Title className="font-display text-lg font-bold text-maroon">
                      {siteConfig.name}
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close menu"
                        className="rounded-full p-2 hover:bg-cream-dark"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4">
                    <form role="search" onSubmit={submitSearch} className="mb-4 lg:hidden">
                      <label htmlFor="mobile-search" className="sr-only">
                        Search products
                      </label>
                      <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light" />
                        <input
                          id="mobile-search"
                          type="search"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="Search products…"
                          className="input pl-9"
                        />
                      </div>
                    </form>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-brown-light">
                      Categories
                    </p>
                    <ul className="mb-4 space-y-1">
                      {CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/category/${cat.slug}`}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-maroon hover:bg-cream-dark"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <ul className="space-y-1 border-t border-gold-deep/30 pt-4">
                      {NAV_LINKS.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-brown hover:bg-cream-dark"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-gold-deep/30 p-4">
                    <a href={telLink} className="btn-outline w-full !py-2.5 text-sm">
                      <Phone className="h-4 w-4" /> {siteConfig.phone.number}
                    </a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        {/* Search row (mobile & tablet) */}
        <form role="search" onSubmit={submitSearch} className="border-t border-gold-deep/20 pb-2.5 pt-2 xl:hidden">
          <div className="container-site relative">
            <label htmlFor="header-search-mobile" className="sr-only">
              Search products
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light" />
            <input
              id="header-search-mobile"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search silver, brass, paintings…"
              className="input !py-2 pl-10 text-sm"
            />
          </div>
        </form>
      </header>
    </>
  );
}

/** Desktop dropdown with hover + keyboard/click support. */
function NavDropdown({
  id,
  label,
  panel,
  open,
  setOpen,
  containerRef,
}: {
  id: "categories";
  label: string;
  panel: React.ReactNode;
  open: "categories" | null;
  setOpen: (v: "categories" | null) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const isOpen = open === id;
  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setOpen(isOpen ? null : id)}
        onMouseEnter={() => setOpen(id)}
        className={cn(
          "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-cream-dark hover:text-maroon",
          isOpen ? "bg-cream-dark text-maroon" : "text-brown",
        )}
      >
        {label}
        <svg
          className={cn("h-3.5 w-3.5 transition-transform", isOpen && "rotate-180")}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {isOpen && (
        <div
          className="absolute left-0 top-full z-50 mt-1 w-[720px] max-w-[85vw] rounded-2xl border border-gold-deep/25 bg-white p-5 shadow-card-hover"
          onMouseLeave={() => setOpen(null)}
        >
          {panel}
        </div>
      )}
    </div>
  );
}

/** Cart icon with a live count badge (badge appears only after hydration). */
function CartButton() {
  const count = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.open);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open cart — ${count} item${count === 1 ? "" : "s"}`}
      className="relative rounded-full p-2.5 text-maroon transition-colors hover:bg-cream-dark"
    >
      <ShoppingCart className="h-6 w-6" />
      {mounted && count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-maroon px-1 text-[11px] font-bold text-gold-light"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
