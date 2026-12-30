import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.22em]",
  {
    variants: {
      variant: {
        gold: "bg-black text-white px-2.5 py-1",
        outline: "border border-bone/25 text-black px-2.5 py-1",
        blood: "bg-blood text-white px-2.5 py-1",
        ghost: "text-gold",
        ink: "bg-white/80 text-black backdrop-blur px-2.5 py-1 border border-line",
      },
    },
    defaultVariants: { variant: "outline" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
