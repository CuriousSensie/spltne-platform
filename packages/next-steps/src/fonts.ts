import localFont from "next/font/local";

/**
 * The marketing site's two typefaces, self-hosted (no CDN: a preview must not phone home). Each family ships as a
 * latin file and a latin-ext file (č, š, ž live in latin-ext); the CSS lists both so each glyph finds its file.
 * Files are bundled and hashed under /_next/static/media, which the gate covers.
 *
 * `adjustFontFallback: false`: otherwise next/font puts an Arial fallback right after the latin file in each variable,
 * and č, š, ž (missing from the latin file) are drawn in Arial instead of reaching the latin-ext file.
 */
const interLatin = localFont({ src: "./fonts/inter-tight-latin-wght-normal.woff2", weight: "100 900", display: "swap", adjustFontFallback: false, variable: "--spl-sans-a" });
const interExt = localFont({ src: "./fonts/inter-tight-latin-ext-wght-normal.woff2", weight: "100 900", display: "swap", adjustFontFallback: false, variable: "--spl-sans-b" });
const serifLatin = localFont({ src: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic", display: "swap", adjustFontFallback: false, variable: "--spl-serif-a" });
const serifExt = localFont({ src: "./fonts/instrument-serif-latin-ext-400-italic.woff2", weight: "400", style: "italic", display: "swap", adjustFontFallback: false, variable: "--spl-serif-b" });

/** Class names that define the four CSS variables; put them on the block's root element. */
export const FONT_VARIABLES = [interLatin.variable, interExt.variable, serifLatin.variable, serifExt.variable].join(" ");
