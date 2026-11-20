import WhatsAppIcon from "./WhatsAppIcon";
import { siteConfig } from "@/config/site";
import { FLOATING_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/whatsapp";

/**
 * Floating WhatsApp button — bottom-right on every page, with a friendly
 * pre-filled greeting. Number + message live in src/config/site.ts and
 * src/lib/whatsapp.ts.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(FLOATING_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      className="floating-whatsapp fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-offset-4 sm:bottom-[calc(5rem+env(safe-area-inset-bottom))] sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  );
}
