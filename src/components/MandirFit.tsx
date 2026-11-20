"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

const axes = ["Width", "Depth", "Height"] as const;

export type MeasuredPiece = {
  slug: string;
  name: string;
  dimensions: string;
  inches: number[];
};

export default function MandirFit({ pieces }: { pieces: MeasuredPiece[] }) {
  const [space, setSpace] = useState<number[] | null>(null);
  const fits = space ? pieces.filter(({ inches }) => inches.every((size, index) => size <= space[index] + 1e-9)) : [];

  function checkFit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const factor = fields.get("unit") === "cm" ? 2.54 : 1;
    setSpace(axes.map((axis) => Number(fields.get(axis)) / factor));
  }

  return (
    <section aria-labelledby="mandir-fit-heading" className="container-site pb-10 sm:pb-14">
      <div className="rounded-2xl border border-gold-deep/35 bg-cream-dark px-3 py-5 sm:p-8">
        <SectionHeading id="mandir-fit-heading" title="Will It Fit My Mandir?" />
        <form onSubmit={checkFit} className="mx-auto max-w-xl">
          <p className="mb-3 text-sm text-maroon">Measure the usable space inside your shelf or mandir.</p>
          <div className="grid grid-cols-3 gap-2">
            {axes.map((axis) => (
              <label key={axis} className="min-w-0 text-xs font-semibold text-maroon sm:text-sm">
                {axis}
                <input name={axis} type="number" min="0.01" step="any" inputMode="decimal" required className="input mt-1 w-full" />
              </label>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-end gap-2">
            <label className="text-xs font-semibold text-maroon sm:text-sm">
              Unit
              <select name="unit" className="input mt-1 block">
                <option value="in">Inches</option>
                <option value="cm">Centimetres</option>
              </select>
            </label>
            <button type="submit" className="btn btn-green min-h-11">Check fit</button>
          </div>
        </form>
        {space && (
          <div className="mx-auto mt-4 max-w-xl border-t border-gold-deep/25 pt-3">
            <p role="status" className="text-sm font-semibold text-maroon">
              {fits.length > 0 ? `${fits.length} measured ${fits.length === 1 ? "piece fits" : "pieces fit"}` : "No measured pieces fit these dimensions."}
            </p>
            {fits.length > 0 && (
              <ul className="mt-2 divide-y divide-gold-deep/20">
                {fits.map(({ slug, name, dimensions }) => (
                  <li key={slug} className="py-2 text-sm text-maroon">
                    <Link href={`/product/${slug}`} className="font-semibold underline underline-offset-2">{name}</Link>
                    <span className="block text-xs text-brown">{dimensions}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-xs text-brown">Matches use listed width × depth × height for the size shown. <Link href="/contact" className="underline">Ask the gallery</Link> about measurement gaps or clearance.</p>
          </div>
        )}
      </div>
    </section>
  );
}
