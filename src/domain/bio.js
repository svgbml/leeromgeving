// Kopje Bio-informatica: het verslag van de lessen 11 t/m 14 opgeknipt in lesstof, opdrachten en
// bronnen, met per stuk een tag: verplicht (stof uit de officiële les) of zelf gemaakt (optioneel).
// Het verslag zelf blijft één bestand (data/verslagen/<module>.md) en staat ook nog onder Theorie;
// hier wordt het alleen anders ingedeeld. Pure functies: geen DOM, te testen in Node.

// Dezelfde opschoning als markdown.js voor koppen: **vet** en backslash-escapes eraf.
const kopTekst = s => s.replace(/\*\*/g, "").replace(/\\([\\`*_{}\[\]()#+\-.!|>~])/g, "$1").trim();
const begintMet = (tekst, lijst = []) => lijst.some(p => tekst.toLowerCase().startsWith(p.toLowerCase()));

export const TAGS = {
  verplicht: { kort: "Verplicht", lang: "Verplicht · officiële les", uitleg: "Stof uit de officiële les: dit hoort bij de eindopdracht." },
  zelf: { kort: "Optioneel", lang: "Optioneel · zelf gemaakt", uitleg: "Zelf gemaakt bij deze leeromgeving, niet van de opleiding. Handig om te oefenen, niet verplicht." }
};

// Indeling van één kop: soort (les | opdracht | bron) en tag (verplicht | zelf | null).
export function deelIn(kop, cfg = {}) {
  const soort = begintMet(kop, cfg.bron_koppen) ? "bron" : begintMet(kop, cfg.opdracht_koppen) ? "opdracht" : "les";
  const tag = soort === "bron" ? null : begintMet(kop, cfg.zelf_koppen) ? "zelf" : "verplicht";
  const noot = Object.entries(cfg.noten || {}).find(([p]) => begintMet(kop, [p]))?.[1] || "";
  return { soort, tag, noot };
}

// Knipt het verslag in lessen (##) en secties (###). Alleen de lessen uit `cfg.lessen`.
export function deelVerslag(md, cfg = {}) {
  const willen = new Set((cfg.lessen || []).map(l => Number(l.nr ?? l)));
  const regels = String(md ?? "").replace(/\r\n?/g, "\n").split("\n");
  const lessen = [];
  let les = null, sectie = null;
  const sluit = () => { if (les && sectie) les.secties.push({ ...sectie, md: sectie.md.join("\n").trim() }); sectie = null; };
  for (const regel of regels) {
    const h2 = regel.match(/^##\s+(.*)$/), h3 = regel.match(/^###\s+(.*)$/);
    if (h2) {
      sluit();
      const tekst = kopTekst(h2[1]);
      const m = /^Les\s+(\d+)\s*[–-]\s*(.+)$/.exec(tekst);
      les = m && willen.has(Number(m[1])) ? { nr: Number(m[1]), titel: m[2], intro: [], secties: [] } : null;
      if (les) lessen.push(les);
      continue;
    }
    if (!les) continue;
    if (h3) {
      sluit();
      const kop = kopTekst(h3[1]);
      sectie = { kop, ...deelIn(kop, cfg), md: [] };
      continue;
    }
    (sectie ? sectie.md : les.intro).push(regel);
  }
  sluit();
  for (const l of lessen) l.intro = l.intro.join("\n").trim();
  return lessen;
}

// Voegt de zelf gemaakte aanvullingen uit het vleugelbestand toe aan de juiste les.
// Een aanvulling met `na` komt direct na die kop; anders achteraan, maar vóór de bronnen.
export function metAanvullingen(lessen, aanvullingen = []) {
  return lessen.map(l => {
    const secties = [...l.secties];
    for (const a of aanvullingen.filter(x => Number(x.les) === l.nr)) {
      const s = { kop: a.kop, md: a.md, soort: a.soort || "les", tag: a.tag || "zelf", noot: a.noot || "", eigen: true };
      const na = a.na ? secties.findIndex(x => x.kop.startsWith(a.na)) : -1;
      const bron = secties.findIndex(x => x.soort === "bron");
      const plek = na >= 0 ? na + 1 : bron >= 0 ? bron : secties.length;
      secties.splice(plek, 0, s);
    }
    return { ...l, secties };
  });
}

// Telling voor de kop van een les: hoeveel stukken van elke tag.
export function telTags(secties) {
  const t = { verplicht: 0, zelf: 0 };
  for (const s of secties) if (s.tag in t) t[s.tag]++;
  return t;
}

// Agenda: per les of hij geweest is, vandaag is of nog komt, en welke de eerstvolgende is.
// Datums zonder tijdzone (zoals in het vleugelbestand) gelden als lokale tijd.
const dagVan = d => { const x = new Date(d); return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()); };
export function agendaStand(lessen = [], nu = new Date()) {
  const vandaag = dagVan(nu);
  const met = [...lessen].sort((a, b) => new Date(a.start) - new Date(b.start)).map(l => {
    const dag = dagVan(l.start);
    const status = dag < vandaag ? "geweest" : dag === vandaag ? (new Date(l.eind || l.start) < nu ? "geweest" : "vandaag") : "komend";
    return { ...l, status, dagen: Math.round((dag - vandaag) / 86400000) };
  });
  const volgende = met.find(l => l.status !== "geweest") || null;
  return { lessen: met, volgende };
}

// Opdrachten met stappenplan en uitwerking, uit data/verslagen/<module>.bioinformatica.md (de theorietab
// Bioinformatica). Elke "### Opdracht 11.1: titel" wordt één opdracht; de "####"-koppen eronder worden
// onderdelen: stappenplan, uitwerking of veelgemaakte fouten. "## Eindopdracht" en "## Aanpak eindopdracht"
// (Voorbereiding, Deel 1 t/m 7, Eindcontrole) komen apart. Theorie en bronnen slaan we over: die staan bij Lessen.
const soortVan = kop => /^stappenplan/i.test(kop) ? "stappen" : /uitwerking/i.test(kop) ? "uitwerking"
  : /^veelgemaakte fouten/i.test(kop) ? "fouten" : "anders";
const kopZonderOpmaak = s => s.replace(/\*\*/g, "").replace(/\\(.)/g, "$1").trim();

export function deelOpdrachten(md = "") {
  const uit = { lessen: [], eind: { md: "", stappen: [] }, open: "" };
  let les = null, opdr = null, deel = null, plek = null; // plek: waar losse regels heen gaan
  const regel = (doel, l) => { doel.md = doel.md ? `${doel.md}\n${l}` : l; };
  for (const ruw of String(md).replace(/\r\n?/g, "\n").split("\n")) {
    const k = /^(#{2,4})\s+(.*)$/.exec(ruw);
    if (k) {
      const niveau = k[1].length, kop = kopZonderOpmaak(k[2]);
      if (niveau === 2) {
        opdr = deel = null;
        const m = /^Les\s+(\d+)\s*[–-]\s*(.+)$/.exec(kop);
        if (m) { les = { nr: Number(m[1]), titel: m[2], opdrachten: [], extra: [] }; uit.lessen.push(les); plek = null; }
        else { les = null; plek = /^Eindopdracht$/i.test(kop) ? uit.eind : /^Aanpak eindopdracht/i.test(kop) ? (uit.eind.aanpak = { md: "" }) : /^Open vragen/i.test(kop) ? (uit.open = { md: "" }) : null; }
        continue;
      }
      if (niveau === 3) {
        deel = null;
        const m = /^Opdracht\s+(\d+\.\d+):\s*(.+)$/.exec(kop);
        if (les && m) { opdr = { nr: m[1], titel: m[2], vraag: "", delen: [] }; les.opdrachten.push(opdr); plek = null; continue; }
        if (les && /^Inleverlijst/i.test(kop)) { opdr = null; plek = { kop, md: "" }; les.extra.push(plek); continue; }
        if (!les && uit.eind.aanpak && plek !== uit.eind && plek !== uit.open) {
          opdr = { nr: "", titel: kop, vraag: "", delen: [] }; uit.eind.stappen.push(opdr); plek = null; continue;
        }
        if (plek === uit.eind) { regel(uit.eind, `#### ${kop}`); continue; }
        opdr = null; plek = null; continue; // theorie, bronnen, overzicht: niet hier
      }
      if (opdr) { deel = { kop, soort: soortVan(kop), md: "" }; opdr.delen.push(deel); continue; }
      if (plek) { regel(plek, `#### ${kop}`); continue; }
      continue;
    }
    if (deel) regel(deel, ruw);
    else if (opdr) opdr.vraag = opdr.vraag ? `${opdr.vraag}\n${ruw}` : ruw;
    else if (plek) regel(plek, ruw);
  }
  const trim = o => { for (const key of ["md", "vraag"]) if (typeof o[key] === "string") o[key] = o[key].trim(); };
  for (const l of uit.lessen) { l.opdrachten.forEach(o => { trim(o); o.delen.forEach(trim); }); l.extra.forEach(trim); }
  uit.eind.stappen.forEach(o => { trim(o); o.delen.forEach(trim); });
  trim(uit.eind); if (uit.eind.aanpak) trim(uit.eind.aanpak); if (uit.open) trim(uit.open);
  return uit;
}
