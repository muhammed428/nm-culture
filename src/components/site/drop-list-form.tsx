"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { whatsappLink } from "@/lib/site";

const STORAGE_KEY = "nm-culture-droplist";

/**
 * Drop-list signup. Stores the entry in the browser (localStorage) and hands the
 * customer a one-tap WhatsApp opt-in — no backend needed.
 */
export function DropListForm() {
  const [value, setValue] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const isPhone =
      /^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10)) && v.replace(/\D/g, "").length >= 10;
    if (!isEmail && !isPhone) {
      toast.error("Enter a valid email or 10-digit mobile number");
      return;
    }
    try {
      const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as string[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set([...prev, v])]));
    } catch {
      /* storage unavailable — still confirm */
    }
    setDone(true);
    toast.success("You're on the drop list");
  };

  if (done) {
    return (
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] text-gold uppercase">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-black">
            <Check className="h-3.5 w-3.5" />
          </span>
          You're on the list — Drop 002 comes to you first.
        </p>
        <Button asChild variant="outline" size="md" className="self-start">
          <a
            href={whatsappLink("Hi NM Culture! Add me to the Drop 002 list 🔥")}
            target="_blank"
            rel="noreferrer"
          >
            Get drop alerts on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-1.5 sm:flex-row">
      <label htmlFor="droplist" className="sr-only">
        Email or mobile number
      </label>
      <Input
        id="droplist"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Email or 10-digit mobile"
        autoComplete="email"
        className="h-13 sm:flex-1"
      />
      <Button type="submit" size="lg" className="h-13 shrink-0">
        Notify me
      </Button>
    </form>
  );
}
