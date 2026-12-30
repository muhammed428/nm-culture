import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story — Born in Vijayawada",
  description:
    "NM Culture is a Vijayawada-born streetwear label mixing anime energy with heavyweight Indian street fits. Read how the culture started and what we stand for.",
  alternates: { canonical: "/story" },
};

const chapters = [
  {
    no: "01",
    kicker: "The spark",
    title: "NOTHING ON THE RACK FELT LIKE US.",
    body: "It started with a rack full of the same prints, the same thin fabric, the same safe designs. We wanted the manga panels, the oni masks, the oversized silhouettes we grew up sketching — clothes that felt like the culture we actually lived. So instead of waiting for a brand to make them, we became the brand.",
  },
  {
    no: "02",
    kicker: "The fit",
    title: "HEAVYWEIGHT OR NOTHING.",
    body: "We obsess over grams per square metre, shoulder drops and how a tee hangs after ten washes. Every sample is worn, washed and judged by hand before it goes into production. If it doesn't feel like an event to put on, it doesn't leave the studio.",
  },
  {
    no: "03",
    kicker: "The drop",
    title: "SMALL RUNS, ZERO RESTOCKS.",
    body: "Drop 001 is our first capsule — ten pieces made in deliberately small runs. We'd rather sell out than water it down. When a piece is gone, it's gone, and the next drop moves the story forward.",
  },
];

const values = [
  {
    k: "Original art, always",
    v: "Every graphic and cut is drawn in-house. We never borrow someone else's hype.",
  },
  {
    k: "Hand-checked",
    v: "Each order is inspected, folded and packed by the team at our V.D. Puram store.",
  },
  {
    k: "Real people, real replies",
    v: "Order on WhatsApp or DM and you talk to the people who make and pack the clothes.",
  },
  {
    k: "Vijayawada to all of India",
    v: "Born in Vijayawada, shipped to every pincode. We are just getting started.",
  },
];

export default function StoryPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute -top-40 right-[-6%] h-[460px] w-[460px] rounded-full bg-blood/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-gold">Story</span>
          </nav>
          <p className="mt-6 font-mono text-[0.62rem] tracking-[0.3em] text-gold uppercase">
            The culture · Since day one
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.84] tracking-tight">
            WE ARE <span className="text-gold">NM</span>
            <br />
            <span className="text-outline">CULTURE.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[0.98rem] leading-relaxed text-bone-dim">
            An independent streetwear label from Vijayawada, Andhra Pradesh. We mix anime energy
            with heavyweight, oversized Indian street fits — and keep every single run limited.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-14">
            {chapters.map((c, i) => (
              <Reveal key={c.no} delay={i * 0.05}>
                <article className="grid gap-5 border-b border-line pb-14 last:border-b-0 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                    <span className="font-display text-5xl leading-none text-gold">{c.no}</span>
                    <span className="font-mono text-[0.56rem] tracking-[0.26em] text-bone-dim uppercase">
                      {c.kicker}
                    </span>
                  </div>
                  <div>
                    <h2 className="max-w-xl font-display text-3xl leading-[0.95] tracking-tight sm:text-4xl">
                      {c.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-bone-dim">
                      {c.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="grain relative overflow-hidden border border-line bg-ink-2 p-7 sm:p-8">
              <div className="halftone pointer-events-none absolute inset-0 opacity-15" />
              <div className="relative">
                <p className="font-mono text-[0.58rem] tracking-[0.28em] text-gold uppercase">
                  The mark
                </p>
                {/* The customer's own logo (background cleared, mark identical) */}
                <Image
                  src="/brand/nm-logo-clear.png"
                  alt="NM Culture"
                  width={1080}
                  height={996}
                  className="mt-6 h-24 w-24 object-contain"
                />
                <p className="mt-6 font-display text-4xl leading-[0.92] tracking-tight">
                  OUTFITTERS
                  <br />
                  LIKE NEVER
                  <br />
                  <span className="text-gold">BEFORE.</span>
                </p>
                <p className="mt-5 text-sm leading-relaxed text-bone-dim">
                  The NM monogram locks together an N, an M and a V — three strokes, one emblem.
                  You'll find it embroidered, printed and stamped on every piece we make.
                </p>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="font-mono text-[0.56rem] tracking-[0.24em] text-bone-dim uppercase">
                    Founder
                  </p>
                  <p className="mt-1 font-display text-2xl tracking-wide">{site.owner}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <Button asChild size="lg">
                <a href={site.instagram.url} target="_blank" rel="noreferrer">
                  Follow the journey
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a
                  href={whatsappLink(
                    "Hi NM Culture! I just read your story — I'd love to know more.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Say hi on WhatsApp
                </a>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/60 py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <p className="font-mono text-[0.62rem] tracking-[0.3em] text-gold uppercase">
            What we stand for
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-[0.92] tracking-tight sm:text-5xl">
            FOUR RULES WE <span className="text-gold">NEVER BREAK</span>
          </h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.k} delay={i * 0.06}>
                <div className="h-full border border-line bg-white p-6 transition-colors hover:border-gold/40">
                  <span className="font-mono text-[0.6rem] tracking-[0.2em] text-gold">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl leading-none tracking-wide">{v.k}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{v.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="outline" size="lg">
              <Link href="/shop">
                Shop Drop 001
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
