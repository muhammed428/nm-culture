import type { Metadata } from "next";
import { ShopClient } from "@/components/site/shop-client";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop Drop 001 — Anime Capsule",
  description:
    "Shop NM Culture Drop 001: MISERY graphic longsleeves, the LRAGA denim-patch shirt, boxy check shirts, red cargos, baggy denim, co-ord sets and more. PAN India shipping, order via WhatsApp.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "Shop Drop 001 · NM Culture",
    description:
      "Graphic longsleeves, denim-patch shirts, red cargos, baggy denim and co-ord sets.",
    url: `${site.url}/shop`,
  },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return <ShopClient initialCategory={category} />;
}
