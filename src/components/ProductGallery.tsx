"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Minus, Plus, Scan, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { productImageStyle } from "@/lib/utils";

const initialView = { scale: 1, x: 0, y: 0 };
const maximumZoom = 4;
const controlClass = "grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white/15 disabled:opacity-40";

type Point = { x: number; y: number };

function constrain(view: typeof initialView, width: number, height: number) {
  const maxX = width * (view.scale - 1) / 2;
  const maxY = height * (view.scale - 1) / 2;
  return {
    scale: view.scale,
    x: Math.max(-maxX, Math.min(maxX, view.x)),
    y: Math.max(-maxY, Math.min(maxY, view.y)),
  };
}

export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [view, setView] = useState(initialView);
  const viewport = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const images = product.images.length ? product.images : ["/products/cat-silver.jpg"];
  const imageLabel = `${product.name} — view ${active + 1}`;
  const crop = productImageStyle(product, active);

  function reset() {
    pointers.current.clear();
    setView(initialView);
  }

  function showImage(index: number) {
    reset();
    setActive(index);
  }

  function changeZoom(amount: number) {
    const { clientWidth = 0, clientHeight = 0 } = viewport.current ?? {};
    setView((current) => {
      const scale = Math.max(1, Math.min(maximumZoom, current.scale + amount));
      const ratio = scale / current.scale;
      return constrain({ scale, x: current.x * ratio, y: current.y * ratio }, clientWidth, clientHeight);
    });
  }

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const next = { x: event.clientX, y: event.clientY };
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, next);
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();

    if (!other) {
      setView((current) => current.scale === 1 ? current : constrain({
        ...current,
        x: current.x + next.x - previous.x,
        y: current.y + next.y - previous.y,
      }, width, height));
      return;
    }

    const previousDistance = Math.hypot(previous.x - other.x, previous.y - other.y);
    if (previousDistance === 0) return;
    const factor = Math.hypot(next.x - other.x, next.y - other.y) / previousDistance;
    const anchorX = (previous.x + other.x) / 2 - left - width / 2;
    const anchorY = (previous.y + other.y) / 2 - top - height / 2;

    setView((current) => {
      const scale = Math.max(1, Math.min(maximumZoom, current.scale * factor));
      const ratio = scale / current.scale;
      return constrain({
        scale,
        x: anchorX + (current.x - anchorX) * ratio + (next.x - previous.x) / 2,
        y: anchorY + (current.y - anchorY) * ratio + (next.y - previous.y) / 2,
      }, width, height);
    });
  }

  function releasePointer(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  return (
    <div>
      <Dialog.Root onOpenChange={(open) => { if (!open) reset(); }}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label={`Open full-screen image of ${imageLabel}`}
            className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl border border-gold-deep/20 bg-white shadow-card"
          >
            <Image src={images[active]} alt="" fill priority sizes="(max-width: 1024px) 100vw, 560px" className="object-contain" style={crop} />
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-2 text-xs font-medium text-white">
              <Scan size={14} aria-hidden="true" /> Zoom photo
            </span>
          </button>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Content className="fixed inset-0 z-[60] flex flex-col bg-black text-white outline-none">
            <div className="flex items-center justify-between gap-3 px-4 py-2">
              <div className="min-w-0">
                <Dialog.Title className="truncate text-sm font-semibold sm:text-base">{product.name}</Dialog.Title>
                <Dialog.Description className="text-xs text-white/75">Image {active + 1} of {images.length}</Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close photo viewer" className={`${controlClass} shrink-0`}>
                  <X size={20} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>
            <div
              ref={viewport}
              className={`relative min-h-0 flex-1 touch-none overflow-hidden select-none ${view.scale > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
              onPointerDown={trackPointer}
              onPointerMove={movePointer}
              onPointerUp={releasePointer}
              onPointerCancel={releasePointer}
              onLostPointerCapture={releasePointer}
            >
              <Image
                src={images[active]}
                alt={imageLabel}
                fill
                sizes="100vw"
                draggable={false}
                className="pointer-events-none object-contain"
                style={{ ...crop, transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
              />
            </div>
            <div className="flex items-center justify-center gap-2 px-2 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {images.length > 1 && (
                <button type="button" aria-label="Previous image" className={controlClass} disabled={active === 0} onClick={() => showImage(active - 1)}>
                  <ChevronLeft size={19} aria-hidden="true" />
                </button>
              )}
              <button type="button" aria-label="Zoom out" className={controlClass} disabled={view.scale <= 1} onClick={() => changeZoom(-0.5)}>
                <Minus size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Reset zoom" className={`${controlClass} w-14 text-xs tabular-nums`} onClick={reset}>
                {Math.round(view.scale * 100)}%
              </button>
              <button type="button" aria-label="Zoom in" className={controlClass} disabled={view.scale >= maximumZoom} onClick={() => changeZoom(0.5)}>
                <Plus size={19} aria-hidden="true" />
              </button>
              {images.length > 1 && (
                <button type="button" aria-label="Next image" className={controlClass} disabled={active === images.length - 1} onClick={() => showImage(active + 1)}>
                  <ChevronRight size={19} aria-hidden="true" />
                </button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto" role="group" aria-label="Product images">
          {images.map((image, index) => (
            <button
              key={image + index}
              type="button"
              aria-pressed={index === active}
              aria-label={`Show image ${index + 1}`}
              onClick={() => showImage(index)}
              className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                index === active ? "border-gold-deep" : "border-transparent hover:border-gold"
              }`}
            >
              <Image src={image} alt="" fill sizes="64px" className="object-contain" style={productImageStyle(product, index)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
