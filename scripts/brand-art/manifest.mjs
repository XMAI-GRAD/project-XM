// Data for build.mjs: which designer drawings become components, the colour
// tokens and the served photo paths.

// [source file in the designer set, output name]
export const entries = [
  { src: "logo/logo-compact.svg", name: "logo-compact" },
  { src: "logo/logo-symbol.svg", name: "logo-symbol" },
  { src: "logo/logo-wordmark.svg", name: "logo-wordmark" },
  { src: "scenes/functions.svg", name: "functions" },
  { src: "scenes/groups.svg", name: "groups" },
  { src: "scenes/figures.svg", name: "figures" },
  { src: "scenes/milestones.svg", name: "milestones", dropLayers: "badge-" },
  { src: "scenes/network-wide.svg", name: "network-wide" },
  // Print (QC p. 1) has the lower matrix behind the base.
  { src: "scenes/network-tall.svg", name: "network-tall", back: "matrix-2" },
  { src: "scenes/ticket-cobalt.svg", name: "ticket-cobalt" },
  { src: "scenes/ticket-vermilion.svg", name: "ticket-vermilion" },
  { src: "scenes/collaborate.svg", name: "collaborate" },
  { src: "fields/thiet-ke-ung-dung.svg", name: "field-thiet-ke-ung-dung" },
  { src: "fields/kien-truc-do-thi.svg", name: "field-kien-truc-do-thi" },
  { src: "fields/thu-cong-my-nghe.svg", name: "field-thu-cong-my-nghe" },
  {
    src: "fields/nghe-thuat-bieu-dien.svg",
    name: "field-nghe-thuat-bieu-dien",
  },
  { src: "fields/my-thuat-thi-giac.svg", name: "field-my-thuat-thi-giac" },
  {
    src: "vector/glyph-thiet-ke-ung-dung.svg",
    name: "glyph-thiet-ke-ung-dung",
  },
  { src: "vector/glyph-kien-truc-do-thi.svg", name: "glyph-kien-truc-do-thi" },
  { src: "vector/glyph-thu-cong-my-nghe.svg", name: "glyph-thu-cong-my-nghe" },
  {
    src: "vector/glyph-nghe-thuat-bieu-dien.svg",
    name: "glyph-nghe-thuat-bieu-dien",
  },
  {
    src: "vector/glyph-my-thuat-thi-giac.svg",
    name: "glyph-my-thuat-thi-giac",
  },
  { src: "vector/mandala-vivid.svg", name: "mandala-vivid" },
  { src: "vector/mandala-cobalt.svg", name: "mandala-cobalt" },
  { src: "vector/half-logo.svg", name: "half-logo" },
  { src: "vector/year-badge-red.svg", name: "year-badge-red" },
  { src: "vector/year-badge-blue.svg", name: "year-badge-blue" },
  { src: "vector/year-badge-green.svg", name: "year-badge-green" },
  { src: "vector/year-badge-amber.svg", name: "year-badge-amber" },
  { src: "vector/divider-5-diamonds.svg", name: "divider-5-diamonds" },
];

// Hex in the designer's files -> CSS token.
export const colours = {
  "#fef0ea": "var(--ivory)",
  "#1d3e8b": "var(--cobalt-700)",
  "#0058a5": "var(--cobalt-500)",
  "#4a96d2": "var(--cobalt-300)",
  "#cadcf3": "var(--cobalt-100)",
  "#00744d": "var(--jade-700)",
  "#00966d": "var(--jade-500)",
  "#66bea2": "var(--jade-300)",
  "#cbe6e1": "var(--jade-100)",
  "#c41718": "var(--vermilion-700)",
  "#e14243": "var(--vermilion-500)",
  "#ed6f75": "var(--vermilion-300)",
  "#f8c7ca": "var(--vermilion-100)",
  "#b06916": "var(--amber-700)",
  "#ed9a00": "var(--amber-500)",
  "#f9b549": "var(--amber-300)",
  "#ffeea4": "var(--amber-100)",
  "#007b93": "var(--cyan-700)",
  "#00a3bc": "var(--cyan-500)",
  "#6ec6d8": "var(--cyan-300)",
  "#d0eaf6": "var(--cyan-100)",
};

// <image href> in the designer's files -> served path in public/.
export const photos = {
  "../halftone/field-thiet-ke-ung-dung.webp": "/fields/thiet-ke-ung-dung.webp",
  "../halftone/field-kien-truc-do-thi.webp": "/fields/kien-truc-do-thi.webp",
  "../halftone/field-thu-cong-my-nghe.webp": "/fields/thu-cong-my-nghe.webp",
  "../halftone/field-nghe-thuat-bieu-dien.webp":
    "/fields/nghe-thuat-bieu-dien.webp",
  "../halftone/field-my-thuat-thi-giac.webp": "/fields/my-thuat-thi-giac.webp",
  "../halftone/network-people.webp": "/media/halftone/network-people.webp",
  "../halftone/network-walkers.webp": "/media/halftone/network-walkers.webp",
  "../halftone/collaborate-table.webp":
    "/media/halftone/collaborate-table.webp",
};
