"use client";

import { Grid2X2, Heart, Home, ShoppingBag, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/lib/wishlist";

/**
 * Snitch's mobile bottom navigation: a floating, blurred pill bar pinned to
 * `bottom-2` with icon + micro-label tabs, plus a separate wishlist pill.
 * Hidden on product pages (they have their own sticky buy bar).
 */
export function MobileBottomNav() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const setOpen = useCart((s) => s.setOpen);
  const lines = useCart((s) => s.lines);
  const wishCount = useWishlist((s) => s.ids.length);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const onProduct = pathname?.startsWith("/product/");

  useEffect(() => setMounted(true), []);
  if (!mounted || onProduct) return null;

  const tabs = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/shop", icon: Grid2X2 },
    { label: "New", href: "/shop?drop=001", icon: Sparkles },
    { label: "Bag", href: "#bag", icon: ShoppingBag },
  ];

  const active = (href: string) =>
    href === "#bag"
      ? false
      : href === "/"
        ? pathname === "/"
        : pathname?.startsWith(href.split("?")[0]);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-2 z-50 flex items-end justify-between gap-3 px-6 md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid flex-1 grid-cols-4 items-center gap-1 rounded-lg bg-white/80 px-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active(tab.href);
          const isBag = tab.href === "#bag";
          return (
            <Link
              key={tab.label}
              href={tab.href}
              aria-label={isBag ? `Open bag (${count} items)` : `Navigate to ${tab.label}`}
              aria-current={isActive ? "page" : undefined}
              onClick={(e) => {
                if (isBag) {
                  e.preventDefault();
                  setOpen(true);
                }
              }}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 rounded-md px-1 py-2 transition-colors duration-200",
                isActive ? "text-black" : "text-black/55 hover:text-black/80",
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 place-items-center rounded transition-all duration-200",
                  isActive && "bg-black/8",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.5} />
                {isBag && count > 0 && (
                  <span className="-top-1 -right-1.5 absolute grid h-3.5 min-w-3.5 place-items-center rounded-full bg-black px-0.5 text-[0.5rem] leading-none font-medium text-white">
                    {count}
                  </span>
                )}
              </span>
              <span className="text-[8px] leading-none whitespace-nowrap">{tab.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Separate wishlist pill — Snitch keeps it in its own blurred pod */}
      <Link
        href="/wishlist"
        aria-label={`Wishlist (${wishCount} items)`}
        className="relative grid h-14 w-12 place-items-center rounded-lg bg-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-lg"
      >
        <Heart className="h-5 w-5 text-black" strokeWidth={1.5} />
        {wishCount > 0 && (
          <span className="absolute top-1.5 right-1.5 grid h-3.5 min-w-3.5 place-items-center rounded-full bg-black px-0.5 text-[0.5rem] leading-none font-medium text-white">
            {wishCount}
          </span>
        )}
      </Link>
    </nav>
  );
}
