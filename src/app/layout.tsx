import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BottomActionBar from "@/components/BottomActionBar";
import { siteConfig } from "@/config/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — Silver Idols, Thanjavur Paintings & Brass Pooja Items in Kolar`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Hindu god idols, pooja items, devotional wall art and home decor in Kolar, Karnataka. Hallmarked silver idols, Thanjavur gold-foil paintings, brass lamps and LED lighting god photos. Order easily on WhatsApp.",
  keywords: [
    "silver idols Kolar",
    "Thanjavur paintings Kolar",
    "brass pooja items",
    "german silver pooja set",
    "LED god photos",
    "pooja idols Kolar Karnataka",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Silver Idols, Thanjavur Paintings & Pooja Items`,
    description:
      "Handcrafted god idols, pooja items and devotional wall art. Order via WhatsApp, delivered across India.",
    images: ["/products/hero-1.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: "Silver idols, Thanjavur paintings, brass items & lighting god photos — Kolar, Karnataka.",
    images: ["/products/hero-1.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#124437",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        {/* Google Analytics 4 — injected only when NEXT_PUBLIC_GA_ID is set */}
        {siteConfig.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${siteConfig.gaId}');`}
            </Script>
          </>
        )}
        {/* Skip link for keyboard users (accessibility) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-maroon focus:px-4 focus:py-2 focus:text-gold-light"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="pb-14 sm:pb-16">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <FloatingWhatsApp />
        <BottomActionBar />
      </body>
    </html>
  );
}
