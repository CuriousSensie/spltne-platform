import { list, section, text, title } from "@spletne/content";

const servicePage = (label: string) =>
  section(label, {
    metaTitle: text("Meta title", { max: 70 }),
    metaDescription: text("Meta description", { multiline: true, max: 200 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    lead: text("Lead", { multiline: true }),
    sections: list(
      "Sub-offerings (anchors)",
      section("Sub-offering", {
        id: text("Anchor id (part of the URL, do not change)", { max: 60 }),
        name: text("Name"),
        forWhom: text("Who it is for", { multiline: true }),
        body: text("Description", { multiline: true }),
        included: list("Typically included", text("Item"), 8),
        schedule: text("How it is scheduled", { multiline: true }),
      }),
      6,
    ),
    otherTitle: text("Heading: other service", { max: 80 }),
    otherName: text("Other service name", { max: 60 }),
    otherHref: text("Other service path", { max: 60 }),
  });

export const servicesShape = {
  servicesLabels: section("Service pages: shared labels", {
    forWhom: text("Label: who it is for", { max: 40 }),
    included: text("Label: typically included", { max: 40 }),
    schedule: text("Label: scheduling", { max: 40 }),
    ctaTitle: title("CTA heading"),
    ctaButton: text("CTA button", { max: 40 }),
    ctaNote: text("CTA note", { max: 120 }),
    onThisPage: text("Anchor list label", { max: 40 }),
  }),
  servicesIndex: section("Services overview page", {
    metaTitle: text("Meta title", { max: 70 }),
    metaDescription: text("Meta description", { multiline: true, max: 200 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    lead: text("Lead", { multiline: true }),
  }),
  daily: servicePage("Dnevno čiščenje page"),
  general: servicePage("Generalna čiščenja page"),
};

export const servicesDefaults = {
  servicesLabels: {
    forWhom: "Za koga",
    included: "Kaj običajno zajema",
    schedule: "Kako poteka",
    ctaTitle: { before: "Povejte nam, kaj potrebujete. ", em: "Ogled je brezplačen." },
    ctaButton: "Naročite brezplačen ogled",
    ctaNote: "Točno ponudbo dobite po ogledu prostorov.",
    onThisPage: "Na tej strani",
  },
  servicesIndex: {
    metaTitle: "Storitve | Klingroup",
    metaDescription:
      "Dnevno čiščenje stavb in poslovnih prostorov ter generalna čiščenja: okna, žaluzije, talne obloge in oblazinjeno pohištvo.",
    eyebrow: "Storitve",
    title: { before: "Čistost, ki je ", em: "ne opazite." },
    lead: "Dve storitvi, ki ju prilagodimo vašemu prostoru. Cena in obseg se določita po brezplačnem ogledu.",
  },
  daily: {
    metaTitle: "Dnevno čiščenje stavb in poslovnih prostorov | Klingroup",
    metaDescription:
      "Redno čiščenje stopnišč, skupnih prostorov in poslovnih prostorov v Koroški, Štajerski in Prekmurju. Pogostost po dogovoru, brezplačen ogled.",
    eyebrow: "Dnevno čiščenje",
    title: { before: "Redno čiščenje, ", em: "ki ga ne opazite." },
    lead: "Stanovanjske stavbe in poslovni prostori, očiščeni redno in ob času, ki ne moti vašega dela.",
    sections: [
      {
        id: "stanovanjske-stavbe",
        name: "Stanovanjske stavbe",
        forWhom: "Upravniki in stanovalci večstanovanjskih stavb.",
        body: "Zagotovimo vedno čisto in urejeno stopnišče v vašem stanovanjskem objektu. Storitev vključuje redno čiščenje tal, ograj in drugih površin, kar ohranja prijeten in varen prostor za stanovalce. Poskrbimo tudi za čist vhodni prostor ter steklene površine, da je stavba urejena na pogled.",
        included: ["Stopnišča in skupni prostori", "Tla, ograje in druge površine", "Vhodni prostor", "Steklene površine"],
        schedule: "Pogostost čiščenja se dogovorimo po ogledu stavbe.",
      },
      {
        id: "poslovni-prostori",
        name: "Poslovni prostori",
        forWhom: "Podjetja, pisarne in ustanove.",
        body: "Nudimo prilagodljivo čiščenje poslovnih prostorov, skladno z vašimi potrebami in ob času, ki ne moti vašega dela. Z visoko mero odgovornosti poskrbimo za varnost vaših dokumentov in lastnine. Naša strokovna ekipa zagotavlja čistočo, ki prispeva k urejenemu in prijetnemu delovnemu okolju.",
        included: [
          "Redno čiščenje delovnih prostorov",
          "Čiščenje ob času, ki ne moti dela",
          "Skrb za dokumente in lastnino naročnika",
        ],
        schedule: "Termin in pogostost prilagodimo vašemu delovniku. Dogovorimo ju po ogledu prostorov.",
      },
    ],
    otherTitle: "Potrebujete temeljito čiščenje?",
    otherName: "Generalna čiščenja",
    otherHref: "/generalna-ciscenja",
  },
  general: {
    metaTitle: "Generalna čiščenja: okna, talne obloge, pohištvo | Klingroup",
    metaDescription:
      "Čiščenje oken in žaluzij, globinsko čiščenje tekstilnih talnih oblog in oblazinjenega pohištva ter vzdrževanje talnih oblog s profesionalno opremo.",
    eyebrow: "Generalna čiščenja",
    title: { before: "Temeljito, ", em: "do zadnjega kota." },
    lead: "Okna in žaluzije, tekstilne obloge, oblazinjeno pohištvo in talne obloge, očiščeni s profesionalno opremo in čistili.",
    sections: [
      {
        id: "okna-in-zaluzije",
        name: "Čiščenje oken in žaluzij",
        forWhom: "Stavbe, pisarne in poslovni prostori.",
        body: "S profesionalno opremo in čistili vam nudimo ugodno čiščenje oken in žaluzij. Naši zaposleni so strokovno usposobljeni tudi za delo na višini in na težje dostopnih mestih.",
        included: ["Čiščenje oken", "Čiščenje žaluzij", "Delo na višini in na težje dostopnih mestih"],
        schedule: "Obseg in termin določimo po ogledu prostorov.",
      },
      {
        id: "talne-obloge-in-oblazinjeno-pohistvo",
        name: "Globinsko čiščenje talnih oblog in oblazinjenega pohištva",
        forWhom: "Prostori s tekstilnimi talnimi oblogami ali oblazinjenim pohištvom.",
        body: "S profesionalno opremo, ki jo nenehno posodabljamo, ter kakovostnimi profesionalnimi čistili zagotovimo kakovostno storitev, ne glede na vrsto umazanije na tekstilnih talnih oblogah ali oblazinjenem pohištvu.",
        included: ["Tekstilne talne obloge", "Oblazinjeno pohištvo", "Vsaka stopnja umazanije"],
        schedule: "Obseg in termin določimo po ogledu prostorov.",
      },
      {
        id: "vzdrzevanje-talnih-oblog",
        name: "Vzdrževanje in čiščenje talnih oblog",
        forWhom: "Prostori, kjer želite talne obloge ohraniti in zaščititi.",
        body: "Na podlagi dolgoletnih izkušenj, kakovostnih čistil in premazov zagotovimo kakovostno čiščenje talnih oblog in njihovo vzdrževanje. Talne obloge očistimo in jih po potrebi zaščitimo s premazi, ki so primerni za vrsto vaših tal.",
        included: ["Čiščenje talnih oblog", "Vzdrževanje talnih oblog", "Zaščitni premazi po potrebi, primerni za vrsto tal"],
        schedule: "Vrsto tal in obseg dela ocenimo na ogledu.",
      },
    ],
    otherTitle: "Iščete redno čiščenje?",
    otherName: "Dnevno čiščenje",
    otherHref: "/dnevno-ciscenje",
  },
};
