"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export type Gift = {
  slug: string;
  name: string;
  image: string;
  price: number;
  hasSizes: boolean;
};

const budgets = [
  { label: "Up to ₹3,000", limit: 3000 },
  { label: "Up to ₹7,000", limit: 7000 },
  { label: "Any budget", limit: Infinity },
];

const choiceClass = "flex min-h-11 items-center justify-center rounded-md border border-gold-deep/30 bg-cream px-1 text-center text-xs font-semibold text-maroon motion-safe:transition-colors peer-checked:border-gold peer-checked:bg-maroon peer-checked:text-gold-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-maroon sm:text-sm";

export default function GiftFinder({ occasions }: { occasions: { name: string; gifts: Gift[] }[] }) {
  const [occasion, setOccasion] = useState(0);
  const [budget, setBudget] = useState(1);
  const results = (occasions[occasion]?.gifts ?? [])
    .filter((gift) => gift.price <= budgets[budget].limit)
    .slice(0, 3);

  return (
    <section aria-labelledby="gift-finder-heading" className="container-site pb-10 sm:pb-14">
      <div className="rounded-2xl border border-gold-deep/35 bg-cream px-3 py-5 sm:p-8">
        <SectionHeading id="gift-finder-heading" title="Devotional Gift Finder" />
        <div className="mx-auto mb-4 grid max-w-3xl gap-3 sm:grid-cols-2 sm:gap-5">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-medium text-maroon">Occasion</legend>
            <div className="grid grid-cols-3 gap-1.5">
              {occasions.map(({ name }, index) => (
                <label key={name} className="cursor-pointer">
                  <input type="radio" name="gift-occasion" className="peer sr-only" checked={occasion === index} onChange={() => setOccasion(index)} />
                  <span className={choiceClass}>{name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-medium text-maroon">Budget</legend>
            <div className="grid grid-cols-3 gap-1.5">
              {budgets.map(({ label }, index) => (
                <label key={label} className="cursor-pointer">
                  <input type="radio" name="gift-budget" className="peer sr-only" checked={budget === index} onChange={() => setBudget(index)} />
                  <span className={choiceClass}>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <p className="sr-only" role="status">{results.length} matching gifts</p>
        {results.length > 0 ? (
          <ul aria-label="Matching gifts" className="mx-auto grid max-w-3xl gap-2 sm:grid-cols-3 sm:gap-3">
            {results.map((gift) => (
              <li key={gift.slug}>
                <Link href={`/product/${gift.slug}`} className="flex h-full items-center gap-3 rounded-lg border border-gold-deep/20 bg-cream-dark p-2 text-maroon hover:border-gold-deep hover:underline sm:flex-col sm:gap-2 sm:text-center">
                  <span className="relative size-16 shrink-0 rounded-md bg-cream sm:aspect-[4/3] sm:h-auto sm:w-full">
                    <Image src={gift.image} alt="" fill sizes="(max-width: 639px) 64px, 240px" className="object-contain p-1" />
                  </span>
                  <span className="text-sm font-semibold leading-snug sm:px-2 sm:pb-2">
                    {gift.name}
                    <span className="mt-1 block text-xs">{gift.hasSizes ? "From " : ""}{formatPrice(gift.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-4 text-center text-sm text-maroon">No gifts match this budget. Try a higher budget or another occasion.</p>
        )}
      </div>
    </section>
  );
}
