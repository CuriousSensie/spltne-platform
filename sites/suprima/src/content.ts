import {
  areaSection, brandSection, contactDetailsSection, ctaSection, defineContent, faqSection, footerSection,
  list, metaSection, referencesSection, section, text, title,
} from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin.
 * Copy is written in Slovenian for Suprima's ideal customer (property managers and business owners in
 * Dolenjska); facts and sources: RESEARCH.md, POSITIONING.md, BRIEF.md. Task wording in the plan is from
 * suprima-cistilni-servis.si/storitve (the company's own claims). Nothing here is invented: no
 * testimonials, certificates, hours, prices or ratings exist, so none are shown.
 *
 * Hero and plan are local schemas (they carry the signature component's own fields); the rest comes from
 * the shared template sections in `@spletne/content`.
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
      chips: list("Who we clean for", text("Customer type", { max: 30 }), 6),
      badgeLabel: text("Stamp: small line", { max: 30 }),
      badgeValue: text("Stamp: main line", { max: 30 }),
      photoAlt: text("Photo alt text", { max: 160 }),
    }),
    plan: section("Cleaning plan (signature section)", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 200 }),
      sheetLabel: text("Checklist label", { max: 30 }),
      progressOf: text("Progress: word between the numbers", { max: 10 }),
      progressDone: text("Progress: word after the numbers", { max: 30 }),
      groups: list(
        "Frequencies (tabs)",
        section("Frequency", {
          name: text("Tab name", { max: 24 }),
          lead: text("One-line description", { max: 120 }),
          items: list("Tasks", section("Task", { name: text("Task", { max: 40 }), body: text("Detail", { max: 140 }) }), 6),
        }),
        4,
      ),
    }),
    why: section("Why Suprima", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      body: text("Text", { multiline: true, max: 300 }),
      items: list("Points", section("Point", { name: text("Title", { max: 40 }), body: text("Detail", { max: 160 }) }), 4),
      photoAlt: text("Photo alt text", { max: 160 }),
    }),
    area: areaSection(),
    references: referencesSection(),
    faq: faqSection(),
    cta: ctaSection(),
    footer: footerSection(),
  }),
  {
    meta: {
      title: "Suprima – čistilni servis Novo mesto",
      description:
        "Suprima, čistilni servis iz Novega mesta: redno in generalno čiščenje poslovnih in večstanovanjskih prostorov po vsej Dolenjski. Pokličite 040 808 660.",
    },
    brand: {
      name: "Suprima",
      logoAlt: "Suprima, čistilni servis",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "040 808 660",
      phoneTel: "+38640808660",
      email: "info@suprima-cistilni-servis.si",
      street: "Podbreznik 106",
      city: "8000 Novo mesto",
      facebookLabel: "Facebook",
      facebookUrl: "https://www.facebook.com/suprimacistilniservis/",
    },
    hero: {
      eyebrow: "Čistilni servis, Novo mesto",
      title: { before: "Čisto po ", em: "dogovorjenem planu", after: "." },
      sub: "Redno in generalno čiščenje poslovnih in večstanovanjskih prostorov po vsej Dolenjski. Povejte, kaj in kako pogosto, plan pa uskladimo z vami.",
      primaryCta: "Pokličite nas",
      secondaryCta: "Pišite nam",
      chips: ["Pisarne", "Večstanovanjske stavbe", "Trgovine", "Gostinski lokali", "Industrijski objekti"],
      badgeLabel: "V registru",
      badgeValue: "od leta 2016",
      photoAlt: "Modra razpršilka in rumene gumijaste rokavice na beli mizi",
    },
    plan: {
      eyebrow: "Plan čiščenja",
      title: { before: "Vidite, kaj se ", em: "počne", after: " in kako pogosto" },
      intro: "Izberite pogostost in poglejte, kaj običajno zajema posamezno čiščenje. Plan za vaš prostor uskladimo skupaj.",
      sheetLabel: "Kontrolni seznam",
      progressOf: "od",
      progressDone: "opravljeno",
      groups: [
        {
          name: "Dnevno",
          lead: "Za pisarne, trgovine in skupne prostore, ki morajo biti čisti vsak dan.",
          items: [
            { name: "Tla", body: "Pometanje ali sesanje, nato brisanje tal." },
            { name: "Smeti", body: "Odnašanje smeti in menjava vrečk v koših." },
            { name: "Kuhinje", body: "Čiščenje kuhinj." },
            { name: "Kopalnice in sanitarije", body: "Čiščenje kopalnic in sanitarij." },
            { name: "Sanitarna oprema", body: "Nameščanje sanitarne opreme." },
          ],
        },
        {
          name: "Tedensko",
          lead: "Osnovno čiščenje, dopolnjeno z odstranjevanjem prahu in pajčevin.",
          items: [
            { name: "Osnovno čiščenje", body: "Obseg, dogovorjen z vami." },
            { name: "Prah", body: "Brisanje prahu." },
            { name: "Pajčevine", body: "Ometanje pajčevin." },
          ],
        },
        {
          name: "Mesečno",
          lead: "Temeljitejše vzdrževalno čiščenje.",
          items: [
            { name: "Stekla", body: "Čiščenje stekel." },
            { name: "Kleti", body: "Čiščenje kleti." },
            { name: "Podstrešja", body: "Čiščenje podstrešij." },
            { name: "Posebne naloge", body: "Druge naloge, dogovorjene z vami." },
          ],
        },
        {
          name: "Generalno",
          lead: "Temeljito, strojno čiščenje, ko je treba začeti znova.",
          items: [
            { name: "Po selitvi ali obnovi", body: "Odstranjevanje gradbenega prahu in umazanije." },
            { name: "Pomladansko", body: "Pranje oken, nadstreškov in žaluzij, ribanje garaž." },
            { name: "Posebni prostori", body: "Kuhinje, bolnišnice, laboratoriji in industrijski objekti." },
            { name: "Po dogodkih", body: "Čiščenje po prireditvah, zabavah in konferencah." },
            { name: "V večjih presledkih", body: "Strojno čiščenje enkrat letno ali občasno." },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Zakaj Suprima",
      title: { before: "Domače podjetje, ki ", em: "drži besedo" },
      body: "Smo čistilno podjetje iz Novega mesta in delamo po vsej Dolenjski. Čiščenje prilagodimo vašemu prostoru, ne obratno.",
      items: [
        { name: "Plan po vaše", body: "Skupaj določimo, kaj, kje in kako pogosto čistimo." },
        { name: "Roke in obljube", body: "Spoštujemo dogovorjene roke in obljube, ki jih damo strankam." },
        { name: "Od pisarne do laboratorija", body: "Čistimo poslovne in večstanovanjske prostore, kuhinje, bolnišnice in industrijske objekte." },
        { name: "Prijazno do okolja", body: "Uporabljamo okolju prijazne čistilne izdelke in sodobno opremo." },
      ],
      photoAlt: "Sodelavka Suprime v službeni jakni ob belem kombiju",
    },
    area: {
      eyebrow: "Kje delamo",
      title: { before: "Iz Novega mesta po ", em: "vsej Dolenjski" },
      body: "Naš sedež je Podbreznik 106 v Novem mestu. Delamo po celi dolenjski regiji in širše. Pokličite in povejte, kje potrebujete čiščenje.",
      areasLabel: "",
      areas: [],
      facts: [
        { label: "V registru", value: "od leta 2016" },
        { label: "Območje dela", value: "Dolenjska in širše" },
        { label: "Referenčni naročniki", value: "10" },
      ],
    },
    references: {
      label: "Našim storitvam zaupajo tudi",
      items: [
        "Hofer", "Marché", "Splošna bolnišnica Novo mesto", "Gasilsko reševalni center Novo mesto", "Enigma",
        "SPL d.d.", "SŽ ŽIP", "Terca", "Zarja", "Zrno",
      ],
    },
    faq: {
      eyebrow: "Vprašanja",
      title: { before: "Pogosta ", em: "vprašanja" },
      items: [
        {
          q: "Kaj zajema redno čiščenje?",
          a: "Dnevno, tedensko ali mesečno vzdrževanje čistoče: tla, smeti, kuhinje in sanitarije, prah, stekla in druge naloge. Točen obseg določimo skupaj z vami.",
        },
        {
          q: "Kaj je generalno čiščenje?",
          a: "Temeljito, strojno čiščenje po obnovi ali selitvi, pomladansko čiščenje, čiščenje posebnih prostorov in čiščenje po dogodkih. Izvedemo ga tudi enkrat letno ali občasno.",
        },
        {
          q: "Kaj moram povedati za ponudbo?",
          a: "Vrsto storitve, naslov, velikost prostora in želeno pogostost. Dovolj je klic ali e-pošta, odzovemo se čim prej.",
        },
        {
          q: "Kje delate?",
          a: "Iz Novega mesta po celi dolenjski regiji in širše. Pokličite in povejte, kje potrebujete čiščenje.",
        },
        {
          q: "Iščete sodelavce?",
          a: "Če imate izkušnje, ste zanesljivi in skrbni za podrobnosti, nam pišite na info@suprima-cistilni-servis.si. Ponujamo prilagodljiv urnik.",
        },
      ],
    },
    cta: {
      eyebrow: "Kontakt",
      title: { before: "Povejte, kaj ", em: "potrebujete", after: "." },
      body: "Pokličite ali pišite: vrsta čiščenja, naslov, velikost prostora in pogostost. Odzovemo se s ponudbo.",
      phoneLabel: "Pokličite",
      emailLabel: "Pišite",
      addressLabel: "Naslov",
    },
    footer: { line: "Čistilni servis Suprima, Novo mesto" },
  },
);
