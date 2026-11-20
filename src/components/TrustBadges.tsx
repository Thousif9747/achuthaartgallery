import { BadgeCheck, HandHeart, HeartHandshake, PackageCheck, Wrench } from "lucide-react";

const BADGES = [
  { Icon: Wrench, title: "Handcrafted", text: "Made by traditional artisans of South India" },
  { Icon: BadgeCheck, title: "Authentic Materials", text: "Hallmarked silver, solid brass, 22 kt gold foil" },
  { Icon: HandHeart, title: "Custom Orders", text: "Your deity, your size, your budget" },
  { Icon: PackageCheck, title: "Easy WhatsApp Ordering", text: "Confirm every detail before you pay" },
  { Icon: HeartHandshake, title: "Delivery Across India", text: "Safely packed, insured courier shipping" },
];

/** Trust strip — 5 badges mirroring everything the gallery stands for. */
export default function TrustBadges() {
  return (
    <section aria-label="Why shop with us" className="border-y border-gold-deep/20 bg-cream-dark/60">
      <div className="container-site grid grid-cols-2 gap-6 py-10 sm:py-12 md:grid-cols-3 lg:grid-cols-5">
        {BADGES.map(({ Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center gap-2.5 text-center">
            <span className="rounded-full bg-gold-gradient p-3 text-maroon-dark">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="text-sm font-bold text-maroon">{title}</h3>
            <p className="text-xs leading-relaxed text-brown-light">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
