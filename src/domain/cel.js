// Celverkenner (module "De cel"): de structuren van drie cellen, de missies en het nakijken ervan.
// Pure gegevens en functies; de tekeningen staan in src/ui/cel-teken.js, het scherm in src/views/cel.js.
// Inhoud volgt het verslag van De cel (les 1, 3, 4 en 7). `kaart` is de flashcard die erbij hoort.

export const CELLEN = [
  { id: "dier", naam: "Dierlijke cel", kort: "Eukaryoot, zonder celwand", maat: "ongeveer 10–30 µm" },
  { id: "plant", naam: "Plantencel", kort: "Eukaryoot, met celwand en chloroplasten", maat: "ongeveer 10–100 µm" },
  { id: "bacterie", naam: "Bacterie", kort: "Prokaryoot, zonder celkern", maat: "ongeveer 1–5 µm" }
];

export const GROEPEN = { informatie: "Informatie", eiwit: "Maken en vervoeren", energie: "Energie", afbraak: "Afbraak en opslag", vorm: "Grens en vorm" };

export const STRUCTUREN = [
  { id: "membraan", naam: "Plasmamembraan", groep: "vorm", cellen: ["dier", "plant", "bacterie"], maat: "ongeveer 8 nm dik", kaart: "cel-019", zoom: "membraan",
    wat: "Dubbele laag fosfolipiden met eiwitten erin: de grens van elke cel.",
    doet: "Laat sommige stoffen door en andere niet, vangt signalen op en houdt contact met andere cellen. Bij bacteriën zit hier ook de ademhalingsketen.",
    valkuil: "Het membraan is niet hetzelfde als de celwand. Elke cel heeft een membraan, niet elke cel heeft een wand." },
  { id: "cytosol", naam: "Cytosol", groep: "vorm", cellen: ["dier", "plant", "bacterie"], maat: "pH ongeveer 7,2",
    wat: "De waterige vloeistof tussen de organellen, vol eiwitten, ionen en suikers.",
    doet: "Hier verlopen veel reacties, zoals de glycolyse. Vrije ribosomen maken hier eiwitten die in het cytosol blijven.",
    valkuil: "Cytosol is alleen de vloeistof. Cytoplasma is bij eukaryoten alles tussen kern en plasmamembraan, dus cytosol én organellen." },
  { id: "ribosoom", naam: "Ribosoom", groep: "eiwit", cellen: ["dier", "plant", "bacterie"], maat: "20–30 nm", kaart: "celbio-007", zoom: "ribosoom",
    wat: "Een complex van rRNA en eiwit, zonder membraan eromheen.",
    doet: "Vertaalt mRNA in eiwit. Vrije ribosomen maken eiwitten voor het cytosol, gebonden ribosomen voor membranen, organellen of export.",
    valkuil: "Eukaryote ribosomen zijn 80S, bacteriële 70S. Mitochondriën en chloroplasten hebben ook 70S-ribosomen." },
  { id: "kern", naam: "Celkern", groep: "informatie", cellen: ["dier", "plant"], maat: "ongeveer 5 µm", kaart: "celbio-006", zoom: "kern",
    wat: "Bevat het meeste DNA, omgeven door een dubbel membraan met kernporiën.",
    doet: "Hier wordt DNA afgelezen tot mRNA. Dat mRNA verlaat de kern door de poriën.",
    valkuil: "Eiwitten worden niet in de kern gemaakt. De kern haalt zijn eiwitten, zoals polymerasen, uit het cytosol." },
  { id: "nucleolus", naam: "Kernlichaampje (nucleolus)", groep: "informatie", cellen: ["dier", "plant"], maat: "1–3 µm",
    wat: "Een dicht gebied in de kern, zonder eigen membraan.",
    doet: "Maakt rRNA en zet de subeenheden van ribosomen in elkaar.",
    valkuil: "Het is geen organel met een membraan, maar een drukke plek in de kern." },
  { id: "ruwer", naam: "Ruw ER", groep: "eiwit", cellen: ["dier", "plant"], maat: "membraan sluit aan op de kern", kaart: "celbio-010", zoom: "er",
    wat: "Platte membraanzakken die aansluiten op het kernmembraan, bezet met ribosomen.",
    doet: "Maakt en vouwt eiwitten voor membranen, organellen en export. Hier krijgen ze hun eerste suikers.",
    valkuil: "Ruw ER is ruw door de ribosomen. Glad ER heeft die niet en maakt lipiden." },
  { id: "gladder", naam: "Glad ER", groep: "eiwit", cellen: ["dier", "plant"], maat: "netwerk van buisjes", kaart: "celbio-009", zoom: "er",
    wat: "Vertakte membraanbuisjes zonder ribosomen.",
    doet: "Maakt lipiden en steroïden, ontgift stoffen (lever) en slaat Ca²⁺ op (spiercel).",
    valkuil: "Glad ER maakt geen eiwitten voor export. Dat doet het ruw ER." },
  { id: "vesikel", naam: "Transportblaasje", groep: "eiwit", cellen: ["dier", "plant"], maat: "ongeveer 50–100 nm",
    wat: "Een klein blaasje van membraan met lading erin.",
    doet: "Brengt stoffen van het ER naar het Golgi-apparaat en van daar naar het membraan of een lysosoom.",
    valkuil: "Het blaasje versmelt met zijn doel. Zijn membraan wordt dus deel van het nieuwe membraan." },
  { id: "golgi", naam: "Golgi-apparaat", groep: "eiwit", cellen: ["dier", "plant"], maat: "stapel van enkele zakken", kaart: "celbio-011", zoom: "golgi",
    wat: "Een stapel losse, platte membraanzakken met een ontvangstkant (cis) en een verzendkant (trans).",
    doet: "Bewerkt producten van het ER, sorteert ze en verpakt ze in blaasjes.",
    valkuil: "De zakken zitten niet aan elkaar vast, zoals bij het ER. Vervoer gaat met blaasjes." },
  { id: "lysosoom", naam: "Lysosoom", groep: "afbraak", cellen: ["dier"], maat: "pH ongeveer 4,5–5", kaart: "celbio-012",
    wat: "Een zuur blaasje met enzymen die grote moleculen afbreken.",
    doet: "Verteert opgenomen deeltjes (fagocytose) en versleten organellen (autofagie).",
    valkuil: "Lekt er een enzym uit, dan werkt dat nauwelijks in het cytosol: daar is de pH te hoog." },
  { id: "peroxisoom", naam: "Peroxisoom", groep: "afbraak", cellen: ["dier", "plant"], maat: "één membraan", kaart: "celbio-020",
    wat: "Een blaasje met oxiderende enzymen en katalase.",
    doet: "Breekt onder meer vetzuren af. Daarbij ontstaat H₂O₂, dat katalase meteen omzet in water en zuurstof.",
    valkuil: "Het peroxisoom hoort niet bij het endomembraansysteem." },
  { id: "mito", naam: "Mitochondrion", groep: "energie", cellen: ["dier", "plant"], maat: "1–10 µm lang", kaart: "celbio-018", zoom: "mito",
    wat: "Organel met een glad buitenmembraan en een geplooid binnenmembraan (cristae).",
    doet: "Zet de energie uit voedsel om in ATP. De citroenzuurcyclus verloopt in de matrix, de ademhalingsketen in de cristae.",
    valkuil: "Planten hebben ook mitochondriën. Ze ademen dag en nacht." },
  { id: "chloroplast", naam: "Chloroplast", groep: "energie", cellen: ["plant"], maat: "3–6 µm lang", kaart: "celbio-019", zoom: "chloroplast",
    wat: "Organel met een dubbel membraan en stapels thylakoïden (grana) met chlorofyl.",
    doet: "Legt lichtenergie vast in suiker. De lichtreacties verlopen in de thylakoïden, de Calvincyclus in het stroma.",
    valkuil: "Niet elke plantencel heeft ze. Een ui groeit onder de grond en heeft geen groene cellen." },
  { id: "vacuole", naam: "Centrale vacuole", groep: "afbraak", cellen: ["plant"], maat: "vaak het grootste deel van de cel", kaart: "celbio-013",
    wat: "Een grote ruimte met water, ionen en soms kleurstof, omgeven door één membraan.",
    doet: "Duwt het plasmamembraan tegen de celwand (turgor) en slaat stoffen op.",
    valkuil: "In zout water verliest de vacuole water. Het membraan laat dan los van de wand: plasmolyse." },
  { id: "centrosoom", naam: "Centrosoom met centriolen", groep: "vorm", cellen: ["dier"], maat: "vlak bij de kern",
    wat: "Twee centriolen, haaks op elkaar, met eiwit eromheen.",
    doet: "Hier beginnen de microtubuli. Bij de deling vormen ze van hieruit de spoelfiguur.",
    valkuil: "Plantencellen hebben geen centriolen, maar maken wel een spoelfiguur." },
  { id: "cytoskelet", naam: "Cytoskelet", groep: "vorm", cellen: ["dier", "plant"], maat: "draden van 7–25 nm dik", kaart: "celbio-138", zoom: "cytoskelet",
    wat: "Een netwerk van microtubuli, intermediaire filamenten en microfilamenten (actine).",
    doet: "Geeft vorm en stevigheid, laat cellen bewegen en is de rails waarover blaasjes reizen.",
    valkuil: "Het is geen vast geraamte. De cel breekt draden steeds af en bouwt ze weer op." },
  { id: "celwand", naam: "Celwand van cellulose", groep: "vorm", cellen: ["plant"], maat: "0,1 µm tot enkele µm dik",
    wat: "Stevige laag van cellulose buiten het plasmamembraan.",
    doet: "Geeft vorm en voorkomt dat de cel knapt als er water in stroomt.",
    valkuil: "De wand laat water en kleine stoffen gewoon door. Het membraan bepaalt wat de cel in gaat." },
  { id: "plasmodesmata", naam: "Plasmodesmata", groep: "vorm", cellen: ["plant"], maat: "kanalen door de wand",
    wat: "Kleine kanalen door de celwand, bekleed met plasmamembraan.",
    doet: "Verbinden het cytosol van buurcellen, zodat water en kleine moleculen kunnen passeren.",
    valkuil: "Bij dieren hebben gap junctions deze rol." },
  { id: "nucleoide", naam: "Nucleoïde", groep: "informatie", cellen: ["bacterie"], maat: "meestal één circulair chromosoom", kaart: "cel-006",
    wat: "Het gebied waar het chromosoom van de bacterie ligt.",
    doet: "Bevat de erfelijke informatie. Aflezen en vertalen gebeuren hier tegelijk.",
    valkuil: "Er zit geen membraan omheen. Het is dus geen celkern." },
  { id: "plasmide", naam: "Plasmide", groep: "informatie", cellen: ["bacterie"], maat: "veel kleiner dan het chromosoom",
    wat: "Een klein, los, circulair stuk DNA dat zichzelf kan kopiëren.",
    doet: "Draagt extra genen, bijvoorbeeld voor resistentie tegen een antibioticum.",
    valkuil: "Een plasmide is meestal niet nodig om te overleven, wel handig onder druk." },
  { id: "bactwand", naam: "Celwand van peptidoglycaan", groep: "vorm", cellen: ["bacterie"], maat: "dik bij Gram-positief, dun bij Gram-negatief", kaart: "cel-023", zoom: "gram",
    wat: "Een net van suikerketens, verbonden met korte peptiden.",
    doet: "Geeft vorm en voorkomt dat de cel knapt. De Gramkleuring maakt het verschil in dikte zichtbaar.",
    valkuil: "Gram-negatief kleurt roze: de wand is dun en er zit een buitenmembraan met LPS omheen." },
  { id: "kapsel", naam: "Kapsel", groep: "vorm", cellen: ["bacterie"], maat: "niet bij elke bacterie", kaart: "cel-031",
    wat: "Een slijmerige laag, meestal van suikers, buiten de celwand.",
    doet: "Beschermt tegen uitdrogen en tegen fagocytose, en helpt bij het hechten.",
    valkuil: "Het kapsel is iets anders dan de celwand: zonder kapsel kan de cel meestal leven." },
  { id: "pili", naam: "Pili", groep: "vorm", cellen: ["bacterie"], maat: "korter en dunner dan een flagel", kaart: "cel-040",
    wat: "Korte eiwitdraden op het oppervlak.",
    doet: "Hechten aan oppervlakken. Met een sekspilus geeft een bacterie DNA door aan een andere cel (conjugatie).",
    valkuil: "Pili zijn niet hetzelfde als flagellen: zwemmen gaat met een flagel." },
  { id: "flagel", naam: "Flagel", groep: "vorm", cellen: ["bacterie"], maat: "vaak langer dan de cel zelf", kaart: "cel-041",
    wat: "Een lange draad van flagelline met een motor in het membraan.",
    doet: "Draait rond als een propeller en laat de bacterie zwemmen.",
    valkuil: "Een eukaryote flagel zit anders in elkaar: die heeft microtubuli en slaat heen en weer." }
];
export const structuur = id => STRUCTUREN.find(s => s.id === id) || null;
export const structurenVan = cel => STRUCTUREN.filter(s => s.cellen.includes(cel));

// Een missie is een reeks stappen; bij elke stap wijs je één structuur aan.
export const MISSIES = [
  { id: "insuline", titel: "Volg het insuline-eiwit", cel: "dier", intro: "Een cel in de alvleesklier maakt insuline en scheidt het uit. Wijs de route aan.",
    stappen: [
      { vraag: "Waar wordt het insulinegen afgelezen tot mRNA?", id: "kern", uitleg: "Transcriptie gebeurt in de kern. Het mRNA gaat door een kernporie naar buiten." },
      { vraag: "Waar wordt het eiwit gemaakt, gevouwen en naar binnen geschoven?", id: "ruwer", uitleg: "Een signaalpeptide brengt het ribosoom naar het ruw ER." },
      { vraag: "Waarmee reist het eiwit verder?", id: "vesikel", uitleg: "Een transportblaasje snoert zich af van het ER." },
      { vraag: "Waar wordt het bewerkt en gesorteerd?", id: "golgi", uitleg: "Het komt binnen aan de cis-kant en vertrekt aan de trans-kant." },
      { vraag: "Waar verlaat de insuline de cel?", id: "membraan", uitleg: "Het secretieblaasje versmelt met het plasmamembraan: exocytose." }
    ] },
  { id: "bacterie-opruimen", titel: "Ruim een bacterie op", cel: "dier", intro: "Een macrofaag eet een bacterie. Welke structuren doen mee?",
    stappen: [
      { vraag: "Welke structuur stulpt om de bacterie heen?", id: "membraan", uitleg: "Dit is fagocytose. De bacterie komt in een voedselvacuole terecht." },
      { vraag: "Wat versmelt met die voedselvacuole om de bacterie te verteren?", id: "lysosoom", uitleg: "De enzymen in het lysosoom werken bij een lage pH." },
      { vraag: "Waar komen de verteerde bouwstenen terecht?", id: "cytosol", uitleg: "Aminozuren en suikers gaan naar het cytosol. De cel gebruikt ze opnieuw." }
    ] },
  { id: "licht-atp", titel: "Van licht naar ATP", cel: "plant", intro: "Een bladcel vangt licht en maakt er bruikbare energie van.",
    stappen: [
      { vraag: "Waar wordt licht gebruikt om suiker te maken?", id: "chloroplast", uitleg: "Lichtreacties in de thylakoïden, Calvincyclus in het stroma." },
      { vraag: "Waar wordt glucose gesplitst in pyruvaat?", id: "cytosol", uitleg: "De glycolyse verloopt in het cytosol en heeft geen zuurstof nodig." },
      { vraag: "Waar ontstaat daarna het meeste ATP?", id: "mito", uitleg: "De ademhalingsketen in het binnenmembraan drijft ATP-synthase aan." }
    ] },
  { id: "slap-blad", titel: "Waarom hangt het blad slap?", cel: "plant", intro: "Een plant heeft dagen geen water gehad.",
    stappen: [
      { vraag: "Welke structuur verliest het meeste water?", id: "vacuole", uitleg: "Zonder water daalt de druk (turgor) in de centrale vacuole." },
      { vraag: "Welke structuur wordt daardoor minder hard naar buiten geduwd?", id: "membraan", uitleg: "Bij veel waterverlies laat het membraan los van de wand: plasmolyse." },
      { vraag: "Welke structuur houdt toch zijn vorm?", id: "celwand", uitleg: "Cellulose is stevig en verandert nauwelijks van vorm." }
    ] },
  { id: "antibiotica", titel: "Waar grijpt het antibioticum aan?", cel: "bacterie", intro: "Antibiotica raken onderdelen die onze cellen niet of anders hebben.",
    stappen: [
      { vraag: "Penicilline remt de bouw van …", id: "bactwand", uitleg: "Zonder stevig peptidoglycaan knapt de cel. Onze cellen hebben deze wand niet." },
      { vraag: "Tetracycline en streptomycine remmen …", id: "ribosoom", uitleg: "Ze binden aan 70S-ribosomen. De onze in het cytosol zijn 80S." },
      { vraag: "Resistentiegenen liggen vaak op …", id: "plasmide", uitleg: "Een plasmide kan door conjugatie naar een andere bacterie gaan." }
    ] },
  { id: "bacterie-leven", titel: "Een bacterie in het wild", cel: "bacterie", intro: "Een bacterie zoekt voedsel, hecht zich en ontwijkt een witte bloedcel.",
    stappen: [
      { vraag: "Waarmee zwemt de bacterie naar het voedsel?", id: "flagel", uitleg: "De flagel draait rond als een propeller." },
      { vraag: "Waarmee hecht hij zich aan een oppervlak?", id: "pili", uitleg: "Pili zijn korte eiwitdraden met hechtende uiteinden." },
      { vraag: "Welke laag maakt fagocytose moeilijker?", id: "kapsel", uitleg: "Een witte bloedcel krijgt moeilijk grip op het gladde kapsel." }
    ] }
];
export const missie = id => MISSIES.find(m => m.id === id) || null;

/** Kijkt één aanwijzing na: { goed, tekst, klaar }. */
export function kijkNa(m, stap, id) {
  const s = m.stappen[stap], gekozen = structuur(id);
  if (id === s.id) return { goed: true, tekst: s.uitleg, klaar: stap === m.stappen.length - 1 };
  return { goed: false, tekst: gekozen ? `Dat is: ${gekozen.naam}. ${gekozen.doet}` : "Dat is geen onderdeel van de cel.", klaar: false };
}
