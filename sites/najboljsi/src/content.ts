import {
  brandSection, contactDetailsSection, defineContent, faqSection, footerSection, list, metaSection, section, text, title,
} from "@spletne/content";

/**
 * Every visible string on this site lives here, so the partner can edit it in the admin.
 * Copy is written in Slovenian for NČS's ideal customer: a business or homeowner in Gorenjska with a job that
 * needs equipment, height or floor know-how (solar plant, facade, industrial floor, handover, paving).
 * Sources: RESEARCH.md, POSITIONING.md, BRIEF.md. Service wording is from najboljsicistilniservis.si (company
 * claims, confirm); registry facts (13. 10. 2023, Zgornje Bitnje 246) are verified. Not used on purpose: "4 leta",
 * "200+ strank", "1000+ čiščenj letno", "najboljši" as a claim, certificates (none exist), prices, hours, e-mail.
 *
 * `hero`, `explorer`, `why` and `area` are local schemas (they carry the signature component's own fields).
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
      trust: list(
        "Proof strip",
        section("Proof", { value: text("Short value", { max: 20 }), label: text("Label", { max: 40 }) }),
        3,
      ),
      vanLabel: text("Van card: small line", { max: 40 }),
      vanList: list("Van card: lines printed on the van", text("Line", { max: 40 }), 6),
      photoAlt: text("Van photo alt text", { max: 200 }),
      photo2Alt: text("Second photo alt text", { max: 200 }),
    }),
    explorer: section("From roof to floor (signature section)", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      intro: text("Intro", { multiline: true, max: 260 }),
      tabsLabel: text("Stops: accessible label", { max: 40 }),
      figureAlt: text("Building cross-section: description", { multiline: true, max: 260 }),
      prev: text("Previous stop (accessible label)", { max: 40 }),
      next: text("Next stop (accessible label)", { max: 40 }),
      sliderLabel: text("Slider: accessible label", { max: 100 }),
      before: text("Slider: before", { max: 12 }),
      after: text("Slider: after", { max: 12 }),
      pairsLabel: text("Examples: accessible label", { max: 40 }),
      drawnTag: text("Tag on drawn illustrations", { max: 24 }),
      servicesLabel: text("Label above the service list", { max: 40 }),
      stops: list(
        "Stops",
        section("Stop", {
          name: text("Stop name", { max: 28 }),
          title: text("Panel heading", { max: 60 }),
          lead: text("One-line description", { max: 200 }),
          sceneAlt: text("Illustration alt text (only for stops without photos)", { max: 200 }),
          items: list("What we do", section("Item", { name: text("Item", { max: 50 }), body: text("Detail", { max: 150 }) }), 4),
          pairs: list(
            "Before / after examples (photos in this order)",
            section("Example", {
              caption: text("Caption", { max: 90 }),
              altBefore: text("Alt text: before", { max: 140 }),
              altAfter: text("Alt text: after", { max: 140 }),
            }),
            3,
          ),
        }),
        5,
      ),
    }),
    why: section("Why NČS", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      body: text("Text", { multiline: true, max: 300 }),
      items: list("Points", section("Point", { name: text("Title", { max: 40 }), body: text("Detail", { max: 200 }) }), 4),
      reviewsLabel: text("Reviews: label", { max: 50 }),
      reviewsNote: text("Reviews: note", { max: 120 }),
      reviews: list(
        "Reviews (verbatim, as published)",
        section("Review", { quote: text("Quote", { multiline: true, max: 200 }), who: text("Name as published", { max: 40 }), when: text("Date as published", { max: 30 }) }),
        5,
      ),
      workLabel: text("Work photos: label", { max: 50 }),
      work: list(
        "Work photos (in this order)",
        section("Photo", { caption: text("Caption", { max: 60 }), alt: text("Alt text", { max: 160 }) }),
        4,
      ),
    }),
    area: section("Where we work & about us", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      body: text("Text", { multiline: true, max: 420 }),
      facts: list("Facts", section("Fact", { label: text("Label", { max: 30 }), value: text("Value", { max: 60 }) }), 4),
      photoAlt: text("Photo alt text", { max: 200 }),
    }),
    faq: faqSection(),
    cta: section("Contact", {
      eyebrow: text("Small line above the heading", { max: 40 }),
      title: title("Heading"),
      body: text("Text", { multiline: true, max: 200 }),
      phoneLabel: text("Label above the phone", { max: 30 }),
      emailLabel: text("Label above the e-mail", { max: 30 }),
      addressLabel: text("Label above the address", { max: 30 }),
      tellLabel: text("Label above the list of what to tell us", { max: 40 }),
      tell: list("What to tell us", text("Item", { max: 30 }), 6),
    }),
    footer: footerSection(),
  }),
  {
    meta: {
      title: "NČS: čiščenje od strehe do tal, Zgornje Bitnje pri Kranju",
      description:
        "NČS, najboljši čistilni servis d.o.o. iz Zgornjih Bitenj pri Kranju: sončni paneli, fasade in okna na višini, industrijska tla, tlakovci in čiščenje po gradnji. Pokličite 040 898 798.",
    },
    brand: {
      name: "NČS",
      logoAlt: "NČS, najboljši čistilni servis",
      callLabel: "Pokličite",
      skip: "Preskoči na vsebino",
    },
    contact: {
      phoneDisplay: "040 898 798",
      phoneTel: "+38640898798",
      email: "",
      street: "Zgornje Bitnje 246",
      city: "4209 Žabnica",
      facebookLabel: "Facebook",
      facebookUrl: "https://www.facebook.com/p/Najbolj%C5%A1i-%C4%8Cistilni-Servis-61559304826904/",
    },
    hero: {
      eyebrow: "Čistilni servis, Zgornje Bitnje pri Kranju",
      title: { before: "Čistimo od ", em: "strehe do tal", after: "." },
      sub: "Sončni paneli, fasade in okna na višini, industrijska tla, tlakovci in prostori po gradnji. Povejte, kaj in kje, in dogovorimo se, kako bo delo opravljeno.",
      primaryCta: "Pokličite nas",
      trust: [
        { value: "od 2023", label: "v sodnem registru" },
        { value: "5 ocen", label: "5,0 od 5 na omisli.si" },
        { value: "7 primerov", label: "pred in po, na tej strani" },
      ],
      vanLabel: "Na našem kombiju piše",
      vanList: [
        "Visokotlačno čiščenje",
        "Talni premazi",
        "Čiščenje sončnih elektrarn",
        "Višinska čiščenja",
        "Čiščenje po gradbenih delih",
      ],
      photoAlt: "Beli kombi NČS z lestvami na strehi, parkiran na travnati vzpetini, v ozadju hribi in oblačno nebo",
      photo2Alt: "Oranžen enodiskovni stroj odstranjuje belo peno z betonskih tal",
    },
    explorer: {
      eyebrow: "Kje vse čistimo",
      title: { before: "Poglejte, kje vse ", em: "delamo" },
      intro:
        "Izberite postajo na preseku zgradbe. Pri tleh in tlakovcih lahko sami primerjate stanje pred in po: posnetki so z naših del.",
      tabsLabel: "Postaje od strehe do tal",
      figureAlt:
        "Risba preseka zgradbe: na strehi sončni paneli, na fasadi dvižna ploščad, spodaj pisarne in industrijska hala, pred stavbo tlakovci",
      prev: "Prejšnja postaja",
      next: "Naslednja postaja",
      sliderLabel: "Primerjava pred in po: povlecite ločnico ali uporabite puščici levo in desno",
      before: "Pred",
      after: "Po",
      pairsLabel: "Primeri pred in po",
      drawnTag: "Ilustracija",
      servicesLabel: "Kaj opravimo",
      stops: [
        {
          name: "Streha in paneli",
          title: "Sončni paneli na strehi",
          lead: "Umazanija zmanjša izkoristek panelov. Pregledamo jih in očistimo z blagimi metodami.",
          sceneAlt:
            "Risba strehe z vrstami sončnih panelov, nad njimi lebdi dron s stožcem pregleda, nekaj panelov se iskri",
          items: [
            { name: "Čiščenje sončnih panelov", body: "Z varnimi, neagresivnimi metodami; po potrebi tudi vizualni pregled stanja." },
            { name: "Večji sistemi", body: "Pri večjih sončnih elektrarnah opravimo pregled z dronom." },
          ],
          pairs: [],
        },
        {
          name: "Fasada in višina",
          title: "Fasade in stekla na višini",
          lead: "Dostop do nedostopnega: stene, okna in steklene površine, ki jih z lestvo ne dosežete.",
          sceneAlt:
            "Risba stene z okni, ob njej dvižna ploščad z delavcem, ki z drogom čisti stekla; zgornja polovica oken se sveti",
          items: [
            { name: "Čiščenje fasad", body: "Odstranjevanje alg, plesni in saj." },
            { name: "Okna in steklene površine", body: "Tudi na višini." },
            { name: "Delo na višini", body: "Z ustrezno varovalno opremo, za vsak objekt posebej." },
          ],
          pairs: [],
        },
        {
          name: "Notranji prostori",
          title: "Pisarne, vrtci, hoteli in prostori po gradnji",
          lead: "Redno čiščenje po vnaprej dogovorjenem planu in generalno čiščenje, ko je treba začeti znova.",
          sceneAlt: "",
          items: [
            { name: "Redno čiščenje", body: "Pisarne, šole in javni prostori, gostinski prostori in turistične nastanitve." },
            { name: "Generalno čiščenje", body: "Poslovni prostori, stanovanja in hiše; globinsko čiščenje tekstila, talnih oblog in oblazinjenega pohištva." },
            { name: "Po gradnji ali obnovi", body: "Gradbeni prah, ostanki materialov, lepila in barve; priprava na primopredajo." },
            { name: "Obnova tal", body: "Parket in druge talne obloge." },
          ],
          pairs: [
            {
              caption: "Hodnik vrtca: tla pred in po čiščenju",
              altBefore: "Hodnik vrtca z motnimi, razmazanimi tlemi",
              altAfter: "Isti hodnik vrtca s čistimi, svetlečimi tlemi",
            },
            {
              caption: "Hrastov parket v hodniku poslovne stavbe: obnova tal",
              altBefore: "Obrabljen hrastov parket v dolgem hodniku",
              altAfter: "Isti parket po obnovi, svetlejši in enakomernejši",
            },
          ],
        },
        {
          name: "Industrijska tla",
          title: "Proizvodne hale in skladišča",
          lead: "Čistimo tudi v omejenih časovnih oknih in med zaustavitvami proizvodnje.",
          sceneAlt: "",
          items: [
            { name: "Čiščenje industrijskih obratov", body: "Hale, skladišča, proizvodni prostori." },
            { name: "Obnova tal in talni premazi", body: "Odstranjevanje starih slojev, sanacija poškodb in nanos visoko odpornih zaščitnih premazov." },
            { name: "Strojno čiščenje", body: "Madeži olja in umazanija iz tal, tudi med delovnimi pulti in regali." },
          ],
          pairs: [
            {
              caption: "Proizvodna hala: dolg hodnik, tla pred in po",
              altBefore: "Dolg hodnik proizvodne hale z razdrapanimi, črtastimi tlemi",
              altAfter: "Isti hodnik hale s čistimi, sijočimi tlemi",
            },
            {
              caption: "Tla z rumenimi označbami pred in po čiščenju",
              altBefore: "Umazana industrijska tla z rumenimi talnimi označbami in madeži",
              altAfter: "Ista tla s čistimi rumenimi označbami",
            },
            {
              caption: "Tla pod delovnim pultom: madeži pred in po",
              altBefore: "Tla pod delovnim pultom, posuta s črnimi madeži",
              altAfter: "Ista tla pod pultom, čista in enotna",
            },
          ],
        },
        {
          name: "Dvorišče in tlakovci",
          title: "Tlakovci, dvorišča in zunanje površine",
          lead: "Mah, alge in oljni madeži izginejo. Tlak prilagodimo materialu, ne po občutku.",
          sceneAlt: "",
          items: [
            { name: "Tlakovci in dvorišča", body: "Visokotlačno čiščenje: mah, alge, oljni madeži." },
            { name: "Visokotlačno čiščenje", body: "Tlak prilagodimo vrsti materiala." },
            { name: "Po gradnji, zunaj", body: "Čiščenje zunanjih površin po gradbenih delih." },
          ],
          pairs: [
            {
              caption: "Tlakovci okoli gredice, pred in po čiščenju",
              altBefore: "Zamazani tlakovci okoli okrogle gredice z drevesom",
              altAfter: "Isti tlakovci okoli gredice, čisti in svetli",
            },
            {
              caption: "Betonski tlakovci: pred in po čiščenju",
              altBefore: "Temni, madežasti betonski tlakovci",
              altAfter: "Isti tlakovci, čisti in z živo barvo",
            },
          ],
        },
      ],
    },
    why: {
      eyebrow: "Zakaj NČS",
      title: { before: "Delo, ki ga lahko ", em: "preverite" },
      body: "Ne prosimo vas, da nam verjamete na besedo. Pokažemo vam posnetke z naših del, ocene strank in podatke iz registra.",
      items: [
        {
          name: "Zahtevno delo je naša ponudba",
          body: "Višinska čiščenja, sončne elektrarne, visokotlačno čiščenje, talni premazi in čiščenje po gradnji so na seznamu naših storitev, ne dodatek k čiščenju pisarn.",
        },
        {
          name: "Pritisk po površini",
          body: "Tlak in metodo prilagodimo materialu. Paneli, fasade in tlakovci niso ista površina.",
        },
        {
          name: "Dogovor, preden začnemo",
          body: "Povejte vrsto objekta, storitev, površino, kraj in rok. Redna čiščenja potekajo po vnaprej dogovorjenem planu.",
        },
        {
          name: "En klic za vse",
          body: "Streha, fasada, tla in tlakovci: vse dogovorite z istim podjetjem, od strehe do tal.",
        },
      ],
      reviewsLabel: "Ocene strank na omisli.si",
      reviewsNote: "Vseh pet ocen, dobesedno, kot so objavljene (5,0 od 5).",
      reviews: [
        {
          quote: "Odlično opravljeno čiščenje sončnih kolektorjev. Očiščena so bila tudi stekla, ki so se zmočila pri čiščenju.",
          who: "Gregor M.",
          when: "15. 4. 2025",
        },
        { quote: "Hitro, kakovostno, cena ustrezna", who: "Janja J.", when: "29. 3. 2024" },
        { quote: "Hitro odzivni.", who: "Maja P.", when: "29. 6. 2025" },
        { quote: "Zelo dobro opravljena storitev.", who: "Karmen L.", when: "12. 7. 2025" },
        { quote: "Priporočam!", who: "Eva K.", when: "4. 8. 2025" },
      ],
      workLabel: "Pri delu",
      work: [
        {
          caption: "Strojno čiščenje tal",
          alt: "Oranžen stroj vleče belo peno s sivih tal, pogled od zgoraj",
        },
        {
          caption: "Odstranjevanje starega premaza",
          alt: "Roka v modri rokavici z lopatico odstranjuje star sloj s tal",
        },
        {
          caption: "Nanos talnega premaza",
          alt: "Delavec z ravno krpo nanaša premaz na tla v hodniku z umetninami",
        },
        {
          caption: "Tla v skladišču",
          alt: "Oranžen stroj čisti zamazana tla med skladiščnimi regali",
        },
      ],
    },
    area: {
      eyebrow: "Kje delamo",
      title: { before: "Doma pri Kranju, ", em: "na delu po Sloveniji" },
      body: "Naš sedež je v Zgornjih Bitnjah pri Kranju, delamo po vsej Sloveniji. Podjetje je začelo pet prijateljev, danes z nami delajo tudi družinski člani. Smo mlada ekipa z večletnimi izkušnjami v različnih vrstah čiščenja.",
      facts: [
        { label: "Sedež", value: "Zgornje Bitnje 246, 4209 Žabnica" },
        { label: "V sodnem registru", value: "od 13. 10. 2023" },
        { label: "Dejavnost", value: "Splošno čiščenje stavb" },
        { label: "Območje dela", value: "Slovenija" },
      ],
      photoAlt: "Delavec s strojem za čiščenje tal v svetli igralnici vrtca, skozi okna se vidijo drevesa in griči",
    },
    faq: {
      eyebrow: "Vprašanja",
      title: { before: "Kaj ", em: "povedati", after: " ob klicu in drugo" },
      items: [
        {
          q: "Kaj naj povem, ko pokličem?",
          a: "Vrsto objekta (poslovni, zasebni ali industrijski), vrsto storitve, okvirno površino v kvadratnih metrih, kraj in želeni termin ali nujnost. S temi podatki vemo, za kaj gre.",
        },
        {
          q: "Ali sončne panele čistite z visokim tlakom?",
          a: "Sončne panele čistimo z varnimi, neagresivnimi metodami. Visokotlačno čiščenje uporabljamo tam, kjer ga material prenese, na primer pri tlakovcih in dvoriščih, tlak pa prilagodimo površini.",
        },
        {
          q: "Ali delate tudi ob zaustavitvah proizvodnje?",
          a: "Da, delo izvajamo tudi v omejenih časovnih oknih in med zaustavitvami. Povejte, kdaj se obrat ustavi, in se prilagodimo.",
        },
        {
          q: "Kaj zajema generalno čiščenje?",
          a: "Poslovne prostore, stanovanja in hiše, skladišča in industrijske prostore, gostinske prostore in turistične nastanitve ter prostore po gradnji. Zajema tudi obnovo tal in globinsko čiščenje tekstila in talnih oblog.",
        },
      ],
    },
    cta: {
      eyebrow: "Kontakt",
      title: { before: "Povejte, kaj in ", em: "kje", after: "." },
      body: "Pokličite in povejte, kaj čistiti. Dogovorimo se, kako bo delo opravljeno.",
      phoneLabel: "Pokličite",
      emailLabel: "Pišite",
      addressLabel: "Sedež",
      tellLabel: "Ob klicu povejte",
      tell: ["Vrsta objekta", "Storitev", "Površina", "Kraj", "Rok"],
    },
    footer: { line: "NČS, najboljši čistilni servis d.o.o." },
  },
);
