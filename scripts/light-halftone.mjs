// Makes the manifesto photo of Home (DESIGN.md 7.1, section 4) from the designer's
// process-team.webp. White ink on cobalt would show that file as a negative, so this swaps
// its tones: the light parts of the photo get the large white dots, and the dots shrink to
// nothing away from the people. The new grid is finer, so that on the page the dots are
// exactly as large as those of the hands picture.
// Usage: node scripts/light-halftone.mjs
import { realpathSync } from "node:fs";
import { createRequire } from "node:module";

// sharp comes with next, so it resolves from there.
const sharp = createRequire(realpathSync("node_modules/next/package.json"))(
  "sharp",
);

const DIR = "public/media/halftone/";
// The grid of the source, measured from the file.
const ROW = 11.942;
const HALF_COLUMN = 6.896;
const ORIGIN = { x: 3.26, y: 2.65 };
const SOURCE_MAX = 7.6; // half diagonal of a source dot that counts as black
// The new grid, as `team` in src/features/home/v2/dots-photo.tsx.
const NEW_ROW = 7.794;
const NEW_HALF_COLUMN = 4.5;
const MAX = 5.2; // half diagonal of the largest white dot: neighbors touch, as on the hands
const MIN = 1.1; // and of the smallest, in the darkest parts: the mouse raises it
const BLUR = 5; // how far a source dot spreads between the new ones
// The new picture is larger than the photo, so that the dots have room to thin out.
const LEFT = 358;
const TOP = 150;
const WIDTH = 2193;
const HEIGHT = 1091;
const SPREAD = { x: 210, y: 120 };
const CELL = 20;

const { data, info } = await sharp(`${DIR}process-team.webp`)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;

const smooth = (t) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** Half diagonal of the source dot at `x`, `y`: half the ink on the line through its center. */
const read = (x, y) => {
  const column = Math.min(width - 1, Math.max(0, Math.floor(x)));
  let ink = 0;
  const last = Math.min(height - 1, Math.floor(y) + 10);
  for (let v = Math.max(0, Math.floor(y) - 10); v <= last; v++)
    ink += data[(v * width + column) * 4 + 3] / 255;
  return ink / 2 + Math.max(0, -x, x - width);
};

// How dark the photo is at every source dot, by row and column.
const tones = [];
for (let row = 0; ORIGIN.y + row * ROW < height + ROW; row++) {
  const y = ORIGIN.y + row * ROW;
  for (
    let x = ORIGIN.x + ((row % 2) - 2) * HALF_COLUMN;
    x < width + 2 * HALF_COLUMN;
    x += 2 * HALF_COLUMN
  )
    tones.push({
      x,
      y,
      // The dots cut by the sides are unreliable.
      dark:
        x < 2 || x > width - 2
          ? 0
          : Math.min(1, (read(x, y) / SOURCE_MAX) ** 2),
    });
}

/** The tone between the source dots: their average, the nearest first. */
const tone = (x, y) => {
  let sum = 0;
  let weight = 0;
  for (const dot of tones) {
    const far = ((dot.x - x) ** 2 + (dot.y - y) ** 2) / BLUR ** 2;
    if (far > 16) continue;
    const w = Math.exp(-far / 2);
    sum += w * dot.dark;
    weight += w;
  }
  return weight ? sum / weight : 0;
};

// The light around the people: how much of the photo's dark lies near a place, spread wide,
// so that it thins out along no straight edge. Worked out on a coarse map, `CELL` px apart.
const columns = Math.ceil(WIDTH / CELL) + 1;
const map = [];
for (let y = 0; y < HEIGHT + CELL; y += CELL)
  for (let i = 0; i < columns; i++) {
    let sum = 0;
    for (const dot of tones) {
      const u = (dot.x + LEFT - i * CELL) / SPREAD.x;
      const v = (dot.y + TOP - y) / SPREAD.y;
      if (dot.dark > 0.12) sum += dot.dark * Math.exp(-(u * u + v * v) / 2);
    }
    map.push(sum);
  }
const most = Math.max(...map);
const light = (x, y) => {
  const [i, j] = [Math.floor(x / CELL), Math.floor(y / CELL)];
  const [a, b] = [x / CELL - i, y / CELL - j];
  const at = (u, v) => map[(j + v) * columns + i + u] / most;
  const near =
    (at(0, 0) * (1 - a) + at(1, 0) * a) * (1 - b) +
    (at(0, 1) * (1 - a) + at(1, 1) * a) * b;
  return (
    Math.min(1, near * 1.25) ** 1.45 *
    smooth(y / 170) *
    smooth((HEIGHT - y) / 170)
  );
};

let path = "";
for (let row = 0; (row + 0.5) * NEW_ROW < HEIGHT; row++) {
  const y = (row + 0.5) * NEW_ROW;
  for (
    let x = (row % 2) * NEW_HALF_COLUMN;
    x < WIDTH;
    x += 2 * NEW_HALF_COLUMN
  ) {
    const dark = smooth(tone(x - LEFT, y - TOP) ** 0.8);
    const size = Math.sqrt(light(x, y));
    const r = size * Math.max(MIN, MAX * Math.sqrt(1 - dark));
    if (r > 0.15) path += `M${x} ${y - r}l${r} ${r} ${-r} ${r} ${-r} ${-r}z`;
  }
}

await sharp(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><path d="${path}" fill="#fff"/></svg>`,
  ),
)
  .webp({ lossless: true, effort: 6 })
  .toFile(`${DIR}process-team-light.webp`);
