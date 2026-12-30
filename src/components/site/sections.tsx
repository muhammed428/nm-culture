import { ArrowUpRight, Clock, MapPin, Phone, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CircleStamp } from "@/components/brand/logo";
import { Reveal } from "@/components/motion/reveal";
import { CategoryRail } from "@/components/site/category-rail";
import { Countdown } from "@/components/site/countdown";
import { DropListForm } from "@/components/site/drop-list-form";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { productBySlug } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

/* ------------------------------------------------------------------ */
/*  Shop by category — the customer's exact catalogue, laid out the    */
/*  way their reference video scrolls it: ONE horizontal rail, 3 rows  */
/*  × 9 columns, 25 tiles + 2 blank cells at row 3 columns 8–9.       */
/*  Column-major (each inner array is one column, top → bottom); all   */
/*  three rows travel together. Badges included; tile photos cropped   */
/*  from their screenshots.                                            */
/* ------------------------------------------------------------------ */

const CORAL = "#de6f51";

type Lane = {
  label: string;
  href: string;
  image: string;
  badge?: string;
};

const columns: (Lane | null)[][] = [
  // col 1
  [
    { label: "Shirts", href: "/shop?category=outerwear", image: "/categories/shirts.jpg" },
    { label: "Jeans", href: "/shop?category=bottoms", image: "/categories/jeans.jpg" },
    { label: "Polos", href: "/shop", image: "/categories/polos.jpg" },
  ],
  // col 2
  [
    { label: "Trousers", href: "/shop?category=bottoms", image: "/categories/trousers.jpg" },
    { label: "Sweaters", href: "/shop", image: "/categories/sweaters.jpg" },
    {
      label: "Plus Size",
      href: "/shop",
      image: "/categories/plus-size.jpg",
      badge: "3XL - 6XL",
    },
  ],
  // col 3
  [
    { label: "T-Shirts", href: "/shop?category=tees", image: "/categories/t-shirts.jpg" },
    { label: "Jackets", href: "/shop?category=outerwear", image: "/categories/jackets.jpg" },
    { label: "Footwear", href: "/shop", image: "/categories/footwear.jpg", badge: "New in" },
  ],
  // col 4
  [
    { label: "Hoodies", href: "/shop", image: "/categories/hoodies.jpg" },
    { label: "Overshirt", href: "/shop?category=outerwear", image: "/categories/overshirt.jpg" },
    { label: "Shorts", href: "/shop", image: "/categories/shorts.jpg" },
  ],
  // col 5
  [
    { label: "Cargos", href: "/shop?category=bottoms", image: "/categories/cargos.jpg" },
    { label: "NM Luxe", href: "/shop?category=outerwear", image: "/categories/nm-luxe.jpg" },
    { label: "Linen", href: "/shop", image: "/categories/linen.jpg" },
  ],
  // col 6
  [
    { label: "Sweatshirts", href: "/shop", image: "/categories/sweatshirts.jpg" },
    { label: "Joggers", href: "/shop?category=bottoms", image: "/categories/joggers.jpg" },
    { label: "Innerwear", href: "/shop", image: "/categories/innerwear.jpg" },
  ],
  // col 7
  [
    { label: "Belts", href: "/shop", image: "/categories/belts.jpg" },
    { label: "Technical", href: "/shop", image: "/categories/technical.jpg" },
    { label: "Bags", href: "/shop", image: "/categories/bags.jpg" },
  ],
  // col 8 — row 3 is blank in the reference
  [
    { label: "Perfumes", href: "/shop", image: "/categories/perfumes.jpg" },
    { label: "Core Lab", href: "/shop", image: "/categories/core-lab.jpg" },
    null,
  ],
  // col 9 — row 3 is blank in the reference
  [
    { label: "Flannel", href: "/shop?category=outerwear", image: "/categories/flannel.jpg" },
    { label: "Accessories", href: "/shop", image: "/categories/accessories.jpg" },
    null,
  ],
];

export function CategoryTiles() {
  return (
    <section className="relative border-b border-line pt-10 sm:pt-16">
      <Reveal>
        <div className="px-3 sm:px-6 md:mx-auto md:max-w-[1440px]">
          <h2 className="font-display uppercase">
            <span className="hidden text-[3.25rem] leading-[1] font-normal tracking-tight md:block">
              Shop by
            </span>
            <span className="block text-[1.5rem] leading-none font-black tracking-tight md:text-[4rem]">
              Category
            </span>
          </h2>
        </div>
      </Reveal>

      {/* The coral rule — full-bleed, straight out of the reference */}
      <div className="mt-4 h-[2px] w-full md:mt-5 md:h-[3px]" style={{ backgroundColor: CORAL }} />

      {/* The rail — one horizontally-scrolling 3×9 grid, exactly like the video.
          Deliberately NOT wrapped in <Reveal>: a fade-up firing while the rail
          is already being swiped reads as a blink. */}
      <CategoryRail columns={columns} />

      {/* Shop all — underlined centered link under the grid, like the reference */}
      <div className="flex justify-center pt-7 pb-9">
        <Link
          href="/shop"
          className="text-[11px] font-medium tracking-[0.08em] text-black uppercase underline underline-offset-4 transition-opacity hover:opacity-60"
        >
          Shop all
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Story teaser                                                       */
/* ------------------------------------------------------------------ */

export function StoryTeaser() {
  return (
    <section className="relative overflow-hidden border-b border-line py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/2 -left-40 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-gold/8 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="mb-5 flex items-center gap-3 font-mono text-[0.64rem] tracking-[0.32em] text-gold uppercase">
            <span className="h-px w-8 bg-gold/60" />
            The culture
          </div>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.88] tracking-tight">
            BORN IN <span className="text-gold">VIJAYAWADA.</span>
            <br />
            <span className="text-outline">WORN EVERYWHERE.</span>
          </h2>
          <div className="mt-7 max-w-xl space-y-4 text-[0.95rem] leading-relaxed text-bone-dim">
            <p>
              NM Culture started with a simple frustration — nothing on the rack felt like{" "}
              <span className="text-black">us</span>. So we built our own: manga panels, oni masks
              and late-night street energy printed on heavyweight blanks that hold their shape.
            </p>
            <p>
              Every piece is a limited run, checked by hand before it leaves our V.D. Puram store.
              No filler drops. No restocks. Just fits that feel like never before.
            </p>
          </div>
          <div className="mt-9 grid max-w-lg grid-cols-3 gap-5 border-t border-line pt-6">
            {[
              { k: "100%", v: "Original designs" },
              { k: "Small", v: "Limited runs" },
              { k: "PAN India", v: "Doorstep delivery" },
            ].map((s) => (
              <div key={s.v}>
                <p className="font-display text-2xl leading-none text-black">{s.k}</p>
                <p className="mt-2 font-mono text-[0.56rem] tracking-[0.18em] text-bone-dim uppercase">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-9">
            <Button asChild variant="outline" size="lg">
              <Link href="/story">
                Read our story
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative mx-auto max-w-[520px]">
            <div className="grain relative overflow-hidden bg-gold p-7 text-black sm:p-9">
              <Quote className="h-8 w-8 opacity-40" />
              <p className="mt-4 font-display text-3xl leading-[0.98] tracking-tight sm:text-5xl">
                OUTFITTERS
                <br />
                LIKE NEVER
                <br />
                BEFORE.
              </p>
              <div className="mt-6 flex items-center gap-3 font-mono text-[0.58rem] tracking-[0.22em] uppercase">
                <span className="h-px w-8 bg-white/50" />
                {site.owner}, founder
              </div>
              <div className="halftone-fine pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full opacity-30" />
            </div>

            <div className="relative mt-4 flex items-end justify-between gap-4 border border-line bg-ink-2 p-6">
              <div>
                <p className="font-mono text-[0.58rem] tracking-[0.28em] text-gold uppercase">
                  The mark
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-bone-dim">
                  Our monogram is an N, an M and a V — the three strokes of NM Culture locked into
                  one emblem.
                </p>
              </div>
              <Image
                src="/brand/nm-logo-clear.png"
                alt="NM Culture"
                width={1080}
                height={996}
                className="h-20 w-20 shrink-0 object-contain"
              />
            </div>

            <CircleStamp className="absolute -top-8 -right-5 w-24 rounded-full border border-line bg-white text-gold sm:w-28" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Lookbook strip                                                     */
/* ------------------------------------------------------------------ */

const looks: {
  no: string;
  title: string;
  sub: string;
  slug: string;
}[] = [
  {
    no: "01",
    title: "MISERY",
    sub: "Misery Graphic Longsleeve · Bone",
    slug: "misery-graphic-longsleeve",
  },
  {
    no: "02",
    title: "LRAGA",
    sub: "LRAGA Denim Patch Shirt · Black",
    slug: "lraga-denim-patch-shirt",
  },
  { no: "03", title: "RED ALERT", sub: "Korean Red Cargo Pants", slug: "korean-red-cargo-pants" },
  {
    no: "04",
    title: "CO-ORD CRUSH",
    sub: "Rip-Cord Co-ord Set · Magenta",
    slug: "pink-rip-cord-coord-set",
  },
];

export function LookbookStrip() {
  return (
    <section className="relative overflow-hidden border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Lookbook · Vol. 01"
          title={
            <>
              THE ANIME <span className="text-gold">CAPSULE</span>
            </>
          }
          description="Four moods, one drop. Swipe through the looks and tap any frame to shop the piece."
          href="/lookbook"
          linkLabel="Full lookbook"
        />
      </div>
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))]">
        {looks.map((look) => {
          const product = productBySlug(look.slug);
          if (!product) return null;
          return (
            <Link
              key={look.no}
              href={`/product/${look.slug}`}
              className="group relative w-[78vw] shrink-0 snap-start overflow-hidden border border-line bg-ink-2 transition-colors duration-500 hover:border-gold/50 sm:w-[420px]"
            >
              <div className="aspect-3/4 overflow-hidden">
                <div className="h-full w-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 78vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-white via-white/10 to-transparent" />
              <div className="absolute top-4 left-4">
                <Badge variant="ink">Look {look.no}</Badge>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-display text-4xl leading-none tracking-wide sm:text-5xl">
                    {look.title}
                  </p>
                  <p className="mt-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase">
                    {look.sub}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center border border-bone/25 text-black transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Next drop banner                                                    */
/* ------------------------------------------------------------------ */

/** TODO: set the real Drop 002 date/time before launch. */
export const NEXT_DROP_AT = "2027-01-10T19:00:00+05:30";

export function NextDropBanner() {
  return (
    <section className="grain relative overflow-hidden bg-gold text-black">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0 14px, #000000 14px 15px)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-[0.64rem] tracking-[0.34em] uppercase">Coming next</p>
          <h2 className="mt-3 font-display text-[clamp(2.8rem,7vw,6rem)] leading-[0.86] tracking-tight">
            DROP 002:
            <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #000000" }}>
              ANIME AFTER DARK
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-black/75">
            New silhouettes, bigger panels and the first NM Culture denim. Limited run — the drop
            list gets early access before it hits the store.
          </p>
        </div>
        <div>
          <p className="mb-3 font-mono text-[0.6rem] tracking-[0.28em] uppercase">
            Drops on 10 Jan 2027 · 7:00 PM IST
          </p>
          <Countdown target={NEXT_DROP_AT} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Store panel                                                        */
/* ------------------------------------------------------------------ */

export function StorePanel({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative border-b border-line py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        {!compact && (
          <SectionHeading
            eyebrow="Visit the store"
            title={
              <>
                FIND US IN <span className="text-gold">VIJAYAWADA</span>
              </>
            }
            href="/visit"
            linkLabel="Store details"
          />
        )}
        <div className={`grid gap-6 lg:grid-cols-[0.9fr_1.1fr] ${compact ? "" : "mt-10"}`}>
          <div className="flex flex-col justify-between gap-8 border border-line bg-ink-2 p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.58rem] tracking-[0.26em] text-gold uppercase">
                    Address
                  </p>
                  <p className="mt-2 leading-relaxed text-black">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.58rem] tracking-[0.26em] text-gold uppercase">
                    Store hours
                  </p>
                  <div className="mt-2 space-y-1 text-black">
                    {site.hours.map((h) => (
                      <p key={h.days}>
                        <span className="text-bone-dim">{h.days}</span> · {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/40 text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[0.58rem] tracking-[0.26em] text-gold uppercase">
                    Call before you come
                  </p>
                  <div className="mt-2 flex flex-col gap-1 text-black">
                    {site.phones.map((p) => (
                      <a key={p.href} href={p.href} className="transition-colors hover:text-gold">
                        {p.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="flex-1">
                <a href={site.mapsUrl} target="_blank" rel="noreferrer">
                  Get directions
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href={site.phones[0].href}>Call the store</a>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden border border-line bg-ink-2 lg:min-h-[420px]">
            <iframe
              title="NM Culture store location on Google Maps"
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
            <div className="pointer-events-none absolute inset-0 border border-gold/10" />
            <div className="pointer-events-none absolute top-4 left-4 border border-line bg-white/85 px-3 py-2 font-mono text-[0.56rem] tracking-[0.22em] text-gold uppercase backdrop-blur">
              NM Culture · V.D. Puram
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Instagram / community CTA                                          */
/* ------------------------------------------------------------------ */

export function CommunityCta() {
  return (
    <section
      id="community"
      className="relative scroll-mt-24 overflow-hidden border-b border-line py-20 sm:py-28"
    >
      <div className="halftone pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grain relative overflow-hidden border border-gold/25 bg-ink-2 px-6 py-12 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 -right-16 hidden h-72 w-72 rounded-full border border-gold/20 sm:block" />
          <div className="pointer-events-none absolute -right-6 -bottom-10 hidden h-56 w-56 rounded-full border border-dashed border-gold/15 sm:block" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3 font-mono text-[0.64rem] tracking-[0.32em] text-gold uppercase">
                <span className="h-px w-8 bg-gold/60" />
                {site.instagram.followers} strong on Instagram
              </div>
              <h2 className="font-display text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.86] tracking-tight">
                JOIN THE
                <br />
                <span className="text-gold">CULTURE.</span>
              </h2>
              <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-bone-dim">
                First looks, restock alerts and behind-the-scenes from the store — straight from{" "}
                <span className="text-black">{site.instagram.handle}</span>. Or join the drop list
                and we'll ping you when Drop 002 lands.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <a href={site.instagram.url} target="_blank" rel="noreferrer">
                    Follow on Instagram
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href={whatsappLink("Hi NM Culture! Please add me to the Drop 002 list 🔥")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Join on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
            <div className="border border-line bg-white/70 p-6 backdrop-blur sm:p-7">
              <p className="font-mono text-[0.6rem] tracking-[0.28em] text-gold uppercase">
                Drop list
              </p>
              <p className="mt-2 font-display text-2xl leading-none tracking-wide sm:text-3xl">
                EARLY ACCESS, NO SPAM
              </p>
              <p className="mt-3 text-sm leading-relaxed text-bone-dim">
                Leave your email or mobile number and we'll notify you before Drop 002 goes public.
              </p>
              <div className="mt-5">
                <DropListForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
