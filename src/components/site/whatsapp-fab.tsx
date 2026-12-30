"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { site, whatsappLink } from "@/lib/site";

export function WhatsAppFab() {
  const pathname = usePathname();
  // Product pages have their own sticky buy bar on mobile.
  if (pathname?.startsWith("/product/")) return null;

  return (
    <a
      href={whatsappLink("Hi NM Culture! I want to know more about Drop 001 👋")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with NM Culture on WhatsApp"
      className="group fixed right-5 bottom-24 z-60 flex items-center gap-3 md:bottom-5"
    >
      <span className="pointer-events-none hidden translate-x-2 border border-line bg-white/90 px-3 py-2 text-[0.6rem] tracking-[0.18em] text-black uppercase opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Order on WhatsApp
      </span>
      <span className="relative grid h-13 w-13 place-items-center rounded-full bg-black text-white shadow-[0_10px_40px_-8px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-black/25 [animation-duration:2.8s]" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="sr-only">Chat on WhatsApp · {site.phones[0].label}</span>
    </a>
  );
}
