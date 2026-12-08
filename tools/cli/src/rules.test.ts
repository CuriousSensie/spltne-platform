import { describe, expect, it } from "vitest";
import { evaluate, fontCap, type PageMeasure, type ViewportMeasure } from "./rules";

const vp = (over: Partial<ViewportMeasure> = {}): ViewportMeasure => ({
  name: "desktop", width: 1920, height: 1080, pageHeight: 4000,
  sections: [{ id: "hero", height: 700, tall: null }], texts: [], overflowX: false, ...over,
});
const page = (over: Partial<PageMeasure> = {}): PageMeasure => ({
  robotsMeta: "noindex, nofollow", robotsHeader: null, formControls: [], headerLinks: 1, h1Count: 1,
  externalRequests: [], visibleText: "Pokličite nas", imagesWithoutAlt: 0, viewports: [vp()], ...over,
});
const errors = (m: PageMeasure) => evaluate(m).filter((f) => f.level === "error").map((f) => f.rule);

describe("template rules", () => {
  it("passes a compliant page", () => {
    expect(errors(page())).toEqual([]);
  });

  it("caps type: h1 64, h2 40, h3 28, everything else 18", () => {
    expect([fontCap("h1"), fontCap("h2"), fontCap("h3"), fontCap("p"), fontCap("a")]).toEqual([64, 40, 28, 18, 18]);
    const texts = [{ tag: "h1", px: 64, text: "ok" }, { tag: "h1", px: 72, text: "big" }, { tag: "p", px: 22, text: "lead" }, { tag: "h2", px: 40, text: "ok" }];
    expect(errors(page({ viewports: [vp({ texts })] }))).toEqual(["font-size", "font-size"]);
  });

  it("allows at most 7 sections and 8 desktop screens", () => {
    const sections = Array.from({ length: 8 }, (_, i) => ({ id: `s${i}`, height: 500, tall: null }));
    expect(errors(page({ viewports: [vp({ sections })] }))).toContain("sections");
    expect(errors(page({ viewports: [vp({ pageHeight: 8641 })] }))).toContain("page-height");
    expect(errors(page({ viewports: [vp({ pageHeight: 8640 })] }))).not.toContain("page-height");
  });

  it("limits sections to 1080px unless justified with data-tall", () => {
    const tall = (reason: string | null) => page({ viewports: [vp({ sections: [{ id: "doseg", height: 1300, tall: reason }] })] });
    expect(errors(tall(null))).toContain("section-height");
    expect(errors(tall("this is what sets the company apart"))).not.toContain("section-height");
  });

  it("rejects forms, banned phrases, a missing noindex, external requests, extra header links", () => {
    const found = errors(page({
      formControls: ["form", "input"], visibleText: "Get a Free Quote. Brezplačna ponudba", robotsMeta: null,
      externalRequests: ["https://fonts.googleapis.com"], headerLinks: 6,
    }));
    expect(found).toEqual(expect.arrayContaining(["forms", "banned-phrase", "noindex", "external-requests", "header"]));
    expect(found.filter((r) => r === "banned-phrase")).toHaveLength(2);
  });

  it("accepts noindex from the X-Robots-Tag header", () => {
    expect(errors(page({ robotsMeta: null, robotsHeader: "noindex" }))).not.toContain("noindex");
  });

  it("requires measurable sections", () => {
    expect(errors(page({ viewports: [vp({ sections: [] })] }))).toContain("sections");
  });
});
