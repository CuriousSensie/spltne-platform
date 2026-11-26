import { list, section, text, title } from "@spletne/content";

const serviceSub = section("Sub-offering", {
  name: text("Name"),
  anchor: text("Link target (path#anchor)", { max: 120 }),
});

/** Home page, shared service data and FAQ. The reference count is computed from src/data/references.ts, never typed here. */
export const homeShape = {
  hero: section("Hero", {
    eyebrow: text("Eyebrow", { max: 60 }),
    title: title("Heading"),
    lead: text("Lead sentence", { multiline: true }),
    primary: text("Primary button", { max: 40 }),
    secondary: text("Secondary button note (phone is added)", { max: 40 }),
  }),
  proof: section("Proof strip (numbers come from data, only these three facts)", {
    employeesValue: text("Employees value", { max: 30 }),
    employeesLabel: text("Employees label", { max: 60 }),
    referencesLabel: text("References label (count is computed)", { max: 80 }),
    regionsValue: text("Regions value", { max: 60 }),
    regionsLabel: text("Regions label", { max: 60 }),
  }),
  manifesto: section("Manifesto", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    p1: text("Paragraph", { multiline: true }),
    quote: title("Pull quote over the full-bleed photo"),
    facts: list("Short facts (from the client's own words)", text("Fact", { max: 40 }), 6),
    more: text("Link: about", { max: 40 }),
  }),
  services: section("Services block", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    lead: text("Lead", { multiline: true }),
    open: text("Link text: open service", { max: 40 }),
    items: list(
      "Services (two, client's own names)",
      section("Service", {
        n: text("Index number", { max: 4 }),
        name: text("Name"),
        href: text("Page path", { max: 60 }),
        summary: text("Summary", { multiline: true }),
        subs: list("Sub-offerings", serviceSub, 5),
      }),
      3,
    ),
  }),
  audience: section("Who we work for", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    items: list(
      "Client types",
      section("Client type", {
        name: text("Name"),
        body: text("Description", { multiline: true }),
        link: text("Link text", { max: 60 }),
        href: text("Link target", { max: 120 }),
      }),
      4,
    ),
  }),
  mapTeaser: section("Reference map teaser", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    lead: text("Lead", { multiline: true }),
    link: text("Link text", { max: 50 }),
    tickerLabel: text("Client names ticker aria-label", { max: 80 }),
    hq: text("Headquarters label on the map", { max: 40 }),
  }),
  method: section("Working method", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    note: text("Note under the steps", { multiline: true }),
    steps: list(
      "Steps",
      section("Step", { k: text("Step label", { max: 20 }), name: text("Name"), body: text("Text", { multiline: true }) }),
      5,
    ),
  }),
  values: section("Values", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    items: list("Values", section("Value", { name: text("Name"), body: text("Text", { multiline: true }) }), 4),
  }),
  careers: section("Careers teaser", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    body: text("Text", { multiline: true }),
    link: text("Button", { max: 40 }),
  }),
  faq: section("FAQ", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    items: list("Questions", section("Question", { q: text("Question"), a: text("Answer", { multiline: true }) }), 10),
  }),
  cta: section("Final call to action", {
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Heading"),
    primary: text("Primary button", { max: 40 }),
    note: text("Note under buttons", { max: 120 }),
  }),
};

export const homeDefaults = {
  hero: {
    eyebrow: "Čistilni servis · Ravne na Koroškem",
    title: { before: "Red, ki ga ", em: "ne opazite." },
    lead: "Vi se posvetite svojemu delu, mi poskrbimo za prostor.",
    primary: "Naročite brezplačen ogled",
    secondary: "Pokličite",
  },
  proof: {
    employeesValue: "Več kot 30",
    employeesLabel: "zaposlenih",
    referencesLabel: "naročnikov na seznamu referenc",
    regionsValue: "Koroška · Štajerska · Prekmurje",
    regionsLabel: "območje, kjer smo zaupanja vreden partner",
  },
  manifesto: {
    eyebrow: "Kdo smo",
    title: { before: "Družinsko podjetje, ki mu lahko ", em: "zaupate prostore." },
    p1: "Smo družinsko podjetje z dolgo tradicijo poslovanja. Od skromnih začetkov smo zrasli v ekipo z več kot 30 zaposlenimi.",
    quote: { before: "Dober čistilni servis je tak, da ga ", em: "ne opazite." },
    facts: ["Strokovnost", "Osebna obravnava", "Ažurnost", "Zanesljivost"],
    more: "Več o nas",
  },
  services: {
    eyebrow: "Storitve",
    title: { before: "Dve storitvi, ", em: "pet področij dela." },
    lead: "Redno čiščenje za vsakdan, generalno za temeljit začetek.",
    open: "Oglejte si storitev",
    items: [
      {
        n: "01",
        name: "Dnevno čiščenje",
        href: "/dnevno-ciscenje",
        summary:
          "Stanovanjske stavbe in poslovni prostori. Pogostost po dogovoru, termin prilagojen vašemu delu.",
        subs: [
          { name: "Stanovanjske stavbe", anchor: "/dnevno-ciscenje#stanovanjske-stavbe" },
          { name: "Poslovni prostori", anchor: "/dnevno-ciscenje#poslovni-prostori" },
        ],
      },
      {
        n: "02",
        name: "Generalna čiščenja",
        href: "/generalna-ciscenja",
        summary:
          "Okna, tekstilne obloge, pohištvo in tla. S profesionalno opremo, temeljito.",
        subs: [
          { name: "Čiščenje oken in žaluzij", anchor: "/generalna-ciscenja#okna-in-zaluzije" },
          {
            name: "Globinsko čiščenje talnih oblog in oblazinjenega pohištva",
            anchor: "/generalna-ciscenja#talne-obloge-in-oblazinjeno-pohistvo",
          },
          { name: "Vzdrževanje in čiščenje talnih oblog", anchor: "/generalna-ciscenja#vzdrzevanje-talnih-oblog" },
        ],
      },
    ],
  },
  audience: {
    eyebrow: "Za koga delamo",
    title: { before: "Prostori, ki jih ", em: "uporablja veliko ljudi." },
    items: [
      {
        name: "Stanovanjske stavbe",
        body: "Stopnišča, vhodi in steklene površine, urejeni in varni za stanovalce.",
        link: "Dnevno čiščenje stavb",
        href: "/dnevno-ciscenje#stanovanjske-stavbe",
      },
      {
        name: "Podjetja in pisarne",
        body: "Ob času, ki ne moti dela. Z dokumenti in lastnino ravnamo odgovorno.",
        link: "Čiščenje poslovnih prostorov",
        href: "/dnevno-ciscenje#poslovni-prostori",
      },
      {
        name: "Šole in javne ustanove",
        body: "Med naročniki so šole, komunalna podjetja in javne službe.",
        link: "Reference javnega sektorja",
        href: "/reference?sektor=javno",
      },
      {
        name: "Industrija in trgovina",
        body: "Poslovni in proizvodni prostori. Obseg se dogovorimo po ogledu.",
        link: "Reference industrije in trgovine",
        href: "/reference?sektor=industrija",
      },
    ],
  },
  mapTeaser: {
    eyebrow: "Reference",
    title: { before: "Delamo tam, kjer smo ", em: "doma in širše." },
    lead: "Izberite mesto in poglejte, komu čistimo.",
    tickerLabel: "Naši naročniki",
    hq: "Sedež",
    link: "Vsi naročniki",
  },
  method: {
    eyebrow: "Kako poteka",
    title: { before: "Od ogleda do ", em: "rednega dela." },
    note: "Točen potek in termini se dogovorijo po ogledu prostorov.",
    steps: [
      {
        k: "Korak 1",
        name: "Ogled prostora",
        body: "Pogledamo prostor in poslušamo vaše potrebe. Brezplačno.",
      },
      {
        k: "Korak 2",
        name: "Ponudba po meri",
        body: "Po ogledu dobite točno ponudbo za vaš prostor.",
      },
      {
        k: "Korak 3",
        name: "Redno ali enkratno izvajanje",
        body: "Redno ali enkratno, ob času, ki ne moti dela.",
      },
      {
        k: "Korak 4",
        name: "Stalno sodelovanje",
        body: "Če vam ustreza, dolgoročno.",
      },
    ],
  },
  values: {
    eyebrow: "Naše vodilo",
    title: { before: "Trije razlogi, da ", em: "se vračate." },
    items: [
      {
        name: "Zanesljivost",
        body: "Smo točni in se hitro odzovemo.",
      },
      {
        name: "Natančnost",
        body: "Usposobljena ekipa, profesionalna oprema.",
      },
      {
        name: "Zaupanje",
        body: "Odgovorno ravnamo z vašo lastnino in dokumenti.",
      },
    ],
  },
  careers: {
    eyebrow: "Zaposlitev",
    title: { before: "Pridružite se ", em: "ekipi." },
    body: "Skrbimo za razvoj zaposlenih in njihovo varnost. Pošljite odprto prijavo.",
    link: "Pridružite se ekipi",
  },
  faq: {
    eyebrow: "Pogosta vprašanja",
    title: { before: "Kaj naročniki ", em: "najprej vprašajo." },
    items: [
      {
        q: "Ali je ogled prostorov brezplačen?",
        a: "Da. Ogled prostorov je brezplačen. Na ogledu ugotovimo, kaj potrebujete, nato dobite točno ponudbo za vaš prostor.",
      },
      {
        q: "Kako se določi cena?",
        a: "Cena je odvisna od prostora in obsega del, zato jo določimo po ogledu. Tako dobite točno ponudbo za vaš prostor.",
      },
      {
        q: "Ali čistite med delovnim časom?",
        a: "Čiščenje prilagodimo vašim potrebam in ga izvajamo ob času, ki ne moti vašega dela. Termin se dogovorimo po ogledu.",
      },
      {
        q: "Kako skrbite za dokumente in opremo?",
        a: "Z visoko mero odgovornosti poskrbimo za varnost vaših dokumentov in lastnine. Podrobnosti dogovora določimo po ogledu.",
      },
      {
        q: "Kaj zajema generalno čiščenje?",
        a: "Čiščenje oken in žaluzij, globinsko čiščenje tekstilnih talnih oblog in oblazinjenega pohištva ter vzdrževanje in čiščenje talnih oblog.",
      },
      {
        q: "Ali čistite tekstilne talne obloge in oblazinjeno pohištvo?",
        a: "Da, globinsko, s profesionalno opremo in kakovostnimi čistili, ne glede na vrsto umazanije. Opremo nenehno posodabljamo.",
      },
      {
        q: "Ali izvajate čiščenje oken in žaluzij na višini?",
        a: "Da. Naši zaposleni so strokovno usposobljeni za delo na višini in na težje dostopnih mestih.",
      },
      {
        q: "Kako pogosto čistite?",
        a: "Pogostost se dogovorimo po ogledu: redno ali enkratno, kakor vam ustreza.",
      },
    ],
  },
  cta: {
    eyebrow: "Brezplačen ogled",
    title: { before: "Vi se posvetite delu. ", em: "Mi poskrbimo za prostor." },
    primary: "Naročite brezplačen ogled",
    note: "Javimo se vam v najkrajšem možnem času.",
  },
};
