// De drie vleugels per module (LU1 theorie, LU2 lab, LU3 project) plus PPO, dat modulevrij is.
// Eén tabel voor de navigatie, de router en de validatie; zie OVERHAUL.md.
//
// Theorie houdt bewust zijn voorvoegselloze paden (#/begrippen): elke bestaande link, bladwijzer,
// sneltoets en test blijft daardoor werken. De andere vleugels krijgen een segment: #/lab/protocollen.

export const VLEUGELS = {
  theorie: {
    naam: "Theorie", lu: "LU1",
    tabs: [
      { id: "vandaag", t: "Vandaag" },
      { id: "begrippen", t: "Begrippen", kort: "Lijst" },
      { id: "flashcards", t: "Flashcards", kort: "Leren" },
      { id: "toets", t: "Oefentoets", kort: "Toets" },
      // Hoort maar bij één module; app.js (PER_MODULE) verbergt de tab bij de andere.
      { id: "plasmide", t: "Plasmide", kort: "Bouwen", modules: ["dna-kraak-de-code"] },
      { id: "cel", t: "Cel", modules: ["de-cel"] },
      { id: "videos", t: "Video's", kort: "Video" },
      { id: "verslag", t: "Verslag" },
      { id: "bioinformatica", t: "Bioinformatica", kort: "Bio-info", modules: ["dna-kraak-de-code"] },
      { id: "voortgang", t: "Voortgang", kort: "Stand" }
    ]
  },
  lab: {
    naam: "Lab", lu: "LU2", lijst: "sessies",
    tabs: [
      { id: "voorbereiding", t: "Voorbereiding", kort: "Prep" },
      { id: "protocollen", t: "Protocollen", kort: "Protocol" },
      { id: "analyse", t: "Analyse" }
    ]
  },
  project: {
    naam: "Project", lu: "LU3", lijst: "projecten",
    tabs: [
      { id: "verhaal", t: "Verhaal" },
      { id: "doel", t: "Doel & hypothese", kort: "Doel" },
      { id: "protocollen", t: "Protocollen", kort: "Protocol" },
      { id: "inleveren", t: "Inleveren" },
      { id: "rubrics", t: "Rubrics" },
      { id: "opdrachten", t: "Opdrachten" }
    ]
  },
  // Het bio-informaticadeel van LU1 (lessen 11 t/m 14 en de eindopdracht). Hoort maar bij één
  // module: `modules` verbergt het kopje bij de andere. De lessen staan voorlopig ook nog bij theorie.
  bio: {
    naam: "Bio-informatica", lu: "LU1", lijst: "lessen", modules: ["dna-kraak-de-code"],
    tabs: [
      { id: "agenda", t: "Agenda" },
      { id: "lessen", t: "Lessen" },
      { id: "opdrachten", t: "Opdrachten" },
      { id: "oefenen", t: "Oefenen" }
    ]
  },
  // Oefentrainers (#94 t/m #98, #171, #172, #174). Horen bij geen module: de stof komt in elk blok terug.
  trainers: {
    naam: "Trainers", lu: "oefenen", modulevrij: true,
    tabs: [
      { id: "structuren", t: "Structuren", kort: "Structuur" },
      { id: "rekenen", t: "Rekenen" },
      { id: "microscopie", t: "Microscopie", kort: "Microscoop" },
      { id: "statistiek", t: "Statistiek", kort: "Statistiek" },
      { id: "pcr", t: "PCR-fouten", kort: "PCR" },
      { id: "pipet", t: "Pipetteerspel", kort: "Pipet" },
      { id: "immunologie", t: "Immunologie", kort: "Immuun" },
      { id: "termen", t: "Engels en Nederlands", kort: "Termen" }
    ]
  },
  ppo: {
    naam: "PPO", lu: "portfolio", modulevrij: true,
    tabs: [
      { id: "eisen", t: "Eisen" },
      { id: "bewijs", t: "Bewijsstukken", kort: "Bewijs" },
      { id: "deadlines", t: "Deadlines" }
    ]
  }
};

export const STANDAARD_VLEUGEL = "theorie";

// Het eerste segment, maar alleen als het een bestaande vleugel is; anders theorie.
export function vleugelVan(route = "") {
  const kop = String(route).split("/")[0];
  return kop !== STANDAARD_VLEUGEL && kop in VLEUGELS ? kop : STANDAARD_VLEUGEL;
}

export const routeVan = (vleugel, tab) => (vleugel === STANDAARD_VLEUGEL ? tab : `${vleugel}/${tab}`);

// Heeft deze module dit kopje? Een vleugel met `modules` hoort alleen bij die modules.
export const vleugelBijModule = (vleugel, moduleId) => {
  const v = VLEUGELS[vleugel];
  return !!v && (!v.modules || v.modules.includes(moduleId));
};

export const tabsVan = vleugel => (VLEUGELS[vleugel] || VLEUGELS[STANDAARD_VLEUGEL]).tabs;

// De routes die B0 nieuw toevoegt: alles met een vleugelvoorvoegsel. De theorieroutes staan al
// in app.js geregistreerd en hoeven hier niet nog eens bij.
export const vleugelRoutes = () => Object.keys(VLEUGELS)
  .filter(v => v !== STANDAARD_VLEUGEL)
  .flatMap(v => tabsVan(v).map(t => routeVan(v, t.id)));

export const isVleugelRoute = route => vleugelRoutes().includes(route);

// Databestand van een vleugel, afgeleid van het theoriebestand: <id>.lab.json, <id>.project.json.
export const vleugelBestand = (theoriePad, vleugel) =>
  vleugel === STANDAARD_VLEUGEL ? theoriePad : theoriePad.replace(/\.json$/, `.${vleugel}.json`);
