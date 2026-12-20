/**
 * Hard limits for template-track sites (see playbook/RULES.md). Pure data + a pure evaluator, so the rules are
 * unit-tested without a browser; `check.ts` only measures the page and hands the numbers here.
 */
export const LIMITS = {
  maxSections: 7,
  screenHeight: 1080,
  maxScreensDesktop: 8,
  maxSectionHeight: 1080,
  /** Informational: 390px wide, 844px tall screens. Above this we warn, we do not fail. */
  warnScreensMobile: 14,
  fontPx: { h1: 64, h2: 40, h3: 28, h4: 28, h5: 28, h6: 28, text: 18 },
  maxHeaderLinks: 2,
  /**
   * Visual floor. A section is "text only" with no image or drawing of 64px+, no control and fewer than this many
   * boxed surfaces (background, shadow or full border). Fitted on built sites: thin pages had 3-6, good ones 0-1.
   * A backstop against blind or lazy builds, not a measure of design quality.
   */
  minSurfaces: 4,
  maxTextOnlySections: 2,
} as const;

/** Phrases that must never appear in visible text. */
export const BANNED_PHRASES: { name: string; re: RegExp }[] = [
  { name: "Free Quote", re: /free\s+quote/iu },
  { name: "brezplačna ponudba / ogled (Slovenian Free Quote)", re: /brezpla[čc]n\p{L}*\s+(ponudb|ogled)\p{L}*/iu },
];

export interface SectionMeasure {
  id: string;
  height: number;
  tall: string | null;
  /** img / svg / canvas / video at least 64x64. */
  media: number;
  controls: number;
  surfaces: number;
}
export interface TextMeasure { tag: string; px: number; text: string }
export interface ViewportMeasure {
  name: string;
  width: number;
  height: number;
  /** Document height without the shared "next steps" block. */
  pageHeight: number;
  sections: SectionMeasure[];
  texts: TextMeasure[];
  overflowX: boolean;
}
export interface PageMeasure {
  robotsMeta: string | null;
  robotsHeader: string | null;
  /** form / input / textarea / select outside the shared next-steps block. */
  formControls: string[];
  headerLinks: number;
  headerImage: boolean;
  /** `data-wordmark="reason"` on <header>: the client has no logo file. */
  wordmarkReason: string | null;
  h1Count: number;
  externalRequests: string[];
  visibleText: string;
  imagesWithoutAlt: number;
  viewports: ViewportMeasure[];
}

export interface Finding { level: "error" | "warn" | "info"; rule: string; message: string }

const err = (rule: string, message: string): Finding => ({ level: "error", rule, message });
const warn = (rule: string, message: string): Finding => ({ level: "warn", rule, message });

export function fontCap(tag: string): number {
  const key = tag.toLowerCase() as keyof typeof LIMITS.fontPx;
  return LIMITS.fontPx[key] ?? LIMITS.fontPx.text;
}

export const isTextOnly = (s: SectionMeasure): boolean => s.media === 0 && s.controls === 0 && s.surfaces < LIMITS.minSurfaces;

export function evaluate(m: PageMeasure): Finding[] {
  const out: Finding[] = [];
  const desktop = m.viewports.find((v) => v.name === "desktop");
  const mobile = m.viewports.find((v) => v.name === "mobile");

  // Structure
  const sections = desktop?.sections ?? [];
  if (sections.length === 0) out.push(err("sections", "No <section data-section> inside <main>: mark every section so it can be measured."));
  if (sections.length > LIMITS.maxSections) out.push(err("sections", `${sections.length} sections, max ${LIMITS.maxSections}.`));
  if (m.h1Count !== 1) out.push(err("h1", `Expected exactly one <h1>, found ${m.h1Count}.`));
  if (m.headerLinks > LIMITS.maxHeaderLinks) out.push(err("header", `Header has ${m.headerLinks} links; logo + call button only (max ${LIMITS.maxHeaderLinks}).`));

  // Craft floor
  if (!m.headerImage) {
    if (m.wordmarkReason) out.push({ level: "info", rule: "logo", message: `No logo image. Allowed: data-wordmark="${m.wordmarkReason}".` });
    else out.push(err("logo", "No logo image in <header>: use the client's own logo file. Only if they have none, set data-wordmark=\"<reason>\" on <header>."));
  }
  const textOnly = sections.filter(isTextOnly);
  if (textOnly.length > LIMITS.maxTextOnlySections) out.push(err("text-only-sections", `${textOnly.length} of ${sections.length} sections are only text (${textOnly.map((s) => s.id).join(", ")}), max ${LIMITS.maxTextOnlySections}. Give them a photo, drawing or component built from the client's material.`));

  // Height
  if (desktop) {
    const screens = desktop.pageHeight / LIMITS.screenHeight;
    if (screens > LIMITS.maxScreensDesktop) out.push(err("page-height", `Page is ${screens.toFixed(1)} screens tall at ${desktop.width}px (${Math.round(desktop.pageHeight)}px), max ${LIMITS.maxScreensDesktop}.`));
    else out.push({ level: "info", rule: "page-height", message: `${screens.toFixed(1)} screens at ${desktop.width}px (${Math.round(desktop.pageHeight)}px).` });
  }
  if (mobile) {
    const screens = mobile.pageHeight / mobile.height;
    if (screens > LIMITS.warnScreensMobile) out.push(warn("page-height-mobile", `Page is ${screens.toFixed(1)} screens tall at ${mobile.width}px, over ${LIMITS.warnScreensMobile}.`));
    else out.push({ level: "info", rule: "page-height-mobile", message: `${screens.toFixed(1)} screens at ${mobile.width}px.` });
    if (mobile.overflowX) out.push(err("overflow", `Horizontal scroll at ${mobile.width}px.`));
  }
  for (const v of m.viewports.filter((x) => x.name !== "mobile")) {
    for (const s of v.sections) {
      if (s.height > LIMITS.maxSectionHeight) {
        const msg = `Section "${s.id}" is ${Math.round(s.height)}px tall at ${v.width}px (max ${LIMITS.maxSectionHeight}).`;
        if (s.tall) out.push({ level: "info", rule: "section-height", message: `${msg} Allowed: data-tall="${s.tall}".` });
        else out.push(err("section-height", `${msg} Shorten it, or justify with data-tall="<reason>".`));
      }
    }
  }

  // Type
  for (const v of m.viewports) {
    const seen = new Set<string>();
    for (const t of v.texts) {
      const cap = fontCap(t.tag);
      if (t.px > cap + 0.01) {
        const key = `${t.tag}:${t.px}:${t.text}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(err("font-size", `<${t.tag}> is ${t.px}px at ${v.width}px (max ${cap}): "${t.text.slice(0, 50)}"`));
      }
    }
  }

  // Content
  if (m.formControls.length > 0) out.push(err("forms", `No forms: found ${[...new Set(m.formControls)].join(", ")}. Use tel: and mailto: links.`));
  for (const b of BANNED_PHRASES) if (b.re.test(m.visibleText)) out.push(err("banned-phrase", `Banned phrase on the page: ${b.name}.`));
  if (m.imagesWithoutAlt > 0) out.push(err("alt", `${m.imagesWithoutAlt} <img> without an alt attribute.`));

  // Preview safety
  const robots = `${m.robotsMeta ?? ""} ${m.robotsHeader ?? ""}`.toLowerCase();
  if (!robots.includes("noindex")) out.push(err("noindex", "Missing noindex (robots meta or X-Robots-Tag)."));
  if (m.externalRequests.length > 0) out.push(err("external-requests", `Requests to other origins: ${[...new Set(m.externalRequests)].join(", ")}.`));

  return out;
}
