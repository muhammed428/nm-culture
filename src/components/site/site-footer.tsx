import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const shopLinks = [
  { label: "All products", href: "/shop" },
  { label: "Drop 001", href: "/shop?drop=001" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Our story", href: "/story" },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[90%] -translate-x-1/2 rounded-full bg-gold/8 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px] px-4 pt-16 pb-8 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              {/* The customer's own logo (background cleared, mark identical) */}
              <Image
                src="/brand/nm-logo-clear.png"
                alt="NM Culture"
                width={1080}
                height={996}
                className="h-11 w-11 object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-[0.22em]">NM</span>
                <span className="mt-1 font-display text-[0.66rem] tracking-[0.44em] text-gold">
                  CULTURE
                </span>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone-dim">
              {site.tagline} Anime-charged streetwear cut and shipped from Vijayawada to every
              pincode in India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-line px-4 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-black transition-colors hover:border-gold hover:text-gold"
              >
                Instagram · {site.instagram.handle}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold">Explore</p>
            <ul className="mt-5 space-y-3">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-bone-dim transition-colors hover:text-black"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold">Help</p>
            <ul className="mt-5 space-y-3 text-sm text-bone-dim">
              <li>Ordering via WhatsApp / DM</li>
              <li>PAN India shipping</li>
              <li>Size guide on every product</li>
              <li>Exchange within 48 hrs of delivery</li>
              <li>
                <Link href="/visit" className="transition-colors hover:text-black">
                  Visit the store
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-gold">Find us</p>
            <ul className="mt-5 space-y-4 text-sm text-bone-dim">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="flex flex-col">
                  {site.phones.map((p) => (
                    <a key={p.href} href={p.href} className="transition-colors hover:text-black">
                      {p.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {site.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days} · {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="pointer-events-none mt-14 flex justify-center overflow-hidden select-none"
        >
          <span className="text-outline-thin font-display text-[clamp(1.9rem,10.5vw,10.5rem)] leading-[0.8] tracking-[0.04em] whitespace-nowrap opacity-60">
            NM CULTURE
          </span>
        </div>

        <div className="mt-8 flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-bone-dim sm:flex-row">
          <p>
            © {new Date().getFullYear()} NM Culture · {site.owner}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Made in Vijayawada, India
          </p>
        </div>
      </div>
    </footer>
  );
}
