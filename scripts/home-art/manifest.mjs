// The home artwork pieces: which nodes of the designer's export make up each piece.
// `paths` are child-index paths from the root <svg> (`/61` = its 62nd child), in
// paint order. Pieces are listed in the order they are painted on the page.
// `parts` names groups inside a piece: each gets data-part="<name>", the hook the
// motion code uses (src/features/home/motion/); a part listed as several sibling
// paths is wrapped in a group. The root <svg> gets data-art="<name>".
// Only the legacy field marks remain in use by the sectors and projects pages.

const about = "02.ABOUT US/01-AboutUs.svg";

export const pieces = [
  { name: "field-weave", source: about, paths: ["/70"] },
  { name: "field-star", source: about, paths: ["/72"] },
  { name: "field-tiers", source: about, paths: ["/82"] },
  { name: "field-arch", source: about, paths: ["/73"] },
  { name: "field-spark", source: about, paths: ["/75"] },
  { name: "field-gate", source: about, paths: ["/74"] },
];
