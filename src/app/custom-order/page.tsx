import type { Metadata } from "next";
import Link from "next/link";
import CustomOrderForm from "@/components/CustomOrderForm";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { siteConfig, telLink, whatsappLink } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Custom Orders",
  description:
    "Commission a custom silver idol, Thanjavur painting, Kerala mural, brass lamp or lighting photo frame from Achyutha Art Gallery, Kolar. Enquire on WhatsApp.",
  alternates: { canonical: "/custom-order" },
};

const STEPS = [
  { n: "1", title: "Share your idea", text: "Fill the form or message us directly on WhatsApp with the deity, size and budget." },
  { n: "2", title: "Approve the quote", text: "We confirm material, dimensions, price and delivery time — usually within a day." },
  { n: "3", title: "Approve the craft", text: "For silver and paintings we send progress photos before finishing." },
  { n: "4", title: "Delivered across India", text: "Safely packed and shipped with insured courier, or collected from our Kolar gallery." },
];

const CATEGORY_LINKS = [
  { href: "/category/silver", label: "Silver Idols" },
  { href: "/category/thanjavur-painting", label: "Thanjavur Paintings" },
  { href: "/category/kerala-mural", label: "Kerala Murals" },
  { href: "/category/brass", label: "Brass Items" },
  { href: "/category/gifts", label: "Gifts" },
];

export default function CustomOrderPage() {
  return (
    <div className="container-site py-10 sm:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-deep">Custom Orders</p>
        <h1 className="font-display text-3xl font-bold text-maroon sm:text-4xl">
          Made Just for Your Temple
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-brown sm:text-base">
          Personalised silver idols with name engravings, Balaji or Ganesha paintings in your chosen
          size, lamps cast from a family heirloom&rsquo;s photo — our artisans take on custom work with
          love. Fill the form below and continue the conversation on WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
        <CustomOrderForm />

        {/* Sidebar info */}
        <aside className="space-y-4" aria-label="How custom ordering works">
          <div className="card p-6 shadow-card">
            <h2 className="font-display mb-4 text-lg font-bold text-maroon">How it works</h2>
            <ol className="space-y-4">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-sm font-bold text-maroon-dark">
                    {s.n}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-maroon">{s.title}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-brown-light">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="card p-6 shadow-card">
            <h2 className="font-display mb-3 text-lg font-bold text-maroon">Popular to customise</h2>
            <ul className="flex flex-wrap gap-2">
              {CATEGORY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="rounded-full border border-gold-deep/30 bg-cream-dark/60 px-3 py-1.5 text-xs font-medium text-brown hover:bg-cream-dark">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card space-y-2.5 p-6 text-sm shadow-card">
            <p className="font-semibold text-maroon">Want to just talk?</p>
            <a href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-green w-full !py-2.5 text-sm">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
            </a>
            <a href={telLink} className="btn-outline w-full !py-2.5 text-sm">
              Call {siteConfig.phone.number}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
