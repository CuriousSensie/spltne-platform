/**
 * The client-facing copy of the "next steps" block. It is the same on every preview (a fixed section of ours,
 * not part of the client's design), so it lives here and not in a site's editable `content.ts`.
 * Slovenian, formal "vi". Prices: 20 EUR reservation, credited to the final price of 249 EUR (20 + 229).
 */
export const RESERVATION_EUR = 20;
export const BALANCE_EUR = 229;
export const DELETE_WITHIN_DAYS = 3;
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
  label: "Zasebni predogled spletne strani",
  title: { before: "Vaša stran je pripravljena. ", em: "Kaj naprej?" },
  lead: "Če vam je všeč, jo skupaj dokončamo in predamo. Če ne, jo izbrišemo skupaj z vsemi vašimi podatki.",
  stepsLabel: "Če vam je všeč",
  sectionAria: "Naslednji koraki za vaš predogled",
  badgeAria: "Preostali čas predogleda",

  delete: {
    access: "Ni po vašem okusu?",
    body: (days: number | null) =>
      `${days === null ? "Vaše geslo je časovno omejeno." : `Vaše geslo velja ${daysPhrase(days)}.`} Po izteku bo spletna stran samodejno in trajno izbrisana. Vse fotografije, logotipi, besedila in drugi podatki bodo nepovratno odstranjeni. Vaših podatkov ne hranimo.`,
    hint: "Ne želite nadaljevati? Stran lahko izbrišete tudi takoj.",
    button: "Izbriši spletno stran",
    sent: "Zahtevo za izbris smo prejeli. Stran in vse vaše podatke bomo odstranili v nekaj dneh.",
    dialog: {
      title: "Izbris spletne strani",
      intro: `Stran bomo skupaj z vsemi vašimi podatki (fotografije, logotipi, besedila) trajno izbrisali v ${DELETE_WITHIN_DAYS} dneh. Do takrat jo hranimo samo zaradi varnosti, če bi se premislili.`,
      reasonLabel: "Zakaj stran ni po vašem okusu? (neobvezno)",
      reasonHint: "Vaše mnenje nam pomaga, da naslednjič naredimo bolje.",
      reasonPlaceholder: "Npr. barve, slog, besedila …",
      submit: "Pošlji zahtevo za izbris",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  reserve: {
    steps: [
      { title: `Rezervirajte predogled (${RESERVATION_EUR} €)`, text: "Znesek se všteje v končno ceno. Če se ne odločite za nadaljevanje, vam ga vrnemo." },
      { title: "Skupaj jo dokončamo", text: "Sporočite spremembe, dodatne želje, fotografije in logotip. Mi jih vnesemo, skupaj izpilimo videz." },
      { title: `Doplačate preostalih ${BALANCE_EUR} €`, text: "Ko ste zadovoljni, stran predamo in jo namestimo na vašo domeno." },
    ],
    button: `Rezerviraj predogled (${RESERVATION_EUR} €)`,
    sent: "Hvala! Rezervacijo smo prejeli. V 24 urah vam pišemo s povezavo za plačilo in nadaljnjimi koraki.",
    next: {
      title: "Spremembe, fotografije in logotip",
      text: "Vse, kar želite spremeniti ali dodati, nam pošljite prek obrazca na naši strani.",
      link: "Odpri obrazec",
    },
    dialog: {
      title: "Rezervacija predogleda",
      intro: `Po oddaji vam v 24 urah pošljemo povezavo za plačilo rezervacije (${RESERVATION_EUR} €). Ta znesek se všteje v končno ceno strani.`,
      nameLabel: "Ime in priimek",
      phoneLabel: "Telefon (neobvezno)",
      messageLabel: "Vaše želje (neobvezno)",
      messagePlaceholder: "Npr. spremembe besedil, barv, želene fotografije …",
      submit: "Pošlji rezervacijo",
      cancel: "Prekliči",
      pending: "Pošiljam …",
    },
  },

  common: {
    close: "Zapri",
    charsLeft: (n: number) => `Še ${n} znakov`,
    errors: {
      generic: "Zahteve ni bilo mogoče poslati. Poskusite znova ali nam pišite.",
      limited: "Poslali ste preveč zahtev. Poskusite znova čez nekaj časa.",
      name: "Vpišite ime.",
    },
    already: "Zahtevo smo že prejeli. Pišite nam, če želite kaj dodati.",
    contact: "Vprašanja? Pišite nam na",
    more: { text: "Več informacij o postopku, cenah in pogostih vprašanjih najdete na ", link: "spletne.com" },
  },
} as const;
