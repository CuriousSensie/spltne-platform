import { describe, expect, it } from "vitest";
import { evaluate, fontCap, type PageMeasure, type SectionMeasure, type ViewportMeasure } from "./rules";

const section = (id: string, height: number, over: Partial<SectionMeasure> = {}): SectionMeasure => ({ id, height, tall: null, media: 1, controls: 0, surfaces: 0, ...over });
const vp = (over: Partial<ViewportMeasure> = {}): ViewportMeasure => ({
  name: "desktop", width: 1920, height: 1080, pageHeight: 4000,
  sections: [section("hero", 700)], texts: [], overflowX: false, ...over,
});
const page = (over: Partial<PageMeasure> = {}): PageMeasure => ({
  robotsMeta: "noindex, nofollow", robotsHeader: null, formControls: [], headerLinks: 1, headerImage: true, wordmarkReason: null, h1Count: 1,
  externalRequests: [], visibleText: "Pokličite nas", imagesWithoutAlt: 0, viewports: [vp()], ...over,
});
const errors = (m: PageMeasure) => evaluate(m).filter((f) => f.level === "error").map((f) => f.rule);

describe("template rules", () => {
  it("passes a compliant page", () => {
    expect(errors(page())).toEqual([]);
  });

  it("requires the client's logo unless a reason is given", () => {
    expect(errors(page({ headerImage: false }))).toEqual(["logo"]);
    expect(errors(page({ headerImage: false, wordmarkReason: "client has no logo file" }))).toEqual([]);
  });

  it("allows at most 2 text-only sections", () => {
    const flat = (id: string) => section(id, 400, { media: 0, surfaces: 3 });
    const two = [flat("a"), flat("b"), section("c", 400, { media: 0, surfaces: 4 }), section("d", 400, { media: 0, controls: 2 })];
    expect(errors(page({ viewports: [vp({ sections: two })] }))).toEqual([]);
    expect(errors(page({ viewports: [vp({ sections: [...two, flat("e")] })] }))).toEqual(["text-only-sections"]);
  });

  it("caps type: h1 64, h2 40, h3 28, everything else 18", () => {
    expect([fontCap("h1"), fontCap("h2"), fontCap("h3"), fontCap("p"), fontCap("a")]).toEqual([64, 40, 28, 18, 18]);
    const texts = [{ tag: "h1", px: 64, text: "ok" }, { tag: "h1", px: 72, text: "big" }, { tag: "p", px: 22, text: "lead" }, { tag: "h2", px: 40, text: "ok" }];
    expect(errors(page({ viewports: [vp({ texts })] }))).toEqual(["font-size", "font-size"]);
  });

  it("allows at most 7 sections and 8 desktop screens", () => {
    const sections = Array.from({ length: 8 }, (_, i) => section(`s${i}`, 500));
    expect(errors(page({ viewports: [vp({ sections })] }))).toContain("sections");
    expect(errors(page({ viewports: [vp({ pageHeight: 8641 })] }))).toContain("page-height");
    expect(errors(page({ viewports: [vp({ pageHeight: 8640 })] }))).not.toContain("page-height");
  });

  it("limits sections to 1080px unless justified with data-tall", () => {
    const tall = (reason: string | null) => page({ viewports: [vp({ sections: [section("doseg", 1300, { tall: reason })] })] });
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
