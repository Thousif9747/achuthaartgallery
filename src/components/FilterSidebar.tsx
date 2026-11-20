"use client";

import { DEITIES, SORT_OPTIONS } from "@/lib/categories";
import type { SortValue } from "@/lib/categories";

export type FilterState = {
  god: string;
  materials: string[];
  minPrice: string;
  maxPrice: string;
  sort: SortValue;
};

type Props = {
  state: FilterState;
  onChange: (patch: Partial<FilterState>) => void;
  materials: string[];
  onClear: () => void;
};

/** Price + +material + deity filter panel (shared between desktop aside and mobile drawer). */
export default function FilterSidebar({ state, onChange, materials, onClear }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-maroon">Filters</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-brown-light underline-offset-4 hover:text-maroon hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Deity */}
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-brown-light">God / Deity</legend>
        <ul className="space-y-1.5">
          <li>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm">
              <input
                type="radio"
                name="god"
                checked={!state.god}
                onChange={() => onChange({ god: "" })}
                className="h-4 w-4 accent-maroon"
              />
              All deities
            </label>
          </li>
          {DEITIES.map((d) => (
            <li key={d.slug}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                <input
                  type="radio"
                  name="god"
                  checked={state.god === d.slug}
                  onChange={() => onChange({ god: d.slug })}
                  className="h-4 w-4 accent-maroon"
                />
                {d.name}
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      {/* Material */}
      {materials.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-brown-light">Material</legend>
          <ul className="space-y-1.5">
            {materials.map((m) => (
              <li key={m}>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={state.materials.includes(m)}
                    onChange={() =>
                      onChange({
                        materials: state.materials.includes(m)
                          ? state.materials.filter((x) => x !== m)
                          : [...state.materials, m],
                      })
                    }
                    className="h-4 w-4 accent-maroon"
                  />
                  {m}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      {/* Price range */}
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-brown-light">Price range (₹)</legend>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="min-price">Minimum price</label>
          <input
            id="min-price"
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Min"
            value={state.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            className="input !py-2 text-sm"
          />
          <span aria-hidden="true" className="text-brown-light">–</span>
          <label className="sr-only" htmlFor="max-price">Maximum price</label>
          <input
            id="max-price"
            type="number"
            min={0}
            inputMode="numeric"
            placeholder="Max"
            value={state.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            className="input !py-2 text-sm"
          />
        </div>
      </fieldset>

      {/* Sort */}
      <fieldset>
        <label htmlFor="sort" className="mb-2 block text-xs font-bold uppercase tracking-wider text-brown-light">
          Sort by
        </label>
        <select
          id="sort"
          value={state.sort}
          onChange={(e) => onChange({ sort: e.target.value as SortValue })}
          className="input !py-2 text-sm"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </fieldset>
    </div>
  );
}
