"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        style: {
          background: "#ffffff",
          border: "1px solid rgba(0,0,0,0.12)",
          color: "#000000",
          borderRadius: 0,
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          letterSpacing: "0.06em",
          boxShadow: "0 12px 40px -12px rgba(0,0,0,0.25)",
        },
      }}
    />
  );
}
