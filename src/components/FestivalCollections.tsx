"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

export type Festival = { name: string; pieces: { slug: string; name: string; image: string }[] };

export default function FestivalCollections({ festivals }: { festivals: Festival[] }) {
  const [active, setActive] = useState(0);
  const festival = festivals[active];
  if (!festival) return null;

  return (
    <section aria-labelledby="festival-heading" className="container-site pb-10 sm:pb-14">
      <SectionHeading id="festival-heading" title="Festival Collections" />
      <div className="mb-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a festival">
        {festivals.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="min-h-11 rounded-md border border-gold-deep/35 bg-cream px-3 text-xs font-semibold text-maroon motion-safe:transition-colors aria-pressed:border-gold aria-pressed:bg-maroon aria-pressed:text-gold-light sm:text-sm"
          >
            {name}
          </button>
        ))}
      </div>
      <ul aria-label={`${festival.name} collection`} className="mx-auto grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
        {festival.pieces.map(({ slug, name, image }) => (
          <li key={slug}>
            <Link href={`/product/${slug}`} className="group flex h-full flex-col gap-2 rounded-lg border border-gold-deep/25 bg-cream-dark p-1.5 text-center text-xs font-semibold text-maroon hover:border-gold-deep hover:underline sm:p-3 sm:text-sm">
              <span className="relative block aspect-square w-full">
                <Image src={image} alt="" fill sizes="(max-width: 639px) 33vw, 240px" className="object-contain p-1" />
              </span>
              <span className="break-words pb-1">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
