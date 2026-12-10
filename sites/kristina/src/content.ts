import {
  areaSection, brandSection, contactDetailsSection, ctaSection, defineContent, footerSection, list, metaSection,
  section, servicesSection, text, title,
} from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin.
 * Copy is Slovenian (formal "vi"), written for Čistilni servis Kristina's ideal customer: an owner-managed Maribor
 * office, practice or shop that wants regular cleaning without disturbance (plus stairwells and homes).
 * Facts: RESEARCH.md / POSITIONING.md. Company statements are CLAIMs (see HANDOFF.md). No prices are shown on
 * purpose: the old site's numbers date from 2021. "od 2008" is the registry date (27. 6. 2008).
 *
 * The signature component "Vaš teden s Kristino" has its own schema (`week`). Its five frequency labels are named
 * fields (not a list) because the calendar pattern behind each one is fixed in code.
 */
const space = (name: string) =>
  section(name, {
    name: text("Tab name", { max: 20 }),
    lead: text("One-line description", { max: 70 }),
    when: text("When we come", { max: 70 }),
    tasks: list("Tasks that tick off", text("Task", { max: 40 }), 6),
    note: text("Line under the tasks (optional)", { max: 120 }),
  });

export const content = defineContent(
  section("Website", {
    meta: metaSection(),
    brand: brandSection(),
    contact: contactDetailsSection(),
    mail: section("E-mail template (opens in the visitor's mail app)", {
      subject: text("Subject", { max: 60 }),
      body: text("Body (their own inquiry fields)", { multiline: true, max: 200 }),
    }),
    hero: section("Hero", {
      eyebrow: text("Small line above the heading", { max: 50 }),
      title: title("Heading"),
      sub: text("Subtitle", { multiline: true, max: 220 }),
      primaryCta: text("Main button (phone)", { max: 40 }),
      secondaryCta: text("Second button (e-mail)", { max: 40 }),
      art: text("Alt text of the drawing", { max: 160 }),
      facts: list(
        "Three small facts under the buttons",
        section("Fact", { value: text("Value", { max: 16 }), label: text("Label", { max: 40 }) }),
        3,
      ),
    }),
    week: section("Your week with Kristina (signature component)", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 260 }),
      tabsLabel: text("Accessible name of the space tabs", { max: 40 }),
      freqLabel: text("Label above the frequency buttons", { max: 40 }),
      freqDaily: text("Frequency: every day", { max: 20 }),
      freqTwice: text("Frequency: twice a week", { max: 20 }),
      freqWeekly: text("Frequency: once a week", { max: 20 }),
      freqBiweekly: text("Frequency: twice a month", { max: 20 }),
      freqMonthly: text("Frequency: once a month", { max: 20 }),
      freqOther: text("Line under the buttons (other rhythm)", { max: 140 }),
      calendarLabel: text("Accessible name of the calendar", { max: 60 }),
      days: list("Day names Mon to Sat (six, in this order)", text("Day", { max: 6 }), 6),
      weekWord: text("Word after the week number (1. teden)", { max: 12 }),
      doneLabel: text("Accessible label of a cleaning day", { max: 30 }),
      countLabel: text("Label next to the visit counter", { max: 30 }),
      calendarNote: text("Line under the calendar", { max: 120 }),
      whenLabel: text("Label before the time line", { max: 20 }),
      tasksLabel: text("Label above the tasks", { max: 30 }),
      office: space("Office"),
      stairs: space("Stairwell"),
      home: space("Home"),
      priceNote: text("Price note (no numbers)", { multiline: true, max: 160 }),
      callLine: text("Line above the call button", { max: 80 }),
      callLabel: text("Call button", { max: 30 }),
    }),
    general: servicesSection(),
    why: section("Why Kristina", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      lead: text("Lead", { multiline: true, max: 200 }),
      pledgeTop: text("Small line on the door hanger", { max: 30 }),
      pledge: text("The pledge", { multiline: true, max: 100 }),
      pledgeNote: text("Line under the pledge", { multiline: true, max: 140 }),
      insteadLabel: text("Label before each alternative", { max: 20 }),
      rows: list(
        "Alternatives and our answer",
        section("Alternative", {
          alt: text("Alternative", { max: 60 }),
          body: text("Our answer", { multiline: true, max: 200 }),
        }),
        4,
      ),
    }),
    where: areaSection(),
    cta: ctaSection(),
    footer: footerSection(),
  }),
  {
    meta: {
      title: "Čistilni servis Kristina, Maribor: pisarne, stopnišča, domovi",
      description:
        "Družinski čistilni servis iz Maribora, od leta 2008. Redno čiščenje pisarn, trgovin, stopnišč in domov ob času, ko ne motite dela. Pokličite 040 396 754.",
    },
    brand: {
      name: "Čistilni servis Kristina",
      logoAlt: "Čistilni servis Kristina, logotip z modro kapljo",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "040 396 754",
      phoneTel: "+38640396754",
      email: "info@servis-kristina.si",
      street: "Borštnikova ulica 59",
      city: "2000 Maribor",
      facebookLabel: "",
      facebookUrl: "",
    },
    mail: {
      subject: "Povpraševanje za čiščenje",
      body: "Prostor (pisarna, stopnišče, stanovanje ali hiša):\nPovršina v m²:\nKako pogosto:\nNaslov:\nTelefon:",
    },
    hero: {
      eyebrow: "Čistilni servis v Mariboru · od 2008",
      title: { before: "Čisto po vašem urniku. ", em: "Vaših predalov ne odpiramo." },
      sub: "Družinski čistilni servis iz Maribora. Redno čistimo pisarne, trgovine, ordinacije, stopnišča in domove, ob času, ko ne motimo vašega dela.",
      primaryCta: "Pokličite",
      secondaryCta: "Pišite nam",
      art: "Modra kapljica, polna ploščic, čez katero brisalec pobriše umazanijo in pusti čisto steno.",
      facts: [
        { value: "2008", label: "leto ustanovitve" },
        { value: "1–7×", label: "na teden, po dogovoru" },
        { value: "Družinsko", label: "podjetje iz Maribora" },
      ],
    },
    week: {
      eyebrow: "Kako poteka redno čiščenje",
      title: { before: "Vaš teden s ", em: "Kristino" },
      intro:
        "Izberite, kaj čistimo in kako pogosto. Dnevi na koledarju so le primer: dejanski dan in uro dogovorimo skupaj z vami.",
      tabsLabel: "Vrsta prostora",
      freqLabel: "Kako pogosto",
      freqDaily: "Vsak dan",
      freqTwice: "2× na teden",
      freqWeekly: "1× na teden",
      freqBiweekly: "2× na mesec",
      freqMonthly: "1× na mesec",
      freqOther: "Drugačen ritem? Čistimo po dogovoru, od 1× do 7× na teden.",
      calendarLabel: "Primer meseca s Kristino",
      days: ["Pon", "Tor", "Sre", "Čet", "Pet", "Sob"],
      weekWord: "teden",
      doneLabel: "Čiščenje",
      countLabel: "obiskov v mesecu",
      calendarNote: "Primer razporeda. Dneve in uro določite vi.",
      whenLabel: "Kdaj",
      tasksLabel: "Pri vsakem obisku",
      office: {
        name: "Pisarna",
        lead: "Pisarne, trgovine, ordinacije",
        when: "Ob času, ko ne motimo vašega dela",
        tasks: ["Sanitarije", "Prah", "Tla", "Kuhinjski elementi"],
        note: "Za vaše dokumente in lastnino skrbimo z veliko odgovornostjo.",
      },
      stairs: {
        name: "Stopnišče",
        lead: "Stopnišča in vhodi stanovanjskih zgradb",
        when: "Dan in uro dogovorimo skupaj",
        tasks: ["Stopnišče", "Steklene površine", "Vhodni prostor"],
        note: "Da je stopnišče vedno čisto in urejeno.",
      },
      home: {
        name: "Dom",
        lead: "Stanovanja in hiše",
        when: "Dan in uro dogovorimo skupaj",
        tasks: ["Sanitarije", "Prah", "Tla", "Kuhinjski elementi"],
        note: "Predalov, elementov in omar ne odpiramo.",
      },
      priceNote: "Cena je odvisna od površine in pogostosti. Povejte, kaj čistimo, in povemo vam ceno.",
      callLine: "Dogovorimo vaš teden",
      callLabel: "Pokličite",
    },
    general: {
      eyebrow: "Enkratno in generalno",
      title: { before: "Ko ne gre le za ", em: "redno čiščenje" },
      intro: "Poleg rednega čiščenja delamo tudi generalna. Povejte, kaj in kdaj, ostalo dogovorimo.",
      groups: [
        {
          name: "Po gradnji in obrti",
          lead: "Generalno čiščenje po gradbenih in obrtniških delih.",
          items: [
            { name: "Stanovanja in hiše", body: "" },
            { name: "Objekti", body: "" },
            { name: "Poslovni prostori", body: "" },
          ],
        },
        {
          name: "Steklo, žaluzije, tla",
          lead: "Površine, ki jih redno čiščenje ne zajame.",
          items: [
            { name: "Steklene površine", body: "" },
            { name: "Žaluzije", body: "" },
            { name: "Strojno čiščenje s premazi", body: "" },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Zakaj Kristina",
      title: { before: "Vaš prostor, ", em: "vaša pravila." },
      lead: "Čiščenje je temeljito, diskretno in hitro. Frekvenco in čas dogovorimo skupaj z vami.",
      pledgeTop: "Zasebnost",
      pledge: "Ne odpiramo vaših predalov, elementov in omar.",
      pledgeNote: "Za vaše dokumente in lastnino skrbimo z veliko odgovornostjo.",
      insteadLabel: "Namesto",
      rows: [
        {
          alt: "da čistite sami ali po vrsti med sodelavci",
          body: "Čiščenje dobi svoj termin, ki ga dogovorimo z vami. Vi delate, mi čistimo, ko vas ne motimo.",
        },
        {
          alt: "da iščete in vodite lastno čistilko",
          body: "Dogovorite le tisto, kar potrebujete: od 1× do 7× na teden, za pisarno, stopnišče ali dom.",
        },
        {
          alt: "neznane številke iz oglasa",
          body: "Družinski servis iz Maribora, od leta 2008, z naslovom Borštnikova ulica 59. Ime in številko imate vedno pri roki.",
        },
      ],
    },
    where: {
      eyebrow: "Kje smo",
      title: { before: "Doma v ", em: "Mariboru" },
      body: "Smo manjše družinsko podjetje iz Maribora, znano po osebnem pristopu in prilagodljivosti. Uporabljamo kakovostna čistila in pripomočke priznanih proizvajalcev.",
      areasLabel: "Čistimo v",
      areas: ["Mariboru", "bližji okolici Maribora"],
      facts: [
        { label: "Od leta", value: "2008" },
        { label: "Naslov", value: "Borštnikova ulica 59" },
        { label: "Ure", value: "Pon–sob, 9.00–19.00" },
        { label: "Podjetje", value: "Družinsko" },
      ],
    },
    cta: {
      eyebrow: "Dogovorimo se",
      title: { before: "Povejte nam, ", em: "kaj čistimo." },
      body: "Prostor, površina in pogostost: več ne potrebujemo. Ceno in termin dogovorimo po pogovoru.",
      phoneLabel: "Telefon",
      emailLabel: "E-pošta",
      addressLabel: "Naslov",
    },
    footer: { line: "Čistilni servis Kristina, Nataša Klajnšek s.p., Borštnikova ulica 59, 2000 Maribor" },
  },
);
