import {
  areaSection, brandSection, contactDetailsSection, ctaSection, defineContent, faqSection, footerSection,
  heroSection, metaSection, processSection, referencesSection, section, servicesSection,
} from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin.
 * Sections come from the shared template schemas (`@spletne/content` sections.ts); the copy below
 * is from suprima-cistilni-servis.si (crawled 8 Dec 2026), shortened. Sources and gaps: RESEARCH.md.
 */
export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    hero: heroSection(),
    services: servicesSection(),
    process: processSection(),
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
        "Čistilni servis Suprima iz Novega mesta: redno in generalno čiščenje poslovnih in večstanovanjskih prostorov po vsej Dolenjski. Pokličite 040 808 660.",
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
      eyebrow: "Čistilni servis Novo mesto",
      title: { before: "Čisto. Enostavno. ", em: "Prima." },
      sub: "Redno in generalno čiščenje poslovnih in večstanovanjskih prostorov po vsej Dolenjski. Pokličite in povejte, kaj potrebujete.",
      primaryCta: "Pokličite",
      secondaryCta: "Pišite nam",
      photoAlt: "Čistilka z mopom čisti hodnik",
    },
    services: {
      eyebrow: "Storitve",
      title: { before: "Redno in ", em: "generalno", after: " čiščenje" },
      intro: "Obseg in pogostost prilagodimo vašemu prostoru.",
      groups: [
        {
          name: "Redno čiščenje",
          lead: "Za poslovne in večstanovanjske prostore.",
          items: [
            { name: "Dnevno", body: "Sesanje in brisanje tal, odnašanje smeti, kuhinje, kopalnice in sanitarije." },
            { name: "Tedensko", body: "Brisanje prahu in odstranjevanje pajčevine." },
            { name: "Mesečno", body: "Steklene površine, kleti, podstrešja in druge posebne naloge." },
          ],
        },
        {
          name: "Generalno čiščenje",
          lead: "Temeljito čiščenje, ko je treba več.",
          items: [
            { name: "Po selitvi ali obnovi", body: "Odstranjevanje gradbenega prahu in umazanije." },
            { name: "Pomladansko", body: "Okna, nadstreški, žaluzije in garaže." },
            { name: "Posebni prostori", body: "Kuhinje, bolnišnice, laboratoriji in industrijski objekti." },
            { name: "Po dogodkih", body: "Prireditve, zabave in konference." },
            { name: "V večjih presledkih", body: "Temeljito strojno čiščenje, na primer enkrat letno." },
          ],
        },
      ],
    },
    process: {
      eyebrow: "Kako delamo",
      title: { before: "Od klica do ", em: "čistih prostorov" },
      steps: [
        { name: "Povejte, kaj potrebujete", body: "Vrsta storitve, naslov, velikost prostora in želena pogostost. Dovolj je klic ali e-pošta." },
        { name: "Prejmete ponudbo", body: "Po prejemu povpraševanja se čim prej odzovemo s ponudbo, prilagojeno vašim prostorom." },
        { name: "Čistimo po dogovoru", body: "Dnevno, tedensko, mesečno ali enkratno, kot ste se dogovorili." },
      ],
    },
    area: {
      eyebrow: "O nas",
      title: { before: "Iz Novega mesta po ", em: "vsej Dolenjski" },
      body: "Smo čistilno podjetje iz Novega mesta. Profesionalno čiščenje in vzdrževanje prostorov izvajamo po celi dolenjski regiji in širše. Naše vrednote so kakovost, zanesljivost, prilagodljivost in trajnost.",
      areasLabel: "Kje delamo",
      areas: ["Novo mesto", "Dolenjska", "In širše"],
      facts: [
        { label: "Sedež", value: "Podbreznik 106, Novo mesto" },
        { label: "Izkušnje", value: "7 let" },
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
          q: "Za koga čistite?",
          a: "Za podjetja, pisarne, trgovine, industrijske objekte, gostinske lokale in večstanovanjske stavbe. Čistimo tudi domove.",
        },
        {
          q: "Kaj je razlika med rednim in generalnim čiščenjem?",
          a: "Redno čiščenje vzdržuje prostore dnevno, tedensko ali mesečno. Generalno je temeljitejše in občasno, na primer po obnovi ali enkrat letno.",
        },
        {
          q: "Ali uporabljate okolju prijazne izdelke?",
          a: "Da. Uporabljamo okolju prijazne čistilne izdelke in sodobno tehnologijo.",
        },
        {
          q: "Iščete zaposlitev v čiščenju?",
          a: "Če imate izkušnje, ste zanesljivi in skrbni za podrobnosti, nam pišite ali nas pokličite. Ponujamo prilagodljiv urnik.",
        },
      ],
    },
    cta: {
      eyebrow: "Kontakt",
      title: { before: "Povejte nam, ", em: "kaj potrebujete" },
      body: "Pokličite ali pišite. Odzovemo se s ponudbo, prilagojeno vašemu prostoru.",
      phoneLabel: "Telefon",
      emailLabel: "E-pošta",
      addressLabel: "Naslov",
    },
    footer: { line: "Čistilni servis Suprima, Novo mesto" },
  },
);
