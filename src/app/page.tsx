import Link from "next/link";
import { ArrowRight, Flower2, MapPin } from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import HeroDiya from "@/components/HeroDiya";
import CategoryGrid from "@/components/CategoryGrid";
import ShopByGod from "@/components/ShopByGod";
import PoojaCorner from "@/components/PoojaCorner";
import GiftFinder from "@/components/GiftFinder";
import MandirFit from "@/components/MandirFit";
import FestivalCollections from "@/components/FestivalCollections";
import CraftDetails from "@/components/CraftDetails";
import TrustBadges from "@/components/TrustBadges";
import Testimonials from "@/components/Testimonials";
import GalleryStrip from "@/components/GalleryStrip";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import { getBestSellers, getFeaturedProducts, getInStockProducts, getProductBySlug, SETTINGS } from "@/lib/products";
import { siteConfig, whatsappLink } from "@/config/site";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import LogoReveal from "@/components/LogoReveal";

const poojaArrangements = [
  { space: "Shelf", slugs: ["brass-ganesha-idol", "brass-annapakshi-lamp-pair", "silver-ganesha-frame"] },
  { space: "Home Mandir", slugs: ["silver-balaji-idol", "brass-annapakshi-lamp-pair", "venkateswara-thanjavur-gold-foil"] },
  { space: "Pooja Room", slugs: ["brass-krishna-with-cow", "brass-kuthu-vilakku", "krishna-kerala-mural"] },
].flatMap(({ space, slugs }) => {
  const pieces = slugs.flatMap((slug, placement) => {
    const product = getProductBySlug(slug);
    return product?.inStock && product.images[0]
      ? [{ slug, name: product.name, image: product.images[0], placement }]
      : [];
  });
  return pieces.length ? [{ space, pieces }] : [];
});

const giftOccasions = [
  { name: "Housewarming", slugs: ["silver-lakshmi-idol", "ganesha-kerala-mural", "brass-urli-decor-bowl", "brass-lakshmi-kalash-set", "marble-dust-lakshmi-idol", "brass-kalash-pot"] },
  { name: "Wedding", slugs: ["thanjavur-shiva-parivar", "silver-radha-krishna-arch", "brass-annapakshi-lamp-pair", "brass-radha-krishna-pair", "brass-kuthu-vilakku"] },
  { name: "Festival", slugs: ["brass-ganesha-jhula", "brass-ashtalakshmi-plate", "brass-annapakshi-lamp-pair", "gs-kalash-trio", "brass-shubh-labh-door-hanging", "brass-ganesha-idol"] },
].map(({ name, slugs }) => ({
  name,
  gifts: slugs.flatMap((slug) => {
    const product = getProductBySlug(slug);
    if (!product?.inStock || !product.images[0]) return [];
    return [{
      slug,
      name: product.name,
      image: product.images[0],
      price: product.sizes?.length ? Math.min(...product.sizes.map(({ price }) => price)) : product.price,
      hasSizes: Boolean(product.sizes?.length),
    }];
  }),
}));

const measuredPieces = getInStockProducts().flatMap(({ slug, name, dimensions }) => {
  if (!dimensions) return [];
  const match = /^(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s*×\s*(\d+(?:\.\d+)?)\s+inch(?:\s+\((?:for the )?[^)]+ size\))?$/.exec(dimensions);
  return match ? [{ slug, name, dimensions, inches: match.slice(1, 4).map(Number) }] : [];
});

const festivals = [
  { name: "Deepavali", slugs: ["brass-shubh-labh-door-hanging", "brass-ganesha-jhula", "brass-kuthu-vilakku"] },
  { name: "Varalakshmi", slugs: ["brass-lakshmi-kalash-set", "marble-dust-lakshmi-idol", "brass-ashtalakshmi-plate"] },
  { name: "Navaratri", slugs: ["gs-kalash-trio", "brass-annapakshi-lamp-pair", "thanjavur-shiva-parivar"] },
].flatMap(({ name, slugs }) => {
  const pieces = slugs.flatMap((slug) => {
    const product = getProductBySlug(slug);
    return product?.inStock && product.images[0] ? [{ slug, name: product.name, image: product.images[0] }] : [];
  });
  return pieces.length ? [{ name, pieces }] : [];
});

/** JSON-LD LocalBusiness (home page) */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: siteConfig.name,
  image: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
  logo: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
  url: siteConfig.siteUrl,
  telephone: siteConfig.phone.tel,
  email: siteConfig.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postcode,
    addressCountry: siteConfig.address.country,
  },
  openingHours: "Mo-Su 09:30-20:30",
  sameAs: [],
};

export default function HomePage() {
  const featured = Array.from(new Map(
    [
      ...["brass-ganesha-idol", "brass-kuthu-vilakku", "venkateswara-thanjavur-gold-foil", "brass-urli-decor-bowl"]
        .map(getProductBySlug)
        .filter((product) => product !== undefined),
      ...getBestSellers(),
      ...getFeaturedProducts(),
    ].map((product) => [product.slug, product]),
  ).values()).slice(0, 8);

  return (
    <>
      <LogoReveal />
      <JsonLd data={localBusinessJsonLd} />

      <section aria-labelledby="home-heading" className="home-hero">
        <HeroSlider />
        <div className="home-hero-content">
          <h1 id="home-heading" className="text-[clamp(1.85rem,4.5vw,4rem)] font-bold leading-[1.08]">
            Bring the Divine Home
          </h1>
          <div className="home-ornament my-2 sm:my-3" aria-hidden="true"><Flower2 size={24} /></div>
          <div className="home-hero-actions flex flex-wrap justify-center gap-2 sm:gap-3">
            <Link href="#categories-heading" className="btn divine-primary">
              Explore Collections <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn divine-secondary">
              <MapPin size={16} aria-hidden="true" /> Visit Showroom
            </Link>
          </div>
          {SETTINGS.announcement?.trim() && (
            <a
              href={whatsappLink("Hello Achyutha Art Gallery, I'd like a free consultation about my pooja requirements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 max-w-64 items-center justify-center gap-2 text-xs font-medium text-cream underline-offset-4 hover:underline sm:mt-2 sm:max-w-none sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{SETTINGS.announcement}</span>
              <ArrowRight size={14} className="shrink-0" aria-hidden="true" />
            </a>
          )}
          <HeroDiya />
        </div>
      </section>
      <CategoryGrid />
      <ShopByGod />
      <PoojaCorner arrangements={poojaArrangements} />
      <MandirFit pieces={measuredPieces} />
      <GiftFinder occasions={giftOccasions} />
      <FestivalCollections festivals={festivals} />

      <section aria-labelledby="featured-heading" className="container-site pb-12 text-center sm:pb-16">
        <div className="home-ornament mx-auto mb-3 text-maroon" aria-hidden="true"><Flower2 size={24} /></div>
        <h2 id="featured-heading" className="mb-7 text-3xl font-bold text-maroon sm:text-5xl">
          Find Your Next Treasure
        </h2>
        <div className="grid grid-cols-2 gap-3 text-left sm:gap-5 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.slug} product={product} showProductLink />)}
        </div>
      </section>

      <TrustBadges />

      {/* About snippet */}
      <section aria-labelledby="about-heading" className="bg-maroon py-14 text-cream sm:py-16">
        <div className="container-site grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our Story</p>
            <h2 id="about-heading" className="font-display text-2xl font-bold sm:text-3xl">
              Three Generations of Devotional Craftsmanship in Kolar
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
              Achyutha Art Gallery began as a single brass-lamp shop on Bangarpete Main Road. Today we
              curate hallmarked silver idols, hand-painted Thanjavur gold-foil panels, Kerala murals,
              brass heirlooms and LED lighting god photos for families across Karnataka and beyond.
              Every piece is chosen — or commissioned — with the devotion it deserves.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="btn bg-gold-gradient text-maroon-dark hover:brightness-105">
                Read More <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="btn border border-cream/40 text-cream hover:bg-cream/10"
              >
                <MapPin className="h-4 w-4" /> Visit Our Store
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 text-center">
            {[
              { n: "25+", t: "Years serving devotees" },
              { n: "5,000+", t: "Idols & paintings delivered" },
              { n: "8", t: "Devotional categories" },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-gold/25 bg-maroon-dark/40 p-4 sm:p-6">
                <dt className="sr-only">{s.t}</dt>
                <dd className="font-display text-2xl font-bold text-gold-light sm:text-3xl">{s.n}</dd>
                <p className="mt-1 text-xs text-cream/75">{s.t}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Testimonials testimonials={SETTINGS.testimonials} />
      <CraftDetails />
      <GalleryStrip />
    </>
  );
}
