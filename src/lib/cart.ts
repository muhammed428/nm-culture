"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type ArtKey, productById } from "@/lib/products";
import { formatINR, site } from "@/lib/site";

export type CartLine = {
  productId: string;
  size: string;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  open: boolean;
  add: (productId: string, size: string, qty?: number) => void;
  remove: (productId: string, size: string) => void;
  setQty: (productId: string, size: string, qty: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
};

const MAX_QTY = 10;
const clamp = (n: number) => Math.max(1, Math.min(MAX_QTY, n));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      open: false,
      add: (productId, size, qty = 1) =>
        set((state) => {
          const exists = state.lines.find((l) => l.productId === productId && l.size === size);
          const lines = exists
            ? state.lines.map((l) =>
                l.productId === productId && l.size === size
                  ? { ...l, qty: clamp(l.qty + qty) }
                  : l,
              )
            : [...state.lines, { productId, size, qty: clamp(qty) }];
          return { lines, open: true };
        }),
      remove: (productId, size) =>
        set((state) => ({
          lines: state.lines.filter((l) => !(l.productId === productId && l.size === size)),
        })),
      setQty: (productId, size, qty) =>
        set((state) => ({
          lines:
            qty <= 0
              ? state.lines.filter((l) => !(l.productId === productId && l.size === size))
              : state.lines.map((l) =>
                  l.productId === productId && l.size === size ? { ...l, qty: clamp(qty) } : l,
                ),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (open) => set({ open }),
    }),
    {
      name: "nm-culture-cart-v1",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  size: string;
  qty: number;
  price: number;
  lineTotal: number;
  image?: string;
  art: ArtKey;
  accent: "gold" | "blood" | "bone";
};

export function resolveCart(lines: CartLine[]) {
  const items: CartItem[] = [];
  for (const line of lines) {
    const p = productById(line.productId);
    if (!p) continue;
    items.push({
      productId: p.id,
      slug: p.slug,
      name: p.name,
      size: line.size,
      qty: line.qty,
      price: p.price,
      lineTotal: p.price * line.qty,
      image: p.images[0],
      art: p.art,
      accent: p.accent,
    });
  }
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= site.shipping.freeAbove ? 0 : site.shipping.flat;
  return { items, subtotal, count, shipping, total: subtotal + shipping };
}

/** Builds a ready-to-send WhatsApp order message. */
export function buildOrderMessage(
  items: CartItem[],
  subtotal: number,
  shipping: number,
  total: number,
) {
  const lines = items.map(
    (i, idx) => `${idx + 1}. ${i.name} — Size ${i.size} × ${i.qty} — ${formatINR(i.lineTotal)}`,
  );
  return [
    "Hi NM Culture! I'd like to place an order 🛍️",
    "",
    ...lines,
    "",
    `Subtotal: ${formatINR(subtotal)}`,
    `Shipping: ${shipping === 0 ? "FREE" : formatINR(shipping)}`,
    `Total: ${formatINR(total)}`,
    "",
    "Name:",
    "Full address:",
    "Pincode:",
  ].join("\n");
}
