import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Faq } from "@/components/site/faq";
import { Hero } from "@/components/site/hero";
import { ProductRail } from "@/components/site/product-rail";
import { SectionHeading } from "@/components/site/section-heading";
import {
  CategoryTiles,
  CommunityCta,
  LookbookStrip,
  NextDropBanner,
  StorePanel,
  StoryTeaser,
} from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { getFeatured, products } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: "+91-94948-48522",
    founder: { "@type": "Person", name: site.owner },
    priceRange: "₹₹",
    image: `${site.url}/opengraph-image`,
    sameAs: [site.instagram.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:30",
        closes: "21:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "11:00",
        closes: "20:00",
      },
    ],
    makesOffer: products.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "INR",
      url: `${site.url}/product/${p.slug}`,
      availability: "https://schema.org/InStock",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />

      {/* New arrivals — Snitch-style horizontal product rail */}
      <ProductRail
        eyebrow="Drop 001 · The anime capsule"
        title={
          <>
            NEW <span className="text-gold">ARRIVALS</span>
          </>
        }
        description="Heavyweight blanks, loud graphics and small runs. Ten pieces the culture is already fighting over."
        href="/shop"
        linkLabel="Shop all 10 pieces"
        products={getFeatured().slice(0, 6)}
      />

      <section className="relative border-b border-line py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 border border-line bg-ink-2 px-5 py-4 sm:flex-row">
            <p className="text-[0.66rem] tracking-[0.14em] text-bone-dim uppercase">
              Can't decide? <span className="text-black">Ask us on WhatsApp</span> — we reply fast.
            </p>
            <Button asChild variant="outline" size="sm">
              <a
                href={whatsappLink("Hi NM Culture! Help me pick a fit from Drop 001 🙌")}
                target="_blank"
                rel="noreferrer"
              >
                Chat with the store
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <CategoryTiles />
      <StoryTeaser />
      <LookbookStrip />
      <NextDropBanner />
      <StorePanel />

      {/* FAQ */}
      <section className="relative border-b border-line py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  QUESTIONS?
                  <br />
                  <span className="text-gold">ANSWERED.</span>
                </>
              }
              description="Everything about ordering, sizing, shipping and visiting the store. Still unsure? DM us — a human replies."
            />
            <Button asChild className="mt-7">
              <a
                href={whatsappLink("Hi NM Culture! I have a question 👋")}
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp
              </a>
            </Button>
          </div>
          <div className="border-t border-line">
            <Faq />
          </div>
        </div>
      </section>

      <CommunityCta />
    </>
  );
}
