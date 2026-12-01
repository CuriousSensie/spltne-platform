import { list, section, text } from "@spletne/content";

export const prostoriShape = {
  prostori: section("Cleaning of premises", {
    eyebrow: text("Eyebrow", { max: 40 }),
    dim: text("Dimension label", { max: 12 }),
    title: text("Heading", { max: 70 }),
    lead: text("Lead", { multiline: true, max: 200 }),
    weekAria: text("Week strip aria-label", { max: 60 }),
    rhythm: list(
      "Rhythms",
      section("Rhythm", {
        name: text("Name", { max: 24 }),
        tag: text("Tag", { max: 30 }),
        tasks: list("Tasks", text("Task", { max: 90 }), 8),
      }),
      3,
    ),
    general: section("General cleaning", {
      title: text("Heading", { max: 40 }),
      lead: text("Lead", { multiline: true, max: 160 }),
      items: list("Checklist", text("Item", { max: 120 }), 12),
    }),
    special: list(
      "Special areas",
      section("Special area", {
        name: text("Name", { max: 40 }),
        text: text("Text", { multiline: true, max: 220 }),
      }),
      4,
    ),
  }),
};

export const prostoriDefaults = {
  prostori: {
    eyebrow: "01 · Čiščenje prostorov",
    dim: "0–5 m",
    title: "Čiščenje poslovnih prostorov v treh ritmih",
    lead: "Obseg se ravna po prostoru: kar je treba vsak dan, kar vsak teden in kar le občasno, a temeljito.",
    weekAria: "Prikaz pogostosti čiščenja",
    rhythm: [
      {
        name: "Vsakodnevno",
        tag: "Od ponedeljka do petka",
        tasks: [
          "čiščenje sanitarij",
          "sesanje ali pomivanje talnih površin v vseh prostorih",
          "praznjenje košev za smeti in prenos v zabojnike, s poudarkom na ločevanju",
          "čiščenje stavbnega in pisarniškega pohištva",
          "brisanje prahu z vseh delovnih površin",
        ],
      },
      {
        name: "Tedensko",
        tag: "Enkrat na teden",
        tasks: [
          "menjava vrečk v koših za smeti",
          "odstranjevanje pajčevine, čiščenje toplotnih in svetlobnih teles",
          "temeljitejše čiščenje sanitarij in bolj obremenjenih mest",
          "čiščenje notranjih okenskih polic, parapetov in druge pomožne ter tehnične opreme",
        ],
      },
      {
        name: "Periodično",
        tag: "Po dogovoru",
        tasks: [
          "čiščenje okenskih stekel, znotraj in zunaj",
          "čiščenje žaluzij, senčnikov in rolet",
          "čiščenje omar v hodnikih in pisarnah, brisanje prahu nad dosegom rok",
          "dezinfekcija sanitarij in sanitarnih elementov",
          "strojno čiščenje talnih površin za obnovo ali vzdrževanje premazov",
        ],
      },
    ],
    general: {
      title: "Generalno čiščenje",
      lead: "Za svež videz poslovnega prostora. Opravi ga ekipa, ki je za stroje in postopke posebej usposobljena.",
      items: [
        "strojno generalno čiščenje tal z dodatno emulzijsko zaščito (vinaz, PVC, keramika, kamen)",
        "strojno čiščenje tekstilnih talnih oblog in ekstrakcijsko globinsko čiščenje oblazinjenega pohištva",
        "čiščenje oken z obeh strani",
        "čiščenje na višini: slepa okna, steklene in aluminijaste fasade, senčniki, žaluzije, svetlobni napisi",
        "loščenje lesenega, usnjenega in umetnega pohištva",
        "temeljito čiščenje stavbnega in pisarniškega pohištva",
        "čiščenje vodoodpornih stenskih površin, suho in mokro",
        "generalna dezinfekcija vseh sanitarij",
      ],
    },
    special: [
      {
        name: "Industrijski obrati",
        text: "Čiščenje v farmacevtski, avtomobilski, lesnopredelovalni in tekstilni industriji: tehnična čiščenja pred predajo obratov uporabniku in remonti proizvodnih linij.",
      },
      {
        name: "Trgovsko poslovni centri",
        text: "Notranje površine nakupovalnih središč in strojno pometanje zunanjih površin.",
      },
      {
        name: "Po gradbenih delih",
        text: "Finalno čiščenje novozgrajenih in prenovljenih objektov pred vselitvijo, tudi v medfazi pred tehničnim prevzemom.",
      },
    ],
  },
};
