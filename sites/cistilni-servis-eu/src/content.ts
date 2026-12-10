import {
  areaSection,
  brandSection,
  contactDetailsSection,
  ctaSection,
  defineContent,
  footerSection,
  heroSection,
  list,
  metaSection,
  processSection,
  section,
  servicesSection,
  text,
  title,
} from "@spletne/content";

/**
 * Every visible string on this site lives here. Template track: shared schemas for meta, brand, contact, hero,
 * services, process, area, contact CTA and footer; bespoke schemas for the signature "Dvigalo" component
 * (a drag-the-platform facade explorer), the why-us + reference wall, and the machine-rental block.
 * Copy is composed in Slovenian; claims are the company's own (see HANDOFF.md).
 */
const heroWithProof = () => {
  const base = heroSection();
  return section("Hero", {
    ...base.shape,
    proof: list("Proof strip under the hero", section("Proof", { label: text("Label", { max: 30 }), value: text("Value", { max: 80 }) }), 3),
  });
};

const liftSection = () =>
  section("Lift explorer (signature component)", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true, max: 200 }),
    hint: text("Hint next to the lift", { max: 60 }),
    tabsLabel: text("Accessible label of the level list", { max: 60 }),
    liftLabel: text("Accessible label of the lift handle", { max: 90 }),
    itemsLabel: text("Label above the task list", { max: 30 }),
    freqLabel: text("Label of the frequency line", { max: 30 }),
    stops: list(
      "Levels (bottom to top, exactly four)",
      section("Level", {
        name: text("Short name beside the building", { max: 24 }),
        title: text("Panel heading", { max: 60 }),
        lead: text("Lead sentence", { multiline: true, max: 180 }),
        items: list("Tasks", section("Task", { name: text("Task", { max: 40 }), body: text("Detail", { max: 150 }) }), 4),
        freq: text("How often", { max: 120 }),
        photoAlt: text("Photo alt text", { max: 200 }),
      }),
      4,
    ),
  });

const whySection = () =>
  section("Why us and references", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 260 }),
    points: list("Reasons", section("Reason", { name: text("Title", { max: 40 }), body: text("Detail", { max: 200 }) }), 4),
    photoAlt: text("Photo alt text", { max: 200 }),
    refLabel: text("Label above the logo wall", { max: 80 }),
    refNote: text("Short note under the logo wall", { max: 120 }),
    refs: list("Reference names (same order as the logo files)", text("Name", { max: 60 }), 30),
  });

const machineSection = () =>
  section("Machine rental", {
    eyebrow: text("Small line above the heading", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 300 }),
    priceLabel: text("Label above the prices", { max: 40 }),
    prices: list("Rental prices", section("Price", { name: text("Period", { max: 20 }), value: text("Price", { max: 20 }) }), 4),
    priceNote: text("Note under the prices", { max: 120 }),
    deepTitle: text("Heading of the second block", { max: 50 }),
    deepBody: text("Text of the second block", { multiline: true, max: 220 }),
    beforeAlt: text("Before photo alt text", { max: 200 }),
    afterAlt: text("After photo alt text", { max: 200 }),
    caption: text("Photo caption", { max: 160 }),
    machineAlt: text("Machine photo alt text", { max: 200 }),
  });

export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    hero: heroWithProof(),
    lift: liftSection(),
    services: servicesSection(),
    why: whySection(),
    machine: machineSection(),
    process: processSection(),
    cta: ctaSection(),
    area: areaSection(),
    footer: footerSection(),
  }),
  {
    meta: {
      title: "Čistilni servis Urbanija, Ljubljana: stavbe, pisarne, fasade",
      description:
        "Čiščenje stopnišč, pisarn, šol in garaž ter fasadnih stekel z avtodvigali. Čistilni servis iz Ljubljane za upravnike stavb in podjetja.",
    },
    brand: {
      name: "Čistilni servis Urbanija",
      logoAlt: "Čistilni servis Urbanija",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "041 403 110",
      phoneTel: "+38641403110",
      email: "info@cistilni-servis.eu",
      street: "Archinetova ulica 1",
      city: "1000 Ljubljana",
      facebookLabel: "Facebook",
      facebookUrl: "https://www.facebook.com/cistilniservis.urbanija",
    },
    hero: {
      eyebrow: "Čistilni servis iz Ljubljane",
      title: { before: "Stavbe čistimo od vhoda do strehe. ", em: "Tudi tam, kamor lestev ne seže." },
      sub: "Redno čiščenje stopnišč, pisarn in šol ter fasadna stekla z avtodvigali: vse pri enem izvajalcu. Za upravnike stavb, podjetja in ustanove.",
      primaryCta: "Pokličite 041 403 110",
      secondaryCta: "Pišite nam",
      photoAlt: "Dva delavca na avtodvigalu čistita veliko stekleno fasado poslovne stavbe",
      proof: [
        { label: "Avtodvigala", value: "Fasadna stekla in težko dostopne površine" },
        { label: "Naročniki", value: "Krka, Petrol, OMV, SPL in šole z njihovega seznama" },
        { label: "Sodni register", value: "Družba vpisana aprila 2018" },
      ],
    },
    lift: {
      eyebrow: "Cela stavba, en izvajalec",
      title: { before: "Povlecite dvigalo od ", em: "garaže do fasade" },
      intro: "Izberite višino in poglejte, kaj na njej opravimo ter kako pogosto.",
      hint: "Povlecite ploščad ali izberite nivo",
      tabsLabel: "Nivoji stavbe",
      liftLabel: "Dvigalo: pomaknite ploščad na izbrani nivo",
      itemsLabel: "Kaj opravimo",
      freqLabel: "Pogostost",
      stops: [
        {
          name: "Garaža",
          title: "Garaže, boksi in dovozi",
          lead: "Tla garaž in dovozov čistimo s stroji za čiščenje in pometanje.",
          items: [
            { name: "Strojno čiščenje", body: "Stroji za čiščenje in pometanje: garaže, boksi, dovozne poti." },
            { name: "Generalno", body: "Generalno čiščenje garaž kot dopolnitev rednemu." },
          ],
          freq: "Priporočamo enkrat do dvakrat letno.",
          photoAlt: "Označen modri kombi in čistilni stroj za tla v podzemni garaži",
        },
        {
          name: "Vhod in pritličje",
          title: "Vhodi, stopnišča, izložbe",
          lead: "Vhodi in stopnišča so prvo, kar vidijo stanovalci in obiskovalci.",
          items: [
            { name: "Vhodi in stopnišča", body: "Pometanje in mokro brisanje tal, odstranjevanje pajčevin." },
            { name: "Hodniki in dvigala", body: "Čiščenje hodnikov, dvigal in sten dvigal, prah na skupnih površinah." },
            { name: "Steklo in izložbe", body: "Steklene površine vrat in oken ter izložbe." },
          ],
          freq: "Dnevno, tedensko, mesečno ali generalno, po dogovoru.",
          photoAlt: "Čiščenje izložbe vinoteke z lestvijo in vedrom pred steklom",
        },
        {
          name: "Nadstropja",
          title: "Pisarne in skupni prostori",
          lead: "Naše delo vašega delovnega procesa ne bo motilo.",
          items: [
            { name: "Dnevno", body: "Od enkrat do sedemkrat tedensko, po dogovoru." },
            { name: "Tedensko", body: "Mize, telefoni, računalniki, svetila, vrata, pajčevine." },
            { name: "Mesečno", body: "Radiatorji, omare, koši, stoli in fotelji, površine na dosegu roke." },
          ],
          freq: "Vrsto in pogostost prilagodimo vašemu prostoru.",
          photoAlt: "Lestev in vedra pred žaluzijami na stekleni poslovni stavbi, v ozadju označeni kombi",
        },
        {
          name: "Fasada",
          title: "Fasadna stekla in okna na višini",
          lead: "Kjer lestev ne zadošča, delamo z različnimi avtodvigali.",
          items: [
            { name: "Steklene fasade", body: "Fasadna stekla poslovnih stavb s ploščadi avtodvigala." },
            { name: "Težko dostopno", body: "Okna in druge površine, do katerih z lestvijo ne pridete." },
          ],
          freq: "Po dogovoru, glede na stavbo.",
          photoAlt: "Rumeno avtodvigalo Haulotte ob steklenih in aluminijastih pročeljih poslovne stavbe",
        },
      ],
    },
    services: {
      eyebrow: "Za koga čistimo",
      title: { before: "Čistimo za ", em: "upravnike, podjetja in lastnike" },
      intro:
        "Vrsto in pogostost čiščenja prilagodimo stavbi. Načrt čiščenja pripravimo skupaj z vami ali vam ga predlagamo mi.",
      groups: [
        {
          name: "Upravniki stavb",
          lead: "Skupne površine stanovanjskih blokov: dnevno, tedensko, mesečno ali generalno.",
          items: [
            { name: "Dnevno", body: "Pometanje vhodov, stopnišč, hodnikov in dvigal." },
            { name: "Tedensko", body: "Mokro brisanje tal, prah na skupnih površinah." },
            { name: "Mesečno", body: "Pajčevine, steklene površine vrat in oken, stene dvigal." },
            { name: "Generalno", body: "Dopolnitev rednemu čiščenju, tudi garaže s stroji." },
          ],
        },
        {
          name: "Podjetja in ustanove",
          lead: "Pisarne, izložbe, šole, vrtci in zdravstveni domovi.",
          items: [
            { name: "Pisarne", body: "Od enkrat do sedemkrat tedensko, po dogovoru." },
            { name: "Šole in vrtci", body: "Prostori z veliko pretočnostjo ljudi." },
            { name: "Zdravstveni domovi", body: "Temeljito čiščenje z usmerjenim razkuževanjem." },
            { name: "Čistilna sredstva", body: "Po želji dobavimo tudi sredstva in papirno galanterijo." },
          ],
        },
        {
          name: "Po gradnji in prenovi",
          lead: "Prostore pripravimo za vselitev, od tal do stropa, vključno s pohištvom.",
          items: [
            { name: "Zaključna dela", body: "Prah, ostanki beljenja in brušenja, steklene površine." },
            { name: "Apartmaji", body: "Čiščenje pred novimi gosti, posteljnina, priprava za pralnico." },
            { name: "Žaluzije", body: "Čiščenje žaluzij kot del vzdrževalnih del." },
            { name: "Razkuževanje", body: "Varen pristop z zaščitno opremo in zračenjem." },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Zakaj Urbanija",
      title: { before: "Eno podjetje za ", em: "celo stavbo" },
      body: "Stopnišča, pisarne, garaže in steklene fasade čistimo mi. Ena številka, en dogovor.",
      points: [
        {
          name: "Načrt čiščenja skupaj",
          body: "Pripravimo ga skupaj z vami ali vam ga predlagamo sami. Storitve opravimo po vaših zahtevah in željah.",
        },
        {
          name: "Višina brez drugega izvajalca",
          body: "Fasadna in okenska stekla čistimo s pomočjo različnih avtodvigal. Ni vam treba iskati še enega podjetja.",
        },
        { name: "Reklamacije do 24 ur", body: "Vse reklamacije upoštevamo do 24 ur po izvedbi del." },
        {
          name: "Stroji za velike površine",
          body: "Garaže čistimo s strojem za čiščenje in pometanje, tekstil in sedežne garniture s profesionalnimi globinskimi stroji.",
        },
      ],
      photoAlt: "Delavca na dvigalni ploščadi rumenega avtodvigala ob fasadi industrijske stavbe",
      refLabel: "Z referenčnega seznama podjetja (več kot 30 naročnikov)",
      refNote: "Izbor logotipov, kot jih navaja podjetje. Znaki pripadajo njihovim lastnikom.",
      refs: [
        "Krka", "Petrol", "OMV", "SPL", "Aktiva upravljanje", "SKG Upravnik", "Tevis upravljanje", "OŠ Kolezija",
        "OŠ Vrhovci", "Osnovna šola Dobrova", "Viški vrtci", "OOZ Ljubljana Moste-Polje", "Keramika Gantar", "Meditrina",
        "Matica MB", "Mikron Plus", "4WEB", "Abraxas", "Anderwald", "Termin Informatika", "Glotta Nova", "Energa",
      ],
    },
    machine: {
      eyebrow: "Izposoja strojev",
      title: { before: "Raje sami? ", em: "Posodimo vam stroj." },
      body: "Sedežno garnituro ali stole lahko očistite tudi sami. Posodimo vam Karcher globinski sesalec s čistilom, svetujemo pa vam tudi pri uporabi.",
      priceLabel: "Najem s čistilom",
      prices: [
        { name: "Dan", value: "29 €" },
        { name: "Vikend", value: "49 €" },
        { name: "Teden", value: "100 €" },
      ],
      priceNote: "Cene so brez DDV.",
      deepTitle: "Ali pa pridemo mi",
      deepBody: "Globinsko čiščenje sedežnih garnitur, stolov in kavčev opravimo s profesionalnimi globinskimi stroji.",
      beforeAlt: "Usnjena ležalna garnitura pred globinskim čiščenjem, površina je zatemnjena in zamazana",
      afterAlt: "Ista usnjena ležalna garnitura po globinskem čiščenju, površina je svetlejša",
      caption: "Usnjena ležalna garnitura pred in po čiščenju. Fotografiji podjetja.",
      machineAlt: "Dva Karcher stroja za globinsko čiščenje s čistilnim sredstvom",
    },
    process: {
      eyebrow: "Kako poteka",
      title: { before: "Od klica do ", em: "čistih prostorov" },
      steps: [
        { name: "Pokličite ali pišite", body: "Povejte, kaj čistimo: stavbo, pisarne ali garažo, in kako pogosto." },
        { name: "Skupaj pripravimo načrt", body: "Dogovorimo obseg, pogostost in čas, ki vas najmanj moti." },
        { name: "Čistimo po dogovoru", body: "Delo opravimo po načrtu. Reklamacije upoštevamo do 24 ur po izvedbi." },
      ],
    },
    cta: {
      eyebrow: "Kontakt",
      title: { before: "Povejte, kaj čistimo, ", em: "in dogovorimo načrt." },
      body: "Pokličite ali pišite. Odgovorimo vam in se dogovorimo o načrtu čiščenja.",
      phoneLabel: "Telefon",
      emailLabel: "E-pošta",
      addressLabel: "Naslov",
    },
    area: {
      eyebrow: "Kdo smo",
      title: { before: "Čistilni servis ", em: "iz Ljubljane" },
      body: "Čistilni servis Urbanija d.o.o. ima sedež v Ljubljani. Glavna dejavnost podjetja je splošno čiščenje stavb.",
      areasLabel: "",
      areas: [],
      facts: [
        { label: "Sedež", value: "Archinetova ulica 1, Ljubljana" },
        { label: "Družba", value: "ČISTILNI SERVIS URBANIJA d.o.o." },
        { label: "Vpis v sodni register", value: "16. 4. 2018" },
      ],
    },
    footer: { line: "ČISTILNI SERVIS URBANIJA d.o.o., Archinetova ulica 1, 1000 Ljubljana" },
  },
);
