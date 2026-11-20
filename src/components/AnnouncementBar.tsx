import { siteConfig, emailLink } from "@/config/site";
import { SETTINGS } from "@/lib/products";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Top announcement bar — text is read from src/data/settings.json
 * (editable in the admin panel). Clicking the WhatsApp icon opens a chat.
 */
export default function AnnouncementBar() {
  return (
    <div className="bg-maroon text-gold-light">
      <div className="container-site flex items-center justify-between gap-4 py-2 text-center text-xs sm:text-sm">
        <span aria-hidden="true" className="hidden sm:block">
          🛕
        </span>
        <p className="flex-1 truncate tracking-wide">{SETTINGS.announcement}</p>
        <a
          href={emailLink}
          className="hidden shrink-0 items-center gap-1.5 underline-offset-4 hover:underline md:inline-flex"
        >
          {siteConfig.email}
        </a>
        <a
          href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent("Hello Achyutha Art Gallery, I'd like a free consultation about my pooja requirements.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consult on WhatsApp"
          className="shrink-0 rounded-full p-1 transition-colors hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
