import localFont from "next/font/local";

const displayLatin = localFont({
  src: "../fonts/gabarito-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--display-latin",
  adjustFontFallback: false,
  display: "swap",
});
const displayExtended = localFont({
  src: "../fonts/gabarito-latin-ext-wght-normal.woff2",
  weight: "400 900",
  variable: "--display-extended",
  adjustFontFallback: false,
  display: "swap",
});
const bodyLatin = localFont({
  src: "../fonts/schibsted-grotesk-latin-wght-normal.woff2",
  weight: "400 900",
  variable: "--body-latin",
  adjustFontFallback: false,
  display: "swap",
});
const bodyExtended = localFont({
  src: "../fonts/schibsted-grotesk-latin-ext-wght-normal.woff2",
  weight: "400 900",
  variable: "--body-extended",
  adjustFontFallback: false,
  display: "swap",
});

export const fontClasses = [displayLatin, displayExtended, bodyLatin, bodyExtended]
  .map((font) => font.variable)
  .join(" ");
