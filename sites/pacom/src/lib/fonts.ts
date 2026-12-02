import localFont from "next/font/local";

/**
 * Self-hosted fonts. The `latin` files have no Č Š Ž, so each family has a second latin-ext
 * instance and the CSS stack falls through to it glyph by glyph.
 * adjustFontFallback is off because the generated Arial fallback would otherwise sit before
 * the latin-ext family and render č š ž in Arial.
 */
export const displayLatin = localFont({
  src: [{ path: "../fonts/young-serif-latin-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--ff-display-latin",
  display: "swap",
  adjustFontFallback: false,
  preload: true,
});

export const displayExt = localFont({
  src: [{ path: "../fonts/young-serif-latin-ext-400-normal.woff2", weight: "400", style: "normal" }],
  variable: "--ff-display-ext",
  display: "swap",
  adjustFontFallback: false,
  preload: true, // č š ž appear in the first headline, so the extension file is needed at first paint
});

export const textLatin = localFont({
  src: [{ path: "../fonts/schibsted-grotesk-latin-wght-normal.woff2", weight: "400 800", style: "normal" }],
  variable: "--ff-text-latin",
  display: "swap",
  adjustFontFallback: false,
  preload: true,
});

export const textExt = localFont({
  src: [{ path: "../fonts/schibsted-grotesk-latin-ext-wght-normal.woff2", weight: "400 800", style: "normal" }],
  variable: "--ff-text-ext",
  display: "swap",
  adjustFontFallback: false,
  preload: true,
});

export const fontVariables = [displayLatin, displayExt, textLatin, textExt].map((f) => f.variable).join(" ");
