import localFont from "next/font/local";

/**
 * One typeface, self-hosted (no CDN: a preview must not phone home): Inter Tight, the marketing site's sans. It ships as
 * a latin file and a latin-ext file (č, š, ž live in latin-ext); the CSS lists both so each glyph finds its file.
 * adjustFontFallback is off: otherwise next/font inserts an Arial-metric face after each family, which would sit between
 * the latin and latin-ext files and render č š ž in Arial. Files are bundled and hashed under /_next/static/media, which
 * the gate covers.
 */
const interLatin = localFont({ src: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", display: "swap", adjustFontFallback: false, variable: "--spl-sans-a" });
const interExt = localFont({ src: "./fonts/inter-tight-latin-ext-wght-normal.woff2", weight: "100 900", display: "swap", adjustFontFallback: false, variable: "--spl-sans-b" });

/** Class names that define the two CSS variables; put them on the block's root element. */
export const FONT_VARIABLES = [interLatin.variable, interExt.variable].join(" ");
