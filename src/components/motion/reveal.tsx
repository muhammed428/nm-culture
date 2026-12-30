"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
};

/**
 * Snitch-style scroll reveal: an IntersectionObserver drops the `revealed`
 * class onto `[data-reveal]`, which runs the CSS `card-fade-up` keyframe
 * (60px rise + fade, 0.6s ease-out — see globals.css).
 *
 * Kept as plain CSS (no JS animation library) so the reveal can never fight
 * inline styles, and `prefers-reduced-motion` shows content instantly.
 */
export function Reveal({ children, delay = 0, y = 60, className, once = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (very old browser): show everything.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("revealed");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("revealed");
          }
        }
      },
      { rootMargin: "0px 0px -80px 0px", threshold: 0 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      data-reveal
      className={className}
      style={
        {
          "--reveal-y": `${y}px`,
          animationDelay: `${delay}s`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
