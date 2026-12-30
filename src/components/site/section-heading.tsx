import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "between";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  align = "between",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "between" && "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.32em] text-gold">
          <span className="h-px w-8 bg-gold/60" />
          {eyebrow}
        </div>
        <h2 className="font-display text-4xl leading-[0.92] tracking-tight text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-bone-dim">{description}</p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-2 border-b border-gold/40 pb-1 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-gold transition-colors hover:border-gold"
        >
          {linkLabel}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}
