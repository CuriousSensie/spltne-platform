import type { z } from "zod";
import { list, section, text, title } from "@spletne/content";

/** Order matters: item N here is SERVICES[N] in src/lib/site.ts (slug, audience, related). */
export const servicesShape = {
  services: section("Services", {
    metaTitle: text("Index meta title", { max: 70 }),
    metaDescription: text("Index meta description", { multiline: true, max: 200 }),
    eyebrow: text("Eyebrow", { max: 40 }),
    title: title("Index heading"),
    lead: text("Index lead", { multiline: true }),
    filterAll: text("Filter: all", { max: 30 }),
    filterHome: text("Filter: home", { max: 30 }),
    filterBusiness: text("Filter: business", { max: 30 }),
    filterLabel: text("Filter aria-label", { max: 60 }),
    open: text("Row link label", { max: 60 }),
    homeIndexEyebrow: text("Home index eyebrow", { max: 40 }),
    homeIndexTitle: title("Home index heading"),
    homeIndexLink: text("Home index: all services link", { max: 50 }),
    whatLabel: text("Detail: what", { max: 40 }),
    whenLabel: text("Detail: when", { max: 40 }),
    includedLabel: text("Detail: included", { max: 40 }),
    includedNote: text("Detail: included note"),
    forWhoLabel: text("Detail: for whom", { max: 40 }),
    relatedLabel: text("Detail: related", { max: 40 }),
    ctaTitle: text("Detail CTA heading"),
    ctaBody: text("Detail CTA body", { multiline: true }),
    cta: text("Detail CTA button", { max: 60 }),
    back: text("Back to all services", { max: 50 }),
    audienceHome: text("Audience tag: home", { max: 30 }),
    audienceBusiness: text("Audience tag: business", { max: 30 }),
    items: list(
      "Services",
      section("Service", {
        name: text("Name", { max: 60 }),
        short: text("One line (index)"),
        intro: text("What it is", { multiline: true }),
        when: text("When you need it", { multiline: true }),
        included: list("Typically included", text("Item"), 8),
        forWho: text("Who it is for", { multiline: true }),
        metaTitle: text("Meta title", { max: 70 }),
        metaDescription: text("Meta description", { multiline: true, max: 200 }),
        photoAlt: text("Photo alt"),
      }),
      9,
    ),
  }),
};

type Defaults = z.input<z.ZodObject<typeof servicesShape>>;

export const servicesDefaults: Defaults = {
  services: {
    metaTitle: "Storitve čiščenja za dom in podjetja | V-SERVIS d.o.o.",
    metaDescription:
      "Redno, temeljito in generalno čiščenje, čiščenje ob selitvi, po prenovi, poslovnih prostorov, oken in okolice. Brezplačna ponudba v 24 urah.",
    eyebrow: "Storitve",
    title: { before: "Devet storitev. ", em: "Eden standard." },
    lead: "Od rednega vzdrževanja do generalnih posegov. Vsako delo prilagodimo prostoru, saj nimamo enega vzorca za vse.",
    filterAll: "Vse",
    filterHome: "Za dom",
    filterBusiness: "Za podjetja",
    filterLabel: "Filtriraj storitve",
    open: "Odpri storitev",
    homeIndexEyebrow: "Storitve",
    homeIndexTitle: { before: "Kar čistimo, ", em: "pustimo brez sledi." },
    homeIndexLink: "Vse storitve",
    whatLabel: "Kaj je to",
    whenLabel: "Kdaj jo potrebujete",
    includedLabel: "Kaj običajno zajema",
    includedNote: "Natančen obseg določimo v ponudbi, glede na prostor in vaše želje.",
    forWhoLabel: "Za koga",
    relatedLabel: "Sorodne storitve",
    ctaTitle: "Zanima vas ta storitev?",
    ctaBody: "Opišite prostor in želje. Brezplačno ponudbo pripravimo v 24 urah.",
    cta: "Brezplačna ponudba",
    back: "Vse storitve",
    audienceHome: "Dom",
    audienceBusiness: "Podjetja",
    items: [
      {
        name: "Redno (dnevno) čiščenje",
        short: "Stalna higiena doma in poslovnih prostorov.",
        intro:
          "Redno čiščenje je dogovorjen ritem, v katerem prostor ostane urejen, ne da bi se morali ukvarjati z njim. Pogostost in obseg določimo skupaj, glede na prostor in način uporabe.",
        when: "Ko želite, da je dom ali pisarna stalno pripravljena na uporabo. V domu to pomeni udobje družine, v poslu urejen vtis in prijetno okolje za stranke.",
        included: [
          "Brisanje in čiščenje površin",
          "Sesanje in pranje tal",
          "Čiščenje sanitarij in kuhinjskih površin",
          "Odnašanje smeti",
          "Dodatna opravila po dogovoru",
        ],
        forWho: "Gospodinjstva, pisarne, trgovine, ambulante in saloni, ki potrebujejo stalno vzdrževanje.",
        metaTitle: "Redno čiščenje doma in podjetij | V-SERVIS d.o.o.",
        metaDescription:
          "Redno (dnevno) čiščenje za stalno higieno doma in poslovnih prostorov. Pogostost določimo skupaj. Brezplačna ponudba v 24 urah.",
        photoAlt: "Svetel, urejen prostor z lesenimi tlemi",
      },
      {
        name: "Temeljito čiščenje prostorov",
        short: "Površine, koti in težje dostopna mesta. Opazna osvežitev.",
        intro:
          "Temeljito čiščenje seže tja, kamor pri vsakdanjem vzdrževanju ne pridemo: v kote, na robove, za pohištvo in na manj dostopna mesta. Prostor se vidno osveži.",
        when: "Ko redno čiščenje ne zadošča več, ali ko želite prostor osvežiti pred sezono, obiskom ali pomembnim dogodkom.",
        included: [
          "Podrobno čiščenje površin",
          "Čiščenje kotov in robov",
          "Težje dostopna mesta",
        ],
        forWho: "Vsi, ki želijo opazno osvežitev doma ali poslovnega prostora, ne glede na to, ali čiščenje opravljajo redno.",
        metaTitle: "Temeljito čiščenje prostorov | V-SERVIS d.o.o.",
        metaDescription:
          "Podrobno čiščenje površin, kotov in težje dostopnih mest za opazno osvežitev prostora. Brezplačna ponudba v 24 urah.",
        photoAlt: "Sončna svetloba na čistih tleh",
      },
      {
        name: "Generalno čiščenje",
        short: "Popoln reset prostora, ko je čas za celovito ureditev.",
        intro:
          "Generalno čiščenje je celovit poseg po vsem prostoru. Namenjeno je trenutku, ko prostor potrebuje temeljito ureditev in popoln reset.",
        when: "Ob pomladi ali jeseni, pred pomembnim dogodkom, po daljšem premoru v čiščenju ali ko želite začeti znova.",
        included: [
          "Celovito čiščenje vseh prostorov",
          "Podrobno čiščenje površin in opreme",
          "Čiščenje kotov in težje dostopnih mest",
          "Obseg prilagodimo prostoru",
        ],
        forWho: "Gospodinjstva in podjetja, ki potrebujejo enkraten, celovit poseg.",
        metaTitle: "Generalno čiščenje doma in podjetij | V-SERVIS d.o.o.",
        metaDescription:
          "Celovito generalno čiščenje za popoln reset doma ali poslovnega prostora. Brezplačna ponudba v 24 urah.",
        photoAlt: "Svetla dnevna soba po generalnem čiščenju",
      },
      {
        name: "Čiščenje ob selitvi",
        short: "Čist in miren začetek, brez skrbi, kdaj bo čas še za to.",
        intro:
          "Selitev je dovolj naporna sama po sebi. Prostor pred vselitvijo ali po izselitvi očistimo mi, da se vi lahko posvetite drugim stvarem.",
        when: "Pred vselitvijo v nov dom ali poslovni prostor, ali po izselitvi, ko je treba prostor oddati čist.",
        included: [
          "Čiščenje praznega prostora",
          "Čiščenje površin, sanitarij in kuhinje",
          "Čiščenje tal",
          "Obseg določimo v ponudbi, glede na stanje prostora",
        ],
        forWho: "Najemniki, lastniki, družine in podjetja, ki se selijo.",
        metaTitle: "Čiščenje ob selitvi | V-SERVIS d.o.o.",
        metaDescription:
          "Čiščenje pred vselitvijo ali po izselitvi za čist in urejen začetek brez stresa. Brezplačna ponudba v 24 urah.",
        photoAlt: "Svetlo stanovanje, pripravljeno za vselitev",
      },
      {
        name: "Čiščenje po prenovi",
        short: "Gradbeni prah in umazanija po obnovi ali manjših delih.",
        intro:
          "Po prenovi ostane prah na vseh površinah, tudi tam, kjer ga ne pričakujete. Odstranimo gradbeni prah in umazanijo, da je prostor pripravljen za uporabo.",
        when: "Po obnovi ali manjših gradbenih delih, preden se vselite ali odprete prostor za stranke.",
        included: [
          "Odstranjevanje gradbenega prahu",
          "Čiščenje površin in tal",
          "Čiščenje oken in okvirjev",
          "Obseg določimo v ponudbi, glede na stanje po delih",
        ],
        forWho: "Lastniki stanovanj in hiš ter podjetja po prenovi ali manjših delih.",
        metaTitle: "Čiščenje po prenovi | V-SERVIS d.o.o.",
        metaDescription:
          "Odstranjevanje gradbenega prahu in umazanije po prenovi ali manjših delih. Brezplačna ponudba v 24 urah.",
        photoAlt: "Prenovljen prostor, pripravljen na uporabo",
      },
      {
        name: "Čiščenje poslovnih prostorov",
        short: "Pisarne, trgovine, ambulante in saloni. Urejen vtis za stranke.",
        intro:
          "Poslovni prostor je del vaše podobe. Čistimo pisarne, trgovine, ambulante, salone in druge prostore tako, da vaše stranke vstopijo v čisto in urejeno okolje.",
        when: "Ko želite, da je prostor vsak dan pripravljen za delo in stranke, brez da bi se ukvarjali s čiščenjem.",
        included: [
          "Čiščenje delovnih in strankinih površin",
          "Čiščenje sanitarij in skupnih prostorov",
          "Sesanje in pranje tal",
          "Čas in obseg prilagodimo vašemu poslovanju",
        ],
        forWho: "Pisarne, trgovine, ambulante, saloni in drugi poslovni prostori.",
        metaTitle: "Čiščenje poslovnih prostorov | V-SERVIS d.o.o.",
        metaDescription:
          "Čiščenje pisarn, trgovin, ambulant in salonov za urejen vtis pri strankah. Diskretno in točno. Brezplačna ponudba v 24 urah.",
        photoAlt: "Svetla pisarna s steklenimi stenami",
      },
      {
        name: "Globinsko čiščenje po dogovoru",
        short: "Močno obremenjeni deli prostora, prilagojeno potrebam.",
        intro:
          "Natančno čiščenje bolj obremenjenih prostorov ali njihovih delov, prilagojeno vašim potrebam. Delo opravi usposobljeno osebje z ustreznimi stroji.",
        when: "Ko se na pogosto uporabljenih površinah nabere več umazanije, kot jo odpravi redno čiščenje.",
        included: [
          "Natančno čiščenje močno obremenjenih delov",
          "Ustrezni stroji in usposobljeno osebje",
          "Obseg in način dogovorimo vnaprej",
        ],
        forWho: "Gospodinjstva in podjetja z močno uporabljenimi prostori ali površinami.",
        metaTitle: "Globinsko čiščenje po dogovoru | V-SERVIS d.o.o.",
        metaDescription:
          "Natančno čiščenje močno obremenjenih prostorov z ustreznimi stroji in usposobljenim osebjem. Po dogovoru. Brezplačna ponudba v 24 urah.",
        photoAlt: "Čiščenje tal z vodnim sesalnikom",
      },
      {
        name: "Čiščenje oken in steklenih površin",
        short: "Okna, izložbe, ogledala in steklo. Brez lis in sledi.",
        intro:
          "Čista okna spremenijo prostor: več svetlobe, jasnejši pogled in boljši prvi vtis. Očistimo okna, izložbe, ogledala in druge steklene površine brez lis in sledi.",
        when: "Ko okna zameglijo, pred obiskom ali sezono, ali ko mora izložba spet izgledati brezhibno.",
        included: [
          "Čiščenje oken in okvirjev",
          "Izložbe in steklene površine",
          "Ogledala in steklene pregrade",
          "Rezultat brez lis in sledi",
        ],
        forWho: "Gospodinjstva, trgovine, pisarne, saloni in drugi prostori s steklenimi površinami.",
        metaTitle: "Čiščenje oken in steklenih površin | V-SERVIS d.o.o.",
        metaDescription:
          "Čiščenje oken, izložb, ogledal in steklenih površin brez lis in sledi. Brezplačna ponudba v 24 urah.",
        photoAlt: "Steklena stena z naravno svetlobo",
      },
      {
        name: "Urejanje okolice",
        short: "Vhod in okolica objekta. Lepši prvi vtis.",
        intro:
          "Prvi vtis se začne pred vrati. Uredimo vhod in okolico objekta, da je prostor sprejemljiv za stranke in obiskovalce že ob prihodu.",
        when: "Ko želite, da sta vhod in okolica objekta urejena, preden stranka vstopi.",
        included: ["Ureditev vhoda", "Ureditev okolice objekta", "Obseg določimo v ponudbi, glede na lokacijo"],
        forWho: "Podjetja, stanovanjske stavbe in lastniki objektov, ki skrbijo za prvi vtis.",
        metaTitle: "Urejanje okolice objekta | V-SERVIS d.o.o.",
        metaDescription:
          "Ureditev vhoda in okolice objekta za lepši prvi vtis. Brezplačna ponudba v 24 urah.",
        photoAlt: "Svetel vhod v pisarniški prostor",
      },
    ],
  },
};
