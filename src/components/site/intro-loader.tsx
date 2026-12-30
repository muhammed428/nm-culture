"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// v3 = Real-ESRGAN AI-upscaled master (352px → 1408px) + RIFE AI frame
// interpolation to true 60fps (ffmpeg's minterpolate melted rotating frames).
// The filename is versioned so phones caching an older file fetch this one.
const VIDEO_SRC = "/media/nm-intro-v3.mp4";
const POSTER_SRC = "/media/nm-intro-v3-poster.jpg";
/** The customer's own logo, used as-is (unedited) for the top-left chip. */
const LOGO_SRC = "/brand/nm-logo-clear.png";
/** Safety net: never let the intro trap the page if the video stalls. */
const INTRO_MAX_MS = 3200;
const INTRO_FADE_MS = 500;
/** How long the small top-left chip shows while a route change buffers. */
const CHIP_MS = 900;

type Phase = "intro" | "leaving" | "done";

/**
 * NM Culture intro — the customer's own logo animation, exactly as delivered:
 * the full-screen white splash plays their rotating-chrome-monogram video
 * (HD-rendered to 1080×1080 / 30 fps, looping) with the "LOADING…" caption,
 * then fades away. Route changes show the customer's logo image as a small
 * top-left chip — the brand mark that lives in the corner of the site.
 */
export function IntroLoader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("intro");
  const [buffering, setBuffering] = useState(false);
  const seenNavigation = useRef(false);
  const chipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Full-screen intro: hide when the animation has looped, or after the safety timeout.
  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p === "intro" ? "leaving" : p)), INTRO_MAX_MS);
    return () => clearTimeout(t);
  }, []);

  // Finish the fade-out, then unmount the splash.
  useEffect(() => {
    if (phase !== "leaving") return;
    const t = setTimeout(() => setPhase("done"), INTRO_FADE_MS);
    return () => clearTimeout(t);
  }, [phase]);

  // Lock scrolling while the splash is on screen.
  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // Small top-left chip while a client-side navigation is buffering.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the navigation trigger
  useEffect(() => {
    if (!seenNavigation.current) {
      seenNavigation.current = true;
      return;
    }
    setBuffering(true);
    if (chipTimer.current) clearTimeout(chipTimer.current);
    chipTimer.current = setTimeout(() => setBuffering(false), CHIP_MS);
    return () => {
      if (chipTimer.current) clearTimeout(chipTimer.current);
    };
  }, [pathname]);

  return (
    <>
      {phase !== "done" && (
        <div
          className={cn(
            "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-out",
            phase === "leaving" && "pointer-events-none opacity-0",
          )}
        >
          {/* The customer's animation — HD render of their uploaded video, looping */}
          <video
            src={VIDEO_SRC}
            poster={POSTER_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
            className="h-[240px] w-[240px] object-contain md:h-[330px] md:w-[330px]"
          />
          <p
            className={cn(
              "mt-4 text-[11px] tracking-[0.34em] text-black uppercase md:mt-6 md:text-[13px]",
              phase === "intro" && "animate-nm-caption",
            )}
          >
            Loading…
          </p>
          <span className="sr-only">Loading NM Culture</span>
        </div>
      )}

      <div
        role="status"
        aria-live="polite"
        aria-hidden={!buffering}
        className={cn(
          "fixed top-3 left-3 z-[90] transition-all duration-300 ease-out",
          buffering ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <div className="relative h-14 w-14 overflow-hidden border border-black/15 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          {buffering && (
            <Image
              src={LOGO_SRC}
              alt=""
              width={112}
              height={103}
              className="h-full w-full object-contain"
            />
          )}
        </div>
        <span className="sr-only">Loading page…</span>
      </div>
    </>
  );
}
