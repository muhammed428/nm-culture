"use client";

import { Heart, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { GarmentArt } from "@/components/brand/garment-art";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";
import { formatINR } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/lib/wishlist";

type Props = { product: Product; priority?: boolean; className?: string };

export function ProductCard({ product, className }: Props) {
  const add = useCart((s) => s.add);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const toggleWishlist = useWishlist((s) => s.toggle);
  const defaultSize = product.sizes[Math.floor(product.sizes.length / 2)];
  const discount = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;

  const quickAdd = () => {
    add(product.id, defaultSize, 1);
    toast.success(`${product.name} added`, {
      description: `Size ${defaultSize} · change it on the product page or in your bag.`,
    });
  };

  const onWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
    toast.success(saved ? "Removed from wishlist" : "Saved to wishlist", {
      description: product.name,
    });
  };

  return (
    <article className={cn("group relative flex flex-col bg-white", className)}>
      <div className="relative overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block">
          <div className="relative aspect-4/5 overflow-hidden bg-ink-3">
            <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
              {product.images.length > 0 ? (
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              ) : (
                <GarmentArt art={product.art} accent={product.accent} />
              )}
            </div>
            {/* Snitch-style hover swap: second photo crossfades in when available */}
            {product.images.length > 1 && (
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Image
                  src={product.images[1]}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
              {product.badge && <Badge variant="gold">{product.badge}</Badge>}
              {discount > 0 && <Badge variant="blood">-{discount}%</Badge>}
            </div>
          </div>
        </Link>

        {/* Wishlist heart — Snitch places it top-right of the photo */}
        <button
          type="button"
          onClick={onWishlist}
          aria-label={
            saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className={cn(
            "absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center border border-black/10 bg-white/90 backdrop-blur transition-all duration-300 hover:border-black",
            saved ? "text-blood" : "text-black hover:text-blood",
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </button>

        {/* "ADD TO BAG" bar — always on for touch, slides up on desktop hover */}
        <button
          type="button"
          onClick={quickAdd}
          aria-label={`Add ${product.name} to bag`}
          className="absolute right-0 bottom-0 left-0 z-10 flex items-center justify-center gap-2 bg-black py-3 text-[0.6rem] font-medium tracking-[0.2em] text-white uppercase transition-transform duration-300 ease-out md:translate-y-full md:group-hover:translate-y-0"
        >
          <Plus className="h-3.5 w-3.5" />
          Add to bag
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-3 pb-1">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/product/${product.slug}`} className="flex-1">
            <h3 className="text-sm leading-snug font-medium text-black transition-colors group-hover:text-gold">
              {product.name}
            </h3>
          </Link>
          <div className="text-right">
            <p className="text-xs font-semibold text-black">{formatINR(product.price)}</p>
            {product.compareAt && (
              <p className="text-[0.66rem] text-bone-dim line-through">
                {formatINR(product.compareAt)}
              </p>
            )}
          </div>
        </div>
        <p className="text-[0.6rem] tracking-[0.14em] text-bone-dim uppercase">
          {product.subtitle}
        </p>
        <div className="mt-1 flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full border border-black/15"
            style={{ backgroundColor: product.color.hex }}
          />
          <span className="text-[0.58rem] tracking-[0.12em] text-bone-dim uppercase">
            {product.color.name}
          </span>
        </div>
      </div>
    </article>
  );
}
