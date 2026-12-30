"use client";

import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { GarmentArt } from "@/components/brand/garment-art";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { buildOrderMessage, resolveCart, useCart } from "@/lib/cart";
import { formatINR, site, whatsappLink } from "@/lib/site";

export function CartDrawer() {
  const open = useCart((s) => s.open);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const cart = useMemo(() => resolveCart(lines), [lines]);
  const remaining = Math.max(0, site.shipping.freeAbove - cart.subtotal);
  const progress = Math.min(100, (cart.subtotal / site.shipping.freeAbove) * 100);
  const orderHref = whatsappLink(
    buildOrderMessage(cart.items, cart.subtotal, cart.shipping, cart.total),
  );

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" title="Your bag" className="w-full sm:max-w-[26rem]">
        <div className="flex items-center justify-between border-b border-line px-5 py-5 pr-16">
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold">Your bag</p>
            <p className="mt-1 font-display text-2xl leading-none">
              {mounted ? cart.count : 0} item{cart.count === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        {mounted && cart.items.length > 0 && (
          <div className="border-b border-line px-5 py-4">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-bone-dim">
              {remaining > 0 ? (
                <>
                  Add <span className="text-gold">{formatINR(remaining)}</span> for free shipping
                </>
              ) : (
                <span className="text-gold">Free shipping unlocked ✦</span>
              )}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden bg-black/10">
              <div
                className="h-full bg-gold transition-[width] duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {!mounted ? null : cart.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 px-8 py-16 text-center">
              {/* The customer's own logo (background cleared, mark identical) */}
              <Image
                src="/brand/nm-logo-clear.png"
                alt="NM Culture"
                width={1080}
                height={996}
                className="h-14 w-14 object-contain"
              />
              <div>
                <p className="font-display text-2xl leading-none">Nothing in the bag</p>
                <p className="mt-3 text-sm text-bone-dim">
                  Drop 001 is moving fast. Pick your fit before it's gone.
                </p>
              </div>
              <Button asChild variant="primary" onClick={() => setOpen(false)}>
                <Link href="/shop">Shop the drop</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {cart.items.map((item) => (
                <li key={`${item.productId}-${item.size}`} className="flex gap-4 px-5 py-5">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setOpen(false)}
                    className="relative h-24 w-20 shrink-0 overflow-hidden border border-line bg-white"
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    ) : (
                      <GarmentArt art={item.art} accent={item.accent} variant="card" />
                    )}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-sm leading-snug text-black transition-colors hover:text-gold"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(item.productId, item.size)}
                        aria-label={`Remove ${item.name}`}
                        className="text-bone-dim transition-colors hover:text-blood"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-bone-dim">
                      Size {item.size}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center border border-line">
                        <button
                          type="button"
                          onClick={() => setQty(item.productId, item.size, item.qty - 1)}
                          className="grid h-8 w-8 place-items-center text-bone-dim transition-colors hover:text-gold"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.productId, item.size, item.qty + 1)}
                          className="grid h-8 w-8 place-items-center text-bone-dim transition-colors hover:text-gold"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-mono text-xs text-black">
                        {formatINR(item.lineTotal)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {mounted && cart.items.length > 0 && (
          <div className="border-t border-line bg-white px-5 py-5">
            <dl className="space-y-2 font-mono text-[0.68rem] uppercase tracking-[0.12em]">
              <div className="flex justify-between text-bone-dim">
                <dt>Subtotal</dt>
                <dd className="text-black">{formatINR(cart.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-bone-dim">
                <dt>Shipping</dt>
                <dd className={cart.shipping === 0 ? "text-gold" : "text-black"}>
                  {cart.shipping === 0 ? "Free" : formatINR(cart.shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-sm text-black">
                <dt>Total</dt>
                <dd className="font-display text-lg">{formatINR(cart.total)}</dd>
              </div>
            </dl>

            <Button asChild variant="primary" size="lg" className="mt-4 w-full">
              <a href={orderHref} target="_blank" rel="noreferrer">
                <ShoppingBag className="h-4 w-4" />
                Checkout on WhatsApp
              </a>
            </Button>
            <p className="mt-3 text-center font-mono text-[0.58rem] leading-relaxed tracking-[0.08em] text-bone-dim">
              We confirm stock, payment & address on WhatsApp before dispatch.
              <br />
              COD available in Vijayawada.
            </p>
            <button
              type="button"
              onClick={clear}
              className="mt-3 w-full text-center font-mono text-[0.58rem] uppercase tracking-[0.2em] text-bone-dim/70 transition-colors hover:text-blood"
            >
              Clear bag
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
