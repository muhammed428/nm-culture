"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Add what you love to your bag and hit “Checkout on WhatsApp” — your order summary is pre-filled, we confirm stock, share payment details and dispatch within 24–48 hours. You can also DM us on Instagram @nm__culture.",
  },
  {
    q: "Do you ship across India?",
    a: "Yes — PAN India shipping on every order. Orders above ₹1,499 ship free; below that a flat ₹79 applies. Tracking is shared on WhatsApp once dispatched.",
  },
  {
    q: "How do NM Culture pieces fit?",
    a: "Everything is cut oversized / boxy by design — our tees and longsleeves drop off the shoulder and sleeves hit past the elbow. If you want a cleaner fit, take one size down. Exact measurements are listed on each product page.",
  },
  {
    q: "Can I exchange or return an item?",
    a: "Size exchanges are accepted within 48 hours of delivery as long as the piece is unworn, unwashed and the tags are intact. Limited-run jackets are eligible for size exchange only, subject to stock. DM us to start an exchange.",
  },
  {
    q: "Can I buy offline in Vijayawada?",
    a: "Yes! Visit us beside GMR Gym, opposite RTC Depot, V.D. Puram, Vijayawada – 520012. Try the fits in person, or call 94948 48522 to check availability before you come.",
  },
];

export function Faq() {
  return (
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`}>
          <AccordionTrigger>
            <span className="flex items-baseline gap-4">
              <span className="font-mono text-[0.6rem] text-gold">0{i + 1}</span>
              <span className="text-sm leading-snug sm:text-base">{f.q}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pl-9">{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
