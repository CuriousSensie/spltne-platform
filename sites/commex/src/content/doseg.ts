import { list, section, text, title } from "@spletne/content";

export const dosegShape = {
  doseg: section("Height reach (Višinomer)", {
    eyebrow: text("Eyebrow", { max: 40 }),
    dim: text("Dimension label", { max: 12 }),
    title: title("Heading"),
    lead: text("Lead", { multiline: true, max: 320 }),
    unit: text("Gauge unit", { max: 6 }),
    gaugeAria: text("Gauge aria-label", { max: 60 }),
    note: text("Note", { multiline: true, max: 200 }),
    steps: list(
      "Steps (0, 5, 12, 15, 40 m and roof; heights are fixed in code)",
      section("Step", {
        badge: text("Gauge flag", { max: 12 }),
        name: text("Name", { max: 40 }),
        text: text("Text", { multiline: true, max: 340 }),
      }),
      6,
    ),
    plates: list(
      "Photos",
      section("Photo", { alt: text("Alt text", { max: 120 }), caption: text("Caption", { max: 80 }) }),
      4,
    ),
  }),
};

export const dosegDefaults = {
  doseg: {
    eyebrow: "03 · Višinska dela",
    dim: "5–40 m",
    title: { before: "Kako visoko ", em: "segamo" },
    lead: "Fasade, okna in strehe pomivamo z demineralizirano vodo (osmozo), mehkimi krtačami in visokotlačnim curkom. Odpadna voda ne vsebuje strupenih snovi. Višina določa le opremo.",
    unit: "m",
    gaugeAria: "Lestvica višine od 0 do 40 metrov",
    note: "Steklene fasade in strešne kritine priporočamo čistiti vsaj enkrat na leto. Če so bile zanemarjene več let, je postopek zahtevnejši.",
    steps: [
      {
        badge: "0 m",
        name: "Tla",
        text: "Od tekstilnih oblog in PVC do marmorja in terazza: stroji, premazi in impregnacije.",
      },
      {
        badge: "Do 5 m",
        name: "Stropi in stene",
        text: "Čiščenje stropov in stenskih oblog do višine 5 m. Višje delamo z orodji in dvigali po dogovoru.",
      },
      {
        badge: "Do 12 m",
        name: "S tal, brez odra",
        text: "Teleskopske mehke krtače in visokotlačni vodni curek z osmozo segajo do 12 m neposredno s tal. Brez kislih in abrazivnih sredstev fasada ostane nepoškodovana. Štirje delavci hkrati v eni uri operejo do 400 m² površin, odvisno od umazanije.",
      },
      {
        badge: "Do 15 m",
        name: "Notranjost, z ploščadi",
        text: "Notranja čiščenja na višini do 15 m s premičnimi delovnimi odri ali baterijskimi dvižnimi ploščadmi (sky jack).",
      },
      {
        badge: "Do 40 m",
        name: "Z dvigali",
        text: "Nad 12 m uporabljamo strojne dvižne košare in dvigala HIAB, do višine 40 m. Pomijemo aluminijaste, steklene, kamnite in druge pralne fasade. Po želji nanesemo antikorozijsko zaščito na aluminij, spoliramo steklene fasade ali prebarvamo fasade Baumit.",
      },
      {
        badge: "Streha",
        name: "Strehe in sončne celice",
        text: "Čistimo vse vrste strešnih kritin in pomivamo sončne celice z osmozo, s filcem ali s krtačami.",
      },
    ],
    plates: [
      { alt: "Fasadna plošča pred in po pranju: levo umazana, desno čista", caption: "Fasada pred in po pranju" },
      { alt: "Delavec v oranžni dvižni košari čisti stekleno ograjo", caption: "Čiščenje stekla z dvižne košare" },
      { alt: "Temna fasada, ki jo delavec s teleskopsko palico pomiva s tal", caption: "Pranje s tal s teleskopsko palico" },
      { alt: "Delavec v beli zaščitni obleki na strešni kritini", caption: "Čiščenje strešne kritine" },
    ],
  },
};
