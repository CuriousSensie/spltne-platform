import localFont from "next/font/local";

/**
 * Self-hosted variable fonts (Bricolage Grotesque for display, Albert Sans for text; both OFL-1.1).
 * The Latin file has no č š ž, so each family has a second latin-ext instance and the CSS stack
 * falls through to it glyph by glyph.
 */
export const displayLatin = localFont({
  src: [{ path: "../fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-display-latin",
  display: "swap",
  adjustFontFallback: false, // the generated Arial fallback would otherwise sit before the latin-ext family and render č š ž in Arial
  preload: true,
});

export const displayExt = localFont({
  src: [{ path: "../fonts/bricolage-grotesque-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--ff-display-ext",
  display: "swap",
  adjustFontFallback: false, // see above
  preload: true, // č š ž appear above the fold, so the extension file is needed at first paint
});

export const textLatin = localFont({
  src: [{ path: "../fonts/albert-sans-latin-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-text-latin",
  display: "swap",
  adjustFontFallback: false, // see above
  preload: true,
});

export const textExt = localFont({
  src: [{ path: "../fonts/albert-sans-latin-ext-wght-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--ff-text-ext",
  display: "swap",
  adjustFontFallback: false, // see above
  preload: true, // č š ž appear above the fold, so the extension file is needed at first paint
});

export const fontVariables = [displayLatin, displayExt, textLatin, textExt].map((f) => f.variable).join(" ");
