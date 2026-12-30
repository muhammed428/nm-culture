import { cn } from "@/lib/utils";

type Props = {
  items: readonly string[];
  className?: string;
  reverse?: boolean;
  separator?: string;
};

export function Marquee({ items, className, reverse = false, separator = "✦" }: Props) {
  const loop = [...items, ...items];
  return (
    <div className={cn("group relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0 items-center gap-10 pr-10 will-change-transform",
          reverse ? "animate-marquee-rev" : "animate-marquee",
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
            <span>{item}</span>
            <span aria-hidden className="text-gold-2/70">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
