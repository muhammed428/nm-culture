"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ProductCard } from "@/components/site/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type CategoryId, categories, type Product, products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

const sortLabels: Record<SortKey, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  rating: "Top rated",
};

const isCategory = (v: string | undefined): v is CategoryId | "all" =>
  !!v && categories.some((c) => c.id === v);

export function ShopClient({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState<CategoryId | "all">(
    isCategory(initialCategory) ? initialCategory : "all",
  );
  const [sort, setSort] = useState<SortKey>("featured");
  const [search, setSearch] = useState("");

  // TanStack Query: server data hydrates instantly, client refetches in background.
  const { data = products, isFetching } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to load products");
      return res.json();
    },
    initialData: products,
  });

  const selectCategory = (id: CategoryId | "all") => {
    setCategory(id);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (id === "all") params.delete("category");
      else params.set("category", id);
      const qs = params.toString();
      window.history.replaceState(null, "", qs ? `/shop?${qs}` : "/shop");
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = data.filter((p) => {
      const inCat = category === "all" || p.category === category;
      const inSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.story.toLowerCase().includes(q);
      return inCat && inSearch;
    });
    return [...list].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.price - b.price;
      }
    });
  }, [data, category, search, sort]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute -top-32 right-[-8%] h-[440px] w-[440px] rounded-full bg-gold/10 blur-[110px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span className="text-bone-dim/50">/</span>
            <span className="text-gold">Shop</span>
          </nav>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.3em] text-gold uppercase">
                Drop 001 · The anime capsule
              </p>
              <h1 className="mt-3 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.84] tracking-tight">
                SHOP THE <span className="text-outline">DROP</span>
              </h1>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-bone-dim lg:pb-2">
              Ten pieces. Small runs. Every fit is cut oversized and checked by hand in Vijayawada
              before it ships. Add to bag and checkout on WhatsApp in seconds.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Filter bar */}
        <div className="sticky top-16 z-40 -mx-4 border-y border-line bg-white/90 px-4 py-3 backdrop-blur-xl sm:top-20 sm:mx-0 sm:border sm:px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter by category"
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0"
            >
              {categories.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(c.id)}
                    className={cn(
                      "flex shrink-0 items-center gap-2 border px-3.5 py-2 font-mono text-[0.62rem] tracking-[0.16em] uppercase transition-all duration-300",
                      active
                        ? "border-black bg-black text-white"
                        : "border-line text-bone-dim hover:border-black hover:text-black",
                    )}
                  >
                    {c.label}
                    <span
                      className={cn(
                        "hidden text-[0.56rem] sm:inline",
                        active ? "text-white/60" : "text-bone-dim/50",
                      )}
                    >
                      {c.jp}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 lg:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-bone-dim" />
                <label htmlFor="shop-search" className="sr-only">
                  Search products
                </label>
                <Input
                  id="shop-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search the drop"
                  className="h-10 pr-9 pl-9 text-[0.8rem]"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-bone-dim hover:text-gold"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-bone-dim" />
                <label htmlFor="shop-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="h-10 appearance-none border border-line bg-white pr-8 pl-9 font-mono text-[0.62rem] tracking-[0.1em] text-black uppercase outline-none transition-colors focus:border-gold"
                >
                  {Object.entries(sortLabels).map(([k, v]) => (
                    <option key={k} value={k} className="bg-white text-black">
                      {v}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[0.55rem] text-gold">
                  ▾
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Results meta */}
        <div className="mt-6 mb-5 flex items-center justify-between gap-4">
          <p className="font-mono text-[0.6rem] tracking-[0.2em] text-bone-dim uppercase">
            Showing <span className="text-black">{filtered.length}</span> of{" "}
            <span className="text-black">{data.length}</span> pieces
            {isFetching && <span className="ml-2 text-gold">· syncing…</span>}
          </p>
          <p className="hidden font-mono text-[0.6rem] tracking-[0.2em] text-bone-dim uppercase sm:block">
            Free shipping over ₹{site.shipping.freeAbove}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-5 border border-dashed border-line px-6 py-20 text-center">
            <p className="font-display text-4xl leading-none">NOTHING HERE YET</p>
            <p className="max-w-sm text-sm text-bone-dim">
              No pieces match that search. Try another keyword, or ping us on WhatsApp — we might
              have it in the store.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSearch("");
                  selectCategory("all");
                }}
              >
                Reset filters
              </Button>
              <Button asChild>
                <a
                  href={whatsappLink("Hi NM Culture! I'm looking for a specific piece 👀")}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.05} y={18}>
                <ProductCard product={p} className="h-full" />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-line pt-8 text-center">
          <p className="font-mono text-[0.6rem] tracking-[0.24em] text-gold uppercase">
            Drop 001 · limited run
          </p>
          <p className="max-w-md text-sm text-bone-dim">
            Once a piece sells out, it doesn't come back. For restock alerts, join the drop list on
            our{" "}
            <Link
              href="/#community"
              className="text-black underline decoration-gold/50 underline-offset-4"
            >
              community section
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
