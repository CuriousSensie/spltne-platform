import localFont from "next/font/local";

const displayLatin = localFont({
  src: "../fonts/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--display-latin",
  adjustFontFallback: false,
  display: "swap",
});
const displayExtended = localFont({
  src: "../fonts/bricolage-grotesque-latin-ext-wght-normal.woff2",
  weight: "200 800",
  variable: "--display-extended",
  adjustFontFallback: false,
  display: "swap",
});
const bodyLatin = localFont({
  src: "../fonts/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body-latin",
  adjustFontFallback: false,
  display: "swap",
});
const bodyExtended = localFont({
  src: "../fonts/hanken-grotesk-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--body-extended",
  adjustFontFallback: false,
  display: "swap",
});

export const fontVariables = [displayLatin, displayExtended, bodyLatin, bodyExtended]
  .map((font) => font.variable)
  .join(" ");
