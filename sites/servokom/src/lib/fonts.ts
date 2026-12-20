import localFont from "next/font/local";

const display = localFont({
  src: "../fonts/big-shoulders-latin-wght-normal.woff2",
  variable: "--display",
  weight: "100 900",
  adjustFontFallback: false,
});
const displayExt = localFont({
  src: "../fonts/big-shoulders-latin-ext-wght-normal.woff2",
  variable: "--display-ext",
  weight: "100 900",
  adjustFontFallback: false,
});
const publicSans = localFont({
  src: "../fonts/public-sans-latin-wght-normal.woff2",
  variable: "--public-sans",
  weight: "100 900",
  adjustFontFallback: false,
});
const publicSansExt = localFont({
  src: "../fonts/public-sans-latin-ext-wght-normal.woff2",
  variable: "--public-sans-ext",
  weight: "100 900",
  adjustFontFallback: false,
});

export const fontVariables = [display, displayExt, publicSans, publicSansExt]
  .map((font) => font.variable)
  .join(" ");
