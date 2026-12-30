"use client";

import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { categories } from "@/lib/products";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/lib/wishlist";

/** The customer's own logo — used exactly as delivered, never edited. */
/* The customer's logo with its flat charcoal background cleared — the mark
   itself is byte-identical to their upload (see scripts/make-logo-clear.mjs). */
const LOGO_SRC = "/brand/nm-logo-clear.png";

const CATEGORY_LINKS = [
  { label: "New Arrivals", href: "/shop" },
  ...categories.map((c) => ({
    label: c.label,
    href: `/shop?category=${c.id}`,
  })),
];

const CRAWL_ITEMS = [
  `FREE SHIPPING ABOVE ₹${site.shipping.freeAbove}`,
  "PAN INDIA SHIPPING",
  "DM / WHATSAPP TO ORDER",
  "LIMITED RUNS — NO RESTOCKS",
  "DROP 001 LIVE NOW",
  "VIJAYAWADA · INDIA",
];

/**
 * Header anatomy (customer spec — logo top-left):
 *   [logo · hamburger]                      [search · wishlist · bag]
 * Height 58px mobile / 86px desktop, hairline border, white — nav lives in
 * the full-screen hamburger menu (same as Snitch), plus the black crawl bar
 * above it. The logo is the customer's own image, used unedited.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lines = useCart((s) => s.lines);
  const setOpen = useCart((s) => s.setOpen);
  const wishCount = useWishlist((s) => s.ids.length);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* Announcement crawl — Snitch-style black bar, infinite-crawl motion */}
      <div className="overflow-hidden bg-black py-2 text-white">
        <div className="flex w-max animate-infinite-crawl gap-10 pr-10 whitespace-nowrap">
          {[...CRAWL_ITEMS, ...CRAWL_ITEMS, ...CRAWL_ITEMS, ...CRAWL_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 text-[0.66rem] font-medium tracking-[0.2em] uppercase"
            >
              {item}
              <span aria-hidden className="text-[0.5rem] opacity-70">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-70 border-b bg-white transition-all duration-300",
          scrolled ? "border-line shadow-[0_1px_0_rgba(0,0,0,0.04)]" : "border-transparent",
        )}
      >
        {/* Snitch metrics: 58px / 86px tall, 25px / 40px side padding */}
        <div className="mx-auto flex h-[58px] max-w-[1440px] items-center px-[25px] md:h-[86px] md:px-[40px]">
          {/* Left — the customer's logo sits in the top-left corner of the
              site, followed by the hamburger that opens the full-screen menu */}
          <div className="flex flex-1 items-center gap-1 md:gap-2">
            <Link href="/" aria-label="NM Culture home" className="-ml-1 flex items-center">
              <Image
                src={LOGO_SRC}
                alt="NM Culture"
                width={112}
                height={103}
                priority
                className="h-10 w-auto md:h-14"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="-ml-1 grid h-11 w-11 place-items-center text-black transition-opacity hover:opacity-60"
              aria-label="Menu"
            >
              <Menu className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>

          {/* Right — search, wishlist, bag */}
          <div className="flex flex-1 items-center justify-end gap-0.5 md:gap-2">
            <Link
              href="/shop"
              className="grid h-11 w-11 place-items-center text-black transition-opacity hover:opacity-60"
              aria-label="Search products"
            >
              <Search className="h-5 w-5" strokeWidth={1.25} />
            </Link>
            <Link
              href="/wishlist"
              className="relative grid h-11 w-11 place-items-center text-black transition-opacity hover:opacity-60"
              aria-label={`Wishlist (${mounted ? wishCount : 0} items)`}
            >
              <Heart className="h-5 w-5" strokeWidth={1.25} />
              {mounted && wishCount > 0 && (
                <span className="absolute top-1.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-black px-1 text-[0.55rem] leading-none font-medium text-white">
                  {wishCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative grid h-11 w-11 place-items-center text-black transition-opacity hover:opacity-60"
              aria-label={`Open bag (${count} items)`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.25} />
              {count > 0 && (
                <span className="absolute top-1.5 right-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-black px-1 text-[0.55rem] leading-none font-medium text-white">
                  {mounted ? count : 0}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen hamburger menu — drawer-in + staggered links (all breakpoints) */}
      {menuOpen && (
        <div className="fixed inset-0 z-80 flex flex-col bg-white animate-drawer-in">
          <div className="flex h-[58px] shrink-0 items-center justify-between border-b border-line px-[25px] md:h-[86px] md:px-[40px]">
            <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
              <Image
                src={LOGO_SRC}
                alt="NM Culture"
                width={112}
                height={103}
                className="h-10 w-auto"
              />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="-mr-2 grid h-11 w-11 place-items-center text-black"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col overflow-y-auto px-[25px] pt-4 md:px-[40px]">
            {[
              ...site.nav,
              { label: "Wishlist", href: "/wishlist" },
              { label: "Bag", href: "#bag" },
            ].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  setMenuOpen(false);
                  if (item.href === "#bag") {
                    e.preventDefault();
                    setOpen(true);
                  }
                }}
                className="flex animate-slide-up items-baseline justify-between border-b border-line py-4"
                style={{ animationDelay: `${0.06 + i * 0.05}s` }}
              >
                <span className="font-display text-3xl leading-none tracking-tight text-black uppercase md:text-4xl">
                  {item.label}
                </span>
                <span className="text-[0.6rem] text-bone-dim">0{i + 1}</span>
              </Link>
            ))}
            <p className="mt-6 mb-3 text-[0.6rem] tracking-[0.28em] text-bone-dim uppercase">
              Shop by category
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 pb-6 md:grid-cols-4">
              {CATEGORY_LINKS.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-black/70 transition-colors hover:text-black"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="mt-auto mb-8 block bg-black px-6 py-4 text-center text-[0.7rem] font-medium tracking-[0.18em] text-white uppercase"
            >
              Order on WhatsApp
            </a>
            <p className="mb-8 text-xs leading-relaxed text-bone-dim">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
