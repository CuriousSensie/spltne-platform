import localFont from "next/font/local";

/**
 * Self-hosted variable fonts. The Latin file has no č š ž, so each family has a second
 * latin-ext instance and the CSS stack falls through to it glyph by glyph.
 */
export const displayLatin = localFont({
  src: [
    { path: "../fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--ff-display-latin",
  display: "swap",
  adjustFontFallback: false, // the generated Arial fallback would otherwise sit before the latin-ext family and render č š ž in Arial
  preload: true,
});

export const displayExt = localFont({
  src: [
    { path: "../fonts/newsreader-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-ext-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--ff-display-ext",
  display: "swap",
  adjustFontFallback: false, // the generated Arial fallback would otherwise sit before the latin-ext family and render č š ž in Arial
  preload: true, // č š ž appear above the fold on almost every page, so the extension file is needed at first paint
});

export const textLatin = localFont({
  src: [{ path: "../fonts/instrument-sans-latin-wght-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--ff-text-latin",
  display: "swap",
  adjustFontFallback: false, // the generated Arial fallback would otherwise sit before the latin-ext family and render č š ž in Arial
  preload: true,
});

export const textExt = localFont({
  src: [{ path: "../fonts/instrument-sans-latin-ext-wght-normal.woff2", weight: "400 700", style: "normal" }],
  variable: "--ff-text-ext",
  display: "swap",
  adjustFontFallback: false, // the generated Arial fallback would otherwise sit before the latin-ext family and render č š ž in Arial
  preload: true, // č š ž appear above the fold on almost every page, so the extension file is needed at first paint
});

export const fontVariables = [displayLatin, displayExt, textLatin, textExt].map((f) => f.variable).join(" ");
