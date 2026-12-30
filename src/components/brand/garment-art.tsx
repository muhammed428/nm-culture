import type { ArtKey } from "@/lib/products";
import { cn } from "@/lib/utils";

type Props = {
  art: ArtKey;
  className?: string;
  /** "card" = filled tile, "bare" = transparent garment only */
  variant?: "card" | "bare";
  accent?: "gold" | "blood" | "bone";
};

const accentMap = {
  gold: "var(--color-gold)",
  blood: "var(--color-blood)",
  bone: "var(--color-bone)",
} as const;

/**
 * Hand-drawn technical garment illustrations with manga halftone shading.
 * Pure SVG: crisp on every screen, zero image weight.
 */
export function GarmentArt({ art, className, variant = "card", accent = "gold" }: Props) {
  const tint = accentMap[accent];
  return (
    <svg
      viewBox="0 0 400 440"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`${art} illustration`}
    >
      <defs>
        <radialGradient id={`glow-${art}`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor={tint} stopOpacity="0.16" />
          <stop offset="60%" stopColor={tint} stopOpacity="0.04" />
          <stop offset="100%" stopColor="#07070a" stopOpacity="0" />
        </radialGradient>
        <pattern id={`dots-${art}`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.05" fill={tint} opacity="0.5" />
        </pattern>
        <pattern
          id={`hatch-${art}`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#f2ece1" strokeWidth="0.9" opacity="0.16" />
        </pattern>
        <linearGradient id={`cloth-${art}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#1b1b22" />
          <stop offset="55%" stopColor="#101017" />
          <stop offset="100%" stopColor="#0a0a0f" />
        </linearGradient>
        <linearGradient id={`cloth-light-${art}`} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#f4eee3" />
          <stop offset="60%" stopColor="#e2d9c9" />
          <stop offset="100%" stopColor="#c9bfae" />
        </linearGradient>
      </defs>

      {variant === "card" && (
        <>
          <rect width="400" height="440" fill="#08080c" />
          <rect width="400" height="440" fill={`url(#glow-${art})`} />
          <circle
            cx="200"
            cy="215"
            r="152"
            fill="none"
            stroke={tint}
            strokeWidth="1"
            opacity="0.22"
          />
          <circle cx="200" cy="215" r="152" fill={`url(#dots-${art})`} opacity="0.28" />
          <path d="M0 0h400v440H0z" fill={`url(#hatch-${art})`} opacity="0.5" />
        </>
      )}

      <g transform="translate(0 12)">{renderGarment(art, tint)}</g>

      {/* corner registration marks */}
      <g stroke={tint} strokeWidth="1" opacity="0.5">
        <path d="M16 16h14M16 16v14" />
        <path d="M384 16h-14M384 16v14" />
        <path d="M16 424h14M16 424v-14" />
        <path d="M384 424h-14M384 424v-14" />
      </g>
    </svg>
  );
}

function renderGarment(art: ArtKey, tint: string) {
  const cloth = `url(#cloth-${art})`;
  const light = `url(#cloth-light-${art})`;
  const stitch = "#f2ece1";

  switch (art) {
    case "tee-manga":
      return (
        <g>
          <path
            d="M140 64 96 82 54 132l38 44 26-24v236c0 8 6 14 14 14h136c8 0 14-6 14-14V152l26 24 38-44-42-50-44-18c-16 20-36 30-60 30s-44-10-60-30Z"
            fill={light}
            stroke={stitch}
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <path
            d="M140 64c16 20 36 30 60 30s44-10 60-30"
            fill="none"
            stroke="#8f8676"
            strokeWidth="3"
          />
          <path d="M140 64 118 152M260 64l22 88" stroke="#8f8676" strokeWidth="1.2" opacity="0.7" />
          <rect x="150" y="158" width="100" height="132" fill="#0b0b10" />
          <g stroke="#f2ece1" strokeWidth="1.4" opacity="0.85">
            <path d="M150 158h100M150 190h100M150 224h100M150 256h100" />
            <path d="M150 158v132M182 158v132M216 158v132M250 158v132" />
            <path d="M152 200l26-20 14 34 22-26 12 30 22-22" fill="none" />
            <path d="M156 276l18-24 16 30 20-34 18 26" fill="none" />
          </g>
          <rect
            x="150"
            y="158"
            width="100"
            height="132"
            fill={`url(#dots-${art})`}
            opacity="0.55"
          />
          <text
            x="200"
            y="176"
            textAnchor="middle"
            fill={tint}
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="2"
          >
            PANEL 001
          </text>
          <path d="M168 300h64" stroke="#8f8676" strokeWidth="1" opacity="0.5" />
          <text
            x="200"
            y="392"
            textAnchor="middle"
            fill="#6f6a60"
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="3"
          >
            NM CULTURE
          </text>
        </g>
      );

    case "tee-oni":
      return (
        <g>
          <path
            d="M140 64 96 82 54 132l38 44 26-24v236c0 8 6 14 14 14h136c8 0 14-6 14-14V152l26 24 38-44-42-50-44-18c-16 20-36 30-60 30s-44-10-60-30Z"
            fill={cloth}
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M140 64c16 20 36 30 60 30s44-10 60-30"
            fill="none"
            stroke="#3a3a44"
            strokeWidth="3"
          />
          <path d="M140 64 118 152M260 64l22 88" stroke="#3a3a44" strokeWidth="1.2" />
          {/* oni mask */}
          <g transform="translate(200 262)">
            <path
              d="M-52-6c0-34 22-54 52-54s52 20 52 54c0 20-8 36-20 48-10 10-20 16-32 16s-22-6-32-16c-12-12-20-28-20-48Z"
              fill={tint}
              opacity="0.92"
            />
            <path d="M-40-16l24 6-8 16-18-4zM40-16l-24 6 8 16 18-4z" fill="#0b0b10" />
            <path d="M-18 16h36l-6 12h-24z" fill="#0b0b10" />
            <path d="M-52-30l-16-20 22 2zM52-30l16-20-22 2z" fill={tint} opacity="0.8" />
            <g stroke="#0b0b10" strokeWidth="2" opacity="0.55">
              <path d="M-34 4l16 8M34 4l-16 8M0 4v10" />
            </g>
            <path
              d="M-60 30c-12 6-18 18-18 30M60 30c12 6 18 18 18 30"
              stroke={tint}
              strokeWidth="3"
              fill="none"
              opacity="0.6"
            />
          </g>
          <rect x="200" y="120" width="0" height="0" />
          <text
            x="200"
            y="150"
            textAnchor="middle"
            fill={tint}
            fontSize="8"
            fontFamily="var(--font-mono)"
            letterSpacing="4"
          >
            鬼
          </text>
          <text
            x="200"
            y="392"
            textAnchor="middle"
            fill="#6f6a60"
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="3"
          >
            NM CULTURE
          </text>
        </g>
      );

    case "hoodie":
      return (
        <g>
          <path
            d="M132 112 88 130 52 184l44 38 24-24v190c0 10 8 18 18 18h124c10 0 18-8 18-18V198l24 24 44-38-36-54-44-18Z"
            fill={cloth}
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M132 112c0-26 30-42 68-42s68 16 68 42c0 0-26 44-68 44s-68-44-68-44Z"
            fill="#15151c"
            stroke={stitch}
            strokeOpacity="0.25"
            strokeWidth="1.2"
          />
          <path
            d="M132 112c14 26 40 40 68 40s54-14 68-40"
            fill="none"
            stroke="#3a3a44"
            strokeWidth="2"
          />
          <path
            d="M176 154l-4 54M224 154l4 54"
            stroke={tint}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <rect x="168" y="208" width="22" height="9" rx="4.5" fill={tint} opacity="0.9" />
          <path d="M146 296h108v58H146z" fill="none" stroke="#3a3a44" strokeWidth="1.4" />
          <path d="M146 296l26 24M254 296l-26 24" stroke="#3a3a44" strokeWidth="1.4" />
          <text
            x="200"
            y="272"
            textAnchor="middle"
            fill={tint}
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="3"
          >
            420 GSM
          </text>
          <path d="M118 384h164" stroke="#3a3a44" strokeWidth="2" />
          <text
            x="200"
            y="404"
            textAnchor="middle"
            fill="#6f6a60"
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="3"
          >
            NM CULTURE
          </text>
        </g>
      );

    case "cargo":
      return (
        <g>
          <path
            d="M136 58h128l12 132-20 216h-56l-8-172-8 172h-56L108 190Z"
            fill={cloth}
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <rect
            x="136"
            y="58"
            width="128"
            height="34"
            fill="#1a1a22"
            stroke={stitch}
            strokeOpacity="0.22"
          />
          <path d="M136 92h128" stroke="#3a3a44" strokeWidth="1.4" />
          <rect x="150" y="112" width="52" height="46" rx="3" fill="#15151c" stroke="#3a3a44" />
          <rect x="198" y="112" width="52" height="46" rx="3" fill="#15151c" stroke="#3a3a44" />
          <rect x="150" y="196" width="56" height="62" rx="3" fill="#15151c" stroke="#3a3a44" />
          <rect x="194" y="196" width="56" height="62" rx="3" fill="#15151c" stroke="#3a3a44" />
          <path d="M154 210h48M198 210h48" stroke={tint} strokeWidth="1.6" opacity="0.7" />
          <path d="M176 292v58M224 292v58" stroke="#3a3a44" strokeDasharray="4 4" />
          <path
            d="M148 376c14 8 34 12 52 12M252 376c-14 8-34 12-52 12"
            stroke={tint}
            strokeWidth="2"
            fill="none"
            opacity="0.65"
          />
          <circle cx="166" cy="386" r="4" fill={tint} opacity="0.8" />
          <circle cx="234" cy="386" r="4" fill={tint} opacity="0.8" />
          <text
            x="200"
            y="140"
            textAnchor="middle"
            fill={tint}
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="2"
          >
            UTILITY
          </text>
        </g>
      );

    case "varsity":
      return (
        <g>
          <path
            d="M140 70 92 92 56 148l40 40 26-22v216c0 8 6 14 14 14h128c8 0 14-6 14-14V166l26 22 40-40-36-56-48-22Z"
            fill={cloth}
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path d="M56 148l40 40 26-22" fill={tint} opacity="0.9" />
          <path d="M344 148l-40 40-26-22" fill={tint} opacity="0.9" />
          <path d="M92 92 68 178M308 92l24 86" stroke={tint} strokeWidth="2" opacity="0.5" />
          <path
            d="M140 70c14 18 34 28 60 28s46-10 60-28"
            fill="none"
            stroke="#3a3a44"
            strokeWidth="3"
          />
          <rect x="118" y="382" width="164" height="22" fill="#1a1a22" />
          <path d="M118 382h164" stroke={stitch} strokeOpacity="0.25" />
          <g transform="translate(200 226)">
            <circle r="34" fill="none" stroke={tint} strokeWidth="1.6" />
            <circle r="27" fill="none" stroke={tint} strokeWidth="0.8" opacity="0.6" />
            <path d="M-14-8V8l14 14 14-14V-8" fill="none" stroke={tint} strokeWidth="4" />
            <text
              y="20"
              textAnchor="middle"
              fill={tint}
              fontSize="6"
              fontFamily="var(--font-mono)"
              letterSpacing="2"
            >
              RONIN
            </text>
          </g>
          <text
            x="200"
            y="330"
            textAnchor="middle"
            fill="#6f6a60"
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="3"
          >
            NM CULTURE · 60 PIECES
          </text>
        </g>
      );

    case "cap":
      return (
        <g>
          <path
            d="M112 268c0-58 40-104 88-104s88 46 88 104Z"
            fill={cloth}
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path
            d="M200 164v104M156 174c-10 26-14 62-14 94M244 174c10 26 14 62 14 94"
            stroke="#3a3a44"
            strokeWidth="1.2"
          />
          <circle cx="200" cy="160" r="7" fill={tint} opacity="0.85" />
          <path
            d="M112 268c34-10 106-10 176 12 14 4 20 12 18 22-3 14-26 22-66 22-56 0-102-8-120-26-8-8-10-20-8-30Z"
            fill="#14141b"
            stroke={stitch}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <path d="M128 292c40 6 96 10 152 4" stroke="#3a3a44" strokeDasharray="3 5" />
          <g transform="translate(200 224) scale(0.42)">
            <g stroke={tint} strokeWidth="14" fill="none" strokeLinejoin="miter">
              <path d="M-36 22V-22l30 44V-22" />
              <path d="M2 22V-22l20 32 20-32v44" />
            </g>
          </g>
          <text
            x="200"
            y="330"
            textAnchor="middle"
            fill={tint}
            fontSize="7"
            fontFamily="var(--font-mono)"
            letterSpacing="4"
          >
            NM CULTURE
          </text>
        </g>
      );
  }
}
