"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const CORAL = "#de6f51";

export type CategoryLane = {
  label: string;
  href: string;
  image: string;
  badge?: string;
};

type Props = {
  /** 9 columns × 3 rows, column-major — `null` is a blank cell. */
  columns: (CategoryLane | null)[][];
};

/**
 * SHOP BY CATEGORY as the customer's reference video shows it: ONE grid that
 * scrolls sideways, 3 rows × 9 columns, 25 tiles + 2 blank cells at row 3
 * columns 8–9. All three rows move together as a single unit (never stacked
 * vertically), the grid is rendered twice so the loop wraps seamlessly in both
 * directions, and it scrolls with touch, trackpad, mouse wheel or by tabbing
 * through the tiles.
 *
 * Smoothness rules (each one fixed a visible blink/stutter):
 *  - no layout reads inside the scroll handler — the set width and the scroll
 *    range are measured once and cached, so swiping never forces a reflow;
 *  - the loop wrap waits for scroll idle instead of interrupting momentum
 *    mid-fling (only the hard physical edges jump immediately);
 *  - every tile photo is decoded before the rail is on screen, so neither a
 *    swipe nor the wrap can land on an empty white cell;
 *  - no hover/entrance transform on the tiles — content passing under a
 *    stationary cursor must not scale, and the rail must not fade in while it
 *    is already being scrolled.
 */
export function CategoryRail({ columns }: Props) {
  const railRef = useRef<HTMLElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(0);
  const maxRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    const set = setRef.current;
    if (!rail || !set) return;

    const measure = () => {
      widthRef.current = set.getBoundingClientRect().width;
      maxRef.current = rail.scrollWidth - rail.clientWidth;
    };

    // Copy 1 and copy 2 are pixel-identical, so anchoring into copy 2 is
    // invisible — it only leaves runway in both directions for the loop.
    measure();
    if (widthRef.current > 0 && rail.scrollLeft < 1) {
      rail.scrollLeft = widthRef.current;
    }

    const jump = () => {
      const w = widthRef.current;
      if (w <= 0) return;
      const left = rail.scrollLeft;
      if (left < w / 2) rail.scrollLeft = left + w;
      else if (left > w * 1.5) rail.scrollLeft = left - w;
    };

    const cancel = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    // Wrap once scrolling goes idle so a fling is never cut short.
    const schedule = () => {
      cancel();
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        jump();
      }, 160);
    };

    const onScroll = () => {
      const w = widthRef.current;
      if (w <= 0) return;
      const left = rail.scrollLeft;
      // Hard guard: jump straight away rather than let a gesture hit the wall.
      if (left <= 24 || maxRef.current - left <= 24) {
        cancel();
        jump();
        return;
      }
      if (left < w / 2 || left > w * 1.5) schedule();
      else cancel();
    };

    // A plain mouse wheel scrolls the page; over the rail it scrubs sideways —
    // but hands control back to the page at either end of the loop.
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const next = rail.scrollLeft + event.deltaY;
      if (next <= 0 || next >= maxRef.current) return;
      event.preventDefault();
      rail.scrollLeft = next;
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    rail.addEventListener("wheel", onWheel, { passive: false });

    const observer = new ResizeObserver(() => {
      measure();
      if (rail.scrollLeft < 1) rail.scrollLeft = widthRef.current;
    });
    observer.observe(rail);

    // Warm the whole catalogue (both copies) as it approaches the viewport so
    // the first swipe — or the loop wrap — always lands on decoded photos.
    const warmup = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWarm(true);
          warmup.disconnect();
        }
      },
      { rootMargin: "1000px" },
    );
    warmup.observe(rail);

    return () => {
      cancel();
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("wheel", onWheel);
      observer.disconnect();
      warmup.disconnect();
    };
  }, []);

  const renderSet = (copy: number) => (
    <div
      ref={copy === 0 ? setRef : undefined}
      aria-hidden={copy > 0 ? true : undefined}
      className="grid w-max shrink-0 grid-flow-col grid-rows-3 auto-cols-[30vw] border-t border-l border-[#e6e6e5] md:auto-cols-[23vw] lg:auto-cols-[18vw]"
    >
      {columns.flatMap((column, ci) =>
        column.map((lane, ri) => {
          const key = lane ? lane.label : `blank-${ci}-${ri}`;

          if (!lane) {
            return (
              <div key={key} className="aspect-[3/4] border-r border-b border-[#e6e6e5] bg-white" />
            );
          }

          const body = (
            <>
              {/* Label row — centered uppercase, optional coral outline pill */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-1 px-1 pt-3 pb-1 md:gap-2 md:pt-4">
                <span className="text-[9.5px] leading-none font-medium tracking-[0.03em] text-black uppercase md:text-[12px]">
                  {lane.label}
                </span>
                {lane.badge && (
                  <span
                    className="rounded-full border px-[5px] py-[2px] text-[6px] leading-none font-medium tracking-[0.05em] uppercase md:text-[8px]"
                    style={{ borderColor: CORAL, color: CORAL }}
                  >
                    {lane.badge}
                  </span>
                )}
              </div>
              {/* Cutout photo on the white cell — static (no hover transform,
                  so nothing flickers as tiles pass under the cursor) */}
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-1 pb-1">
                <Image
                  src={lane.image}
                  alt={lane.label}
                  width={468}
                  height={412}
                  sizes="(max-width: 768px) 30vw, (max-width: 1024px) 23vw, 18vw"
                  loading={warm ? "eager" : "lazy"}
                  draggable={false}
                  className="h-auto max-h-full w-auto max-w-full object-contain"
                />
              </div>
            </>
          );

          const cellClass =
            "relative flex aspect-[3/4] flex-col border-r border-b border-[#e6e6e5] bg-white";

          // The mirrored copy exists only to make the loop seamless: it is
          // hidden from assistive tech and from the tab order.
          if (copy > 0) {
            return (
              <div key={key} className={cellClass} aria-hidden="true">
                {body}
              </div>
            );
          }

          return (
            <Link key={key} href={lane.href} className={cellClass}>
              {body}
            </Link>
          );
        }),
      )}
    </div>
  );

  return (
    <section
      ref={railRef}
      aria-label="Shop by category"
      className="no-scrollbar overflow-x-auto overscroll-x-contain"
    >
      <div className="flex w-max">
        {renderSet(0)}
        {renderSet(1)}
      </div>
    </section>
  );
}
