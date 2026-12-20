import localFont from "next/font/local";

const display = localFont({
  src: [
    { path: "../fonts/newsreader-latin-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--hc-display",
  adjustFontFallback: false,
});

const displayExtended = localFont({
  src: [
    { path: "../fonts/newsreader-latin-ext-wght-normal.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/newsreader-latin-ext-wght-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--hc-display-extended",
  adjustFontFallback: false,
});

const text = localFont({
  src: "../fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--hc-text",
  adjustFontFallback: false,
});

const textExtended = localFont({
  src: "../fonts/instrument-sans-latin-ext-wght-normal.woff2",
  weight: "400 700",
  variable: "--hc-text-extended",
  adjustFontFallback: false,
});

export const fontVariables = [display, displayExtended, text, textExtended]
  .map((font) => font.variable)
  .join(" ");
