"use client";

import { useState } from "react";
import Link from "next/link";
import { useFavorites } from "@/store/favorites";
import { whatsappLink } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import FavoriteButton from "./FavoriteButton";

export type ShortlistPiece = {
  slug: string;
  name: string;
  material: string;
  dimensions?: string;
  price: number;
  samplePrice?: boolean;
  sizes: string[];
};

export default function FavoritesPlanner({ catalog }: { catalog: ShortlistPiece[] }) {
  const saved = useFavorites((state) => state.slugs);
  const [comparison, setComparison] = useState<string[]>([]);
  const [visitDate, setVisitDate] = useState("");
  const [visitSelection, setVisitSelection] = useState<string[]>([]);
  const pieces = saved.flatMap((slug) => {
    const piece = catalog.find((candidate) => candidate.slug === slug);
    return piece ? [piece] : [];
  });
  const compared = pieces.filter(({ slug }) => comparison.includes(slug));
  const visitPieces = pieces.filter(({ slug }) => visitSelection.includes(slug));
  const shortlistMessage = [
    "Hello Achyutha Art Gallery, I’ve shortlisted these pieces:",
    ...pieces.map(({ name }) => `• ${name}`),
    "Could you help me choose?",
  ].join("\n");
  const message = [
    "Hello Achyutha Art Gallery, I’d like to plan a showroom visit.",
    visitDate ? `Preferred date: ${visitDate}` : "",
    ...visitPieces.map(({ name }) => `• ${name}`),
    "Could you confirm a suitable time and availability?",
  ].filter(Boolean).join("\n");

  return (
    <>
      {pieces.length ? (
        <ul className="mb-8 grid gap-2 sm:grid-cols-2">
          {pieces.map((piece) => (
            <li key={piece.slug} className="rounded-lg border border-gold-deep/25 bg-cream-dark p-3">
              <div className="flex items-center justify-between gap-3">
                <Link href={`/product/${piece.slug}`} className="text-sm font-semibold text-maroon hover:underline">{piece.name}</Link>
                <FavoriteButton slug={piece.slug} name={piece.name} />
              </div>
              <label className="inline-flex min-h-11 items-center gap-2 text-sm text-maroon">
                <input
                  type="checkbox"
                  checked={comparison.includes(piece.slug)}
                  disabled={compared.length >= 3 && !comparison.includes(piece.slug)}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setComparison((current) => checked
                      ? [...current.filter((slug) => saved.includes(slug)), piece.slug]
                      : current.filter((slug) => slug !== piece.slug));
                  }}
                />
                Compare
              </label>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-8 text-sm text-maroon">Tap the heart on any piece to save it here. <Link href="/shop" className="font-semibold underline">Browse the shop</Link>.</p>
      )}
      {pieces.length > 0 && (
        <a href={whatsappLink(shortlistMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-green mb-8">
          Share favorites on WhatsApp
        </a>
      )}
      <section aria-labelledby="compare-heading" className="mb-10">
        <h2 id="compare-heading" className="mb-2 font-display text-2xl font-bold text-maroon">Compare Pieces</h2>
        {compared.length < 2 ? (
          <p className="text-sm text-maroon">Select two or three saved pieces to compare.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gold-deep/25" role="region" aria-label="Comparison table" tabIndex={0}>
            <table className="w-full border-collapse text-left text-sm text-maroon">
              <thead className="bg-maroon text-cream">
                <tr>
                  <th scope="col" className="sticky left-0 bg-maroon p-3">Detail</th>
                  {compared.map(({ slug, name }) => (
                    <th key={slug} scope="col" className="min-w-36 p-3"><Link href={`/product/${slug}`} className="hover:underline">{name}</Link></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Material", values: compared.map(({ material }) => material) },
                  { label: "Dimensions", values: compared.map(({ dimensions }) => dimensions || "Ask the gallery") },
                  { label: "Price", values: compared.map(({ price, sizes, samplePrice }) => `${samplePrice ? "Sample: " : sizes.length ? "From " : ""}${formatPrice(price)}`) },
                  { label: "Sizes", values: compared.map(({ sizes }) => sizes.join(", ") || "See product details") },
                ].map(({ label, values }) => (
                  <tr key={label} className="border-t border-gold-deep/25">
                    <th scope="row" className="sticky left-0 bg-cream p-3">{label}</th>
                    {values.map((value, index) => <td key={compared[index].slug} className="p-3 align-top">{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <section id="showroom-visit" aria-labelledby="visit-heading" className="scroll-mt-28 rounded-xl border border-gold-deep/25 bg-cream-dark p-4 sm:p-6">
        <h2 id="visit-heading" className="mb-3 font-display text-2xl font-bold text-maroon">Plan a Showroom Visit</h2>
        <label className="mb-4 block max-w-xs text-sm font-medium text-maroon">
          Preferred day (optional)
          <input type="date" value={visitDate} onChange={(event) => setVisitDate(event.target.value)} className="input mt-1 block w-full" />
        </label>
        {pieces.length > 0 && (
          <fieldset className="mb-4 text-sm text-maroon">
            <legend className="font-semibold">Pieces you’d like to see</legend>
            {pieces.map(({ slug, name }) => (
              <label key={slug} className="flex min-h-11 items-center gap-2">
                <input type="checkbox" checked={visitSelection.includes(slug)} onChange={(event) => {
                  const checked = event.target.checked;
                  setVisitSelection((current) => checked ? [...current, slug] : current.filter((item) => item !== slug));
                }} />
                {name}
              </label>
            ))}
          </fieldset>
        )}
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-green">Request a visit on WhatsApp</a>
      </section>
    </>
  );
}
