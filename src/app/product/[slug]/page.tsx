import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/product-view";
import { productBySlug, products } from "@/lib/products";
import { formatINR, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: "Piece not found" };

  const title = `${product.name} — ${formatINR(product.price)}`;
  const description = `${product.story} ${product.fabric}. Sizes ${product.sizes.join(", ")}. PAN India shipping.`;
  return {
    title,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} · NM Culture`,
      description,
      url: `${site.url}/product/${product.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} · NM Culture`,
      description,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.category === product.category) - Number(a.category === product.category) ||
        b.rating - a.rating,
    )
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.story,
    sku: product.id,
    material: product.fabric,
    color: product.color.name,
    brand: { "@type": "Brand", name: site.name },
    image: product.images.length
      ? product.images.map((src) => `${site.url}${src}`)
      : [`${site.url}/opengraph-image`],
    offers: {
      "@type": "Offer",
      url: `${site.url}/product/${product.slug}`,
      price: product.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: site.name },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductView product={product} related={related} />
    </>
  );
}
