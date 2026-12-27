// Maakt data/plaatjes.json: per module de tekeningen voor de plaatjeskaarten, met de plek van de namen die de
// kaarten afdekken. Twee bronnen: tekeningen die er speciaal voor gemaakt zijn (tools/plaatfiguren, dit script
// schrijft ze naar img/plaatjes) en figuren uit de verslagen (PLAATJES hieronder). De plek wordt in een browser gemeten aan de <text> in de SVG zelf, voor de
// brede versie en voor de telefoonversie (-smal). Draaien na het wijzigen van een figuur of van PLAATJES:
//   node tools/plaatjes.js
// Van een verslagfiguur komen module en les uit het verslag waar hij in staat.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, rmSync } from "node:fs";
import { chromium } from "@playwright/test";
import { modules, metOverrides } from "./lib.js";

// Per figuur: titel en de namen om af te dekken. "a|b" = twee regels onder elkaar die samen één naam zijn.
// ["tekst", "naam"] = in de figuur staat iets anders dan het antwoord dat de kaart toont.
// Een derde tekst geldt voor de telefoonversie, als die er anders staat.
// Namen die ook leesbaar in de uitlegtekst van dezelfde figuur staan, horen hier niet (het script stopt dan);
// `lek` noemt de namen waarbij dat bekend is en niet erg, omdat de kaart naar de plek vraagt.
const PLAATJES = {
  "bio-figuren-functionele-groepen": ["Functionele groepen", ["Alcohol", "Ether", "Amine", "Aldehyde", "Keton", "Carbonzuur", "Ester", "Amide", "Fosfaat", "-ol", "-oxy-", "-amine", "-al", "-on", "-zuur", "-oaat", "-amide", "fosfo-"]],
  "bio-figuren-nauwkeurig-precies": ["Juist en precies", ["Juist én precies", "Precies, niet juist", "Juist, niet precies", "Niet juist, niet precies"]],
  "biomoleculen": ["De vier biomoleculen", ["Koolhydraten", "Lipiden", "Eiwitten", "Nucleïnezuren"]],
  "gramkleuring": ["Stappen van de Gramkleuring", ["Kristalviolet", "Lugol", "Ontkleuren", "Tegenkleuring"]],
  "cel-les01-bacterievormen": ["Vormen van bacteriën", ["coccen", "staaf", "spirillum", "spirocheet", "knopvormend", "filamenteus"]],
  "cel-les01-celwand": ["Gram-positieve en Gram-negatieve celwand", ["Gram-positief", "Gram-negatief", "peptidoglycaan (dik)", "peptidoglycaan (dun)", "lipoteichoïnezuur", "celwand", "cytoplasmamembraan", "cytoplasma", "O-antigeen", ["lipide A|= endotoxine", "lipide A (endotoxine)"], "porine", "buitenmembraan", "periplasma"]],
  "cel-les01-transport": ["Transport over het membraan bij bacteriën", ["Passief transport", "Actief transport", "ABC-transporter", "Groepstranslocatie"]],
  "cel-les01-aanhangsels": ["Aanhangsels van bacteriën", [["fimbriae: hechten", "fimbriae (hechten)", "fimbriae"], ["monotrich: één flagel", "monotrich (één flagel)", "monotrich"], ["peritrich: rondom", "peritrich (rondom flagellen)", "peritrich"]]],
  "cel-les01-resistentie": ["Resistentie tegen antibiotica", ["Afbreken", "Doelwit veranderen", "Effluxpomp", "Minder doorlaten"]],
  "cel-les02-zuurstofklassen": ["Bacteriën en zuurstof", [["Obligaat|aeroob", "obligaat aeroob", "Obligaat aeroob"], ["Obligaat|anaeroob", "obligaat anaeroob", "Obligaat anaeroob"], ["Facultatief|anaeroob", "facultatief anaeroob", "Facultatief anaeroob"], ["Micro-|aerofiel", "micro-aerofiel", "Micro- aerofiel"], ["Aerotolerant|anaeroob", "aerotolerant anaeroob", "Aerotolerant anaeroob"]]],
  "cel-les02-trofie-naamgeving": ["Naamgeving naar voeding", ["foto-", "chemo-", "litho-", "organo-", "auto-", "hetero-", "fotoautotroof", "chemoorganoheterotroof", "chemolithoautotroof"]],
  "secretieroute": ["De secretieroute", ["Ruw ER", "Transportblaasje", "Exocytose"]],
  "membraantransport": ["Transport door het membraan", ["Diffusie", "Gefaciliteerde|diffusie", "Actief transport", "Endocytose"]],
  "mitose": ["Fasen van de mitose", ["Profase", "Prometafase", "Metafase", "Anafase", "Telofase en|cytokinese"]],
  "cel-les06-lichtreacties": ["De lichtreacties", ["stroma", ["thylakoïdlumen · veel H⁺, lage pH", "thylakoïdlumen (veel H⁺, lage pH)"], "fotosysteem II", ["keten", "elektronentransportketen"], "fotosysteem I", "ATP-synthase", "NADP⁺ → NADPH", "ADP → ATP", "2 H₂O → O₂ + 4 H⁺"]],
  "cel-les06-calvincyclus": ["De calvincyclus", ["Fixatie", "Reductie", "Regeneratie"]],
  "celademhaling": ["De celademhaling", ["Glycolyse", "Pyruvaatoxidatie", "Citroenzuurcyclus", "Oxidatieve|fosforylering"]],
  "cel-les07-cytoskelet": ["Het cytoskelet", ["Microtubuli", "Microfilamenten", "Intermediaire filamenten"]],
  "cel-data-meetniveaus": ["Meetniveaus", ["Nominaal", "Ordinaal", "Interval", "Ratio"]],
  "cel-data-vsepr": ["Molecuulvormen (VSEPR)", ["Lineair", "Trigonaal vlak", "Tetraëder", "Trigonaal piramidaal", "Gebogen"]],
  "dna-les02-plasmide-onderdelen": ["Onderdelen van een expressieplasmide", ["promotor", "RBS", "insert", "terminator", "resistentiegen", "ori", "Ori", "Promotor", "RBS (Shine-Dalgarno)", "Insert in de MCS", "Terminator", "Resistentiegen"]],
  "dna-les02-gastheerbereik": ["Gastheerbereik van plasmiden", ["Narrow host", "Broad host", "Shuttle vector"]],
  "dna-les02-trizol": ["RNA isoleren met TRIzol", ["Lyseren", "Fasen scheiden", ["interfase: DNA", "interfase (DNA)"], ["organisch:|DNA, eiwit, vet", "organische fase (DNA, eiwit, vet)"]]],
  "dna-les02-drie-vormen": ["Drie vormen van een plasmide op gel", [["Nicked: loopt het traagst", "nicked (loopt het traagst)"], ["Lineair: ertussenin", "lineair (ertussenin)"], ["Supercoiled: loopt het snelst", "supercoiled (loopt het snelst)"]]],
  "dna-les02-dna-in-de-cel": ["Hoe DNA een cel in komt", ["Transformatie", "Conjugatie", "Transductie", "Transfectie"]],
  "dna-les03-pcr-cyclus": ["De PCR-cyclus", ["Denaturatie", "Annealing", "Extensie", "± 95 °C", "52–58 °C", "72 °C"]],
  "dna-les03-smeltcurve": ["De smeltcurve van een primer", [["Tm: 50% gebonden", "Tm (50% gebonden)"], ["Ta: 5 °C lager", "Ta (5 °C lager)"], "temperatuur"]],
  "dna-les03-secundaire-structuren": ["Secundaire structuren van primers", ["Hairpin", "Homodimeer", "Heterodimeer"]],
  "dna-les04-fusies": ["Fusies met een reporter of tag", ["Translationele fusie", "Promotorfusie", "Multicistronisch"]],
  "dna-les04-uiteinden": ["Uiteinden na restrictie", ["bot (blunt)", "5'-overhang: GATC", "3'-overhang: TGCA"]],
  "klonering": ["Stappen van het kloneren", ["Knippen", "Ligeren", "Transformeren", "Selecteren"]],
  "dna-les05-gateway": ["Gateway-klonering", ["attB1", "attB2", "attP1", "attP2", "attL1", "attL2", "attR1", "attR2"]],
  "dna-les07-blots": ["Southern, Northern en Western", [["Southern: DNA", "Southern (DNA)"], ["Northern: RNA", "Northern (RNA)"], ["Western: eiwit", "Western (eiwit)"]]],
  "dna-les07-capillair-blotten": ["Opbouw van een capillaire blot", ["Gewicht", "Stapel papieren handdoeken", "Membraan", "Gel", "Dikke filterpapieren brug", "bufferbak"], ["Membraan", "Gel"]],
  "dna-les07-probe-maken": ["Een probe maken", ["Nick translation", "Random priming", "random hexameren", "In-vitrotranscriptie"]],
  "dna-les08-beacon-scorpion": ["Molecular beacon en scorpion probe", ["Molecular beacon", "Scorpion probe", "blocker"]],
  "dna-les09-platforms": ["Sequencingplatforms", [["Illumina: kleur", "Illumina (kleur)"], ["Ion Torrent: lading", "Ion Torrent (lading)"], ["PacBio: lichtflits", "PacBio (lichtflits)"], ["Nanopore: stroom", "Nanopore (stroom)"], ["ZMW", "ZMW (zero-mode waveguide)"]]],
  "dna-les11-ortholoog-paraloog": ["Paralogen en orthologen", [["Paralogen: genduplicatie", "paralogen (genduplicatie)"], ["Orthologen: soortvorming", "orthologen (soortvorming)"]]],
  "dna-les12-blosum-pam": ["BLOSUM en PAM", ["BLOSUM", "PAM", "sterk verwant", "ver verwant", "nummer omlaag", "nummer omhoog"]],
  "dna-les13-clades": ["Soorten groepen in een boom", ["Monofyletisch", "Parafyletisch", "Polyfyletisch"]],
  "dna-les13-na-duplicatie": ["Wat er na een genduplicatie gebeurt", ["Gene redundancy", "Gene copy loss", "Neofunctionalisatie", "Subfunctionalisatie"]],
  "dna-les14-transitie-transversie": ["Transitie en transversie", ["purines", "pyrimidines", "transitie", ["transversie: van de ene groep naar de andere", "transversie"]]],
  "dna-les14-hgvs-opbouw": ["Opbouw van een HGVS-code", ["de referentie", "coderend DNA", "positie", "referentiebase", "jouw base"]],
  "dna-les14-intronpositie": ["Een intronpositie schrijven", ["c.701+76", "c.702−55"]],
  "dna-les14-dup-of-ins": ["Duplicatie of insertie", ["Duplicatie", "Insertie", "c.6dup", "c.5_6insA"]],
  "dogma": ["Van DNA naar eiwit", ["Replicatie", "Transcriptie", "Translatie", "Eiwit"]],
  "pcr": ["Stappen van de PCR", ["Denaturatie", "Annealing", "Extensie", "Herhalen"]],
  "ont-figuren-rna-processing": ["RNA-processing", ["Pre-mRNA", "Cap en staart", "Splicing"]],
  "ont-figuren-negatieve-controle": ["Negatieve controle van genen", [["Induceerbaar (lac)", "induceerbaar (lac)"], ["Repressibel (trp)", "repressibel (trp)"]]],
  "ont-figuren-translatie-cyclus": ["De cyclus van de translatie", ["Binnenkomen", "Binden", "Opschuiven"]],
  "ont-figuren-punnettvierkant": ["Punnettvierkant van Aa × Aa", ["AA", "Aa", "aa", "fenotype 3 : 1", "genotype 1 : 2 : 1"], ["AA", "Aa", "aa"]],
  "eiwitstructuur": ["Niveaus van eiwitstructuur", ["Primair", "Secundair", "Tertiair", "Quaternair", "α-helix", "β-sheet"]],
  "prak-figuren-afweerlinies": ["De drie afweerlinies", ["Barrières", "Aangeboren afweer", "Adaptieve afweer", "NK-cel", "T-cel", "B-cel"]],
  "prak-figuren-t-cel-of-b-cel": ["T-cellen en B-cellen", ["T-cellen", "B-cellen", "plasmacel", "cellulaire afweer", "humorale afweer"]],
  "prak-figuren-antilichaam": ["Opbouw van een antilichaam", ["antigeen", ["variabel deel: past op één antigeen", "variabel deel"], ["constant deel: hieraan herkennen afweercellen hem", "constant deel"]]],
  "sandwich-elisa": ["Stappen van een sandwich-ELISA", ["Vangen", "Monster", "Detectie", "Kleur meten"]],
  "sds-page": ["Stappen van SDS-PAGE", ["Denatureren", "Negatieve lading", "Lopen door de gel", "Kleuren en aflezen"]],
  "int-figuren-spijsvertering": ["Het spijsverteringskanaal", ["Mond", "Slokdarm", "Maag", "Dunne darm", "Dikke darm", "Pancreas en lever"]],
  "int-figuren-activeringsenergie": ["Activeringsenergie", ["zonder enzym", "met enzym", "ΔG blijft gelijk"]],
  "int-figuren-remming": ["Remming van enzymen", ["Competitieve remming", "Niet-competitieve remming"]],
  "int-figuren-celademhaling-overzicht": ["Overzicht van de celademhaling", ["Glycolyse", "Oxidatieve decarboxylering", "Citroenzuurcyclus", "Oxidatieve fosforylering"]]
};

const UIT = "data/plaatjes.json";
const slug = s => s.toLowerCase().replace(/α/g, "alfa").replace(/β/g, "beta").replace(/δ/g, "delta").replace(/\+/g, " plus ").replace(/−/g, " min ")
  .normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plat = s => s.replace(/\s+/g, " ").trim();

// Waar staat elke figuur: { naam: [{ mod, les }] }, uit de verslagen.
const plek = {};
for (const m of modules()) {
  if (!m.verslag || !existsSync(m.verslag)) continue;
  const lessen = new Set((metOverrides(m.bestand).data.lessen || []).map(l => l.nr));
  let les = 0;
  for (const r of readFileSync(m.verslag, "utf8").split("\n")) {
    const kop = r.match(/^##\s+\**Les (\d+)/); if (kop) { les = +kop[1]; continue; }
    for (const [, naam] of r.matchAll(/img\/figuren\/([a-z0-9-]+)\.svg/g)) {
      if (les && !lessen.has(les)) throw new Error(`${m.id}: les ${les} (bij ${naam}) staat niet in de moduledata`);
      (plek[naam] ||= []).push({ mod: m.id, les });
    }
  }
}

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage();
// Alle teksten van een SVG met hun plek, in eenheden van de viewBox.
async function teksten(bestand) {
  await page.setContent(`<body style="margin:0">${readFileSync(bestand, "utf8")}</body>`);
  return page.evaluate(() => {
    const svg = document.querySelector("svg"), vb = svg.viewBox.baseVal, r0 = svg.getBoundingClientRect(), s = vb.width / r0.width;
    return { b: vb.width, h: vb.height, t: [...svg.querySelectorAll("text")].map(e => { const r = e.getBoundingClientRect();
      return { s: e.textContent.replace(/\s+/g, " ").trim(), x: (r.left - r0.left) * s, y: (r.top - r0.top) * s, w: r.width * s, h: r.height * s }; }) };
  });
}
// De vlakken van één versie: elke plek waar de naam staat.
function vlakken({ b, h, t }, namen, lek, waar, smalle) {
  const gebruikt = new Set(), uit = [];
  for (const n of namen) {
    const [tekst, label] = Array.isArray(n) ? [smalle && n[2] || n[0], n[1]] : [n, n.replace(/-\|/g, "-").replace(/\|/g, " ")];
    const delen = tekst.split("|"); let gevonden = 0;
    for (let i = 0; i + delen.length <= t.length; i++) {
      if (!delen.every((d, k) => t[i + k].s === d && !gebruikt.has(i + k))) continue;
      const stuk = delen.map((_, k) => (gebruikt.add(i + k), t[i + k]));
      // Ruim genoeg voor een iets breder lettertype op een ander apparaat, en binnen de figuur.
      const x0 = Math.max(0, Math.min(...stuk.map(q => q.x)) - 6), x1 = Math.min(b, Math.max(...stuk.map(q => q.x + q.w)) + 6);
      const y0 = Math.max(0, Math.min(...stuk.map(q => q.y)) - 1), y1 = Math.min(h, Math.max(...stuk.map(q => q.y + q.h)) + 1);
      if (x1 - x0 < 5 || y1 - y0 < 5 || y0 > h - 10) fouten.push(`${waar}: "${tekst}" valt buiten de figuur`);
      const pc = (v, tot) => +(v / tot * 100).toFixed(2);
      uit.push({ label, vak: [pc(x0, b), pc(y0, h), pc(x1 - x0, b), pc(y1 - y0, h)] }); gevonden++;
    }
    if (!gevonden) fouten.push(`${waar}: "${tekst}" staat niet in de figuur`);
  }
  const zichtbaar = plat(t.filter((_, i) => !gebruikt.has(i)).map(q => q.s).join(" "));
  for (const { label } of uit) {
    const kern = plat(label.replace(/\s*\(.*\)$/, "")).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!lek.includes(label) && new RegExp(`(?<![\\p{L}\\p{N}])${kern}(?![\\p{L}\\p{N}])`, "iu").test(zichtbaar)) fouten.push(`${waar}: "${label}" is ook leesbaar in de rest van de figuur`);
  }
  return uit;
}

const uit = Object.fromEntries(modules().map(m => [m.id, []])), fouten = [];
let n = 0, k = 0;
for (const [naam, [titel, namen, lek = []]] of Object.entries(PLAATJES)) {
  if (!plek[naam]) throw new Error(`${naam}: staat in geen enkel verslag`);
  const src = `img/figuren/${naam}.svg`, srcSmal = `img/figuren/${naam}-smal.svg`;
  const breed = await teksten(src), smal = await teksten(srcSmal);
  const a = vlakken(breed, namen, lek, naam), c = vlakken(smal, namen, lek, `${naam}-smal`, true);
  if (a.length !== c.length || a.some((v, i) => v.label !== c[i].label)) fouten.push(`${naam}: brede en smalle versie hebben andere namen`);
  const tel = {};
  const vl = a.map((v, i) => { const s = slug(v.label) || `n${i + 1}`; tel[s] = (tel[s] || 0) + 1;
    return { id: tel[s] > 1 ? `${s}-${tel[s]}` : s, label: v.label, vak: v.vak, smal: c[i]?.vak }; });
  for (const p of plek[naam].filter((p, i, l) => l.findIndex(q => q.mod === p.mod) === i)) {
    (uit[p.mod] ||= []).push({ id: naam, titel, les: p.les, src, b: breed.b, h: breed.h, smal: { src: srcSmal, b: smal.b, h: smal.h }, vlakken: vl });
    n++; k += vl.length;
  }
}
// Tekeningen speciaal voor de kaarten: één versie voor elk scherm.
const EIGEN = { "de-cel": "de-cel", biomoleculen: "biomoleculen-labveiligheid", "dna-ontrafeld": "dna-ontrafeld", "dna-kraak-de-code": "dna-kraak-de-code", "eiwitten-in-de-praktijk": "eiwitten-in-de-praktijk", "eiwitten-in-interactie": "eiwitten-in-interactie" };
const MAP = "img/plaatjes"; mkdirSync(MAP, { recursive: true });
const gemaakt = new Set();
for (const [bestand, mod] of Object.entries(EIGEN)) {
  const lessen = new Set((metOverrides(modules().find(m => m.id === mod).bestand).data.lessen || []).map(l => l.nr));
  for (const [naam, f] of Object.entries((await import(`./plaatfiguren/${bestand}.js`)).default)) {
    const src = `${MAP}/${naam}.svg`, id = `t-${naam}`;
    if (!lessen.has(f.les)) fouten.push(`${naam}: les ${f.les} bestaat niet in ${mod}`);
    writeFileSync(src, f.svg + "\n"); gemaakt.add(`${naam}.svg`);
    const vl = vlakken(await teksten(src), f.namen, f.lek || [], naam).map(v => ({ id: slug(v.label), label: v.label, vak: v.vak }));
    if (vl.length !== f.namen.length || new Set(vl.map(v => v.id)).size !== vl.length) fouten.push(`${naam}: een naam komt twee keer voor`);
    // Namen mogen elkaar niet raken: anders dekt het ene vlak een stuk van de andere naam af.
    vl.forEach((a, i) => vl.slice(i + 1).forEach(c => { const [x, y, w, d] = a.vak, [p, q, r, s] = c.vak; if (x < p + r && p < x + w && y < q + s && q < y + d) fouten.push(`${naam}: "${a.label}" en "${c.label}" overlappen`); }));
    (uit[mod] ||= []).unshift({ id, titel: f.titel, les: f.les, src, b: f.b, h: f.h, vlakken: vl });
    n++; k += vl.length;
  }
}
for (const oud of readdirSync(MAP)) if (!gemaakt.has(oud)) rmSync(`${MAP}/${oud}`);
await browser.close();
if (fouten.length) { console.error(fouten.join("\n")); process.exit(1); }
for (const l of Object.values(uit)) l.sort((a, b) => a.les - b.les);
writeFileSync(UIT, `{\n${Object.entries(uit).map(([m, l]) => `"${m}": [\n${l.map(f => JSON.stringify(f)).join(",\n")}\n]`).join(",\n")}\n}\n`);
console.log(`${UIT}: ${n} plaatjes, ${k} kaarten`);
