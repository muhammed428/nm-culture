import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-[0.72rem] uppercase tracking-[0.18em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-40 [&_svg]:shrink-0 select-none",
  {
    variants: {
      variant: {
        primary: "bg-black text-white hover:bg-gold hover:text-black active:translate-y-px",
        outline:
          "border border-black/25 text-black hover:border-black hover:bg-black hover:text-white active:translate-y-px",
        ghost: "text-black hover:bg-black/8 hover:text-gold",
        dark: "bg-ink-3 text-black border border-line hover:border-black/40",
        blood: "bg-blood text-white hover:bg-blood/85",
        link: "text-gold underline-offset-4 hover:underline p-0 h-auto tracking-[0.14em]",
      },
      size: {
        sm: "h-9 px-4 text-[0.66rem]",
        md: "h-11 px-6",
        lg: "h-13 px-8 text-[0.78rem]",
        icon: "h-10 w-10",
      },
      shape: {
        sharp: "rounded-none",
        soft: "rounded-full",
      },
    },
    defaultVariants: { variant: "primary", size: "md", shape: "sharp" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, shape, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, shape }), className)} {...props} />;
}

export { buttonVariants };
