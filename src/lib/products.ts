/**
 * Product catalogue — REAL store photos, placeholder prices/copy.
 * Photos live in /public/products. Edit this single file to go live:
 * confirm names, prices, sizes and stock before launch.
 */

export type ArtKey = "tee-manga" | "tee-oni" | "hoodie" | "cargo" | "varsity" | "cap";

export type CategoryId = "tees" | "bottoms" | "outerwear" | "sets";

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  compareAt?: number;
  category: CategoryId;
  drop: string;
  badge?: "New" | "Bestseller" | "Limited" | "Last few";
  /** Fallback vector art — only rendered when a product has no photos. */
  art: ArtKey;
  accent: "gold" | "blood" | "bone";
  /** Real photographs, first one is the card/hero shot. */
  images: string[];
  sizes: string[];
  color: { name: string; hex: string };
  fit: string;
  fabric: string;
  story: string;
  details: string[];
  rating: number;
  reviews: number;
  featured?: boolean;
};

export const categories: { id: CategoryId | "all"; label: string; jp: string }[] = [
  { id: "all", label: "Everything", jp: "全て" },
  { id: "tees", label: "Tees", jp: "Tシャツ" },
  { id: "bottoms", label: "Bottoms", jp: "ボトムス" },
  { id: "outerwear", label: "Outerwear", jp: "アウター" },
  { id: "sets", label: "Sets", jp: "セット" },
];

export const products: Product[] = [
  {
    id: "nm-001",
    slug: "misery-graphic-longsleeve",
    name: "Misery Graphic Longsleeve",
    subtitle: "Drop 001 · Bone white",
    price: 1399,
    compareAt: 1799,
    category: "tees",
    drop: "001",
    badge: "Bestseller",
    art: "tee-manga",
    accent: "bone",
    images: ["/products/p10.jpeg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: { name: "Bone", hex: "#efe7d8" },
    fit: "Relaxed · unisex, ribbed cuffs",
    fabric: "Waffle-knit cotton longsleeve, 220 GSM",
    story:
      "The MISERY print that started arguments in the store. Big chest hit in crack-resistant ink on a bone-white waffle body — heavyweight enough for Vijayawada nights, loud enough for the feed.",
    details: [
      "220 GSM waffle-knit combed cotton",
      "High-density front print, crack-resistant",
      "Relaxed unisex cut with ribbed cuffs",
      "Pre-shrunk, bio-washed",
      "Cold wash inside-out; do not iron on print",
    ],
    rating: 4.9,
    reviews: 87,
    featured: true,
  },
  {
    id: "nm-002",
    slug: "misery-red-graphic-longsleeve",
    name: "Misery Red Graphic Longsleeve",
    subtitle: "Drop 001 · Bone white",
    price: 1399,
    category: "tees",
    drop: "001",
    art: "tee-manga",
    accent: "blood",
    images: ["/products/p11.jpeg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: { name: "Bone", hex: "#efe7d8" },
    fit: "Relaxed · unisex, ribbed cuffs",
    fabric: "Waffle-knit cotton longsleeve, 220 GSM",
    story:
      "Same waffle body, blood-red MISERY stack running down the front with cartoon chaos underneath. The colourway that never stays on the rack for long.",
    details: [
      "220 GSM waffle-knit combed cotton",
      "Red multi-colour high-density print",
      "Relaxed unisex cut with ribbed cuffs",
      "Pre-shrunk, bio-washed",
      "Cold wash inside-out; do not iron on print",
    ],
    rating: 4.8,
    reviews: 54,
  },
  {
    id: "nm-003",
    slug: "acid-green-graphic-longsleeve",
    name: "Acid Green Graphic Longsleeve",
    subtitle: "Drop 001 · Bone white",
    price: 1399,
    category: "tees",
    drop: "001",
    badge: "New",
    art: "tee-oni",
    accent: "gold",
    images: ["/products/p12.jpeg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: { name: "Bone", hex: "#efe7d8" },
    fit: "Relaxed · unisex, ribbed cuffs",
    fabric: "Waffle-knit cotton longsleeve, 220 GSM",
    story:
      "Acid-green script across the chest over a psychedelic rider graphic. Built on the same heavyweight waffle knit as the rest of the MISERY family.",
    details: [
      "220 GSM waffle-knit combed cotton",
      "Acid-green script + multi-colour print",
      "Relaxed unisex cut with ribbed cuffs",
      "Pre-shrunk, bio-washed",
      "Cold wash inside-out; do not iron on print",
    ],
    rating: 4.7,
    reviews: 41,
  },
  {
    id: "nm-004",
    slug: "lraga-denim-patch-shirt",
    name: "LRAGA Denim Patch Shirt",
    subtitle: "Drop 001 · Black",
    price: 1799,
    compareAt: 2199,
    category: "outerwear",
    drop: "001",
    badge: "Limited",
    art: "varsity",
    accent: "bone",
    images: ["/products/p6.jpeg", "/products/lraga-shirt.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: { name: "Pitch", hex: "#111114" },
    fit: "Boxy · drop shoulder, wear open or closed",
    fabric: "Cotton poplin body with frayed denim appliqué",
    story:
      "Black poplin shirt with raw-edge denim LRAGA patches stitched across the front. Statement layer — wear it open over a longsleeve or buttoned up as the fit.",
    details: [
      "Mid-weight cotton poplin",
      "Frayed-edge denim appliqué, hand-placed",
      "Boxy cut, drop shoulder, coconut buttons",
      "Chest pocket + woven side tag",
      "Machine wash cold, hang dry",
    ],
    rating: 4.9,
    reviews: 58,
    featured: true,
  },
  {
    id: "nm-005",
    slug: "checkered-boxy-shirt",
    name: "Checkered Boxy Shirt",
    subtitle: "Drop 001 · Charcoal check",
    price: 1599,
    category: "outerwear",
    drop: "001",
    art: "varsity",
    accent: "gold",
    images: ["/products/p7.jpeg"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: { name: "Charcoal", hex: "#4a4a50" },
    fit: "Boxy · oversized shacket cut",
    fabric: "Brushed cotton flannel, 180 GSM",
    story:
      "The everything layer. Charcoal check flannel cut wide and boxy so it works as a shirt or a light jacket over any NM tee.",
    details: [
      "180 GSM brushed cotton flannel",
      "Boxy shacket cut, dropped shoulders",
      "Corozo-style buttons, chest pockets",
      "Side-slit hem for layering",
      "Machine wash cold, hang dry",
    ],
    rating: 4.7,
    reviews: 36,
  },
  {
    id: "nm-006",
    slug: "pink-rip-cord-coord-set",
    name: "Rip-Cord Co-ord Set",
    subtitle: "Drop 001 · Magenta",
    price: 2299,
    compareAt: 2799,
    category: "sets",
    drop: "001",
    badge: "New",
    art: "hoodie",
    accent: "blood",
    images: ["/products/p8.jpeg"],
    sizes: ["S", "M", "L", "XL"],
    color: { name: "Magenta", hex: "#c2186a" },
    fit: "Relaxed · cropped top + straight track pant",
    fabric: "Brushed cotton fleece with contrast yellow taping",
    story:
      "Two pieces, one fit. Magenta fleece crop with a front graphic and matching rip-cord track pants with contrast yellow side taping. Sold as a set — sizes run relaxed.",
    details: [
      "Sold as a two-piece set",
      "Brushed cotton fleece, soft hand-feel",
      "Contrast yellow taping down the leg",
      "Elastic waist with rip-cord drawcord",
      "Machine wash cold, hang dry",
    ],
    rating: 4.9,
    reviews: 47,
    featured: true,
  },
  {
    id: "nm-007",
    slug: "korean-red-cargo-pants",
    name: "Korean Red Cargo Pants",
    subtitle: "Drop 001 · Fire red",
    price: 1699,
    category: "bottoms",
    drop: "001",
    badge: "New",
    art: "cargo",
    accent: "blood",
    images: ["/products/p9.jpeg", "/products/red-cargo-detail.jpg"],
    sizes: ["28", "30", "32", "34", "36"],
    color: { name: "Fire red", hex: "#b3202a" },
    fit: "Baggy · wide leg, bellowed pockets",
    fabric: "Cotton twill with peached finish",
    story:
      "The loudest bottom in the store. Fire-red baggy cargos with bellowed thigh pockets, elastic waist and a drawcord — built to stack over any shoe.",
    details: [
      "Peached cotton twill",
      "Bellowed thigh cargo pockets",
      "Elastic waist with drawcord",
      "Wide leg with ankle hem",
      "Machine wash cold, wash separately first time",
    ],
    rating: 4.8,
    reviews: 52,
    featured: true,
  },
  {
    id: "nm-008",
    slug: "nine-pocket-baggy-pants",
    name: "9-Pocket Baggy Pants",
    subtitle: "Drop 001 · Charcoal",
    price: 1899,
    category: "bottoms",
    drop: "001",
    badge: "Bestseller",
    art: "cargo",
    accent: "gold",
    images: ["/products/p13.jpeg"],
    sizes: ["28", "30", "32", "34", "36"],
    color: { name: "Charcoal", hex: "#2b2b30" },
    fit: "Baggy · wide leg, nine functional pockets",
    fabric: "Ripstop cotton twill with peached finish",
    story:
      "Nine pockets, zero compromise. Charcoal ripstop baggies with utility pockets on every panel — the pant that goes with literally everything on this page.",
    details: [
      "Peached cotton ripstop twill",
      "9 functional pockets incl. thigh cargo",
      "Elastic waist with drawcord",
      "Wide leg, stacks on the shoe",
      "Machine wash cold",
    ],
    rating: 4.8,
    reviews: 69,
    featured: true,
  },
  {
    id: "nm-009",
    slug: "wide-leg-baggy-jeans",
    name: "Wide-Leg Baggy Jeans",
    subtitle: "Drop 001 · Indigo blue",
    price: 1999,
    compareAt: 2399,
    category: "bottoms",
    drop: "001",
    art: "cargo",
    accent: "bone",
    images: ["/products/p14.jpeg"],
    sizes: ["28", "30", "32", "34", "36"],
    color: { name: "Indigo", hex: "#45618c" },
    fit: "Baggy · wide leg, sits on the waist",
    fabric: "13 oz mid-weight denim, stonewashed",
    story:
      "The first NM Culture denim. Stonewashed indigo in a wide baggy cut with a clean five-pocket layout — no distressing, no gimmicks, just cut.",
    details: [
      "13 oz stonewashed cotton denim",
      "Wide-leg baggy cut, five pockets",
      "Button fly with belt loops",
      "Unisex sizing — check waist measurements",
      "Machine wash cold, wash inside-out",
    ],
    rating: 4.9,
    reviews: 58,
    featured: true,
  },
  {
    id: "nm-010",
    slug: "cream-wide-leg-trousers",
    name: "Cream Wide-Leg Trousers",
    subtitle: "Drop 001 · Cream",
    price: 1499,
    category: "bottoms",
    drop: "001",
    art: "cargo",
    accent: "bone",
    images: ["/products/p1.jpeg"],
    sizes: ["28", "30", "32", "34", "36"],
    color: { name: "Cream", hex: "#efe7d8" },
    fit: "Wide leg · high waist, pleated front",
    fabric: "Heavy cotton twill, peached finish",
    story:
      "Clean cream wide-legs with a pleated front — the grown-up member of the baggy family. Dress them up with the checkered shirt or keep it street with a longsleeve.",
    details: [
      "Heavy peached cotton twill",
      "Pleated front, high waist",
      "Side pockets + back welt pockets",
      "Wide leg with a full break",
      "Machine wash cold, hang dry",
    ],
    rating: 4.7,
    reviews: 33,
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productById = (id: string) => products.find((p) => p.id === id);

export const getFeatured = () => products.filter((p) => p.featured);
