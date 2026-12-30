"use client";

import { useEffect, useState } from "react";

type Props = { target: string; className?: string };

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: string): Parts | null {
  const ms = new Date(target).getTime() - Date.now();
  if (Number.isNaN(ms)) return null;
  const clamped = Math.max(0, ms);
  return {
    days: Math.floor(clamped / 86_400_000),
    hours: Math.floor((clamped / 3_600_000) % 24),
    minutes: Math.floor((clamped / 60_000) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

/** Drop countdown — renders null until mounted to avoid hydration mismatch. */
export function Countdown({ target, className }: Props) {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(diff(target));
    const id = window.setInterval(() => setParts(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const cells = [
    { label: "Days", value: parts?.days },
    { label: "Hours", value: parts?.hours },
    { label: "Minutes", value: parts?.minutes },
    { label: "Seconds", value: parts?.seconds },
  ];

  return (
    <div className={className}>
      <div className="flex items-end gap-2 sm:gap-3">
        {cells.map((c, i) => (
          <div key={c.label} className="flex items-end gap-2 sm:gap-3">
            <div className="min-w-[4.4rem] border border-bone/15 bg-white/60 px-3 py-3 text-center backdrop-blur sm:min-w-[5.4rem] sm:px-4">
              <span className="block font-display text-4xl leading-none text-black tabular-nums sm:text-5xl">
                {c.value === undefined ? "--" : String(c.value).padStart(2, "0")}
              </span>
              <span className="mt-2 block font-mono text-[0.52rem] tracking-[0.24em] text-bone-dim uppercase">
                {c.label}
              </span>
            </div>
            {i < cells.length - 1 && (
              <span className="pb-3 font-display text-2xl text-gold" aria-hidden>
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
