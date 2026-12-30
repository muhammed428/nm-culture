import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/lookbook`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/story`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/visit`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${site.url}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
