"use client";

import { useState } from "react";
import { Flame } from "lucide-react";

export default function HeroDiya() {
  const [lit, setLit] = useState(false);
  const lampClass = lit ? "hero-diya is-lit" : "hero-diya";

  return (
    <div className="mt-1 flex justify-center sm:mt-2">
      <button
        type="button"
        onClick={() => setLit((current) => !current)}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gold/50 px-3 text-xs font-semibold text-gold-light hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
      >
        <Flame size={15} aria-hidden="true" />
        {lit ? "Put Out Diya" : "Light a Diya"}
      </button>
      <span className="sr-only" role="status">{lit ? "The diya is lit." : ""}</span>
      <div className={`${lampClass} hero-diya-left`} aria-hidden="true">
        <span />
      </div>
      <div className={`${lampClass} hero-diya-right`} aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
