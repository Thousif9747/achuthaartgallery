"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { PackageSearch, SlidersHorizontal, X } from "lucide-react";
import FilterSidebar, { type FilterState } from "./FilterSidebar";
import ProductCard from "./ProductCard";
import { filterProducts, getAllMaterials } from "@/lib/products";
import { categoryName, deityName, type SortValue } from "@/lib/categories";
import type { Product } from "@/lib/types";

const PAGE_SIZE = 12;

/**
 * URL-query-driven shop engine, shared by /shop and /category/[slug].
 * Wrapped in <Suspense> by both pages because it reads useSearchParams
 * (required for static export).
 */
export default function ShopClient({
  source,
  fixedCategory,
  heading,
}: {
  source: Product[];
  /** set on /category pages — category filter comes from the path, not the query */
  fixedCategory?: string;
  heading: string;
}) {
  const router = useRouter();
  const params = useSearchParams();

  const state: FilterState = useMemo(
    () => ({
      god: params.get("god") ?? "",
      materials: (params.get("materials") ?? "").split(",").filter(Boolean),
      minPrice: params.get("min") ?? "",
      maxPrice: params.get("max") ?? "",
      sort: (params.get("sort") as SortValue) ?? "featured",
    }),
    [params],
  );
  const query = params.get("q") ?? "";

  /** Update the URL without a real navigation (static-export friendly). */
  function setParams(patch: Partial<FilterState> & { q?: string }) {
    const next = new URLSearchParams(params.toString());
    const apply = (key: string, value?: string) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    };
    if ("god" in patch) apply("god", patch.god);
    if ("materials" in patch) apply("materials", patch.materials?.join(","));
    if ("minPrice" in patch) apply("min", patch.minPrice);
    if ("maxPrice" in patch) apply("max", patch.maxPrice);
    if ("sort" in patch) apply("sort", patch.sort);
    if ("q" in patch) apply("q", patch.q);
    router.replace(`?${next.toString()}`, { scroll: false });
  }

  const results = useMemo(
    () =>
      filterProducts(
        source,
        {
          deity: state.god || undefined,
          materials: state.materials,
          minPrice: state.minPrice === "" ? undefined : Number(state.minPrice),
          maxPrice: state.maxPrice === "" ? undefined : Number(state.maxPrice),
          query,
        },
        state.sort,
      ),
    [source, state, query],
  );

  const [visible, setVisible] = useState(PAGE_SIZE);
  const shown = results.slice(0, visible);
  const materials = useMemo(() => getAllMaterials(), []);

  function clearAll() {
    setParams({ god: "", materials: [], minPrice: "", maxPrice: "", q: "" });
  }

  const activeText = [
    fixedCategory ? categoryName(fixedCategory) : "All products",
    state.god && `· ${deityName(state.god)}`,
    query && `· “${query}”`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="container-site grid gap-8 py-8 lg:grid-cols-[270px_1fr] lg:py-12">
      {/* Desktop filters */}
      <aside aria-label="Product filters" className="card sticky top-28 hidden h-fit self-start p-5 lg:block">
        <FilterSidebar
          state={state}
          onChange={setParams}
          materials={materials}
          onClear={clearAll}
        />
      </aside>

      {/* Results */}
      <section aria-label="Search results">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-maroon sm:text-3xl">{heading}</h1>
            <p className="mt-1 text-sm text-brown-light" aria-live="polite">
              {activeText} — {results.length} item{results.length === 1 ? "" : "s"}
            </p>
          </div>
          {/* Mobile filter trigger */}
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button type="button" className="btn-outline !px-4 !py-2 lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
              <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-xs overflow-y-auto bg-cream p-5 shadow-2xl outline-none">
                <div className="mb-4 flex items-center justify-between">
                  <Dialog.Title className="font-display text-lg font-bold text-maroon">Filters</Dialog.Title>
                  <Dialog.Close asChild>
                    <button type="button" aria-label="Close filters" className="rounded-full p-2 hover:bg-cream-dark">
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>
                <FilterSidebar
                  state={state}
                  onChange={setParams}
                  materials={materials}
                  onClear={clearAll}
                />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        {shown.length === 0 ? (
          <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <PackageSearch className="h-12 w-12 text-brown-light" aria-hidden="true" />
            <p className="font-display text-xl text-maroon">No products match your filters</p>
            <p className="max-w-sm text-sm text-brown-light">
              Try reducing the price range or clearing a filter — or ask us on WhatsApp, we stock
              much more than what is listed online.
            </p>
            <button type="button" onClick={clearAll} className="btn-gold mt-2">
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {shown.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 4} />
              ))}
            </div>
            {visible < results.length && (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-gold">
                  Load more ({results.length - visible} left)
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
