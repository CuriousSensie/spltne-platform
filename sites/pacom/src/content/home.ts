import { list, section, text, title } from "@spletne/content";

/** Editable text for the sections of the single page, from hero to closing band. */
export const homeShape = {
  hero: section("Hero", {
    eyebrow: text("Eyebrow", { max: 50 }),
    title: title("Main heading"),
    sub: text("Subtitle", { multiline: true, max: 280 }),
    cta: text("Primary button", { max: 30 }),
    ctaCall: text("Phone button", { max: 40 }),
    photoAlt: text("Photo alt text", { max: 140 }),
    sheet: section("Work order card", {
      title: text("Title", { max: 30 }),
      rows: list("Lines", section("Line", { name: text("Text", { max: 40 }) }), 3),
      sign: text("Signature label", { max: 30 }),
      stamp: text("Stamp", { max: 40 }),
    }),
    seal: text("Seal text (runs around the circle)", { max: 70 }),
    sealAlt: text("Seal alt text", { max: 90 }),
  }),
  proof: section("Proof strip", {
    items: list(
      "Facts",
      section("Fact", { value: text("Value", { max: 14 }), label: text("Label", { max: 64 }) }),
      4,
    ),
    note: text("Footnote", { max: 140 }),
  }),
  services: section("Services", {
    eyebrow: text("Eyebrow", { max: 30 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true, max: 220 }),
    cta: text("Row link", { max: 30 }),
    items: list(
      "Services",
      section("Service", {
        name: text("Name", { max: 60 }),
        meta: text("Chip", { max: 48 }),
        body: text("Description", { multiline: true, max: 280 }),
        photoAlt: text("Photo alt text", { max: 140 }),
      }),
      6,
    ),
  }),
  method: section("Method", {
    eyebrow: text("Eyebrow", { max: 30 }),
    title: title("Heading"),
    intro: text("Intro", { multiline: true, max: 240 }),
    steps: list(
      "Steps",
      section("Step", { name: text("Name", { max: 48 }), body: text("Description", { multiline: true, max: 240 }) }),
      6,
    ),
    pay: section("Pay callout", {
      title: text("Title", { max: 30 }),
      body: text("Text", { multiline: true, max: 180 }),
    }),
  }),
  trust: section("References and testimonials", {
    eyebrow: text("Eyebrow", { max: 30 }),
    title: title("Heading"),
    intro: text("Intro", { max: 140 }),
    logosLabel: text("Logo list aria-label", { max: 60 }),
    logos: list("Client logos (alt text, same order as the images)", section("Logo", { name: text("Name", { max: 60 }) }), 7),
    quotes: list(
      "Testimonials (first one is featured)",
      section("Testimonial", {
        text: text("Quote", { multiline: true, max: 560 }),
        author: text("Author", { max: 90 }),
      }),
      6,
    ),
    member: text("Memberships line", { max: 140 }),
  }),
  team: section("Team", {
    eyebrow: text("Eyebrow", { max: 30 }),
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 300 }),
    photoAlt: text("Photo alt text", { max: 140 }),
    caption: text("Photo caption", { max: 60 }),
    voicesTitle: text("Employee voices title", { max: 60 }),
    voices: list(
      "Employee voices",
      section("Voice", { text: text("Quote", { multiline: true, max: 380 }), author: text("Author", { max: 70 }) }),
      4,
    ),
  }),
  faq: section("FAQ", {
    eyebrow: text("Eyebrow", { max: 30 }),
    title: text("Heading", { max: 80 }),
    intro: text("Intro", { multiline: true, max: 140 }),
    items: list(
      "Questions",
      section("Question", { q: text("Question", { max: 100 }), a: text("Answer", { multiline: true, max: 360 }) }),
      10,
    ),
  }),
  cta: section("Closing band", {
    title: title("Heading"),
    body: text("Text", { multiline: true, max: 180 }),
    primary: text("Primary button", { max: 30 }),
    secondary: text("Phone button", { max: 40 }),
  }),
};

export const homeDefaults = {
  hero: {
    eyebrow: "Čistilni servis, Novo mesto",
    title: { before: "Kar se dogovorimo, ", em: "to velja", after: "." },
    sub: "Redno in generalno čiščenje poslovnih prostorov, stopnišč, stanovanj in novogradenj na Dolenjskem in v Posavju. Delo opravimo po dogovoru, plačate pa le tisto, kar je bilo dejansko opravljeno.",
    cta: "Želim ponudbo",
    ctaCall: "Pokličite 051 421 837",
    photoAlt: "Sodelavka Pacoma s strojem za pranje tal na hodniku ob stopnišču",
    sheet: {
      title: "Delovni nalog",
      rows: [{ name: "Ogled na terenu" }, { name: "Izvedba del" }, { name: "Pregled prostorov" }],
      sign: "Podpis naročnika",
      stamp: "Opravljeno po dogovoru",
    },
    seal: "Pacom · Novo mesto · od leta 1990 · ",
    sealAlt: "Pečat: Pacom, Novo mesto, od leta 1990",
  },
  proof: {
    items: [
      { value: "Od 1990", label: "čistilni servis v Novem mestu" },
      { value: "850+", label: "naročnikov, podjetij in družin" },
      { value: "22", label: "sodelavk in sodelavcev v ekipi" },
      { value: "15 dni", label: "rok plačila po podpisanem delovnem nalogu" },
    ],
    note: "Številke so povzete po navedbah podjetja in javnih poslovnih registrih.",
  },
  services: {
    eyebrow: "Storitve",
    title: { before: "Od stopnišča do novogradnje" },
    intro:
      "Obseg in pogostost čiščenja vedno prilagodimo vašim potrebam. Pri nas ni pavšala: plačate dejansko opravljeno delo.",
    cta: "Želim ponudbo",
    items: [
      {
        name: "Čiščenje poslovnih prostorov",
        meta: "Redno ali po dogovoru",
        body: "Zanesljivo, prilagodljivo in zaupno čiščenje pisarn, trgovin, skladišč in storitvenih dejavnosti. Čas čiščenja prilagodimo vam, zagotavljamo diskretnost.",
        photoAlt: "Sodelavka Pacoma z drogom čisti žaluzije na poslovni stavbi",
      },
      {
        name: "Čiščenje stopnišč",
        meta: "Večinoma enkrat tedensko",
        body: "Stopnišča večstanovanjskih stavb, poslovnih objektov in parkirišč. Teraco, vinas plošče ali keramiko vzdržujemo glede na vrsto tal.",
        photoAlt: "Sodelavka Pacoma pri omari s čistili na hodniku večstanovanjske stavbe",
      },
      {
        name: "Redno čiščenje",
        meta: "Dnevno, večkrat tedensko, mesečno",
        body: "Obseg in pogostost prilagodimo vašim potrebam: dnevno, večkrat tedensko ali mesečno. Sodelavke in sodelavci se prilagodijo vašemu urniku.",
        photoAlt: "Sodelavka v uniformi Pacom z drogom za čiščenje, posnetek od ramen navzdol",
      },
      {
        name: "Generalno čiščenje",
        meta: "Enkratno, po dogovoru",
        body: "Enkratno čiščenje od vrha navzdol, tudi po beljenju, prenovi kopalnice ali poslovnih prostorov. Zajema ometanje pajčevine, pohištvo in delovne površine, vrata, stikala in vtičnice, stensko keramiko, sanitarije in tla.",
        photoAlt: "Čistilna naprava za globinsko čiščenje na sedežni garnituri",
      },
      {
        name: "Čiščenje stanovanj",
        meta: "Redno, po dogovoru",
        body: "Redno čiščenje na domu po dogovoru. Pri vas praviloma čisti vedno ista sodelavka, opravljeno delo pa vpiše v vpisni list.",
        photoAlt: "Roke v predpasniku s tiskom Pacom pri delu na domu",
      },
      {
        name: "Čiščenje novogradenj",
        meta: "Po koncu gradbenih del",
        body: "Po koncu gradbenih del in adaptacij, od tal do stropa, od stopnišča do pohištva. Za podjetja in zasebnike, ki se želijo vseliti brez stresa.",
        photoAlt: "Roka z brisalcem na zasteklitvi po zaključenih delih",
      },
    ],
  },
  method: {
    eyebrow: "Način dela",
    title: { before: "Dogovor, delo, ", em: "podpis", after: "." },
    intro:
      "Na koncu dela sodelavka v delovni nalog vpiše, kaj je bilo narejeno in koliko časa je trajalo. Vi prostore pregledate in podpišete. Šele nato izstavimo račun.",
    steps: [
      {
        name: "Pogovor in svetovanje",
        body: "Povejte nam, kaj potrebujete. Svetujemo, kako prostore očistiti najbolj ekonomično in tako, da bodo površine dolgo zdržale.",
      },
      {
        name: "Ogled na terenu",
        body: "Pridemo na ogled in se dogovorimo za obseg dela in termin. Ključe nam lahko predate ali pa počakate sodelavke in jim odklenete.",
      },
      {
        name: "Načrtovanje dela",
        body: "Pripravimo ponudbo in razpored. Čas čiščenja vedno prilagodimo vam, tudi izven delovnega časa.",
      },
      {
        name: "Izvedba del",
        body: "Delo opravijo preverjene sodelavke, zaposlene za nedoločen čas. Novo sodelavko najprej uvede izkušena kolegica.",
      },
      {
        name: "Pregled in podpis",
        body: "Pred koncem dela vas pokličemo, da prostore pregledate. Delo vpišemo v delovni nalog, vi ga podpišete, mi pa izstavimo račun z rokom plačila 15 dni.",
      },
    ],
    pay: {
      title: "Brez pavšala",
      body: "Plačate čas in delo, ki ju je sodelavka vpisala v delovni nalog in ki ste ju vi podpisali.",
    },
  },
  trust: {
    eyebrow: "Reference",
    title: { before: "Nekateri naročniki so z nami že več kot ", em: "20 let" },
    intro: "Predstavljamo nekaj naročnikov, ki nam zaupajo že vrsto let.",
    logosLabel: "Naročniki podjetja Pacom",
    logos: [
      { name: "Acer Novo mesto" },
      { name: "DS Smith" },
      { name: "LON" },
      { name: "Malkom" },
      { name: "Diagnostični center Bled" },
      { name: "Škerlj, odvetniška pisarna" },
      { name: "Zarja Novo mesto" },
    ],
    quotes: [
      {
        text: "S podjetjem Pacom sodelujemo že od vsega začetka našega delovanja – skoraj 30 let. V vsem tem času so se vedno izkazali kot zaupanja vredni, strokovni in kvalitetni partnerji. Vemo, da se lahko vedno zanesemo na njih, saj so se znali tudi v izjemnih situacijah prilagoditi našim potrebam s fleksibilnostjo in prijaznostjo. Lahko rečem, da so zaradi njih naši prostori prijetno delovno okolje za vse zaposlene.",
        author: "Suzana S., Acer Novo mesto d.o.o.",
      },
      {
        text: "Pacom že 7 let skrbi za čistočo naših poslovnih prostorov, ki jo opazijo tudi naši tuji partnerji. Vedno omenjajo kako čisto je pri nas. Visok nivo strokovnosti in zaupanja sta pa še pika na i.",
        author: "Simon P., laboratorijska oprema",
      },
      {
        text: "Zelo prijazen odnos. Všeč mi je, da vam lahko popolnoma zaupam, da se držite dogovorov in da je vse tako čisto. Sem prefekcionist in res še nikoli nisem bila tako zadovoljna s čistilnimi storitvami na domu.",
        author: "Martina S., Trebnje",
      },
    ],
    member: "Članica Območne obrtno-podjetniške zbornice Novo mesto in BNI Situla.",
  },
  team: {
    eyebrow: "Ekipa",
    title: { before: "Ljudje, ki jim lahko ", em: "zaupate ključe" },
    body: "Sodelavke in sodelavci so zaposleni za nedoločen čas. Pred samostojnim delom na terenu delajo skupaj z izkušeno kolegico, redno pa se tudi izobražujejo, saj na trg prihajajo novi materiali in okolju prijaznejša čistila.",
    photoAlt: "Roka v modri rokavici in v predpasniku Pacom briše steklo z brisalcem",
    caption: "Ekipa Pacom",
    voicesTitle: "Sodelavke o delu v podjetju",
    voices: [
      {
        text: "V podjetju Pacom sem zaposlena od leta 1995. Prva dva leta sem delala preko študentskega dela, od leta 1997 pa sem redno zaposlena. Glede na to, da sem začela kot delavka – čistilka na terenu in sem sedaj zaposlena kot organizatorka dela, lahko rečem, da poznam vse stopnje dela v podjetju.",
        author: "Sabina Pavlin, organizatorka dela",
      },
      {
        text: "V podjetju sem zaposlena že od leta 2005. V podjetju dobivam nova znanja, zadovoljna sem, ker je delo organizirano in kolektiv je med seboj povezan.",
        author: "Anka, v podjetju od leta 2005",
      },
    ],
  },
  faq: {
    eyebrow: "Vprašanja",
    title: "Pogosta vprašanja",
    intro: "Če odgovora ne najdete, nas pokličite ali nam pišite.",
    items: [
      {
        q: "Ali moram biti med čiščenjem prisoten?",
        a: "Ne. Na ogledu se dogovorimo za obseg dela in termin. Ključe nam lahko predate ali pa počakate sodelavke in jim odklenete prostore. Pred koncem dela vas pokličemo, da prostore pregledate in jih zaklenete.",
      },
      {
        q: "Ali pri meni doma čisti vedno ista oseba?",
        a: "Da, trudimo se, da prostore vedno čisti ista oseba. Vaš dom pa pozna vsaj tri sodelavke, zato čiščenje poteka tudi ob dopustu ali bolniški odsotnosti.",
      },
      {
        q: "Ali plačam pavšal?",
        a: "Ne. Vedno plačate dejansko opravljeno delo. Sodelavka v delovni nalog vpiše opis opravljenega dela in porabljen čas, vi ga pregledate in podpišete.",
      },
      {
        q: "Kakšni so plačilni pogoji?",
        a: "Na podlagi podpisanega delovnega naloga izstavimo račun z rokom plačila 15 dni.",
      },
      {
        q: "Ali lahko čistite izven delovnega časa?",
        a: "Čas čiščenja vedno prilagodimo naročniku. Povejte nam, kdaj so vaši prostori prazni, in se dogovorimo za termin.",
      },
      {
        q: "Kako so sodelavke preverjene?",
        a: "Sodelavke so v podjetju zaposlene za nedoločen čas. Preden začnejo samostojno delati na terenu, delajo skupaj z izkušeno kolegico, ki preveri, ali upoštevajo navodila za kakovostno opravljeno storitev.",
      },
      {
        q: "Kako pogosto je treba čistiti tekstilne talne obloge?",
        a: "Odvisno od obremenitve. V pisarni z veliko prehodnosti jih čistimo enkrat letno, doma običajno zadošča enkrat na dve do tri leta.",
      },
    ],
  },
  cta: {
    title: { before: "Vaši prostori, ", em: "naša skrb", after: "." },
    body: "Pokličite ali pošljite povpraševanje. Odgovorimo v najkrajšem možnem času.",
    primary: "Želim ponudbo",
    secondary: "Pokličite 051 421 837",
  },
};
