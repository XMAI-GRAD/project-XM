// The home artwork pieces: which nodes of the designer's export make up each piece.
// `paths` are child-index paths from the root <svg> (`/61` = its 62nd child), in
// paint order. Pieces are listed in the order they are painted on the page.
// `parts` names groups inside a piece: each gets data-part="<name>", the hook the
// motion code uses (src/features/home/motion/); a part listed as several sibling
// paths is wrapped in a group. The root <svg> gets data-art="<name>".
// Sources are paths in docs/svg/. The WEB-0x exports are the older ones, no longer
// on disk: their pieces keep the files they were last generated into.

const footer = "WEB-07-Footer.svg";
const about = "02.ABOUT US/01-AboutUs.svg";

export const pieces = [
  // Footer (SVG-07)
  {
    name: "footer-logo",
    source: footer,
    paths: ["/16"],
    note: "The logo in seashell, for the navy footer.",
  },

  // About (docs/svg/02.ABOUT US)
  {
    name: "about-petal",
    source: about,
    paths: ["/21", "/49"],
    note: "The big frosted petal the title sits around.",
  },
  { name: "field-weave", source: about, paths: ["/70"] },
  { name: "field-star", source: about, paths: ["/72"] },
  { name: "field-tiers", source: about, paths: ["/82"] },
  { name: "field-arch", source: about, paths: ["/73"] },
  { name: "field-spark", source: about, paths: ["/75"] },
  { name: "field-gate", source: about, paths: ["/74"] },
  { name: "about-year-2019", source: about, paths: ["/27"] },
  { name: "about-year-2022", source: about, paths: ["/28"] },
  { name: "about-year-2023", source: about, paths: ["/29"] },
  { name: "about-year-2025", source: about, paths: ["/30"] },
];
