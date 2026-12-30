"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type * as React from "react";
import { cn } from "@/lib/utils";

const Sheet = DialogPrimitive.Root;
const SheetTrigger = DialogPrimitive.Trigger;
const SheetClose = DialogPrimitive.Close;
const SheetTitle = DialogPrimitive.Title;
const SheetDescription = DialogPrimitive.Description;

function SheetContent({
  className,
  children,
  side = "right",
  title,
  hideClose,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  side?: "right" | "left" | "bottom";
  title: string;
  hideClose?: boolean;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-90 bg-black/40 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-100 flex flex-col bg-white shadow-[0_0_80px_-24px_rgba(0,0,0,0.35)] outline-none",
          side === "right" && "inset-y-0 right-0 h-full w-full max-w-md border-l border-line",
          side === "left" && "inset-y-0 left-0 h-full w-full max-w-md border-r border-line",
          side === "bottom" && "inset-x-0 bottom-0 max-h-[92svh] w-full border-t border-line",
          "data-[state=closed]:animate-out",
          // Right drawer uses Snitch's exact drawer-in keyframe (see globals.css) instead of the generic enter
          side === "right" &&
            "data-[state=open]:animate-drawer-in data-[state=closed]:slide-out-to-right",
          side !== "right" && "data-[state=open]:animate-in",
          side === "left" &&
            "data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
          side === "bottom" &&
            "data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom",
          className,
        )}
        {...props}
      >
        <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
        {!hideClose && (
          <DialogPrimitive.Close
            aria-label="Close"
            className="absolute top-5 right-5 z-10 grid h-10 w-10 place-items-center border border-line text-black transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-4 w-4" />
          </DialogPrimitive.Close>
        )}
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger };
