import localFont from "next/font/local";

/**
 * Self-hosted fonts: Bricolage Grotesque (display) and Atkinson Hyperlegible Next (text). The `latin` files have no
 * Č Š Ž, so each family has a second latin-ext instance and the CSS stack falls through to it glyph by glyph
 * (adjustFontFallback is off so the generated Arial fallback does not sit in front of the latin-ext family).
 * Next requires every font loader to be a module-level const, so they are spelled out.
 */
const displayLatin = localFont({
  src: [{ path: "../fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-display-latin", display: "swap", adjustFontFallback: false, preload: true,
});
const displayExt = localFont({
  src: [{ path: "../fonts/bricolage-grotesque-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-display-ext", display: "swap", adjustFontFallback: false, preload: true,
});
const textLatin = localFont({
  src: [{ path: "../fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-text-latin", display: "swap", adjustFontFallback: false, preload: true,
});
const textExt = localFont({
  src: [{ path: "../fonts/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-text-ext", display: "swap", adjustFontFallback: false, preload: true,
});

export const fontVariables = [displayLatin, displayExt, textLatin, textExt].map((f) => f.variable).join(" ");
