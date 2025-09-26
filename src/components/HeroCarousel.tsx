// src/components/HeroCarousel.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = {
  src: string;
  alt: string;
  heading: string;
  subheading?: string;
  cta?: { label: string; href: string };
  imagePosition?: string; // es. "center 35%"
};

type Props = {
  slides: Slide[];
  autoPlay?: boolean;
  interval?: number; // ms
  className?: string;
  heightClass?: string; // es: "h-[60vh] md:h-[70vh]"
};

export default function HeroCarousel({
  slides,
  autoPlay = true,
  interval = 6000,
  className = "",
  heightClass = "h-[60vh] md:h-[70vh]",
}: Props) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const hovering = useRef(false);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  // Autoplay (pausa su hover)
  useEffect(() => {
    if (!autoPlay || count <= 1) return;
    if (hovering.current) return;
    const id = setInterval(next, interval);
    return () => clearInterval(id);
  }, [autoPlay, count, interval, next, index]);

  if (count === 0) return null;

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl border border-neutral-800 ${className}`}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      aria-roledescription="carousel"
    >
      {/* SLIDES */}
      {slides.map((s, i) => (
        <div
          key={s.src + i}
          className={
            "absolute inset-0 transition-opacity duration-700 will-change-[opacity] " +
            (i === index
              ? "opacity-100 pointer-events-auto z-10"
              : "opacity-0 pointer-events-none z-0")
          }
          aria-hidden={i !== index}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: s.imagePosition ?? "center" }}
          />
          {/* gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-0" />

          {/* copy + CTA */}
          <div className="absolute inset-0 z-10 flex items-end md:items-center">
            <div className="mx-auto max-w-6xl w-full px-4 py-8 md:py-0">
              <div className="w-full md:max-w-xl lg:max-w-2xl">
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  {s.heading}
                </h1>
                {s.subheading && (
                  <p className="mt-3 text-neutral-200 md:text-lg">
                    {s.subheading}
                  </p>
                )}
                {s.cta && (
                  <div className="mt-5">
                    <Link
                      href={s.cta.href}
                      className="inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-sm md:text-base font-medium text-white shadow hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900 transition"
                    >
                      {s.cta.label}
                      <span aria-hidden className="ml-1">→</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* NAV ARROWS (fuori dal map, sempre cliccabili) */}
      {count > 1 && (
        <div className="absolute inset-0 z-30 flex items-center justify-between px-2 md:px-4 pointer-events-none select-none">
          <button
            type="button"
            onClick={prev}
            aria-label="Slide precedente"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur border border-white/20 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            {/* icona ← */}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M15.41 7.41L14 6l-6 6l6 6l1.41-1.41L10.83 12z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Slide successiva"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/40 backdrop-blur border border-white/20 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
          >
            {/* icona → */}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M8.59 16.59L10 18l6-6l-6-6l-1.41 1.41L13.17 12z" />
            </svg>
          </button>
        </div>
      )}

      {/* DOTS */}
      {count > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Vai alla slide ${i + 1}`}
              className={
                "h-2 w-2 rounded-full transition " +
                (i === index ? "bg-white" : "bg-white/40 hover:bg-white/70")
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
