import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
const homeCategories = [
  { name: "Brass Idols", href: "/category/brass?q=idol", image: "/products/brass-ganesha-idol-1.jpg" },
  { name: "Pooja Essentials", href: "/shop?q=pooja", image: "/products/brass-kuthu-vilakku-1.jpg" },
  { name: "Devotional Art", href: "/category/thanjavur-painting", image: "/products/venkateswara-thanjavur-gold-foil-1.jpg" },
  { name: "Home Decor", href: "/shop?q=decor", image: "/products/brass-urli-decor-bowl-1.jpg" },
];

export default function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="container-site py-8 sm:py-11">
      <div className="temple-divider" aria-hidden="true">
        <span />
      </div>
      <h2 id="categories-heading" className="mb-7 scroll-mt-12 text-center text-3xl font-bold text-maroon sm:text-5xl">
        Shop by Category
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {homeCategories.map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className="card group relative overflow-hidden rounded-lg border border-gold-deep/50 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <span className="relative block aspect-square overflow-hidden bg-cream-dark">
              <Image
                src={cat.image}
                alt=""
                fill
                sizes="(max-width: 1023px) 50vw, 25vw"
                className="object-contain p-2 sm:p-3"
              />
            </span>
            <span className="flex min-h-14 items-center justify-center gap-2 border-t border-gold bg-maroon px-3 py-2 text-center text-cream sm:px-4">
              <span className="font-display text-sm font-bold sm:text-base">
                {cat.name}
              </span>
              <ChevronRight size={16} className="shrink-0 text-gold-light" aria-hidden="true" />
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl ring-gold-deep transition-all group-hover:ring-2 group-hover:ring-inset"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
