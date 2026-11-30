import { MAX_FILES, MAX_TOTAL_MB } from "./files";

/**
 * ALL client-facing text of the "next steps" block lives in this file. It is the same on every preview (a fixed section
 * of ours, not part of the client's design), so it lives here and not in a site's editable `content.ts`.
 * Slovenian, formal "vi". To change a text, change the string below; keep the `${...}` parts (amounts, limits) as they
 * are, so the numbers stay the same everywhere they appear.
 *
 * Offer: 59 EUR to finish the design now, 200 EUR before installation = 259 EUR in total.
 */
export const FIRST_PAYMENT_EUR = 59;
export const FINAL_PAYMENT_EUR = 200;
/** Added to the second payment when the client does not let us show their site as a reference (order confirmation on spletne.com). */
export const REFERENCE_SURCHARGE_EUR = 25;
/** After the client presses Delete, access ends at once and everything is removed (by hand) within this many hours. */
export const DELETE_WITHIN_HOURS = 24;
export const STUDIO_EMAIL = "info@spletne.com";
export const STUDIO_SITE = "https://spletne.com";

/** Short badge text: "še 1 dan", "še 2 dni", "še 6 dni" (after "še" the noun is "dan" for 1 and "dni" otherwise). */
export function daysBadge(days: number): string {
  if (days <= 0) return "danes poteče";
  if (days === 1) return "še 1 dan";
  if (days === 2) return "še 2 dni";
  return `še ${days} dni`;
}

/** Inside the sentence "Vaše geslo velja …". */
export function daysPhrase(days: number): string {
  if (days <= 0) return "samo še danes";
  if (days === 1) return "še 1 dan";
  return `še ${days} dni`;
}

export const copy = {
  label: "Kako naprej?",
  title: { before: "Vaša stran je pripravljena" },
  lead: "Pri pripravi predloge smo izhajali iz vaše obstoječe spletne strani. Predogled je dostopen samo vam prek osebnega gesla in vas k ničemur ne zavezuje. Če vam je všeč, jo skupaj dokončamo. Če ne, jo izbrišemo.",
  stepsLabel: "Če vam je všeč",
  sectionAria: "Naslednji koraki za vaš predogled",
  badgeAria: "Preostali čas predogleda",

  delete: {
    access: "Če smo zgrešili",
    body: (days: number | null) =>
      `${days === null ? "Vaše geslo je časovno omejeno." : `Vaše geslo velja ${daysPhrase(days)}.`} Po izteku bo spletna stran samodejno in trajno izbrisana. Vse fotografije, logotipi, besedila in drugi podatki bodo nepovratno odstranjeni. Vaših podatkov ne hranimo.`,
    hint: "Ne želite nadaljevati? Stran lahko izbrišete tudi takoj preko gumba na desni strani.",
    button: "Izbriši spletno stran",
    sent: `Prejeli smo vašo zahtevo za izbris. Stran in vaše podatke bomo trajno odstranili v roku ${DELETE_WITHIN_HOURS} ur. Hvala.`,
    dialog: {
      title: "Izbris spletne strani",
      intro: `Stran in vaše podatke bomo trajno odstranili v roku ${DELETE_WITHIN_HOURS} ur. Dotlej si lahko še premislite in vašo stran še obnovimo, kasneje to ne bo več mogoče.`,
      submit: "Pošlji zahtevo za izbris",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  reserve: {
    steps: [
      { title: `Dokončno oblikovanje spletne strani - ${FIRST_PAYMENT_EUR} €`, text: "Skupaj dokončamo dizajn. Sporočite spremembe, dodajte slike, besedila, predloge. Posodobljen predogled vam pošljemo v dveh dneh." },
      {
        title: `Izdelava spletne strani in predaja - ${FINAL_PAYMENT_EUR} €`,
        text: "Spletno stran dokončamo, objavimo in povežemo z vašo domeno.",
        // Shown under step 2's text, as part of that step.
        included: { title: "Vključeno:", text: "Do 6 vsebinskih sklopov, prilagoditev vsem napravam, kontaktni obrazec ali gumb za klic, povezave do družbenih omrežij, osnovni SEO, namestitev na domeno. Domena in gostovanje nista vključena." },
      },
    ],
    button: `Dokončajmo oblikovanje`,
    // Shown once both steps are done. Draft (was "…povezavo za naročilo"): check the wording.
    sent: `Hvala. Vaše naročilo in vsebine smo prejeli. Pregledali jih bomo in vam tekom dneva poslali povezavo za plačilo (${FIRST_PAYMENT_EUR} €) ter vas obvestili o nadaljnjih korakih.`,
    /** Step 1 sent, step 2 not yet (e.g. the dialog was closed in between). Draft: check the wording. */
    waiting: "Vaše vsebine smo prejeli. Za oddajo naročila ga še potrdite.",
    next: {
      title: "Spremembe, fotografije, besedila",
      text: "Vse, kar želite spremeniti ali dodati, nam pošljite prek obrazca na naši spletni strani.",
      link: "Odpri obrazec",
    },
    dialog: {
      title: "Oblikovanje strani",
      // Draft (was "…poslali povezavo za naročilo"): check the wording.
      intro: "Pošljite nam svoje želje, logotip in fotografije. V naslednjem koraku potrdite naročilo.",
      step: "Korak 1 od 2",
      nameLabel: "Ime in priimek",
      emailLabel: "E-naslov",
      phoneLabel: "Telefon (neobvezno)",
      messageLabel: "Vaše želje (neobvezno)",
      messagePlaceholder: "Npr. spremembe besedil, barv, želene fotografije …",
      filesLabel: "Priponke (neobvezno)",
      filesPick: "izberite",
      filesHint: { before: "Povlecite datoteke sem ali ", after: `. Logotip, fotografije, besedila. Do ${MAX_FILES} datotek, skupaj ${MAX_TOTAL_MB} MB; fotografije pred pošiljanjem samodejno pomanjšamo.` },
      filesLarger: `Večje datoteke nam lahko pošljete na ${STUDIO_EMAIL}.`,
      filesRemove: (name: string) => `Odstrani ${name}`,
      filesPreparing: "Pripravljam priponke …",
      submit: "Pošlji in nadaljuj",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  /**
   * Step 2 of the order, in the same dialog right after step 1: "Potrditev naročila". The texts are the partner's (h-19,
   * "Texts for Claude"), word for word, except the ones marked as drafts (there is no redirect to Stripe any more: we
   * email the payment link).
   */
  confirm: {
    step: "Korak 2 od 2",
    title: "Potrditev naročila",
    intro: "Pred potrditvijo preverite podatke in se seznanite s pogoji ponudbe.",
    price: {
      heading: "Cena spletne strani",
      total: `${FIRST_PAYMENT_EUR + FINAL_PAYMENT_EUR} €`,
      rows: [
        { label: "Zdaj – dokončanje oblikovanja", value: `${FIRST_PAYMENT_EUR} €` },
        { label: "Pred namestitvijo – izdelava in objava", value: `${FINAL_PAYMENT_EUR} €` },
      ],
      note: "Skupna cena vključuje oblikovanje, izdelavo in namestitev spletne strani na vašo domeno.",
    },
    client: {
      heading: "Podatki naročnika",
      companyLabel: "Naziv podjetja",
      companyPlaceholder: "Podjetje d.o.o.",
      emailLabel: "E-naslov",
      emailPlaceholder: "info@podjetje.si",
    },
    reference: {
      heading: "Dovoljenje za uporabo reference",
      label: "Dovoljujem, da spletno stran uporabite kot referenco svojega dela in njen posnetek predstavite na svoji spletni strani.",
      note: `Če dovoljenja ne podate, se cena drugega dela plačila poveča za ${REFERENCE_SURCHARGE_EUR} €.`,
    },
    terms: {
      heading: "Pogoji te ponudbe",
      items: [
        "Predogled spletne strani je brezplačen in ne predstavlja naročila.",
        `Strošek dokončanja oblikovanja znaša ${FIRST_PAYMENT_EUR} €. Preostalih ${FINAL_PAYMENT_EUR} € za izdelavo in namestitev spletne strani plačate pred njeno objavo.`,
        "Morebitne dodatne funkcionalnosti in večje spremembe se dogovorijo posebej.",
        "Plačilo se nanaša na dogovorjene faze izvedbe projekta. V primeru neizvedbe dogovorjene storitve se uporabljajo veljavne zakonske pravice naročnika.",
        "V veljavi ostajajo tudi splošni pogoji poslovanja spletne.com.",
      ],
    },
    accept: {
      before: "Storitev naročam za svojo registrirano dejavnost ter potrjujem, da sem se seznanil s pogoji te ponudbe in ",
      link: "splošnimi pogoji poslovanja",
      href: `${STUDIO_SITE}/splosni-pogoji`,
      after: ".",
    },
    privacy: { before: "Seznanite se tudi s ", link: "politiko zasebnosti", href: `${STUDIO_SITE}/politika-zasebnosti`, after: "." },
    // Drafts (the partner's texts sent the client on to Stripe): check the wording.
    submit: "Potrdi naročilo",
    pending: "Potrjujem …",
    note: `Povezavo za plačilo (${FIRST_PAYMENT_EUR} €) vam pošljemo po e-pošti.`,
    errors: { company: "Vpišite naziv podjetja." },
  },

  common: {
    close: "Zapri",
    charsLeft: (n: number) => `Še ${n} znakov`,
    errors: {
      generic: "Zahteve ni bilo mogoče poslati. Poskusite znova ali nam pišite po e-pošti.",
      limited: "Poslali ste preveč zahtev. Poskusite znova kasneje.",
      name: "Vpišite ime.",
      email: "Vpišite veljaven e-naslov.",
      filesCount: `Pošljete lahko največ ${MAX_FILES} datotek.`,
      filesTotal: `Priponke skupaj ne smejo presegati ${MAX_TOTAL_MB} MB.`,
      filesType: "Dovoljene so slike (PNG, JPG, WebP, GIF, SVG), PDF in Word.",
    },
    already: "Zahtevo smo že prejeli. Pišite nam, če želite kaj dodati.",
    contact: "Vprašanja? Pišite nam na",
    more: { text: "Več informacij o postopku, cenah in pogostih vprašanjih najdete na ", link: "spletne.com" },
  },
} as const;
