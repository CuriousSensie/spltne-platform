import localFont from "next/font/local";

/**
 * Self-hosted fonts: Newsreader (display, with italic) and Hanken Grotesk (text). The `latin` files have no
 * Č Š Ž, so each family has a second latin-ext instance and the CSS stack falls through to it glyph by glyph
 * (adjustFontFallback is off so the generated Arial fallback does not sit in front of the latin-ext family).
 * Next requires every font loader to be a module-level const, so they are spelled out.
 */
const displayLatin = localFont({
  src: [
    { path: "../fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--ff-display-latin", display: "swap", adjustFontFallback: false, preload: true,
});
const displayExt = localFont({
  src: [
    { path: "../fonts/newsreader-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-ext-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--ff-display-ext", display: "swap", adjustFontFallback: false, preload: true,
});
const textLatin = localFont({
  src: [{ path: "../fonts/hanken-grotesk-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-text-latin", display: "swap", adjustFontFallback: false, preload: true,
});
const textExt = localFont({
  src: [{ path: "../fonts/hanken-grotesk-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-text-ext", display: "swap", adjustFontFallback: false, preload: true,
});

export const fontVariables = [displayLatin, displayExt, textLatin, textExt].map((f) => f.variable).join(" ");
