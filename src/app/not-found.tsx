import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72svh] items-center overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-25" />
      <div className="halftone pointer-events-none absolute inset-0 opacity-15" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col items-center px-4 py-20 text-center sm:px-6">
        {/* The customer's own logo (background cleared, mark identical) */}
        <Image
          src="/brand/nm-logo-clear.png"
          alt="NM Culture"
          width={1080}
          height={996}
          className="h-14 w-14 object-contain"
        />
        <p className="mt-8 font-mono text-[0.62rem] tracking-[0.32em] text-gold uppercase">
          Error 404 · Piece not found
        </p>
        <h1 className="mt-4 font-display text-[clamp(4rem,18vw,13rem)] leading-[0.82] tracking-tight">
          SOLD <span className="text-outline">OUT.</span>
        </h1>
        <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-bone-dim">
          This page isn't on the rack. It may have moved, sold out, or never existed — but Drop 001
          is waiting for you.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/shop">
              Shop Drop 001
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back home
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
