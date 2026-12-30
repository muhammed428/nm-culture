"use client";

import { Heart } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/site/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import { useWishlist } from "@/lib/wishlist";

export default function WishlistPage() {
  const ids = useWishlist((s) => s.ids);
  const saved = products.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-10 pb-20 sm:px-6">
      {/* Breadcrumb — Snitch pattern */}
      <nav className="flex items-center gap-2 text-[0.62rem] tracking-[0.2em] text-bone-dim uppercase">
        <Link href="/" className="transition-colors hover:text-black">
          Home
        </Link>
        <span aria-hidden>›</span>
        <span className="text-black">Wishlist</span>
      </nav>

      <div className="mt-6 flex items-end justify-between gap-6 border-b border-line pb-6">
        <div>
          <p className="mb-3 flex items-center gap-3 text-[0.62rem] tracking-[0.3em] text-gold uppercase">
            <span className="h-px w-8 bg-gold/60" />
            Saved for later
          </p>
          <h1 className="font-display text-4xl leading-[0.92] tracking-tight text-black uppercase sm:text-5xl">
            Your wishlist
          </h1>
        </div>
        <p className="hidden text-[0.66rem] tracking-[0.16em] text-bone-dim uppercase sm:block">
          {saved.length} {saved.length === 1 ? "piece" : "pieces"}
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-line bg-ink-2">
            <Heart className="h-6 w-6 text-bone-dim" strokeWidth={1.25} />
          </span>
          <p className="mt-6 font-display text-2xl tracking-tight text-black uppercase">
            Nothing saved yet
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-bone-dim">
            Tap the heart on any product to keep it here — your picks survive a refresh.
          </p>
          <Button asChild variant="primary" className="mt-7">
            <Link href="/shop">Browse Drop 001</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} className="h-full" />
          ))}
        </div>
      )}
    </div>
  );
}
