import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import Logo from "./Logo";
import WhatsAppIcon from "./WhatsAppIcon";
import { CATEGORIES } from "@/lib/categories";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

const QUICK_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" },
  { href: "/custom-order", label: "Custom Orders" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const POLICY_LINKS = [
  { href: "/shipping", label: "Shipping Policy" },
  { href: "/returns", label: "Returns & Refunds" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export default function Footer() {
  return (
    <footer className="mt-16 bg-maroon text-cream">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand + contact */}
        <div>
          <div className="mb-4 rounded-xl bg-white p-2 inline-block">
            <Logo />
          </div>
          <p className="mb-4 text-sm leading-relaxed text-cream/80">
            Handcrafted god idols, pooja items and devotional wall art from Kolar, Karnataka —
            serving devotees across India since 1998.
          </p>
          <address className="space-y-2.5 text-sm not-italic">
            <a href={telLink} className="flex items-start gap-2.5 text-cream/90 hover:text-gold-light">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.phone.number}
            </a>
            <a
              href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-cream/90 hover:text-gold-light"
            >
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              WhatsApp orders: +91 87468 76633
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-2.5 text-cream/90 hover:text-gold-light">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.email}
            </a>
            <p className="flex items-start gap-2.5 text-cream/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city} –{" "}
              {siteConfig.address.postcode}, {siteConfig.address.state}
            </p>
          </address>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Quick Links</h2>
          <ul className="space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream/85 hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Categories */}
        <nav aria-label="Shop categories">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Categories</h2>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="text-cream/85 hover:text-gold-light">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Map + policies + social */}
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Visit Our Gallery</h2>
          <div className="mb-5 overflow-hidden rounded-xl border border-gold/30">
            <iframe
              src={siteConfig.mapEmbedUrl}
              title={`Google Map — ${siteConfig.name}, Kolar`}
              width="100%"
              height="150"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <ul className="mb-5 space-y-2.5 text-sm">
            {POLICY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-cream/85 hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {[
              { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
              { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
              { Icon: Youtube, label: "YouTube", href: "https://youtube.com" },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${label}`}
                className="rounded-full border border-gold/40 p-2 text-gold transition-colors hover:bg-gold hover:text-maroon"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}, {siteConfig.address.city}. All rights reserved.
          </p>
          <p>
            Devotional handicrafts · Fair prices · Orders placed on WhatsApp — no online payment needed
          </p>
        </div>
      </div>
    </footer>
  );
}
