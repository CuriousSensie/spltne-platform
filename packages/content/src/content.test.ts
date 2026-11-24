import { describe, expect, it, vi } from "vitest";
import {
  defineContent,
  fetchPublishedContent,
  findHardcodedStrings,
  image,
  list,
  resolveContent,
  section,
  text,
  title,
  validateContent,
} from "./index";

const def = defineContent(
  section("Site", {
    hero: section("Hero", { title: title("Naslov"), sub: text("Podnaslov", { multiline: true }), photo: image("Slika") }),
    faq: list("FAQ", section("Q", { q: text("Vprašanje"), a: text("Odgovor") })),
  }),
  {
    hero: { title: { before: "Pozdravljeni", em: "svet" }, sub: "Opis", photo: { src: "/a.jpg", alt: "Fotografija" } },
    faq: [{ q: "Q1", a: "A1" }],
  },
);

describe("defineContent", () => {
  it("exposes JSON schema with admin labels", () => {
    const json = JSON.stringify(def.jsonSchema);
    expect(json).toContain('"label":"Naslov"');
    expect(json).toContain('"kind":"textarea"');
  });

  it("rejects invalid defaults at definition time", () => {
    expect(() =>
      defineContent(section("S", { a: text("A", { max: 3 }) }), { a: "too long" }),
    ).toThrow(/Invalid content defaults/);
  });
});

describe("resolveContent", () => {
  it("returns defaults when nothing is stored", () => {
    expect(resolveContent(def, null)).toEqual(def.defaults);
  });

  it("merges partial edits over defaults", () => {
    const out = resolveContent(def, { hero: { sub: "Novo" } });
    expect(out.hero.sub).toBe("Novo");
    expect(out.hero.title.before).toBe("Pozdravljeni");
  });

  it("replaces arrays wholesale", () => {
    const out = resolveContent(def, { faq: [{ q: "X", a: "Y" }, { q: "Z", a: "W" }] });
    expect(out.faq).toHaveLength(2);
  });

  it("falls back to defaults and reports when stored values are invalid", () => {
    const onInvalid = vi.fn();
    const out = resolveContent(def, { hero: { sub: 42 } }, onInvalid);
    expect(out).toEqual(def.defaults);
    expect(onInvalid).toHaveBeenCalledOnce();
  });
});

describe("validateContent", () => {
  it("accepts good and rejects bad edits", () => {
    expect(validateContent(def, def.defaults).ok).toBe(true);
    expect(validateContent(def, { hero: {} }).ok).toBe(false);
  });
});

describe("fetchPublishedContent", () => {
  const base = { baseUrl: "https://app.spletne.com/", slug: "acme", token: "t" };
  it("returns values, null on 404, throws otherwise", async () => {
    const f = (res: Response) => vi.fn(async () => res) as unknown as typeof fetch;
    expect(await fetchPublishedContent({ ...base, fetchImpl: f(Response.json({ values: { a: 1 } })) })).toEqual({ a: 1 });
    expect(await fetchPublishedContent({ ...base, fetchImpl: f(new Response(null, { status: 404 })) })).toBeNull();
    await expect(
      fetchPublishedContent({ ...base, fetchImpl: f(new Response(null, { status: 500 })) }),
    ).rejects.toThrow(/HTTP 500/);
  });
});

describe("findHardcodedStrings", () => {
  it("flags literal text, text attributes and string expressions", () => {
    const v = findHardcodedStrings(`
      export const A = ({ t }: { t: { h: string } }) => (
        <section>
          <h1>Hello world</h1>
          <img src="/a.jpg" alt="A photo" />
          <p>{"Inline literal"}</p>
          <p>{t.h}</p>
          <span>→</span>
          <a href="/x" aria-label={t.h}>{t.h}</a>
        </section>
      );`);
    expect(v.map((x) => x.kind).sort()).toEqual(["jsx-attribute", "jsx-expression-string", "jsx-text"]);
  });

  it("passes a fully content-driven component", () => {
    expect(findHardcodedStrings(`const A = ({ t }: any) => <h1 className="x">{t.title}</h1>;`)).toEqual([]);
  });
});
