import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import JsonLd from "@/components/JsonLd";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { productEnquiryMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Visit, call or WhatsApp ${siteConfig.name} in Kolar — ${siteConfig.phone.number}. Custom devotional orders welcome.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: siteConfig.name,
    url: `${siteConfig.siteUrl}/contact`,
    telephone: siteConfig.phone.tel,
    email: siteConfig.email,
    image: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: 13.1367, longitude: 78.1291 }, // Kolar town centre
    openingHours: "Mo-Su 09:30-20:30",
  };

  return (
    <>
      <JsonLd data={localBusinessJsonLd} />

      <div className="container-site py-10 sm:py-14">
        <h1 className="font-display text-3xl font-bold text-maroon sm:text-4xl">Contact Us</h1>
        <p className="mt-3 max-w-2xl text-sm text-brown sm:text-base">
          Call, WhatsApp or drop by the gallery — for sizes, prices, custom pieces and anything
          devotional.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact cards */}
          <div className="space-y-4">
            <a href={telLink} className="card flex items-start gap-4 p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <span className="rounded-full bg-gold-gradient p-3 text-maroon-dark">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-maroon">Call us</span>
                <span className="block text-sm text-brown">{siteConfig.phone.number}</span>
                <span className="mt-1 block text-xs text-brown-light">{siteConfig.hours}</span>
              </span>
            </a>

            <a
              href={whatsappLink(productEnquiryMessage("your collection", siteConfig.siteUrl))}
              target="_blank"
              rel="noopener noreferrer"
              className="card flex items-start gap-4 p-5 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <span className="rounded-full bg-[#25d366]/10 p-3 text-[#1ebe5a]">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-maroon">WhatsApp (orders & enquiries)</span>
                <span className="block text-sm text-brown">+91 87468 76633</span>
                <span className="mt-1 block text-xs text-brown-light">Fastest replies — usually within the hour</span>
              </span>
            </a>

            <a href={`mailto:${siteConfig.email}`} className="card flex items-start gap-4 p-5 shadow-card transition-shadow hover:shadow-card-hover">
              <span className="rounded-full bg-cream-dark p-3 text-maroon">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-maroon">Email</span>
                <span className="block text-sm text-brown">{siteConfig.email}</span>
              </span>
            </a>

            <address className="card p-5 not-italic shadow-card">
              <div className="flex items-start gap-4">
                <span className="rounded-full bg-cream-dark p-3 text-maroon">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-maroon">Visit the gallery</p>
                  <p className="mt-1 text-sm leading-relaxed text-brown">
                    {siteConfig.address.line1},<br />
                    {siteConfig.address.line2},<br />
                    {siteConfig.address.city} – {siteConfig.address.postcode}, {siteConfig.address.state}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-brown-light">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {siteConfig.hours}
                  </p>
                  <Link href="/favorites#showroom-visit" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-maroon underline">Plan a showroom visit</Link>
                </div>
              </div>
            </address>
          </div>

          {/* Map */}
          <div className="card overflow-hidden shadow-card">
            <iframe
              src={siteConfig.mapEmbedUrl}
              title={`Google Map — ${siteConfig.name}, ${siteConfig.address.city}`}
              width="100%"
              height="100%"
              className="min-h-[360px] w-full lg:min-h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </>
  );
}
