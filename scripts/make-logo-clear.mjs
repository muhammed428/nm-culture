/**
 * Derives public/brand/nm-logo-clear.png from public/brand/nm-logo.jpeg.
 *
 * The customer's logo file is never modified — this only removes the flat
 * charcoal background (#262626-ish) so the identical mark can sit cleanly on
 * the white header, footer, cart, story and 404 without a dark box around it.
 *
 * How: sample the median background colour from the four corner patches,
 * then ramp alpha by colour distance (fully transparent on the background,
 * fully opaque on the silver/gold mark, soft ramp in between so anti-aliased
 * edges stay smooth). Re-run with: node scripts/make-logo-clear.mjs
 */
import { join } from "node:path";
import sharp from "sharp";

const src = join(process.cwd(), "public", "brand", "nm-logo.jpeg");
const out = join(process.cwd(), "public", "brand", "nm-logo-clear.png");

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;

// Median background colour from the four corners (5% patches)
const patch = Math.round(Math.min(width, height) * 0.05);
const corners = [
  [0, 0],
  [width - patch, 0],
  [0, height - patch],
  [width - patch, height - patch],
];
const samples = [];
for (const [x0, y0] of corners) {
  for (let y = y0; y < y0 + patch; y++) {
    for (let x = x0; x < x0 + patch; x++) {
      const i = (y * width + x) * channels;
      samples.push([data[i], data[i + 1], data[i + 2]]);
    }
  }
}
const median = [0, 1, 2].map((c) => {
  const values = samples.map((s) => s[c]).sort((a, b) => a - b);
  return values[Math.floor(values.length / 2)];
});

// Alpha ramp: d <= T0 -> fully transparent, d >= T1 -> fully opaque.
// The silver mark sits ~230 away from the background, so 72 is a safe ceiling.
const T0 = 26;
const T1 = 72;
for (let p = 0; p < width * height; p++) {
  const i = p * channels;
  const dr = data[i] - median[0];
  const dg = data[i + 1] - median[1];
  const db = data[i + 2] - median[2];
  const d = Math.sqrt(dr * dr + dg * dg + db * db);
  const alpha = d <= T0 ? 0 : d >= T1 ? 255 : Math.round(((d - T0) / (T1 - T0)) * 255);
  data[i + 3] = Math.min(data[i + 3], alpha);
}

let opaque = 0;
for (let p = 0; p < width * height; p++) {
  if (data[p * channels + 3] > 127) opaque++;
}

await sharp(data, { raw: { width, height, channels } }).png({ compressionLevel: 9 }).toFile(out);

console.log(
  `wrote ${out} (${width}x${height}, bg rgb(${median.join(",")}), ` +
    `${Math.round((opaque / (width * height)) * 100)}% of pixels kept opaque)`,
);
