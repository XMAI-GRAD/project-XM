// Turns a photo into the diamond halftone of the project pictures (DESIGN.md 3.F): one flat
// color on transparency, on the dot grid of the four event pictures.
// Usage: node scripts/halftone.mjs <photo> <out.webp> <tone> [left,top,width,height] [gamma]
//   tone   cobalt | jade | vermilion | amber | cyan; the -700 value comes from globals.css
//   crop   in pixels of the photo; without it, the middle of the photo
//   gamma  above 1 thins the dots of the midtones, below 1 thickens them (default 1)
import { readFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";

// sharp comes with next, so it resolves from there.
const sharp = createRequire(realpathSync("node_modules/next/package.json"))(
  "sharp",
);

const [photo, out, tone, crop, gamma = "1"] = process.argv.slice(2);
const hex = readFileSync("src/app/globals.css", "utf8").match(
  new RegExp(`--${tone}-700: #([0-9a-f]{6})`),
)?.[1];
if (!out || !hex)
  throw new Error(
    "usage: node scripts/halftone.mjs <photo> <out.webp> <tone> [crop] [gamma]",
  );
const rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));

const W = 1600;
const H = 2105;
const STEP = 16;
const ROW = (STEP * Math.sqrt(3)) / 2;
const MAX = 8.9; // half diagonal of the darkest dot: neighbors touch
const MIN = 1.9; // and of the lightest, so white areas keep their grid

let image = sharp(photo).rotate();
if (crop) {
  const [left, top, width, height] = crop.split(",").map(Number);
  image = sharp(await image.toBuffer()).extract({ left, top, width, height });
}
const light = await image
  .resize(W, H, { fit: "cover" })
  .flatten({ background: "#fff" })
  .grayscale()
  .normalise({ lower: 2, upper: 98 })
  .blur(STEP / 4)
  .sharpen({ sigma: STEP * 0.6, m1: 1.5, m2: 1.5, y2: 60, y3: 60 }) // edges survive the coarse grid
  .toColourspace("b-w")
  .raw()
  .toBuffer();

// Drawn at twice the size with hard edges, then averaged 2 × 2, so edges have few grays.
const alpha = new Uint16Array(W * H);
for (let row = 0; (row + 0.5) * ROW < H; row++) {
  const cy = (row + 0.5) * ROW;
  for (let cx = row % 2 ? 0 : STEP / 2; cx <= W; cx += STEP) {
    const at = Math.floor(cy) * W + Math.min(W - 1, cx);
    const dark = (1 - light[at] / 255) ** Number(gamma);
    const r = Math.max(MIN, MAX * Math.sqrt(dark));
    for (let y = Math.floor((cy - r) * 2); y <= (cy + r) * 2; y++)
      for (let x = Math.floor((cx - r) * 2); x <= (cx + r) * 2; x++) {
        const px = x >> 1;
        const py = y >> 1;
        if (px < 0 || py < 0 || px >= W || py >= H) continue;
        if (Math.abs((x + 0.5) / 2 - cx) + Math.abs((y + 0.5) / 2 - cy) <= r)
          alpha[py * W + px] += 64;
      }
  }
}

const pixels = Buffer.alloc(W * H * 4);
alpha.forEach((a, i) => {
  if (a) pixels.set([...rgb, Math.min(255, a)], i * 4);
});
await sharp(pixels, { raw: { width: W, height: H, channels: 4 } })
  .webp({ lossless: true })
  .toFile(out);
