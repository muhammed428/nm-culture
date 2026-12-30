"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Marquee } from "@/components/site/marquee";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Slide = {
  image: string;
  eyebrow: string;
  title: string;
  href: string;
  cta: string;
  position?: string;
};

/** Snitch-style full-bleed banner carousel: auto-fades, arrows, dots. */
const SLIDES: Slide[] = [
  {
    image: "/products/p10.jpeg",
    eyebrow: "Drop 001 · The anime capsule",
    title: "GRAPHIC LONGSLEEVES",
    href: "/shop?category=tees",
    cta: "Shop tees",
    position: "center 30%",
  },
  {
    image: "/products/p13.jpeg",
    eyebrow: "Baggy fits · wide legs · cargo",
    title: "BOTTOMS THAT FLOW",
    href: "/shop?category=bottoms",
    cta: "Shop bottoms",
    position: "center 40%",
  },
  {
    image: "/products/p6.jpeg",
    eyebrow: "Boxy shirts & denim layers",
    title: "THE LAYER GAME",
    href: "/shop?category=outerwear",
    cta: "Shop outerwear",
    position: "center 35%",
  },
  {
    image: "/products/p8.jpeg",
    eyebrow: "Two pieces, one move",
    title: "CO-ORD SETS",
    href: "/shop?category=sets",
    cta: "Shop sets",
    position: "center 45%",
  },
];

const AUTO_MS = 5000;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), AUTO_MS);
    return () => clearTimeout(t);
  }, [index, paused, go]);

  const slide = SLIDES[index];

  return (
    <section className="relative border-b border-line">
      {/* biome-ignore lint/a11y/noStaticElementInteractions: hover pauses autoplay; arrows + dots are the keyboard-accessible controls */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-ink-3 sm:aspect-[16/9] lg:aspect-[21/9]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SLIDES.map((s, i) => (
          <div
            key={s.image}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: s.position ?? "center" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-white via-white/10 to-transparent sm:via-transparent" />
          </div>
        ))}

        {/* Copy block */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12">
          <div key={slide.title} className="pointer-events-auto max-w-2xl animate-slide-up">
            <p className="text-[0.6rem] font-medium tracking-[0.24em] text-black/60 uppercase sm:text-[0.66rem]">
              {slide.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,5.4vw,4.6rem)] leading-[0.92] tracking-tight text-black uppercase sm:mt-3">
              {slide.title}
            </h1>
            <Link
              href={slide.href}
              className="mt-4 inline-flex h-11 items-center gap-2 bg-black px-7 text-[0.68rem] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-gold hover:text-black sm:mt-6 sm:h-12"
            >
              {slide.cta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Arrows — nudge-horizontal on hover */}
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous slide"
          className="absolute top-1/2 left-3 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-black backdrop-blur transition-opacity hover:opacity-100 sm:grid lg:left-5"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next slide"
          className="absolute top-1/2 right-3 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-black backdrop-blur transition-opacity hover:opacity-100 sm:grid lg:right-5"
        >
          <ArrowRight className="h-4 w-4" />
        </button>

        {/* Dots */}
        <div className="absolute right-0 bottom-3 left-0 flex items-center justify-center gap-2 sm:bottom-4">
          {SLIDES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === index ? "w-7 bg-black" : "w-1.5 bg-black/30 hover:bg-black/60",
              )}
            />
          ))}
        </div>
      </div>

      {/* Brand crawl under the hero */}
      <div className="overflow-hidden border-t border-line bg-ink-2 py-3">
        <Marquee
          items={site.marquee}
          className="font-display text-xl tracking-[0.1em] text-black uppercase sm:text-2xl"
        />
      </div>
    </section>
  );
}
