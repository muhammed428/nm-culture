/**
 * Central business configuration.
 * Everything a non-developer needs to change lives here (or in products.ts).
 */

export const site = {
  name: "NM Culture",
  shortName: "NM",
  wordmark: "CULTURE",
  owner: "Naveen Maari",
  tagline: "Outfitters like never before.",
  description:
    "NM Culture is a Vijayawada-born streetwear label mixing anime energy with heavyweight Indian street fits. Graphic longsleeves, boxy shirts, baggy cargos, denim and limited drops — shipping PAN India.",
  url: "https://nmculture.in",

  instagram: {
    handle: "@nm__culture",
    url: "https://www.instagram.com/nm__culture/",
    followers: "5.4K",
  },

  /** Primary number used for WhatsApp orders. International format, digits only. */
  whatsapp: "919494848522",
  phones: [
    { label: "94948 48522", href: "tel:+919494848522" },
    { label: "83284 60679", href: "tel:+918328460679" },
  ],

  address: {
    line1: "Beside GMR Gym, Opp. RTC Depot",
    line2: "V.D. Puram, Vijayawada – 520012",
    city: "Vijayawada",
    region: "Andhra Pradesh",
    postalCode: "520012",
    country: "IN",
  },
  /** TODO: confirm opening hours with Naveen before go-live. */
  hours: [
    { days: "Mon – Sat", time: "10:30 AM – 9:30 PM" },
    { days: "Sunday", time: "11:00 AM – 8:00 PM" },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=NM+Culture+V.D.Puram+RTC+Depot+Vijayawada",
  mapsEmbed:
    "https://maps.google.com/maps?q=RTC%20Depot%20V.D.Puram%20Vijayawada&t=&z=15&ie=UTF8&iwloc=&output=embed",

  /** TODO: confirm shipping thresholds with the client. */
  shipping: {
    freeAbove: 1499,
    flat: 79,
    note: "PAN India shipping · dispatch in 24–48 hrs",
  },

  nav: [
    { label: "Shop", href: "/shop" },
    { label: "Drop 001", href: "/shop?drop=001" },
    { label: "Lookbook", href: "/lookbook" },
    { label: "Story", href: "/story" },
    { label: "Visit", href: "/visit" },
  ],

  marquee: [
    "PAN INDIA SHIPPING",
    "DM TO ORDER",
    "LIMITED RUNS",
    "ANIME × STREET",
    "MADE FOR THE CULTURE",
    "VIJAYAWADA",
  ],
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
