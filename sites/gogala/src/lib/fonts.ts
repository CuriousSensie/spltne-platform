import localFont from "next/font/local";

const displayLatin = localFont({
  src: [
    { path: "../fonts/barlow-condensed-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/barlow-condensed-latin-700-normal.woff2", weight: "700" },
    { path: "../fonts/barlow-condensed-latin-800-normal.woff2", weight: "800" },
  ],
  variable: "--display-latin", adjustFontFallback: false, preload: false, display: "swap",
});

const displayExtended = localFont({
  src: [
    { path: "../fonts/barlow-condensed-latin-ext-600-normal.woff2", weight: "600" },
    { path: "../fonts/barlow-condensed-latin-ext-700-normal.woff2", weight: "700" },
    { path: "../fonts/barlow-condensed-latin-ext-800-normal.woff2", weight: "800" },
  ],
  variable: "--display-extended", adjustFontFallback: false, preload: false, display: "swap",
});

const textLatin = localFont({
  src: "../fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--text-latin", adjustFontFallback: false, display: "swap",
});

const textExtended = localFont({
  src: "../fonts/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2",
  weight: "200 800",
  variable: "--text-extended", adjustFontFallback: false, preload: false, display: "swap",
});

export const fontVariables = [displayLatin, displayExtended, textLatin, textExtended].map((font) => font.variable).join(" ");
