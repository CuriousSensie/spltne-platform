import { brandSection, contactDetailsSection, defineContent, list, metaSection, section, text, title } from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin.
 * Copy is Slovenian (formal "vi"), written for owners and managers of lokali, pisarne and trgovine in Ljubljana
 * and around. Facts and sources: RESEARCH.md, POSITIONING.md, BRIEF.md. Task wording comes from the company's own
 * service pages (company claims). The three quotes are verbatim from lenassciscenje.si, typos included, and date
 * from 2016-17. Nothing here is invented: no prices, certificates, ratings or counters are shown.
 *
 * Hero, "dial" (the signature "Ura čiščenja"), services, work, trust and contact are local schemas because
 * they carry the design's own fields; meta, brand and contact details come from `@spletne/content`.
 */
export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    hero: section("Hero", {
      eyebrow: text("Small line above the heading", { max: 50 }),
      title: title("Heading"),
      sub: text("Subtitle", { multiline: true, max: 220 }),
      primaryCta: text("Main button (phone)", { max: 40 }),
      secondaryCta: text("Second button (e-mail)", { max: 40 }),
      callNote: text("Line under the buttons", { max: 80 }),
      chipsLabel: text("Label before the customer types", { max: 40 }),
      chips: list("Who we clean for", text("Customer type", { max: 30 }), 6),
      badgeLabel: text("Stamp: small line", { max: 30 }),
      badgeValue: text("Stamp: main line", { max: 30 }),
      photoCaption: text("Caption of the round photos", { max: 80 }),
      photoAlts: list("Round photos: alt texts (machine, mat, facade)", text("Alt text", { max: 160 }), 3),
    }),
    dial: section("Cleaning hours dial (signature section)", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 220 }),
      dialLabel: text("Dial: accessible name", { max: 120 }),
      contactArc: text("Label along the thin outer arc (contact window)", { max: 40 }),
      needLabel: text("Label: what the premises need", { max: 30 }),
      doesLabel: text("Label: what Lenass does", { max: 30 }),
      partsLabel: text("Label above the buttons", { max: 40 }),
      parts: list(
        "Parts of the day (arcs)",
        section("Part", {
          name: text("Name", { max: 30 }),
          tag: text("Short tag in the centre", { max: 24 }),
          who: text("Who it is for", { max: 50 }),
          need: text("What the premises need then", { multiline: true, max: 170 }),
          does: text("What Lenass does", { multiline: true, max: 220 }),
        }),
        4,
      ),
      contactName: text("Contact window: title", { max: 40 }),
      contactBody: text("Contact window: text", { multiline: true, max: 200 }),
      scaleNote: text("Note: arc sizes are approximate", { max: 120 }),
    }),
    services: section("Services", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 220 }),
      groups: list(
        "Service groups",
        section("Group", {
          name: text("Group name", { max: 40 }),
          lead: text("One-line description", { max: 160 }),
          items: list("Items", section("Item", { name: text("Item", { max: 40 }), body: text("Detail", { max: 140 }) }), 8),
        }),
        3,
      ),
    }),
    work: section("Work (real stills and video frames)", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 220 }),
      credit: text("Source line under the photos", { max: 120 }),
      tiles: list("Photos (order: lobby, toilets, car seat, stairs, carpet)", section("Photo", { alt: text("Alt text", { max: 160 }), caption: text("Caption", { max: 60 }) }), 5),
    }),
    trust: section("Trust: why us, quotes, clients", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      points: list("Why us", section("Point", { name: text("Title", { max: 40 }), body: text("Detail", { max: 170 }) }), 3),
      quotesLabel: text("Label above the quotes", { max: 70 }),
      quotes: list(
        "Customer quotes (verbatim, from the company's site)",
        section("Quote", {
          text: text("Quote (do not edit the wording)", { multiline: true, max: 320 }),
          name: text("Name", { max: 30 }),
          org: text("Company", { max: 70 }),
          year: text("Year shown on their site", { max: 10 }),
        }),
        3,
      ),
      clientsLabel: text("Label above the client names", { max: 80 }),
      clients: list("Client names (the company's own claim)", text("Name", { max: 50 }), 20),
    }),
    contactSection: section("Contact and where we work", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      body: text("Text", { multiline: true, max: 240 }),
      phoneLabel: text("Label above the phone", { max: 30 }),
      emailLabel: text("Label above the e-mail", { max: 30 }),
      addressLabel: text("Label above the address", { max: 30 }),
      hoursLabel: text("Label above the hours", { max: 30 }),
      hoursValue: text("Hours", { max: 40 }),
      areaLabel: text("Label above the area", { max: 30 }),
      areaValue: text("Area", { max: 100 }),
      areaBody: text("Where the base is", { multiline: true, max: 160 }),
      stepsLabel: text("Label above the steps", { max: 30 }),
      steps: list("Steps (default process)", section("Step", { name: text("Step", { max: 40 }), body: text("Detail", { max: 120 }) }), 3),
    }),
    footer: section("Footer", {
      line: text("Footer line", { max: 120 }),
      legal: text("Registered name", { max: 80 }),
    }),
  }),
  {
    meta: {
      title: "Lenass – čistilni servis, Škofljica in Ljubljana",
      description:
        "Lenass, čistilni servis iz Škofljice: čiščenje lokalov, pisarn in trgovin v Ljubljani in okolici, dopoldne, popoldne ali zvečer. Pokličite 040 435 852.",
    },
    brand: {
      name: "Lenass",
      logoAlt: "Lenass, čistilni servis",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "040 435 852",
      phoneTel: "+38640435852",
      email: "servislenass@gmail.com",
      street: "Nebčeva ulica 66",
      city: "1291 Škofljica",
      facebookLabel: "Facebook",
      facebookUrl: "https://www.facebook.com/profile.php?id=100057601691591",
    },
    hero: {
      eyebrow: "Čistilni servis, Škofljica in Ljubljana",
      title: { before: "Čistimo ob uri, ", em: "ki jo določite vi", after: "." },
      sub: "Čiščenje lokalov, pisarn in trgovin v Ljubljani in okolici. Dopoldne, popoldne ali zvečer, da ne motimo vašega dela.",
      primaryCta: "Pokličite 040 435 852",
      secondaryCta: "Pišite nam",
      callNote: "Telefon: ponedeljek do sobota, od 8. do 18. ure.",
      chipsLabel: "Čistimo za",
      chips: ["Lokale", "Pisarne", "Trgovine", "Ordinacije", "Skladišča"],
      badgeLabel: "V registru",
      badgeValue: "od 2013",
      photoCaption: "Posnetki iz videov podjetja",
      photoAlts: [
        "Rumen čistilni stroj na temnih, mokrih tleh z modro lučjo",
        "Rotacijski stroj čisti moder predpražnik z lovorovim vencem",
        "Čiščenje steklene fasade z dolgim drogom",
      ],
    },
    dial: {
      eyebrow: "Ura čiščenja",
      title: { before: "Kdaj pridemo? ", em: "Ko vam ustreza", after: "." },
      intro:
        "Lokal je zaprt, pisarna prazna, trgovina še ne odprta: čas za čiščenje določite vi. Tapnite del dneva in poglejte, kaj takrat počnemo.",
      dialLabel: "Ura čiščenja: štirje deli dneva in čas, ko nas lahko pokličete",
      contactArc: "Pokličite: pon–sob 8–18",
      needLabel: "Prostor takrat potrebuje",
      doesLabel: "Lenass",
      partsLabel: "Izberite del dneva",
      parts: [
        {
          name: "Dopoldne",
          tag: "dopoldne",
          who: "Pisarna, trgovina",
          need: "Pisarna je še tiha, trgovina se šele odpira. Tla, sanitarije in koši morajo biti urejeni.",
          does: "Sesamo in pomivamo tla, čistimo sanitarije in kuhinje, praznimo koše in odvažamo smeti.",
        },
        {
          name: "Popoldne",
          tag: "popoldne",
          who: "Trgovina, ordinacija, pisarna",
          need: "Prostor obratuje, vzdrževati ga je treba, ne da bi kdo opazil čistilca.",
          does: "Brišemo prah in delovne površine, razkužujemo pogosto uporabljene površine in čistimo steklene površine, tako da ne motimo delovnega procesa.",
        },
        {
          name: "Zvečer",
          tag: "zvečer",
          who: "Lokal, pisarna",
          need: "Gostje ali zaposleni so odšli in prostor je prost za temeljitejše delo.",
          does: "Čistimo kuhinje in sanitarije, sesamo in pomivamo tla, strojno čistimo talne površine in odpeljemo smeti.",
        },
        {
          name: "Izven delovnega časa",
          tag: "po dogovoru",
          who: "Lokal, čakalnica, pisarna",
          need: "Včasih je prostor prost šele pozno ali zgodaj. Termin je stvar dogovora.",
          does: "Globinsko čiščenje sedežnih garnitur, stolov in tapisona izvajamo po dogovoru tudi izven delovnega časa.",
        },
      ],
      contactName: "Kdaj nas dosežete",
      contactBody:
        "Pokličete nas lahko od ponedeljka do sobote, od 8. do 18. ure. Ura čiščenja je lahko drugačna: dogovorimo se.",
      scaleNote: "Loki so okvirni, točne ure dogovorimo z vami.",
    },
    services: {
      eyebrow: "Storitve",
      title: { before: "Tri vrste ", em: "čiščenja", after: ", en servis" },
      intro:
        "Od vsakodnevnega vzdrževanja do globinskega pranja tkanin. Obseg in pogostost prilagodimo velikosti prostora in številu zaposlenih.",
      groups: [
        {
          name: "Dnevno čiščenje",
          lead: "Pisarne, poslovni objekti, lokali, trgovine in ordinacije.",
          items: [
            { name: "Tla", body: "Sesanje in pomivanje." },
            { name: "Prah in površine", body: "Brisanje prahu, čiščenje delovnih površin." },
            { name: "Sanitarije in kuhinje", body: "Tudi skupni prostori." },
            { name: "Koši", body: "Praznjenje in odvoz smeti." },
            { name: "Razkuževanje", body: "Pogosto uporabljene površine." },
            { name: "Steklo", body: "Steklene površine." },
          ],
        },
        {
          name: "Generalno čiščenje",
          lead: "Po prenovi, adaptaciji ali selitvi, sezonsko ali pred pomembnim dogodkom. Tudi hiše in stanovanja.",
          items: [
            { name: "Tla", body: "Temeljito sesanje, pomivanje in strojno čiščenje talnih površin." },
            { name: "Okna in okvirji", body: "Stekla, okna, okvirji, vrata in podboji." },
            { name: "Kuhinje in sanitarije", body: "Kuhinjski elementi, sanitarije, razkuževanje." },
            { name: "Težje dostopna mesta", body: "Svetila, radiatorji in podobno." },
            { name: "Madeži", body: "Odstranjevanje trdovratne umazanije." },
            { name: "Po gradbenih delih", body: "Po adaptacijah in gradbenih delih." },
          ],
        },
        {
          name: "Globinsko čiščenje",
          lead: "Sedežne garniture, stoli, tapison in preproge: pri vas, po dogovoru tudi izven delovnega časa.",
          items: [
            { name: "Pršice in prah", body: "Odstranimo pršice in droben prah iz tkanine." },
            { name: "Madeži", body: "Iz garnitur, stolov in preprog." },
            { name: "Vonjave", body: "Odstranimo neprijetne vonjave." },
            { name: "Barve", body: "Osvežimo tkanino in njene barve." },
            { name: "Kje", body: "Pisarne, čakalnice, konferenčne sobe, gostinski lokali." },
            { name: "Druge tkanine", body: "Tudi vzmetnice in sedeži v avtomobilu." },
          ],
        },
      ],
    },
    work: {
      eyebrow: "Delo",
      title: { before: "Tako izgleda ", em: "delo", after: "" },
      intro: "Telefonski posnetki iz videov podjetja: stroji, tla, tkanine in steklo. Niso iz kataloga.",
      credit: "Vir: video posnetki in fotografije podjetja Lenass.",
      tiles: [
        {
          alt: "Čistilni stroj z ekstrakcijo stoji na preprogi v svetli avli z rumenimi zavesami",
          caption: "Ekstrakcijski stroj na preprogi v avli",
        },
        { alt: "Rotacijski stroj ribi kamnita tla ob pisoarjih", caption: "Vodni kamen v sanitarijah" },
        {
          alt: "Dve fotografiji avtomobilskega sedeža: zgoraj umazan, spodaj očiščen",
          caption: "Sedež v avtomobilu, pred in po",
        },
        { alt: "Oseba čisti osvetljene stopnice v prostoru z modro-rožnato lučjo", caption: "Osvetljene stopnice" },
        {
          alt: "Modra pisarniška preproga, na njej temnejša umazana in svetlejša očiščena cona",
          caption: "Tapison: umazana in očiščena cona",
        },
      ],
    },
    trust: {
      eyebrow: "Zaupanje",
      title: { before: "Lokali nam zaupajo ", em: "že leta", after: "" },
      points: [
        {
          name: "Izkušnje",
          body: "V registru smo od leta 2013, po lastni navedbi imamo več kot 10 let izkušenj pri vseh vrstah čiščenja.",
        },
        { name: "Termin po vaše", body: "Dopoldne, popoldne ali zvečer, tako da ne motimo delovnega procesa." },
        { name: "Načrt po meri", body: "Glede na velikost objekta, pogostost čiščenja in zahteve prostora." },
      ],
      quotesLabel: "Izjave strank, kot jih objavlja podjetje",
      quotes: [
        {
          text: "Lenass servis skrbi za čistočo naših prostorov približno 6 let, nikoli nismo imeli nikakršnih težav z njimi, so zelo odgovorni in natančni in nameravamo sodelovati z njimi tudi v bodoče.",
          name: "Jasna",
          org: "Casino Lev",
          year: "2017",
        },
        {
          text: "Čistilni servis Lenas sodeluje z nami že več kot 5 let, odlikuje jih kvaliteta, natančnost ter odgovornost, smo več kot zadovoljni.",
          name: "Miha",
          org: "Playa coctail bar, Soba 102 restavracija",
          year: "2017",
        },
        {
          text: "S čistilnim servisom Lenass sodelujemo že nekaj časa in smo zelo zadovoljni z njihovo kvaliteto,odnosom in odzivnostjo.",
          name: "Tomaž",
          org: "Hard Core Club",
          year: "2016",
        },
      ],
      clientsLabel: "Podjetje navaja med svojimi strankami tudi:",
      clients: [
        "Grand Casino Mons Ljubljana", "Admiral Slovenia", "WUD by BIT", "bitcenterhotel", "Hard Core Club", "Urban Lounge Ljubljana",
        "Optika Clarus", "TUŠ", "Dan Küchen", "ABC CAR", "geacollege", "Mondial Travel",
        "Makalonca", "mi-u", "Direct4me", "Flavtelje",
      ],
    },
    contactSection: {
      eyebrow: "Kontakt",
      title: { before: "Povejte, kaj, kje in ", em: "kdaj", after: "." },
      body: "Pokličite ali pišite: vrsta čiščenja, naslov, velikost prostora, pogostost in ura, ki vam ustreza. Pripravimo ponudbo.",
      phoneLabel: "Telefon",
      emailLabel: "E-pošta",
      addressLabel: "Sedež",
      hoursLabel: "Delovni čas",
      hoursValue: "Pon–Sob 8–18",
      areaLabel: "Kje delamo",
      areaValue: "Ljubljana in okolica, po dogovoru tudi drugod po Sloveniji.",
      areaBody: "Sedež imamo na Škofljici, na južnem robu Ljubljane.",
      stepsLabel: "Kako poteka",
      steps: [
        { name: "Povejte", body: "Kaj, kje in kako pogosto čistimo ter kdaj vam ustreza." },
        { name: "Prejmete ponudbo", body: "Pripravimo jo glede na vaše potrebe." },
        { name: "Čistimo po dogovoru", body: "Ob terminu, ki ste ga določili." },
      ],
    },
    footer: {
      line: "Lenass čistilni servis, Škofljica",
      legal: "LENASS – Medina Selimović s.p.",
    },
  },
);
