import { defineContent, list, metaSection, section, text } from "@spletne/content";

const scene = (label: string) => section(label, {
  name: text("Service"),
  description: text("Description"),
  alt: text("Photo description"),
});
const scope = (label: string) => section(label, {
  name: text("Heading"),
  tasks: list("Example tasks", text("Task"), 6),
});
const city = (label: string) => section(label, {
  name: text("City"),
  alt: text("City photo description"),
});

export const content = defineContent(
  section("ABC Čiščenje", {
    search: metaSection(),
    identity: section("Company and contact details", {
      logo: text("Logo description"), company: text("Registered name"),
      address: text("Registered address"), year: text("Registration"),
      phone: text("Display number"), tel: text("International number"), email: text("Email"),
      call: text("Call label"), write: text("Email label"), subject: text("Email subject prefix"),
      skip: text("Skip link"), top: text("Back to top link"),
    }),
    descent: section("Service explorer", {
      title: text("Heading"), intro: text("Introduction"),
      hint: text("Rope instructions"), label: text("Service selector label"),
      glass: scene("Glass at height"), interior: scene("Interior"), floors: scene("Floors"),
    }),
    references: section("Clients and reviews", {
      title: text("Heading"),
      dars: text("DARS logo"), sep: text("SEP logo"), cgp: text("CGP logo"), zrsz: text("ZRSZ logo"),
      prev: text("Previous quote"), next: text("Next quote"),
      quotes: list("Customer excerpts", section("Excerpt", {
        author: text("Customer name"), quote: text("Original wording"),
      }), 5),
    }),
    workplace: section("Office comparison", {
      title: text("Heading"), intro: text("Explanation"), alt: text("Office photo description"),
      regular: scope("Regular cleaning"), thorough: scope("General cleaning"),
      question: text("Supplies question"), answer: text("Supplies answer"),
    }),
    spaces: section("Other spaces", {
      title: text("Heading"), factory: scene("Industrial spaces"), house: scene("Homes"), garden: scene("Gardens"),
    }),
    coverage: section("Map and cities", {
      title: text("Heading"), intro: text("Coverage"), base: text("Base label"), hint: text("Map instructions"),
      action: text("Email for selected city"),
      ljubljana: city("Ljubljana"), novo: city("Novo mesto"), maribor: city("Maribor"), koper: city("Koper"),
    }),
    enquiry: section("First call", {
      title: text("Heading"), intro: text("What to mention"), alt: text("Photo description"),
    }),
  }),
  {
    search: {
      title: "ABC Čiščenje | Čiščenje poslovnih prostorov in domov",
      description: "Iz Črnomlja po vsej Sloveniji. Redno in generalno čiščenje pisarn, hal in domov, čiščenje stekel na višini in urejanje okolice.",
    },
    identity: {
      logo: "ABC Čiščenje", company: "ABC ČIŠČENJE d.o.o.",
      address: "Ulica Belokranjskega odreda 11, 8340 Črnomelj", year: "V registru od leta 2014",
      phone: "040 438 629", tel: "+38640438629", email: "info@abc1.si",
      call: "Pokličite", write: "Pišite nam", subject: "Povpraševanje za čiščenje",
      skip: "Preskoči na vsebino", top: "Nazaj na vrh",
    },
    descent: {
      title: "Čiščenje pisarn in stekel na višini.",
      intro: "Za redno čiščenje, čistila in nadzor poskrbimo mi. Pri nas se lahko dogovorite tudi za zahtevnejša dela v hali ali doma.",
      hint: "Povlecite po vrvi", label: "Izberite storitev",
      glass: {
        name: "Na višini", description: "Težko dostopna stekla čistimo s plezalno opremo.",
        alt: "Prikaz čiščenja steklene fasade s plezalno opremo.",
      },
      interior: {
        name: "V stavbi", description: "Čistimo pisarne, sejne sobe, čajne kuhinje in sanitarije.",
        alt: "Hodnik med pisarnami in čajno kuhinjo.",
      },
      floors: {
        name: "Pri tleh", description: "V halah odstranimo stare talne premaze in nanesemo nove.",
        alt: "Velika industrijska hala z gladkimi tlemi.",
      },
    },
    references: {
      title: "Naše reference", dars: "DARS", sep: "S.E.P.", cgp: "CGP", zrsz: "Zavod Republike Slovenije za zaposlovanje",
      prev: "Prejšnje mnenje", next: "Naslednje mnenje",
      quotes: [
        { author: "Maks G.", quote: "Po opravljeni storitvi od zdaj naprej najemamo samo še njih." },
        { author: "Tjaša R.", quote: "Čiščenje je bilo opravljeno odlično." },
      ],
    },
    workplace: {
      title: "Kaj naj očistimo v pisarni?",
      intro: "Takole lahko razdelimo delo. Skupaj določimo, kako pogosto pridemo. Po dogovoru čistimo tudi ponoči in ob koncu tedna.",
      alt: "Svetla pisarna z velikimi okni, rastlinami in visečimi svetili.",
      regular: {
        name: "Redno čiščenje",
        tasks: ["Z vrat obrišemo prstne odtise.", "Pobrišemo proste mize in okenske police.", "Izpraznimo koše in očistimo tla.", "Očistimo sanitarije."],
      },
      thorough: {
        name: "Generalno čiščenje",
        tasks: ["Operemo stekla in žaluzije.", "Očistimo svetila.", "Globinsko očistimo tekstilne talne obloge.", "Odstranimo pajčevine tudi pod visokimi stropi."],
      },
      question: "Kdo poskrbi za papir in milo?",
      answer: "Dogovorimo se, kaj boste naročali sami. Po želji vam dobavimo tudi papirne brisače in toaletni papir.",
    },
    spaces: {
      title: "Kaj še lahko prevzamemo?",
      factory: {
        name: "Hale in novogradnje", description: "V proizvodnih halah očistimo tudi strope in prezračevalne kanale. Po gradnji prostore očistimo pred predajo.",
        alt: "Gradbeni oder ob betonski stavbi.",
      },
      house: {
        name: "Hiše in stanovanja", description: "Dom očistimo po prenovi ali prihajamo redno. Posebej se lahko dogovorite še za čiščenje oblazinjenega pohištva.",
        alt: "Kuhinja in jedilnica z lesenimi tlemi.",
      },
      garden: {
        name: "Okolica", description: "Pokosimo travo, obrežemo grmovnice in drevesa ter zasadimo okrasne rastline.",
        alt: "Cvetlične grede ob zelenici.",
      },
    },
    coverage: {
      title: "Iz Črnomlja po vsej Sloveniji.",
      intro: "Naš sedež je v Črnomlju. Čistimo tudi v Ljubljani, Novem mestu, Mariboru in Kopru.",
      hint: "Izberite kraj", action: "Pišite nam za ta kraj", base: "Črnomelj · sedež",
      ljubljana: { name: "Ljubljana", alt: "Ljubljanica ob starem mestnem jedru." },
      novo: { name: "Novo mesto", alt: "Hiše ob Krki v Novem mestu." },
      maribor: { name: "Maribor", alt: "Glavni most čez Dravo v Mariboru." },
      koper: { name: "Koper", alt: "Pogled na Koper z morja." },
    },
    enquiry: {
      title: "Kdaj so prostori prazni?",
      intro: "Pokličite ali pišite. Povejte nam, kje je objekt, kako velik je in kaj želite očistiti.",
      alt: "Prikaz čiščenja oken na višini.",
    },
  },
);

export type WebsiteContent = typeof content.defaults;
