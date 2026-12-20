import localFont from "next/font/local";

const syneLatin = localFont({
  src: "../fonts/syne-latin-wght-normal.woff2",
  variable: "--syne-latin",
  weight: "400 800",
  display: "swap",
  adjustFontFallback: false,
});

const syneExtended = localFont({
  src: "../fonts/syne-latin-ext-wght-normal.woff2",
  variable: "--syne-extended",
  weight: "400 800",
  display: "swap",
  adjustFontFallback: false,
});

const manropeLatin = localFont({
  src: "../fonts/manrope-latin-wght-normal.woff2",
  variable: "--manrope-latin",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
});

const manropeExtended = localFont({
  src: "../fonts/manrope-latin-ext-wght-normal.woff2",
  variable: "--manrope-extended",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
});

export const fontVariables = [
  syneLatin.variable,
  syneExtended.variable,
  manropeLatin.variable,
  manropeExtended.variable,
].join(" ");
