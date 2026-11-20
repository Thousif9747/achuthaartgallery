"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const slides = [
  {
    image: "/products/divine-living-showroom.webp",
    alt: "Illustrative gallery with a brass Nataraja and framed devotional paintings",
    title: "Devotional Art for Your Home",
  },
  {
    image: "/products/divine-home-hero.webp",
    alt: "Illustrative display of devotional art and traditional decor",
    title: "Bring Home Brass Ganesha",
  },
  {
    image: "/products/temple-heritage-showroom.webp",
    alt: "Illustrative temple-inspired gallery of devotional artwork",
    title: "Inspired by Temple Heritage",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  function move(offset: number) {
    setIndex((current) => (current + offset + slides.length) % slides.length);
  }

  useEffect(() => {
    if (!playing || hovered) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const updateTimer = () => {
      window.clearInterval(timer);
      if (!preference.matches) {
        timer = window.setInterval(() => {
          setIndex((current) => (current + 1) % slides.length);
        }, 5500);
      }
    };

    updateTimer();
    preference.addEventListener("change", updateTimer);
    return () => {
      window.clearInterval(timer);
      preference.removeEventListener("change", updateTimer);
    };
  }, [playing, hovered]);

  const controlClass =
    "grid size-11 place-items-center rounded-full text-maroon hover:bg-cream-dark sm:bg-maroon-dark sm:text-cream sm:hover:bg-maroon";

  return (
    <figure
      aria-label="Devotional showroom images"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="overflow-hidden">
        <div
          className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={slide.image}
              className="relative aspect-[16/9] w-full shrink-0 sm:aspect-[3/1]"
              aria-hidden={slideIndex !== index}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={slideIndex === 0}
                className="object-cover object-right sm:object-contain sm:object-center"
              />
              <p className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-md border border-gold/60 bg-maroon-dark px-3 py-1.5 font-display text-sm font-semibold leading-tight text-cream shadow-sm sm:bottom-5 sm:left-5 sm:px-4 sm:py-2.5 sm:text-xl lg:text-2xl">
                {slide.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="divine-image-caption flex items-center justify-between gap-2 sm:justify-end sm:gap-4">
        <span className="leading-tight">
          <span className="sm:hidden">Showroom illustrations</span>
          <span className="hidden sm:inline">Illustrative showroom images</span>
        </span>
        <div className="flex shrink-0 items-center sm:gap-2">
          <button type="button" className={controlClass} aria-label="Previous image" onClick={() => move(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span className="min-w-9 text-center tabular-nums">{index + 1} / {slides.length}</span>
          <button type="button" className={controlClass} aria-label="Next image" onClick={() => move(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${controlClass} motion-reduce:hidden`}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((current) => !current)}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
