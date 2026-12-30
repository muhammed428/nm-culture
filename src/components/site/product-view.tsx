"use client";

import {
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { formatINR, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type ViewKey = number; // 0..images.length-1 = photo, images.length = fabric swatch

export function ProductView({ product, related }: { product: Product; related: Product[] }) {
  const middle = Math.floor(product.sizes.length / 2);
  const [size, setSize] = useState(product.sizes[middle]);
  const [qty, setQty] = useState(1);
  const images = product.images;
  const [view, setView] = useState<ViewKey>(0);
  const [sizeHelp, setSizeHelp] = useState(false);
  const add = useCart((s) => s.add);
  const setOpen = useCart((s) => s.setOpen);

  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;
  const total = product.price * qty;

  const buyHref = whatsappLink(
    [
      "Hi NM Culture! I'd like to order 🛍️",
      "",
      `${product.name} — Size ${size} × ${qty} — ${formatINR(total)}`,
      "",
      "Please confirm availability.",
    ].join("\n"),
  );

  const handleAdd = () => {
    add(product.id, size, qty);
    toast.success(`${product.name} added to bag`, {
      description: `Size ${size} · Qty ${qty} · ${formatINR(total)}`,
    });
  };

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-4 pt-8 pb-24 sm:px-6 lg:pb-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase"
        >
          <Link href="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3 w-3 opacity-50" />
          <Link href="/shop" className="transition-colors hover:text-gold">
            Shop
          </Link>
          <ChevronRight className="h-3 w-3 opacity-50" />
          <span className="text-gold">{product.name}</span>
        </nav>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          {/* Gallery */}
          <div className="grid gap-3 sm:grid-cols-[84px_1fr]">
            <div className="order-2 flex gap-2 sm:order-1 sm:flex-col">
              {[...images, null].map((src, i) => {
                const label =
                  src === null
                    ? "Fabric"
                    : images.length > 1
                      ? String(i + 1).padStart(2, "0")
                      : "Front";
                return (
                  <button
                    key={src ?? "fabric"}
                    type="button"
                    onClick={() => setView(i)}
                    aria-label={`Show ${label} view`}
                    aria-pressed={view === i}
                    className={cn(
                      "relative aspect-square w-20 shrink-0 overflow-hidden border bg-white transition-colors sm:w-full",
                      view === i
                        ? "border-gold"
                        : "border-line opacity-70 hover:border-gold/50 hover:opacity-100",
                    )}
                  >
                    {src ? (
                      <Image src={src} alt="" fill sizes="84px" className="object-cover" />
                    ) : (
                      <FabricSwatch product={product} />
                    )}
                    <span className="absolute inset-x-0 bottom-0 bg-white/80 py-0.5 text-center font-mono text-[0.48rem] tracking-[0.18em] text-black uppercase">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative order-1 aspect-4/5 overflow-hidden border border-line bg-ink-2 sm:order-2 lg:aspect-square xl:aspect-4/5">
              {view < images.length ? (
                <div className="h-full w-full animate-in fade-in duration-500">
                  <Image
                    src={images[view]}
                    alt={`${product.name} — view ${view + 1}`}
                    fill
                    priority={view === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="relative h-full w-full animate-in fade-in duration-500">
                  <FabricSwatch product={product} full />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-white via-white/70 to-transparent p-5">
                    <div>
                      <p className="font-mono text-[0.58rem] tracking-[0.26em] text-gold uppercase">
                        Fabric close-up
                      </p>
                      <p className="mt-2 max-w-xs text-sm leading-snug text-black">
                        {product.fabric}
                      </p>
                    </div>
                    <span className="hidden font-display text-5xl text-black/20 sm:block">NM</span>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute top-4 left-4 flex flex-col items-start gap-2">
                {product.badge && <Badge variant="gold">{product.badge}</Badge>}
                {discount > 0 && <Badge variant="blood">Save {discount}%</Badge>}
              </div>
              <span className="pointer-events-none absolute top-4 right-4 font-mono text-[0.56rem] tracking-[0.22em] text-black/50 uppercase">
                Drop {product.drop}
              </span>
              <span className="pointer-events-none absolute bottom-4 left-4 font-mono text-[0.54rem] tracking-[0.24em] text-black/55 uppercase">
                {product.color.name} · {product.fit.split("·")[0].trim()}
              </span>
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="font-mono text-[0.6rem] tracking-[0.3em] text-gold uppercase">
              {product.subtitle}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[0.9] tracking-tight sm:text-5xl xl:text-[3.6rem]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div
                role="img"
                className="flex items-center gap-1"
                aria-label={`Rated ${product.rating} out of 5`}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    aria-hidden="true"
                    key={i}
                    className={cn(
                      "h-3.5 w-3.5",
                      i < Math.round(product.rating) ? "fill-gold text-gold" : "text-black/25",
                    )}
                  />
                ))}
              </div>
              <span className="font-mono text-[0.6rem] tracking-[0.14em] text-bone-dim uppercase">
                {product.rating} · {product.reviews} reviews
              </span>
              <span className="font-mono text-[0.6rem] tracking-[0.14em] text-gold uppercase">
                ● In stock
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="font-display text-4xl leading-none text-gold">
                {formatINR(product.price)}
              </span>
              {product.compareAt && (
                <>
                  <span className="font-mono text-sm text-bone-dim line-through">
                    {formatINR(product.compareAt)}
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.16em] text-blood uppercase">
                    You save {formatINR(product.compareAt - product.price)}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 font-mono text-[0.56rem] tracking-[0.14em] text-bone-dim uppercase">
              Inclusive of all taxes
            </p>

            <p className="mt-6 text-[0.95rem] leading-relaxed text-bone-dim">{product.story}</p>

            {/* Color + fit */}
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-line py-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-bone-dim uppercase">
                  Colour
                </span>
                <span
                  className="h-5 w-5 rounded-full border border-bone/30"
                  style={{ backgroundColor: product.color.hex }}
                />
                <span className="text-sm">{product.color.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-bone-dim uppercase">
                  Fit
                </span>
                <span className="text-sm">{product.fit}</span>
              </div>
            </div>

            {/* Size */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[0.62rem] tracking-[0.22em] text-black uppercase">
                  Select size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeHelp((v) => !v)}
                  className="inline-flex items-center gap-1.5 font-mono text-[0.58rem] tracking-[0.16em] text-gold uppercase underline decoration-gold/40 underline-offset-4 hover:decoration-gold"
                  aria-expanded={sizeHelp}
                >
                  <Ruler className="h-3 w-3" />
                  {sizeHelp ? "Hide fit guide" : "Fit guide"}
                </button>
              </div>

              {sizeHelp && (
                <div className="mt-3 border border-gold/30 bg-gold/5 p-4 text-sm leading-relaxed text-bone-dim animate-in fade-in slide-in-from-top-1 duration-300">
                  <p>
                    <span className="text-black">Fit:</span> {product.fit}. Everything at NM Culture
                    is intentionally oversized — if you want a cleaner fit, take one size down.
                  </p>
                  <p className="mt-2">
                    <span className="text-black">Fabric:</span> {product.fabric}.{" "}
                    <a
                      href={whatsappLink(
                        `Hi NM Culture! Can you share exact measurements for ${product.name}?`,
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="text-gold underline underline-offset-4"
                    >
                      Ask for exact measurements on WhatsApp →
                    </a>
                  </p>
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={cn(
                      "h-11 min-w-14 border px-4 font-mono text-[0.68rem] tracking-[0.12em] uppercase transition-all duration-300",
                      size === s
                        ? "border-gold bg-gold text-black"
                        : "border-line text-black hover:border-gold/60 hover:text-gold",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + CTAs */}
            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-stretch gap-3">
                <div className="flex items-center border border-line">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="grid h-13 w-11 place-items-center text-bone-dim transition-colors hover:text-gold"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm tabular-nums">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="grid h-13 w-11 place-items-center text-bone-dim transition-colors hover:text-gold"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <Button size="lg" className="h-13 flex-1 gap-2" onClick={handleAdd}>
                  <ShoppingBag className="h-4 w-4" />
                  Add to bag — {formatINR(total)}
                </Button>
              </div>
              <Button asChild size="lg" variant="outline" className="h-13 w-full gap-2">
                <a href={buyHref} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Buy now on WhatsApp
                </a>
              </Button>
            </div>

            {/* Trust */}
            <ul className="mt-7 grid grid-cols-3 gap-3 border-y border-line py-5">
              {[
                { icon: Truck, k: "PAN India", v: "Fast shipping" },
                { icon: RefreshCw, k: "48 hrs", v: "Size exchange" },
                { icon: ShieldCheck, k: "Hand-checked", v: "Before dispatch" },
              ].map((t) => (
                <li key={t.k} className="flex flex-col gap-1.5">
                  <t.icon className="h-4 w-4 text-gold" />
                  <span className="font-mono text-[0.58rem] tracking-[0.14em] text-black uppercase">
                    {t.k}
                  </span>
                  <span className="font-mono text-[0.52rem] tracking-[0.12em] text-bone-dim uppercase">
                    {t.v}
                  </span>
                </li>
              ))}
            </ul>

            <Accordion type="single" collapsible className="mt-2">
              <AccordionItem value="details">
                <AccordionTrigger>Details & fabric</AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2">
                    {product.details.map((d) => (
                      <li key={d} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger>Shipping & delivery</AccordionTrigger>
                <AccordionContent>
                  <p>
                    We ship PAN India. Orders are dispatched within 24–48 hours and tracking is
                    shared on WhatsApp. Free shipping on orders over ₹{site.shipping.freeAbove} —
                    below that a flat ₹{site.shipping.flat} applies. Vijayawada orders can also be
                    picked up from our V.D. Puram store.
                  </p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="exchange">
                <AccordionTrigger>Exchange policy</AccordionTrigger>
                <AccordionContent>
                  <p>
                    Size exchange accepted within 48 hours of delivery on unworn, unwashed pieces
                    with tags intact. Limited-run pieces are eligible for size exchange only,
                    subject to stock. DM or WhatsApp us with your order details to start an
                    exchange.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line py-16 sm:py-20">
          <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
            <SectionHeading
              eyebrow="Complete the fit"
              title={
                <>
                  YOU MIGHT ALSO <span className="text-gold">ROCK</span>
                </>
              }
              href="/shop"
              linkLabel="Shop all"
            />
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p.id} delay={i * 0.05}>
                  <ProductCard product={p} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="font-mono text-[0.52rem] tracking-[0.16em] text-bone-dim uppercase">
              {size} · Qty {qty}
            </p>
            <p className="font-display text-xl leading-none text-gold">{formatINR(total)}</p>
          </div>
          <Button className="h-12 flex-1" onClick={handleAdd}>
            <ShoppingBag className="h-4 w-4" />
            Add to bag
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12"
            aria-label="Open bag"
            onClick={() => setOpen(true)}
          >
            <ShoppingBag className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </>
  );
}

function FabricSwatch({ product, full = false }: { product: Product; full?: boolean }) {
  const light = product.color.name.toLowerCase().includes("bone");
  return (
    <div
      className={cn("relative h-full w-full", full ? "" : "absolute inset-0")}
      style={{
        backgroundColor: light ? "#d9cfbe" : "#111117",
        backgroundImage: [
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.10) 0 2px, transparent 2px 5px)",
          "repeating-linear-gradient(-45deg, rgba(0,0,0,0.35) 0 2px, transparent 2px 5px)",
          `radial-gradient(circle at 50% 40%, ${product.accent === "blood" ? "rgba(255,59,47,0.28)" : "rgba(233,211,154,0.22)"}, transparent 62%)`,
        ].join(", "),
      }}
    >
      <div className="halftone absolute inset-0 opacity-30" />
    </div>
  );
}
