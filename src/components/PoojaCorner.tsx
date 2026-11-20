"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import WhatsAppIcon from "./WhatsAppIcon";

type Arrangement = {
  space: string;
  pieces: { slug: string; name: string; image: string; placement: number }[];
};

export default function PoojaCorner({ arrangements }: { arrangements: Arrangement[] }) {
  const [selected, setSelected] = useState(0);
  const arrangement = arrangements[selected];
  if (!arrangement) return null;

  const message = [
    `Hello Achyutha Art Gallery, I'd like help setting up my pooja space (${arrangement.space}).`,
    "",
    ...arrangement.pieces.map(({ name }) => `• ${name}`),
    "",
    "Could you help me with sizing and availability?",
  ].join("\n");

  return (
    <section aria-labelledby="pooja-corner-heading" className="container-site pb-10 sm:pb-14">
      <div className="rounded-2xl border border-gold-deep/35 bg-cream-dark px-3 py-5 sm:p-8">
        <SectionHeading id="pooja-corner-heading" title="Build Your Pooja Corner" />
        <fieldset className="mx-auto mb-4 max-w-lg">
          <legend className="mb-2 text-center text-sm font-medium text-maroon">Choose your space</legend>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {arrangements.map(({ space }, index) => (
              <label key={space} className="cursor-pointer">
                <input
                  type="radio"
                  name="pooja-space"
                  className="peer sr-only"
                  checked={index === selected}
                  onChange={() => setSelected(index)}
                />
                <span className="flex min-h-11 items-center justify-center rounded-lg border border-gold-deep/40 bg-cream px-1 text-center text-xs font-semibold text-maroon motion-safe:transition-colors peer-checked:border-gold peer-checked:bg-maroon peer-checked:text-gold-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-maroon sm:text-sm">
                  {space}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <details className="mx-auto mb-4 max-w-3xl rounded-lg border border-gold-deep/25 bg-cream text-maroon">
          <summary className="min-h-11 cursor-pointer px-3 py-3 text-sm font-semibold">Style a Mandir</summary>
          <div
            aria-label={`${arrangement.space} arrangement illustration`}
            className="relative mx-3 grid h-44 grid-cols-3 grid-rows-2 rounded-t-[4rem] border-x-4 border-t-4 border-double border-gold-deep/60 bg-[radial-gradient(ellipse_at_top,#fff6d8,#dfc39d)] sm:h-60"
          >
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 border-t border-gold bg-maroon" />
            {arrangement.pieces.map((piece) => (
              <Link
                key={piece.slug}
                href={`/product/${piece.slug}`}
                aria-label={piece.name}
                className={`relative mx-auto w-4/5 max-w-32 overflow-hidden rounded-sm border border-gold-deep/40 bg-cream shadow-sm hover:ring-2 hover:ring-gold-deep ${
                  piece.placement === 2 ? "col-start-2 row-start-1 mt-3" : piece.placement === 1 ? "col-start-3 row-start-2 mb-3" : "col-start-1 row-start-2 mb-3"
                }`}
              >
                <Image src={piece.image} alt="" fill sizes="128px" className="object-contain p-1" />
              </Link>
            ))}
          </div>
          <p className="px-3 py-2 text-xs text-brown">Illustrative layout. Check product dimensions before choosing a size.</p>
        </details>
        <ul aria-label={`${arrangement.space} pieces`} className="mx-auto grid max-w-3xl gap-2 sm:grid-cols-3 sm:gap-3">
          {arrangement.pieces.map((piece) => (
            <li key={piece.slug}>
              <Link
                href={`/product/${piece.slug}`}
                className="flex h-full items-center gap-3 rounded-lg border border-gold-deep/20 bg-cream p-2 text-maroon hover:border-gold-deep hover:underline sm:flex-col sm:gap-2 sm:text-center"
              >
                <span className="relative block size-16 shrink-0 overflow-hidden rounded-md bg-cream-dark sm:aspect-[4/3] sm:h-auto sm:w-full">
                  <Image src={piece.image} alt="" fill sizes="(max-width: 639px) 64px, 240px" className="object-contain p-1" />
                </span>
                <span className="text-sm font-semibold leading-snug sm:px-2 sm:pb-2">{piece.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 text-center">
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            <WhatsAppIcon className="size-5" />
            Ask about this setup
          </a>
        </div>
      </div>
    </section>
  );
}
