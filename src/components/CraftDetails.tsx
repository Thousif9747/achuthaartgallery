"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

const painting = "/products/venkateswara-thanjavur-gold-foil-1.jpg";
const details = [
  { name: "Gold foil", x: "30%", y: "16%", description: "The gilded arch is finished with 22 kt gold foil over raised gesso." },
  { name: "Glass inlay", x: "51%", y: "30%", description: "Cut-glass inlay adds detail to the crown and the surrounding arch." },
  { name: "Teak frame", x: "92%", y: "89%", description: "A carved teak frame surrounds the painted wood panel." },
];

export default function CraftDetails() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="craft-heading" className="container-site pb-10 sm:pb-14">
      <SectionHeading id="craft-heading" title="Explore the Craft" />
      <div className="mx-auto grid max-w-3xl items-center gap-4 rounded-2xl border border-gold-deep/25 bg-cream-dark p-3 sm:grid-cols-2 sm:gap-6 sm:p-5">
        <div className="relative mx-auto w-full max-w-64">
          <Image src={painting} alt="Thanjavur painting of Venkateswara beneath a gilded arch" width={736} height={1016} sizes="256px" className="h-auto w-full rounded-lg" />
          {details.map((detail, index) => (
            <button
              key={detail.name}
              type="button"
              aria-label={detail.name}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-gold-light"
              style={{ left: detail.x, top: detail.y }}
            >
              <span aria-hidden="true" className={`grid size-7 place-items-center rounded-full border border-gold font-semibold shadow-sm ${active === index ? "bg-gold text-maroon-dark" : "bg-maroon-dark text-cream"}`}>{index + 1}</span>
            </button>
          ))}
        </div>
        <div>
          <div role="group" aria-label="Painting details" className="mb-3 flex flex-wrap gap-1.5">
            {details.map((detail, index) => (
              <button key={detail.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className="min-h-11 rounded-md border border-gold-deep/30 bg-cream px-2 text-xs font-semibold text-maroon aria-pressed:bg-maroon aria-pressed:text-gold-light">
                {detail.name}
              </button>
            ))}
          </div>
          <p role="status" className="min-h-12 text-sm text-maroon">{details[active].description}</p>
          <Link href="/product/venkateswara-thanjavur-gold-foil" className="inline-flex min-h-11 items-center text-sm font-semibold text-maroon underline">View the painting</Link>
        </div>
      </div>
    </section>
  );
}
