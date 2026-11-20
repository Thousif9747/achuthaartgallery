import Image from "next/image";
import Link from "next/link";
import { DEITIES } from "@/lib/categories";
import { SectionHeading } from "./SectionHeading";

const deityImages: Record<string, string> = {
  lakshmi: "/products/marble-dust-lakshmi-idol-1.jpg",
  venkateswara: "/products/venkateswara-thanjavur-gold-foil-1.jpg",
  ganesha: "/products/brass-ganesha-idol-1.jpg",
  shiva: "/products/thanjavur-shiva-parivar-1.jpg",
  krishna: "/products/brass-krishna-with-cow-1.jpg",
  murugan: "/products/brass-murugan-peacock-1.jpg",
};

export default function ShopByGod() {
  return (
    <section aria-labelledby="gods-heading" className="container-site pb-8 pt-2 sm:pb-12">
      <SectionHeading id="gods-heading" title="Shop by Deity" />
      <ul className="grid snap-x snap-mandatory auto-cols-[38%] grid-flow-col gap-3 overflow-x-auto pb-2 sm:snap-none sm:grid-flow-row sm:grid-cols-3 lg:grid-cols-6">
        {DEITIES.map((d) => (
          <li key={d.slug} className="min-w-0 snap-start">
            <Link
              href={`/shop?god=${d.slug}`}
              className="group flex h-full flex-col items-center gap-2 rounded-xl border border-gold-deep/25 bg-cream px-2 pb-3 pt-2 text-center text-maroon transition-colors hover:border-gold-deep hover:bg-cream-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-maroon"
            >
              <span className="relative grid aspect-[4/5] w-full max-w-36 place-items-center rounded-t-[50%] border border-gold-deep/40 bg-cream-dark transition-colors group-hover:border-gold-deep group-focus-visible:border-gold-deep">
                {deityImages[d.slug] ? (
                  <Image
                    src={deityImages[d.slug]}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 38vw, 144px"
                    className="object-contain px-2 pb-2 pt-4"
                  />
                ) : (
                  <span aria-hidden="true" className="text-2xl">{d.symbol}</span>
                )}
              </span>
              <span className="text-xs font-semibold leading-tight sm:text-sm">
                {d.name.replace("Goddess ", "").replace("Lord ", "")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
