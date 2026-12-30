import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { productBySlug } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lookbook — The Anime Capsule",
  description:
    "NM Culture Lookbook Vol. 01: nine looks from Drop 001 — MISERY longsleeves, the LRAGA denim-patch shirt, red cargos, co-ord sets and baggy denim. Tap a look to shop the piece.",
  alternates: { canonical: "/lookbook" },
};

const looks: {
  no: string;
  title: string;
  sub: string;
  slug: string;
  tall?: boolean;
}[] = [
  {
    no: "01",
    title: "MISERY",
    sub: "Misery Graphic Longsleeve · Bone",
    slug: "misery-graphic-longsleeve",
    tall: true,
  },
  {
    no: "02",
    title: "BLOOD MISERY",
    sub: "Misery Red Graphic Longsleeve",
    slug: "misery-red-graphic-longsleeve",
  },
  {
    no: "03",
    title: "ACID TRIP",
    sub: "Acid Green Graphic Longsleeve",
    slug: "acid-green-graphic-longsleeve",
  },
  {
    no: "04",
    title: "LRAGA",
    sub: "LRAGA Denim Patch Shirt · Black",
    slug: "lraga-denim-patch-shirt",
    tall: true,
  },
  {
    no: "05",
    title: "PLAIN CHECK",
    sub: "Checkered Boxy Shirt · Charcoal",
    slug: "checkered-boxy-shirt",
  },
  {
    no: "06",
    title: "CO-ORD CRUSH",
    sub: "Rip-Cord Co-ord Set · Magenta",
    slug: "pink-rip-cord-coord-set",
    tall: true,
  },
  {
    no: "07",
    title: "RED ALERT",
    sub: "Korean Red Cargo Pants",
    slug: "korean-red-cargo-pants",
  },
  {
    no: "08",
    title: "NINE DEEP",
    sub: "9-Pocket Baggy Pants · Charcoal",
    slug: "nine-pocket-baggy-pants",
  },
  {
    no: "09",
    title: "WIDE LOAD",
    sub: "Wide-Leg Baggy Jeans · Indigo",
    slug: "wide-leg-baggy-jeans",
  },
];

export default function LookbookPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-gold">Lookbook</span>
          </nav>
          <p className="mt-6 font-mono text-[0.62rem] tracking-[0.3em] text-gold uppercase">
            Lookbook · Vol. 01
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-[clamp(3rem,9vw,7.8rem)] leading-[0.84] tracking-tight">
            THE ANIME <span className="text-outline">CAPSULE</span>
          </h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-bone-dim">
            Nine frames shot around Drop 001 — MISERY waffle longsleeves, the LRAGA denim-patch
            shirt, red cargos and baggy denim. Tap a frame to shop the piece before it's gone.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {looks.map((look, i) => {
            const product = productBySlug(look.slug);
            if (!product) return null;
            return (
              <Reveal key={look.no} delay={(i % 3) * 0.06}>
                <Link
                  href={`/product/${look.slug}`}
                  className="group relative block overflow-hidden border border-line bg-ink-2 transition-colors duration-500 hover:border-gold/50"
                >
                  <div className={look.tall ? "aspect-3/4 sm:aspect-4/5" : "aspect-square"}>
                    <div className="h-full w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-white via-white/15 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge variant="ink">Look {look.no}</Badge>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="font-display text-3xl leading-none tracking-wide sm:text-4xl">
                        {look.title}
                      </p>
                      <p className="mt-2 font-mono text-[0.56rem] tracking-[0.18em] text-bone-dim uppercase">
                        {look.sub}
                      </p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center border border-bone/25 text-black transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-black">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border border-line bg-ink-2 px-6 py-10 text-center">
          <p className="font-mono text-[0.6rem] tracking-[0.28em] text-gold uppercase">
            Seen something you need?
          </p>
          <p className="max-w-lg font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl">
            EVERY LOOK IS ONE TAP AWAY.
          </p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-2 border-b border-gold/50 pb-1 font-mono text-[0.64rem] tracking-[0.2em] text-gold uppercase"
          >
            Tag us in your fit · {site.instagram.handle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </>
  );
}
