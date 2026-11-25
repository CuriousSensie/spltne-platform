import type { z } from "zod";
import { list, section, text, title } from "@spletne/content";

const articleSection = section("Section", {
  heading: text("Heading"),
  paragraphs: list("Paragraphs", text("Paragraph", { multiline: true }), 6),
  bullets: list("Bullet list (optional)", text("Item"), 14),
});

/** Order matters: article N is ARTICLES[N] (slug) in src/lib/site.ts. */
export const blogShape = {
  blog: section("Blog", {
    metaTitle: text("Index meta title", { max: 70 }),
    metaDescription: text("Index meta description", { multiline: true, max: 200 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Index heading"),
    lead: text("Index lead", { multiline: true }),
    readTime: text("Reading time suffix", { max: 30 }),
    read: text("Link: read article", { max: 40 }),
    toc: text("Table of contents label", { max: 40 }),
    related: text("Related heading", { max: 60 }),
    back: text("Back to blog", { max: 40 }),
    ctaTitle: text("Article CTA heading"),
    ctaBody: text("Article CTA body", { multiline: true }),
    cta: text("Article CTA button", { max: 60 }),
    articles: list(
      "Articles",
      section("Article", {
        title: text("Title"),
        category: text("Category", { max: 40 }),
        excerpt: text("Excerpt", { multiline: true }),
        metaTitle: text("Meta title", { max: 70 }),
        metaDescription: text("Meta description", { multiline: true, max: 200 }),
        intro: text("Intro", { multiline: true }),
        sections: list("Sections", articleSection, 10),
        closing: text("Closing paragraph", { multiline: true }),
        photoAlt: text("Photo alt"),
      }),
      12,
    ),
  }),
};

type Defaults = z.input<z.ZodObject<typeof blogShape>>;

export const blogDefaults: Defaults = {
  blog: {
    metaTitle: "Blog o čiščenju in urejenem prostoru | V-SERVIS d.o.o.",
    metaDescription:
      "Praktični nasveti, triki in dobre prakse za čiščenje, ureditev prostora in urejeno okolico.",
    eyebrow: "Blog",
    title: { before: "Nasveti za prostor, ", em: "ki ostane čist." },
    lead: "Praktični nasveti, triki in dobre prakse za čiščenje, organizacijo prostora in urejeno okolico.",
    readTime: "min branja",
    read: "Preberi članek",
    toc: "Kazalo",
    related: "Več iz bloga",
    back: "Vsi članki",
    ctaTitle: "Raje prepustite delo nam?",
    ctaBody: "Opišite prostor in želje. Brezplačno ponudbo pripravimo v 24 urah.",
    cta: "Brezplačna ponudba",
    articles: [
      {
        title: "Kako se pripraviti na čiščenje po prenovi",
        category: "Po prenovi",
        excerpt: "Nekaj korakov, ki jih lahko naredite pred čiščenjem, da gre delo hitreje in je rezultat boljši.",
        metaTitle: "Priprava na čiščenje po prenovi | V-SERVIS blog",
        metaDescription:
          "Kaj narediti pred čiščenjem po prenovi: odstranjevanje večjih ostankov, prezračevanje, zaščita in informacije za izvajalca.",
        intro:
          "Po prenovi ostane več prahu, kot si večina ljudi predstavlja. Fin gradbeni prah se usede na police, v kote, na okvirje in na vse, kar je bilo v prostoru. Nekaj priprave pred čiščenjem prihrani čas in prepreči, da bi se prah vrnil.",
        sections: [
          {
            heading: "Najprej odstranite večje ostanke",
            paragraphs: [
              "Čiščenje se začne šele, ko je prostor prost večjih ostankov. Odpeljite embalažo, odrezke, ostanke materiala in orodje. Čistilec lahko tako dela po površinah in ne okoli kupov.",
            ],
            bullets: ["Embalaža in kartoni", "Odrezki in ostanki materiala", "Orodje in pripomočki obrtnikov", "Zaščitne folije, ko jih ni več treba"],
          },
          {
            heading: "Zračite, a ne takoj",
            paragraphs: [
              "Ko so dela končana, prostor prezračite. Večina prahu se po nekaj urah useda, zato čiščenje načrtujte šele, ko v prostoru ni več dela.",
            ],
            bullets: [],
          },
          {
            heading: "Zaščitite, kar se ne čisti",
            paragraphs: [
              "Občutljive predmete, pohištvo in opremo pokrijte ali odstranite iz prostora. Tako se izognete dvojnemu delu in morebitnim poškodbam.",
            ],
            bullets: [],
          },
          {
            heading: "Povejte, kaj je bilo narejeno",
            paragraphs: [
              "Za ponudbo je koristno vedeti, kakšna dela so potekala, kakšne površine so v prostoru in ali so ostali madeži, na primer od barve ali lepila. Tako lahko obseg dela določimo natančno.",
            ],
            bullets: ["Velikost prostora v m²", "Vrsta del (barvanje, tlakovanje, ...)", "Vrste površin v prostoru", "Predviden termin vselitve ali odprtja"],
          },
        ],
        closing:
          "Če želite, da po prenovi poskrbimo za čiščenje mi, nam opišite prostor. Obseg dela in termin določimo v ponudbi.",
        photoAlt: "Svetel, prenovljen prostor",
      },
      {
        title: "Seznam opravil za čiščenje ob izselitvi",
        category: "Selitev",
        excerpt: "Pregled, kaj vse preveriti, preden prostor oddate čist. Za najemnike, lastnike in podjetja.",
        metaTitle: "Čiščenje ob izselitvi: seznam | V-SERVIS blog",
        metaDescription:
          "Praktičen seznam opravil za čiščenje ob izselitvi: priprava, prostor za prostorom in zaključni pregled.",
        intro:
          "Ob izselitvi je čas navadno najbolj pičel. Seznam po prostorih pomaga, da ne spregledate ničesar, in omogoča, da delo razdelite med več dni.",
        sections: [
          {
            heading: "Pred čiščenjem",
            paragraphs: [
              "Najprej izpraznite prostor. Čiščenje praznega prostora je hitrejše in temeljitejše, saj lahko dostopate do vseh površin. Preverite tudi, kaj določa vaša pogodba o najemu glede stanja ob oddaji.",
            ],
            bullets: [],
          },
          {
            heading: "Prostor za prostorom",
            paragraphs: ["Pojdite od zgoraj navzdol in od najbolj oddaljenega prostora proti izhodu."],
            bullets: [
              "Kuhinja: omarice znotraj in zunaj, aparati, površine, pomivalno korito",
              "Kopalnica in stranišče: kopalna kad ali prha, umivalnik, ogledalo, armature",
              "Bivalni prostori in spalnice: police, vrata, kljuke, stikala",
              "Okna: steklo, okvirji in police",
              "Tla: sesanje in pranje v vseh prostorih",
            ],
          },
          {
            heading: "Zaključni pregled",
            paragraphs: [
              "Ko je čiščenje končano, ugasnite luči in prostor poglejte pri dnevni svetlobi. Madeži in sledi so tako najbolj vidni. Smiselno je tudi, da stanje prostora fotografirate.",
            ],
            bullets: [],
          },
        ],
        closing:
          "Če nimate časa za vse to, čiščenje ob selitvi opravimo mi. Povejte nam velikost prostora in termin, ponudbo pa pripravimo v 24 urah.",
        photoAlt: "Prazno, čisto stanovanje",
      },
      {
        title: "Kako ohraniti steklo brez lis med čiščenji",
        category: "Okna in steklo",
        excerpt: "Nekaj preprostih navad, ki ohranijo okna in ogledala čista dlje.",
        metaTitle: "Steklo brez lis: nasveti za okna | V-SERVIS blog",
        metaDescription:
          "Kako ohraniti okna, ogledala in steklene površine brez lis med profesionalnimi čiščenji: pravi čas, pravi pripomočki in tehnika.",
        intro:
          "Lise na steklu nastanejo, ko se voda ali čistilo posuši, preden ga odstranimo. Z nekaj navadami jih lahko preprečite in steklo ohranite čisto dlje.",
        sections: [
          {
            heading: "Izberite pravi čas",
            paragraphs: [
              "Stekla ne čistite na neposredni sončni svetlobi. Čistilo se posuši prehitro in pusti sledi. Boljši je oblačen dan ali ura, ko sonce ne sije na steklo.",
            ],
            bullets: [],
          },
          {
            heading: "Pripomočki, ki naredijo razliko",
            paragraphs: ["Za kakovosten rezultat ne potrebujete veliko. Pomembnejše od izdelka je, da je pripomoček čist."],
            bullets: ["Čista krpa iz mikrovlaken", "Gumijasto brisalo za steklo", "Posoda z mlačno vodo", "Suha krpa za robove in okvirje"],
          },
          {
            heading: "Tehnika",
            paragraphs: [
              "Steklo najprej navlažite in odstranite prah. Nato brisalo vlecite v enakomernih potezah od zgoraj navzdol in ga po vsaki potezi obrišite. Na koncu s suho krpo obrišite robove in okvir, da voda ne steče nazaj po steklu.",
            ],
            bullets: [],
          },
          {
            heading: "Vsakdanje navade",
            paragraphs: [
              "Ogledala in steklene površine v prostorih z veliko prometa občasno obrišite s suho krpo. Tako odstranite prstne odtise, preden se nabere več umazanije.",
            ],
            bullets: [],
          },
        ],
        closing:
          "Za izložbe, velike steklene površine in težje dostopna okna je najbolje poskrbeti profesionalno. Čiščenje oken opravimo brez lis in sledi.",
        photoAlt: "Čista steklena stena z naravno svetlobo",
      },
    ],
  },
};
