"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  products: Parameters<typeof ProductCard>[0]["product"][];
  className?: string;
};

/**
 * Snitch-style product carousel: horizontal snap rail with
 * nudge-horizontal arrows and a hidden scrollbar.
 */
export function ProductRail({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  products,
  className,
}: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 320), behavior: "smooth" });
  };

  return (
    <section className={cn("relative border-b border-line py-14 sm:py-16", className)}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow={eyebrow ?? "New arrivals"}
            title={title}
            description={description}
            href={href}
            linkLabel={linkLabel}
          />
          {/* Arrows */}
          <div className="hidden shrink-0 gap-2 pb-1 sm:flex">
            <button
              type="button"
              onClick={() => nudge(-1)}
              disabled={!canLeft}
              aria-label="Scroll left"
              className={cn(
                "group grid h-11 w-11 place-items-center rounded-full border border-black/15 bg-white text-black transition-all duration-300",
                canLeft
                  ? "hover:border-black hover:bg-black hover:text-white"
                  : "cursor-default opacity-30",
              )}
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              disabled={!canRight}
              aria-label="Scroll right"
              className={cn(
                "group grid h-11 w-11 place-items-center rounded-full border border-black/15 bg-white text-black transition-all duration-300",
                canRight
                  ? "hover:border-black hover:bg-black hover:text-white"
                  : "cursor-default opacity-30",
              )}
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:gap-4 sm:px-6 lg:px-[max(1.5rem,calc((100vw-1440px)/2+1.5rem))]"
      >
        {products.map((product) => (
          <div key={product.id} className="w-[46vw] shrink-0 snap-start sm:w-[300px] lg:w-[318px]">
            <ProductCard product={product} className="h-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
