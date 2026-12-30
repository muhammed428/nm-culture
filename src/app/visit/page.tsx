import { ArrowUpRight, MessageCircle, Package, Phone, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { Faq } from "@/components/site/faq";
import { SectionHeading } from "@/components/site/section-heading";
import { StorePanel } from "@/components/site/sections";
import { Button } from "@/components/ui/button";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit the Store — V.D. Puram, Vijayawada",
  description:
    "Visit NM Culture beside GMR Gym, opposite RTC Depot, V.D. Puram, Vijayawada – 520012. Call 94948 48522 or order on WhatsApp with PAN India shipping.",
  alternates: { canonical: "/visit" },
};

const steps = [
  {
    icon: ShoppingBag,
    no: "01",
    title: "Pick your pieces",
    body: "Browse Drop 001, choose your size and add to bag. Not sure about fit? Tap “Fit guide” on any product or ask us directly.",
  },
  {
    icon: MessageCircle,
    no: "02",
    title: "Checkout on WhatsApp",
    body: "Hit “Checkout on WhatsApp” — your order summary arrives pre-filled in our chat. Prefer Instagram? DM @nm__culture with a screenshot.",
  },
  {
    icon: Package,
    no: "03",
    title: "We confirm & ship",
    body: "We confirm stock, share payment details and dispatch within 24–48 hours with tracking. PAN India shipping; free over ₹1,499.",
  },
];

export default function VisitPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
        <div className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[420px] rounded-full bg-gold/10 blur-[110px]" />
        <div className="relative mx-auto max-w-[1400px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[0.58rem] tracking-[0.2em] text-bone-dim uppercase"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-gold">Visit</span>
          </nav>
          <p className="mt-6 font-mono text-[0.62rem] tracking-[0.3em] text-gold uppercase">
            The store · Vijayawada
          </p>
          <h1 className="mt-3 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.84] tracking-tight">
            COME <span className="text-gold">THROUGH.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-bone-dim">
            Try the fits in person at our V.D. Puram store, or order from anywhere in India on
            WhatsApp. Here's everything you need to find us or get a piece delivered.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a
                href={whatsappLink("Hi NM Culture! I have a question about visiting the store 🙌")}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp the store
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={site.phones[0].href}>
                <Phone className="h-4 w-4" />
                {site.phones[0].label}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <StorePanel compact />

      {/* How to order */}
      <section className="border-b border-line py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <SectionHeading
            eyebrow="How to order"
            title={
              <>
                THREE STEPS. <span className="text-gold">DONE.</span>
              </>
            }
            description="No complicated checkout, no waiting on emails. Orders happen over WhatsApp or Instagram DM, confirmed by a real person."
          />
          <div className="mt-10 grid gap-3 sm:gap-4 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.07}>
                <div className="relative h-full overflow-hidden border border-line bg-ink-2 p-7 transition-colors hover:border-gold/40">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center border border-gold/40 text-gold">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-5xl leading-none text-black/10">{s.no}</span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl leading-none tracking-wide">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-3 border border-line bg-ink-2 p-6 sm:grid-cols-3 sm:gap-6 sm:p-7">
            {[
              { k: "Shipping", v: site.shipping.note },
              {
                k: "Free shipping",
                v: `On all orders above ₹${site.shipping.freeAbove}. Flat ₹${site.shipping.flat} below that.`,
              },
              { k: "Exchange", v: "Size exchange within 48 hrs of delivery, tags intact." },
            ].map((row) => (
              <div key={row.k}>
                <p className="font-mono text-[0.58rem] tracking-[0.26em] text-gold uppercase">
                  {row.k}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-bone-dim">{row.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-line py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Good to know"
              title={
                <>
                  BEFORE YOU <span className="text-gold">ASK</span>
                </>
              }
              description="Quick answers on ordering, shipping, sizing and visiting. Anything else — WhatsApp us."
            />
          </div>
          <div className="border-t border-line">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
