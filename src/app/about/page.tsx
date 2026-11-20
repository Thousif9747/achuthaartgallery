import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { siteConfig, whatsappLink, telLink } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Achyutha Art Gallery in Kolar, Karnataka — three generations of devotional craftsmanship: hallmarked silver idols, Thanjavur paintings, brass heirlooms and more.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Curated with Devotion",
    text: "Every idol, painting and lamp is personally selected by the family — nothing is merely 'stocked'. If a piece does not feel temple-worthy, it does not reach the shelf.",
  },
  {
    title: "Honest Materials, Honest Prices",
    text: "92.5 means 92.5. 22 kt means 22 kt. We happily weigh and explain every piece before you buy, and our prices reflect the artisan's craft, not showroom rent.",
  },
  {
    title: "Community First",
    text: "We work directly with silversmiths of Kolar, Thanjavur painters and brass casters of Mysuru — fair wages, slow craft, relationships that span decades.",
  },
];

export default function AboutPage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/about`,
    telephone: siteConfig.phone.tel,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.country,
    },
  };

  return (
    <>
      <JsonLd data={localBusinessJsonLd} />

      {/* Hero */}
      <section className="bg-maroon py-16 text-cream">
        <div className="container-site max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">About Us</p>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            A Family Gallery for the Divine
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
            In 1998, on Bangarpete Main Road in Kolar, a single shop began selling brass lamps and
            framed photos of the gods. Three generations later, Achyutha Art Gallery has grown into
            one of the region&rsquo;s most trusted names for hallmarked silver idols, Thanjavur gold-foil
            paintings, Kerala murals, brass heirlooms and LED lighting god frames — yet we still
            greet every customer the way a pooja room deserves: with an aarathi of options, honest
            advice, and a warm filter coffee if you visit.
          </p>
        </div>
      </section>

      {/* Story + image */}
      <section className="container-site grid items-center gap-10 py-14 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
          <Image
            src="/products/cat-brass.jpg"
            alt="Traditional brass lamps and idols at Achyutha Art Gallery, Kolar"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-maroon sm:text-3xl">
            Why Devotees Keep Coming Back
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brown sm:text-base">
            Gods enter homes through faith, and idol-making is our way of serving that faith. Our
            silversmiths belong to families that have worked the hammer and repoussé for over sixty
            years. Our Thanjavur painters still prepare gesso boards by hand, applying 22 kt gold
            foil the slow way. We simply connect those hands to your pooja room.
          </p>
          <ul className="mt-6 space-y-4">
            {VALUES.map((v) => (
              <li key={v.title} className="rounded-2xl border border-gold-deep/20 bg-white p-4 shadow-card">
                <h3 className="font-display text-lg font-bold text-maroon">🛕 {v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brown">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visit us / custom orders CTAs */}
      <section className="container-site pb-16">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card p-7 text-center shadow-card">
            <h2 className="font-display text-xl font-bold text-maroon">Visit Our Store</h2>
            <p className="mt-2 text-sm text-brown">
              {siteConfig.address.line1}, {siteConfig.address.line2},<br />
              {siteConfig.address.city} – {siteConfig.address.postcode}
            </p>
            <p className="mt-1 text-xs text-brown-light">{siteConfig.hours}</p>
            <a href={telLink} className="btn-gold mt-4">
              Call {siteConfig.phone.number}
            </a>
          </div>
          <div className="card p-7 text-center shadow-card">
            <h2 className="font-display text-xl font-bold text-maroon">Need a Custom Piece?</h2>
            <p className="mt-2 text-sm text-brown">
              A specific deity, size, name plate or budget — we commission silver, brass and painted
              works to order.
            </p>
            <Link href="/custom-order" className="btn-gold mt-4">
              Start a Custom Order
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-brown-light">
          Quick question?{" "}
          <a
            href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#1ebe5a] underline-offset-4 hover:underline"
          >
            Message us on WhatsApp
          </a>{" "}
          — we usually reply within the hour.
        </p>
      </section>
    </>
  );
}
