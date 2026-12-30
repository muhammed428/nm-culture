import Image from "next/image";
import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * The NM monogram: an angular N + M with the V keystone underneath,
 * redrawn as clean vector so it stays razor sharp at any size.
 */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 106 112"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-auto", className)}
    >
      <g
        stroke="currentColor"
        strokeWidth="8.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        vectorEffect="non-scaling-stroke"
      >
        <path d="M14 74V26l30 48V26" />
        <path d="M52 74V26l20 32 20-32v48" />
        <path d="M42 84l13 18 13-18" strokeWidth="7.4" />
      </g>
    </svg>
  );
}

export function LogoLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex flex-col items-center leading-none", className)}>
      <Monogram className="h-9 w-auto" />
      <span className="mt-1 font-display text-[0.95rem] tracking-[0.34em] text-gold">CULTURE</span>
    </span>
  );
}

/** The three strokes of the monogram, in draw order (N → M → V keystone). */
const MONOGRAM_STROKES = [
  { d: "M14 74V26l30 48V26", width: 8.6, delay: 0 },
  { d: "M52 74V26l20 32 20-32v48", width: 8.6, delay: 0.22 },
  { d: "M42 84l13 18 13-18", width: 7.4, delay: 0.5 },
];

/**
 * HD vector intro animation — the Snitch-style loading mark, rebuilt as pure
 * SVG so it is pixel-sharp at every resolution (no video, no bitmap):
 *   1. the three monogram strokes draw themselves on (stroke-dashoffset),
 *   2. a chrome highlight band sweeps across the metal,
 *   3. the "LOADING…" caption fades up underneath.
 * `mode="loop"` runs the shine forever for the small buffering chip.
 */
export function MonogramIntro({
  className,
  mode = "intro",
}: {
  className?: string;
  mode?: "intro" | "loop";
}) {
  const raw = useId();
  const uid = raw.replace(/[^a-zA-Z0-9]/g, "");
  const chromeId = `nm-chrome-${uid}`;
  const bandId = `nm-band-${uid}`;
  const maskId = `nm-mask-${uid}`;
  const intro = mode === "intro";

  return (
    <svg
      viewBox="0 0 106 112"
      fill="none"
      aria-hidden="true"
      className={cn(
        intro && "animate-nm-settle drop-shadow-[0_14px_28px_rgba(0,0,0,0.16)]",
        className,
      )}
    >
      <defs>
        {/* Brushed-metal body: multi-stop dark → silver → dark reads as real steel */}
        <linearGradient id={chromeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4a4a" />
          <stop offset="0.22" stopColor="#161616" />
          <stop offset="0.47" stopColor="#000000" />
          <stop offset="0.52" stopColor="#6b6b6b" />
          <stop offset="0.58" stopColor="#1c1c1c" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
        {/* Soft-edged white band used as the moving gloss */}
        <linearGradient id={bandId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000000" />
          <stop offset="0.35" stopColor="#8a8a8a" />
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#8a8a8a" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <mask id={maskId}>
          <rect
            x="-58"
            y="-34"
            width="46"
            height="180"
            fill={`url(#${bandId})`}
            className={intro ? "animate-nm-shine" : "animate-nm-shine-loop"}
          />
        </mask>
      </defs>

      {/* Base strokes — drawn on with a staggered dash reveal */}
      <g stroke={`url(#${chromeId})`} strokeLinecap="butt" strokeLinejoin="miter" fill="none">
        {MONOGRAM_STROKES.map((s) => (
          <path
            key={s.d}
            d={s.d}
            strokeWidth={s.width}
            pathLength={1}
            strokeDasharray={intro ? 1 : undefined}
            className={intro ? "animate-nm-draw" : undefined}
            style={intro ? { animationDelay: `${s.delay}s` } : undefined}
          />
        ))}
      </g>

      {/* Gloss layer — same strokes in white, revealed only inside the moving band */}
      <g
        stroke="#ffffff"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        fill="none"
        mask={`url(#${maskId})`}
      >
        {MONOGRAM_STROKES.map((s) => (
          <path key={s.d} d={s.d} strokeWidth={s.width} />
        ))}
      </g>
    </svg>
  );
}

export function CircleStamp({ className }: { className?: string }) {
  return (
    <div className={cn("relative aspect-square", className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="nm-stamp-arc" d="M100,100 m-79,0 a79,79 0 1,1 158,0" fill="none" />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="95"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 6"
          opacity="0.55"
        />
        <text
          fill="currentColor"
          fontSize="11"
          letterSpacing="4.2"
          fontFamily="var(--font-mono)"
          style={{ textTransform: "uppercase" }}
        >
          <textPath href="#nm-stamp-arc" startOffset="50%" textAnchor="middle">
            NM CULTURE · OUTFITTERS ·
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* The customer's own logo (background cleared, mark identical) */}
        <Image
          src="/brand/nm-logo-clear.png"
          alt="NM Culture"
          width={1080}
          height={996}
          className="h-[34%] w-auto object-contain"
        />
        <span className="mt-[6%] font-mono text-[0.42rem] tracking-[0.34em] text-bone-dim">
          VIJAYAWADA
        </span>
      </div>
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display leading-none tracking-[0.06em]", className)}>CULTURE</span>
  );
}
