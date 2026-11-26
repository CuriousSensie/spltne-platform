import { list, section, text } from "@spletne/content";

const legalPage = (label: string) =>
  section(label, {
    metaTitle: text("Meta title", { max: 70 }),
    metaDescription: text("Meta description", { multiline: true, max: 200 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: text("Heading", { max: 80 }),
    updated: text("Last updated line", { max: 80 }),
    review: text("Review notice", { multiline: true, max: 300 }),
    sections: list(
      "Sections",
      section("Section", { heading: text("Heading"), body: list("Paragraphs", text("Paragraph", { multiline: true }), 8) }),
      14,
    ),
  });

/** Template legal texts. They must be reviewed by the client's lawyer before go-live (see HANDOFF.md). */
export const legalShape = {
  terms: legalPage("Terms of use"),
  privacy: legalPage("Privacy and cookies"),
};

export const legalDefaults = {
  terms: {
    metaTitle: "Splošni pogoji uporabe | Klingroup",
    metaDescription: "Splošni pogoji uporabe spletnega mesta Klingroup.",
    eyebrow: "Pravno",
    title: "Splošni pogoji uporabe",
    updated: "Zadnja posodobitev: 26. november 2026",
    review: "Predloga besedila. Pred objavo naj jo pregleda odvetnik.",
    sections: [
      {
        heading: "1. Upravljavec spletnega mesta",
        body: [
          "Spletno mesto upravlja KLIN GROUP, d.o.o., Gozdarska pot 16, 2390 Ravne na Koroškem (v nadaljevanju: Klingroup). Kontakt: lea.klingroup@gmail.com, 041 340 863.",
        ],
      },
      {
        heading: "2. Namen spletnega mesta",
        body: [
          "Spletno mesto predstavlja storitve podjetja Klingroup in omogoča povpraševanje za brezplačen ogled prostorov.",
          "Vsebina spletnega mesta je informativna in ni zavezujoča ponudba. Cena in obseg storitve se določita po ogledu prostorov in sta predmet ločenega dogovora.",
        ],
      },
      {
        heading: "3. Intelektualna lastnina",
        body: [
          "Besedila, znaki, oblikovanje in druge vsebine spletnega mesta so last podjetja Klingroup ali njegovih pogodbenih partnerjev. Brez pisnega dovoljenja jih ni dovoljeno kopirati ali objavljati.",
        ],
      },
      {
        heading: "4. Omejitev odgovornosti",
        body: [
          "Vsebino spletnega mesta skrbno pripravljamo, vendar ne jamčimo za njeno popolnost ali brezhibno delovanje spletnega mesta. Klingroup ne odgovarja za škodo, ki bi nastala zaradi uporabe spletnega mesta, v obsegu, ki ga dopušča zakon.",
        ],
      },
      {
        heading: "5. Povezave na druge strani",
        body: [
          "Spletno mesto vsebuje povezave na spletne strani tretjih oseb. Za njihovo vsebino in zasebnostne prakse ne odgovarjamo.",
        ],
      },
      {
        heading: "6. Spremembe pogojev",
        body: ["Pogoje lahko kadar koli spremenimo. Veljavna različica je objavljena na tej strani."],
      },
      {
        heading: "7. Pristojno pravo",
        body: ["Za te pogoje velja pravo Republike Slovenije."],
      },
    ],
  },
  privacy: {
    metaTitle: "Zasebnost in piškotki | Klingroup",
    metaDescription: "Kako Klingroup obdeluje osebne podatke in uporablja piškotke na spletnem mestu.",
    eyebrow: "Pravno",
    title: "Politika zasebnosti in piškotki",
    updated: "Zadnja posodobitev: 26. november 2026",
    review: "Predloga besedila. Pred objavo naj jo pregleda odvetnik.",
    sections: [
      {
        heading: "1. Upravljavec osebnih podatkov",
        body: [
          "Upravljavec je KLIN GROUP, d.o.o., Gozdarska pot 16, 2390 Ravne na Koroškem. Za vprašanja o zasebnosti nam pišite na lea.klingroup@gmail.com.",
        ],
      },
      {
        heading: "2. Katere podatke obdelujemo in zakaj",
        body: [
          "Ko izpolnite obrazec za brezplačen ogled, obdelujemo podatke, ki jih vpišete: ime in priimek, podjetje ali ustanovo, e-poštni naslov, telefonsko številko, kraj in vrsto prostora, približno površino ter vaše sporočilo. Uporabimo jih za odgovor na povpraševanje in pripravo ponudbe.",
          "Ko pošljete odprto prijavo za zaposlitev, obdelujemo podatke, ki jih vpišete, in življenjepis, če ga priložite. Uporabimo jih za presojo vaše prijave.",
        ],
      },
      {
        heading: "3. Pravna podlaga",
        body: [
          "Podatke obdelujemo na podlagi vašega soglasja in ukrepov, ki jih na vašo zahtevo izvedemo pred sklenitvijo pogodbe, v skladu s Splošno uredbo o varstvu podatkov (GDPR) in zakonom ZVOP-2.",
        ],
      },
      {
        heading: "4. Hramba in posredovanje",
        body: [
          "Podatke hranimo le toliko časa, kolikor je potrebno za namen, zaradi katerega smo jih zbrali. Podatkov ne prodajamo. Posredujemo jih lahko le ponudnikom, ki nam pomagajo pri delovanju spletnega mesta in e-pošte, in sicer v skladu z zakonom.",
        ],
      },
      {
        heading: "5. Vaše pravice",
        body: [
          "Imate pravico do dostopa do podatkov, popravka, izbrisa, omejitve obdelave, prenosljivosti in ugovora. Soglasje lahko kadar koli prekličete. Zahtevo pošljite na lea.klingroup@gmail.com.",
          "Če menite, da so vaši podatki obdelani nezakonito, se lahko pritožite pri Informacijskem pooblaščencu Republike Slovenije.",
        ],
      },
      {
        heading: "6. Piškotki",
        body: [
          "Spletno mesto ne uporablja analitičnih ali oglaševalskih piškotkov in ne vgrajuje sledilnikov tretjih oseb. Če bomo to spremenili, bomo to posodobili na tej strani in po potrebi zaprosili za vaše soglasje.",
        ],
      },
    ],
  },
};
