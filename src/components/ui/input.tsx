import type * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-12 w-full border border-line bg-white px-4 text-sm text-black placeholder:text-bone-dim/60 transition-colors focus:border-gold focus:outline-none disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "w-full border border-line bg-white p-4 text-sm text-black placeholder:text-bone-dim/60 transition-colors focus:border-gold focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

export { Input, Textarea };
