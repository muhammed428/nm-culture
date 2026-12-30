# NM Culture — Official Storefront

> **Outfitters like never before.** Anime × streetwear storefront for NM Culture, Vijayawada.

A production-ready website for **NM Culture** (Naveen Maari) — graphic longsleeves, boxy shirts,
baggy cargos and denim, co-ord sets and limited drops — built as a fast, animated, mobile-first
storefront with **WhatsApp / DM ordering** (matching how the store already takes orders on Instagram).
Product pages use the **real store photos** uploaded by NM Culture.

---

## Stack (all latest as of Dec 2026)

| Layer         | Tech                                                                                                                                                                                                |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework     | **Next.js 16.5** (App Router, Turbopack, React Compiler-ready) + **React 19.3**                                                                                                                     |
| Styling       | **Tailwind CSS v4** (CSS-first `@theme`, custom `@utility`) + custom shadcn/ui-style primitives (Radix UI + CVA)                                                                                    |
| Data          | **TanStack Query v5** (catalog fetched from `/api/products`, hydrated with SSR `initialData`)                                                                                                       |
| State         | **Zustand v5** with `persist` (bag survives refresh, localStorage)                                                                                                                                  |
| Animation     | Pure **CSS/SVG motion** — Snitch keyframes (`infinite-crawl`, `cardFadeUp`, `drawer-in`…), IntersectionObserver reveals + the **customer's logo animation** on the intro splash (HD-rendered video) |
| Icons         | **Lucide**                                                                                                                                                                                          |
| Lint / format | **Biome 2.6**                                                                                                                                                                                       |
| Language      | **TypeScript 5.9** (strict)                                                                                                                                                                         |
| Toasts        | **Sonner**                                                                                                                                                                                          |
| Fonts         | Native **Helvetica Neue** stack (Light/Regular/Medium/Bold/Black voice, zero webfont downloads)                                                                                                     |

No backend, no database, no paid services required. Orders are confirmed on WhatsApp, exactly like
the store's current DM flow.

### Design theme

The UI replicates the design language of a modern minimal fashion e-commerce site (snitch.com) with
NM Culture's own content only:

- **Black-on-white** palette — white page surfaces (`ink` token = `#fff`), black text/CTAs (`bone` =
  `#000`), `#f7f7f7`/`#f0f0f0` greys, hairline `line` borders, antique-gold accent (`#8f7031`).
- **Helvetica Neue everywhere** (incl. the tracked-uppercase label voice — the `font-mono` token is
  remapped to Helvetica so no webfont loads at all); display headings render at weight 900.
- Snitch-style motion, defined in `src/app/globals.css`: `infinite-crawl` announcement marquee (18 s),
  `cardFadeUp` scroll reveal (60 px), `drawer-in` cart drawer (0.3 s cubic-bezier(0.32,0.72,0,1)),
  `shimmer`, `textShake`, `nudge-horizontal` rail arrows, plus `[data-reveal]` CSS reveal hooks.
- Layout patterns: black crawling announcement bar → sticky white header (customer logo top-left) →
  full-bleed auto hero carousel → horizontal product rails with round arrows → **SHOP BY CATEGORY**
  hairline grid → cream promo bands → multi-column footer with giant outline wordmark.

---

## Run it

```bash
cd nm-culture
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run lint       # biome check
npm run typecheck  # tsc --noEmit
```

---

## What's included

- **Intro animation** — on first page load a full-screen white splash plays **the customer's own
  logo animation** exactly as delivered: their rotating-chrome-monogram video
  (`public/media/nm-intro-v3.mp4`, AI-upscaled from the original 352px upload to crisp **1080×1080 / 60 fps**
  with lanczos upscale + motion interpolation, 238 KB, looping) with the tracked **"LOADING…"**
  caption underneath (`src/components/site/intro-loader.tsx`). During route changes the customer's
  logo image (`public/brand/nm-logo-clear.png`, their logo with the flat background cleared — the
  mark itself is identical) appears as a small **top-left chip** with a gentle pulse. The original
  upload is archived in `media-source/`.

### Performance (first cold load ≈ 700 KB total)

- The intro video is small (**238 KB**, 2 s loop) and is the only splash media; it's fetched once,
  poster-first, while the page becomes interactive underneath, and the reveal system is a
  lightweight IntersectionObserver.
- Fonts are the native system Helvetica stack (no webfont round-trip at all), images render through
  `next/image` (AVIF/WebP) with precise `sizes` attributes so phones never download desktop-size
  photos, and all JS/CSS ships gzipped with immutable caching.
- `next.config.ts` sets hourly `Cache-Control` for `public/media` + `public/products` (fast repeat
  visits, still picks up swapped files within the hour) and warms generated image variants
  (`images.minimumCacheTTL`).
- **Home** — full-width auto-advancing **hero carousel** (photo slides + CTA), brand crawl, NEW
  ARRIVALS product rail with nudge arrows, **SHOP BY CATEGORY rail** ("SHOP BY" over black
  "CATEGORY" on desktop, just "CATEGORY" on phones like the reference, coral `#de6f51` rule, then
  the customer's exact 25-category catalogue — names, order and badge pills from their reference
  screenshots/video — as ONE full-bleed horizontally-scrolling hairline grid: 3 rows × 9 columns,
  25 tiles + 2 blank cells at row 3 columns 8–9, all three rows travelling together, a seamless
  infinite loop (the grid renders twice and wraps only after scroll idle, so a fling is never cut
  short), ~3.3 columns visible on phones / ~4.3 on desktop, with an underlined centered SHOP ALL
  link), brand story,
  lookbook strip, Drop 002 countdown, store info + map, FAQ, community/drop-list section.
- **Header** — black `infinite-crawl` announcement bar, then a white 58/86px bar with the
  **customer's logo in the top-left corner** (their logo, background cleared, mark identical) + hamburger beside it, and
  **search · wishlist · bag** right; the hamburger opens a full-screen staggered menu (nav +
  categories + WhatsApp CTA) on every breakpoint.
- **Mobile bottom nav** — Snitch's floating blurred pill bar (Home · Shop · New · Bag) plus a
  separate wishlist pod, `env(safe-area-inset-bottom)` aware, hidden on product pages so it never
  fights the sticky buy bar.
- **Wishlist** — heart on every product card, persisted to localStorage (`src/lib/wishlist.ts`),
  badge counts in header + bottom nav, dedicated `/wishlist` page with empty state.
- **Shop (`/shop`)** — category tabs (with Japanese labels), search, sort, live result count,
  URL-synced category filter (`/shop?category=tees`), empty state. TanStack Query powers the catalog.
- **Product (`/product/[slug]`)** — photo gallery (real store photos + fabric swatch thumbnail),
  size selector,
  inline fit guide, quantity stepper, add-to-bag, "Buy now on WhatsApp", trust row, details/shipping/
  exchange accordions, related products, sticky mobile buy bar, Product JSON-LD.
- **Bag drawer** — persisted cart, free-shipping progress bar (`₹1,499` threshold), quantity
  steppers, subtotal/shipping/total, **Checkout on WhatsApp** builds a pre-filled order message
  (items, sizes, totals, name/address/pincode fields).
- **Lookbook (`/lookbook`)**, **Story (`/story`)**, **Visit (`/visit`)** (map, hours, "how to order"
  steps, FAQ), custom **404**.
- **SEO** — per-page metadata, Open Graph image generated at build (`/opengraph-image`), sitemap,
  robots, ClothingStore + Product JSON-LD, favicon (`icon.svg`).
- **Accessibility** — keyboard skip link, focus rings, aria labels, reduced-motion support.
- **Floating WhatsApp button** with the number from config.

### Branding & assets

The customer's **actual logo file** (`WhatsApp Image …12.27.34 PM.jpeg`) is shipped byte-for-byte
unedited as `public/brand/nm-logo.jpeg` — it is the untouchable source of truth and is never
modified. Because it carries a flat charcoal background, every visible slot renders the derived
`public/brand/nm-logo-clear.png` instead: same pixels, same mark, only the background made
transparent (regenerate with `node scripts/make-logo-clear.mjs`). It appears in the header's
top-left corner, the hamburger menu header, the top-left buffering chip, the footer, the empty-bag
state, the story page, the 404 page, inside the round `CircleStamp`, as the favicon, and in the
OG share card — no redrawn substitute is rendered anywhere. The angular **NM** monogram SVG
(`Monogram`, `LogoLockup` in `src/components/brand/logo.tsx`) remains in the codebase but is no
longer displayed.

- **Product photos** — real store shots live in `public/products/` (`p1`–`p14` are the original
  uploads, `lraga-shirt.jpg` / `red-cargo-detail.jpg` are cropped detail shots). Each product's
  `images` array in `src/lib/products.ts` points at them; cards, galleries, the bag drawer and the
  lookbook render them with `next/image`.
- **Category tiles** — `public/categories/` holds the 25 cutout photos for the SHOP BY CATEGORY
  rail, cropped + 2× lanczos-upscaled from the customer's reference screenshots; the tile data
  (9 columns × 3 rows, column-major: labels, order, badges, links) lives in the `columns` array
  in `src/components/site/sections.tsx` and the scrolling in `src/components/site/category-rail.tsx`
  — together they mirror the reference video 1:1 (side-scroll, 3 rows travelling as one unit,
  blank cells at row 3 columns 8–9). The rail's smoothness rules are documented in that
  component's docblock: no layout reads inside the scroll handler, the loop wrap deferred until
  scroll idle (immediate only at the hard edges), every photo decoded before the rail reaches the
  viewport, and no hover/entrance transform — a scale as tiles pass under a stationary cursor
  reads as a blink.
- **Intro animation** — the customer's uploaded logo video drives the full-screen splash; the
  buffering chip uses `public/brand/nm-logo-clear.png`. The original upload is only **352×352 / 15 fps**,
  so a plain lanczos upscale stays soft — the shipped file is **AI-upscaled and AI-interpolated** to
  `public/media/nm-intro-v3.mp4` (1080×1080 / **60 fps**, seamless ping-pong loop, CRF 19, ~666 KB).

  ⚠️ **Do not use ffmpeg's `minterpolate` for this clip.** It melts the rotating 3D logo on some
  frames (ghosting/block smearing) — that was the "glitch". Use **RIFE** (AI frame interpolation),
  which handles rotation cleanly.

  Re-render chain (needs `realesrgan-ncnn-vulkan`, `rife-ncnn-vulkan`, ffmpeg):

  ```bash
  # 1) extract the 30 real frames (15fps source)
  ffmpeg -i media-source/nm-intro-customer-original.mp4 -fps_mode passthrough /tmp/f/f%03d.png
  # 2) AI upscale each frame 352 -> 1408 (anime-video model = clean chrome edges, no stair-steps)
  realesrgan-ncnn-vulkan -i /tmp/f -o /tmp/ai -n realesr-animevideov3-x4 -s 4
  # 3) AI frame interpolation 15 -> 60 fps (rife v4.6; -n 120 = 4x). NOT minterpolate.
  rife-ncnn-vulkan -i /tmp/ai -o /tmp/rife -m rife-v4.6 -n 120
  # 4) encode master, then ping-pong (forward + reverse = identical first/last frame,
  #    so the loop seam is invisible), then downscale + gentle sharpen
  ffmpeg -framerate 60 -i /tmp/rife/%08d.png -c:v libx264 -crf 12 /tmp/fwd.mp4
  ffmpeg -i /tmp/fwd.mp4 -filter_complex "[0:v]split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" /tmp/loop.mp4
  ffmpeg -i /tmp/loop.mp4 -vf "scale=1080:1080:flags=lanczos,cas=0.3,unsharp=5:5:0.3:5:5:0.0,eq=contrast=1.03:brightness=0.006" \
    -c:v libx264 -crf 19 -preset slow -tune animation -movflags +faststart public/media/nm-intro-v3.mp4
  ffmpeg -i public/media/nm-intro-v3.mp4 -frames:v 1 public/media/nm-intro-v3-poster.jpg
  ```

  QA gates before shipping a re-render: **seam PSNR > 40 dB** (first vs last frame),
  **max frame-to-frame YAVG jump < 2/255** (no blink), and a 24-frame contact sheet eyeballed for
  melt/ghost artifacts. The poster must be frame 0 of the video (no poster→video flash), and the
  **filename carries the version** (`-v3`) so phones that cached an older file fetch the new one.
  The untouched original video lives in `media-source/`.
- `src/components/brand/garment-art.tsx` (SVG garment illustrations) is kept only as a fallback for
  any product added without photos.

---

## Where to edit things

| What                                                                                  | File                                                        |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Phone / WhatsApp number, Instagram, address, hours, shipping rules, nav, marquee text | `src/lib/site.ts`                                           |
| Products: name, price, compare-at price, sizes, fabric, story, details, badge, images | `src/lib/products.ts`                                       |
| Product photos                                                                        | `public/products/` (+ `images` array in products.ts)        |
| Intro / buffering animation (customer video render + logo chip)                       | `public/media/nm-intro-v3.mp4`, `public/brand/nm-logo-clear.png` |
| Drop 002 countdown date                                                               | `NEXT_DROP_AT` in `src/components/site/sections.tsx`        |
| FAQ questions                                                                         | `src/components/site/faq.tsx`                               |
| Colors & fonts (Tailwind v4 theme tokens)                                             | `src/app/globals.css`                                       |
| Logo & stamp                                                                          | `src/components/brand/logo.tsx`                             |
| Garment illustrations                                                                 | `src/components/brand/garment-art.tsx`                      |
| Favicon                                                                               | `src/app/icon.svg`                                          |
| Social share image                                                                    | `src/app/opengraph-image.tsx`                               |
| Site URL (for SEO/canonical/sitemap)                                                  | `url` in `src/lib/site.ts`                                  |

---

## ⚠️ Confirm before going live

These are **demo placeholders** chosen to make the site complete — replace with real business info:

1. **Prices & compare-at prices** (₹1,399–₹2,299) — the photos are real, but prices were chosen as
   sensible placeholders. Confirm every price, product name and size run in `src/lib/products.ts`.
2. **Store hours** — currently Mon–Sat 10:30 AM–9:30 PM, Sun 11:00 AM–8:00 PM (`src/lib/site.ts`).
3. **Shipping rules** — free above ₹1,499, flat ₹79 otherwise, 24–48 hr dispatch
   (`site.shipping`). Exchange-within-48-hours policy is in FAQ + product accordions.
4. **Drop 002 date** — 10 Jan 2027, 7:00 PM IST (`NEXT_DROP_AT`).
5. **Ratings / review counts** on products are sample data and are intentionally **not** included in
   structured data.
6. **Domain** — `site.url` is `https://nmculture.in` as a placeholder; set your real domain.
7. **Product photos** — 10 products use the uploaded store photos (`public/products/`). The four
   WhatsApp screenshots (`p2`–`p5`) are kept for reference but not rendered. If a photo is swapped,
   keep the file name or update the `images` array in `src/lib/products.ts`.
8. **Second number (83284 60679)** is listed in the footer/visit page; only 94948 48522 is used for
   WhatsApp (`site.whatsapp`).
9. **⚠️ Category tile photos** — the 25 cutouts in `public/categories/` were cropped from the
   customer's reference screenshots of **snitch.com**, i.e. they are Snitch's own product
   photography (some items are visibly Snitch-branded: the "Snitch Club" sweater, the SNITCH
   perfume bottle, the script logo on the cap). They are shipped because the customer explicitly
   asked for them, but they are a **copyright risk** — replace with NM's own photography before
   launch. Regenerate the crops from `media-source`/screenshots with the ffmpeg `crop/scale` chain
   if the grid is re-shot.

---

## Deploy

Any Node host works — Vercel is the zero-config option:

```bash
npx vercel
```

Set the production domain, update `site.url`, deploy. The site is fully static/SSG except `/shop`
(shop page reads `searchParams`) and `/api/products` (cached 1 hr), so it's cheap to host anywhere.

---

## Project structure

```
src/
  app/
    layout.tsx, page.tsx, globals.css
    shop/page.tsx                 → ShopClient (TanStack Query + filters)
    product/[slug]/page.tsx       → ProductView (gallery, sizes, add to bag)
    lookbook/, story/, visit/
    api/products/route.ts         → catalog JSON (cached)
    sitemap.ts, robots.ts, icon.svg, opengraph-image.tsx, not-found.tsx
  components/
    brand/       logo.tsx, garment-art.tsx
    motion/      reveal.tsx
    providers/   query-provider.tsx
    site/        header, footer, hero, intro-loader (video splash + top-left chip),
                 cart-drawer, product-card, product-view, shop-client, sections,
                 countdown, drop-list-form, faq, marquee, fab
    ui/          button, badge, sheet, accordion, input, toaster
  lib/
    site.ts      business config
    products.ts  catalog (real store photos, placeholder prices)
    cart.ts      Zustand persisted bag + WhatsApp message builder
    utils.ts     cn, slugify
```
