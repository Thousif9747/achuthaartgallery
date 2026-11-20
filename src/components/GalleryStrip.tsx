import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

/** Instagram-style photo strip on the home page. */
export default function GalleryStrip() {
  return (
    <section aria-labelledby="gallery-heading" className="container-site py-12 sm:py-16">
      <SectionHeading id="gallery-heading" title="From Our Gallery" eyebrow="@achyuthaartgallery" />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream-dark">
            <Image
              src={`/products/gallery-${i + 1}.jpg`}
              alt={`Achyutha Art Gallery craftsmanship photo ${i + 1}`}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 16vw"
              className="object-contain p-2"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
