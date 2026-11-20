/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single source of truth for all business details.
 *  Change anything about the business (numbers, address, colours, URLs) here
 *  and it propagates across the whole site. Nothing is hardcoded elsewhere.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  /** Business identity */
  name: "Achyutha Art Gallery",
  shortName: "Achyutha",
  tagline: "Silver Idols · Thanjavur Paintings · Brass Art · Lighting Photos",
  logoPath: "/achyutha-gallery-logo.png",

  /** Contact details */
  phone: {
    /** Click-to-call number */
    number: "+91 94802 34313",
    /** Raw digits without spaces, used for tel: links */
    tel: "+919480234313",
  },
  whatsapp: {
    /** International format for wa.me links (no +, no spaces) */
    number: "918746876633",
  },
  email: "rajubyk86@gmail.com",

  /** Address (used in footer, contact page and JSON-LD LocalBusiness) */
  address: {
    line1: "#3368, Bangarpete Main Road",
    line2: "C. Byregowda Nagara, Lenin Club Building",
    city: "Kolar",
    postcode: "563101",
    state: "Karnataka",
    country: "IN",
  },

  /** Optional: public hours/notes shown on the contact page */
  hours: "Open all days, 9:30 AM – 8:30 PM IST",

  /** Google Maps embed of the shop location (no API key needed) */
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Achyutha%20Art%20Gallery%2C%20Bangarpete%20Main%20Road%2C%20Kolar%20563101%20Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed",

  /**
   * Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in the
   * environment (see .env.example) to override. Used for the product links
   * inside WhatsApp order messages, the sitemap and Open Graph tags.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://achyutha-art-gallery.netlify.app",

  /** Optional Google Analytics 4 ID (NEXT_PUBLIC_GA_ID) */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
} as const;

/** Build a wa.me link with a pre-filled message. Central so callers stay short. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Click-to-call link, e.g. `tel:+919480234313` */
export const telLink = `tel:${siteConfig.phone.tel}`;

/** mailto link, e.g. `mailto:rajubyk86@gmail.com` */
export const emailLink = `mailto:${siteConfig.email}`;
