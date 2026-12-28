// Immunologietrainer (#174): cellen, cytokinen, antistoffen en testen, met eigen tekeningen van testuitslagen.
import { kies, heel, opties } from "./kern.js";

export const GROEPEN = [["cel", "Cellen"], ["cyto", "Cytokinen"], ["ig", "Antistoffen"], ["test", "Testen: hoe werkt het?"], ["uitslag", "Uitslagen lezen"]];

// Cellen: [id, naam, deel, wat hij doet, kenmerk (merker of uiterlijk), lijkt]
const C = (id, naam, deel, doet, merk, lijkt) => ({ id, naam, deel, doet, merk, lijkt });
export const cellen = [
  C("neutrofiel", "Neutrofiel", "aangeboren", "Komt als eerste in grote aantallen naar een ontsteking en eet bacteriën op", "Een kern met drie tot vijf lobben; de meest voorkomende witte bloedcel", ["macrofaag", "eosinofiel", "monocyt"]),
  C("monocyt", "Monocyt", "aangeboren", "Reist door het bloed en wordt in het weefsel een macrofaag", "CD14; een grote niervormige kern", ["macrofaag", "neutrofiel", "dendriet"]),
  C("macrofaag", "Macrofaag", "aangeboren", "Eet ziekteverwekkers en dode cellen op in het weefsel en slaat alarm met TNF-α, IL-1 en IL-6", "CD68; ontstaat uit een monocyt", ["neutrofiel", "dendriet", "mestcel"]),
  C("dendriet", "Dendritische cel", "aangeboren", "Brengt antigeen van het weefsel naar de lymfeklier en activeert daar naïeve T-cellen", "CD11c en veel MHC-II; lange uitlopers", ["macrofaag", "bcel", "monocyt"]),
  C("mestcel", "Mestcel", "aangeboren", "Laat in het weefsel histamine vrij als antigeen de IgE op zijn oppervlak verbindt", "FcεRI en CD117; veel korrels, zit in het weefsel", ["eosinofiel", "macrofaag", "neutrofiel"]),
  C("eosinofiel", "Eosinofiel", "aangeboren", "Valt parasitaire wormen aan met giftige eiwitten uit zijn korrels en speelt mee bij astma", "Een kern met twee lobben en oranjerode korrels", ["neutrofiel", "mestcel", "macrofaag"]),
  C("nk", "NK-cel", "aangeboren", "Doodt cellen die te weinig MHC-I tonen, zonder eerdere kennismaking", "CD56, zonder CD3", ["ctl", "th1", "neutrofiel"]),
  C("ctl", "Cytotoxische T-cel", "verworven", "Doodt een geïnfecteerde cel nadat hij een peptide op MHC-I heeft herkend", "CD3 en CD8", ["nk", "th1", "treg"]),
  C("th1", "Th1-cel", "verworven", "Activeert macrofagen met IFN-γ tegen ziekteverwekkers binnen de cel", "CD4 en transcriptiefactor T-bet", ["th2", "th17", "ctl"]),
  C("th2", "Th2-cel", "verworven", "Stuurt met IL-4, IL-5 en IL-13 de afweer tegen wormen en de allergische reactie", "CD4 en transcriptiefactor GATA3", ["th1", "th17", "treg"]),
  C("th17", "Th17-cel", "verworven", "Trekt met IL-17 neutrofielen aan tegen bacteriën en schimmels op slijmvliezen", "CD4 en transcriptiefactor RORγt", ["th1", "th2", "treg"]),
  C("treg", "Regulatoire T-cel", "verworven", "Remt andere T-cellen en voorkomt zo auto-immuniteit", "CD4, CD25 en transcriptiefactor FOXP3", ["th17", "th2", "th1"]),
  C("tfh", "Folliculaire T-helpercel", "verworven", "Helpt B-cellen in het kiemcentrum bij klassewisseling en affiniteitsrijping", "CD4, CXCR5 en transcriptiefactor BCL6", ["th2", "treg", "bcel"]),
  C("bcel", "B-cel", "verworven", "Herkent vrij antigeen met een antistof op zijn membraan en toont het op MHC-II", "CD19 en CD20", ["plasma", "dendriet", "tfh"]),
  C("plasma", "Plasmacel", "verworven", "Maakt en scheidt grote hoeveelheden van één antistof uit", "CD138; veel ruw ER en een kern met wielspaakpatroon", ["bcel", "tfh", "macrofaag"])
];
const CEL = Object.fromEntries(cellen.map(c => [c.id, c]));

// Cytokinen: [naam, belangrijkste bron, effect, lijkt]
const K = (id, naam, bron, effect, lijkt) => ({ id, naam, bron, effect, lijkt });
export const cytokinen = [
  K("il1", "IL-1β", "Macrofagen, na knippen door caspase-1 in het inflammasoom", "Geeft koorts en maakt vaatwanden plakkerig voor witte bloedcellen; komt vrij via het inflammasoom", ["il2", "il10", "ifng"]),
  K("il2", "IL-2", "Geactiveerde T-cellen", "Laat T-cellen delen; de receptor bevat CD25", ["il4", "il7", "il12"]),
  K("il4", "IL-4", "Th2-cellen en mestcellen", "Zet B-cellen aan tot de wissel naar IgE en stuurt T-cellen naar Th2", ["il5", "il12", "ifng"]),
  K("il5", "IL-5", "Th2-cellen", "Laat eosinofielen rijpen en overleven", ["il4", "il17", "gcsf"]),
  K("il6", "IL-6", "Macrofagen en veel andere cellen", "Zet de lever aan tot acutefase-eiwitten zoals CRP", ["il8", "il10", "il7"]),
  K("il7", "IL-7", "Stromacellen in beenmerg en thymus", "Houdt de ontwikkeling en overleving van lymfocyten in stand", ["il2", "il6", "gcsf"]),
  K("il8", "IL-8 (CXCL8)", "Macrofagen en epitheel", "Trekt neutrofielen aan; het is een chemokine", ["il6", "il17", "il5"]),
  K("il10", "IL-10", "Regulatoire T-cellen en macrofagen", "Remt de ontsteking door macrofagen en dendritische cellen te dempen", ["il12", "tnf", "il6"]),
  K("il12", "IL-12", "Dendritische cellen en macrofagen", "Stuurt naïeve T-cellen naar Th1 en activeert NK-cellen", ["il4", "il10", "il2"]),
  K("il17", "IL-17A", "Th17-cellen", "Laat epitheel stoffen maken die neutrofielen aantrekken, tegen bacteriën en schimmels op slijmvliezen", ["il5", "il12", "il2"]),
  K("ifna", "IFN-α en IFN-β", "Cellen met een virusinfectie en plasmacytoïde dendritische cellen", "Brengen buurcellen in een antivirale toestand die de aanmaak van viruseiwit remt", ["ifng", "tnf", "il12"]),
  K("ifng", "IFN-γ", "Th1-cellen, NK-cellen en cytotoxische T-cellen", "Activeert macrofagen om opgenomen bacteriën te doden", ["ifna", "il10", "il4"]),
  K("tnf", "TNF-α", "Macrofagen", "Maakt vaten doorlaatbaar; veel ervan in het bloed geeft septische shock", ["tgfb", "il10", "ifna"]),
  K("tgfb", "TGF-β", "Regulatoire T-cellen en veel andere cellen", "Remt de deling van T-cellen en stuurt B-cellen naar IgA", ["tnf", "il4", "il2"]),
  K("gcsf", "G-CSF", "Macrofagen, endotheel en fibroblasten", "Laat het beenmerg meer neutrofielen maken", ["il7", "il5", "il8"])
];
const CYT = Object.fromEntries(cytokinen.map(c => [c.id, c]));

export const antistoffen = [
  { id: "IgG", vorm: "Monomeer", kenmerk: "De meest voorkomende antistof in het bloed; gaat door de placenta naar het kind" },
  { id: "IgM", vorm: "Pentameer", kenmerk: "De eerste antistof bij een nieuwe infectie; activeert complement heel sterk" },
  { id: "IgA", vorm: "Dimeer in slijm, monomeer in bloed", kenmerk: "De belangrijkste antistof in speeksel, tranen, moedermelk en darmslijm" },
  { id: "IgE", vorm: "Monomeer", kenmerk: "Zit vast op mestcellen; betrokken bij allergie en afweer tegen wormen" },
  { id: "IgD", vorm: "Monomeer", kenmerk: "Zit vooral samen met IgM op het membraan van naïeve B-cellen; er is heel weinig van in het bloed" }
];
// Losse vragen over antistoffen: [id, vraag, juist, fout, uitleg]
const IGVRAAG = [
  ["recent", "In een serum vind je IgM tegen een virus, maar nog geen IgG. Wat past daarbij?", "Een recente eerste infectie", ["Een infectie van jaren geleden", "Een allergie voor het virus", "Een vaccinatie die al vaak is herhaald"], "IgM komt als eerste, na ongeveer een week. IgG volgt later en blijft lang aanwezig. IgM-testen geven soms een vals-positieve uitslag, dus een tweede monster is nuttig."],
  ["fab", "Welk deel van een antistof bindt het antigeen?", "Het Fab-deel, met de variabele domeinen van de zware en de lichte keten", ["Het Fc-deel, met de constante domeinen van de zware keten", "Het scharnier tussen de zware ketens", "De suikers aan de zware keten"], "Het Fc-deel bindt juist aan Fc-receptoren op cellen en aan complement."],
  ["mono", "Wat is een monoklonale antistof?", "Antistof van één B-celkloon, die één epitoop herkent", ["Een mengsel van antistoffen uit het serum van één dier", "Een antistof met maar één bindingsplaats", "Een antistof die alleen IgM kan zijn"], "Een polyklonaal serum bevat antistoffen van veel klonen tegen verschillende epitopen van hetzelfde antigeen."],
  ["kruis", "Een antistof bindt ook aan een eiwit dat op het doel lijkt. Hoe heet dat?", "Kruisreactiviteit", ["Affiniteitsrijping", "Neutralisatie", "Klassewisseling"], "Het tweede eiwit heeft een epitoop met dezelfde of bijna dezelfde vorm. Bij immunologische drugstesten is dit een bekende oorzaak van vals-positieve uitslagen."],
  ["klasse", "Wat verandert er bij klassewisseling, bijvoorbeeld van IgM naar IgG?", "Het constante deel van de zware keten", ["De bindingsplaats voor het antigeen", "De lichte keten", "Het antigeen dat de B-cel herkent"], "De B-cel herkent nog steeds hetzelfde antigeen, maar het Fc-deel krijgt een andere taak."]
];

// Testen: [id, naam, principe, waarvoor, lijkt, tekening?]
const X = (id, naam, principe, waarvoor, lijkt) => ({ id, naam, principe, waarvoor, lijkt });
export const testen = [
  X("direct", "Directe ELISA", "Antigeen zit op de plaat; één antistof met enzym bindt er direct aan", "Snel een antigeen aantonen met één gelabelde antistof", ["indirect", "sandwich", "competitie"]),
  X("indirect", "Indirecte ELISA", "Antigeen zit op de plaat; antistof uit het serum bindt eraan en een tweede antistof met enzym bindt aan die eerste", "Antistoffen in het serum van een patiënt aantonen", ["direct", "sandwich", "competitie"]),
  X("sandwich", "Sandwich-ELISA", "Een vangantistof zit op de plaat; het antigeen komt klem te zitten tussen de vangantistof en een antistof met enzym", "De hoeveelheid van een eiwit in een ruw monster meten, zoals een cytokine", ["direct", "indirect", "competitie"]),
  X("competitie", "Competitieve ELISA", "Antigeen uit het monster en gelabeld antigeen strijden om dezelfde antistof", "Een klein molecuul meten waar maar één antistof tegelijk op past, zoals een drug", ["sandwich", "direct", "indirect"]),
  X("elispot", "ELISpot", "Cellen liggen op een membraan met vangantistof; elke cel die het cytokine maakt, laat een vlek achter", "Tellen hoeveel cellen een bepaald cytokine uitscheiden", ["flow", "sandwich", "ihc"]),
  X("flow", "Flowcytometrie", "Cellen met fluorescerende antistoffen stromen één voor één langs een laser", "Celtypen in bloed tellen op grond van hun merkers", ["elispot", "ihc", "western"]),
  X("western", "Western blot", "Eiwitten worden op grootte gescheiden, op een membraan overgebracht en met een antistof aangetoond", "Eén eiwit aantonen en tegelijk zien hoe groot het is", ["sandwich", "ihc", "ouchterlony"]),
  X("ihc", "Immunohistochemie", "Een antistof met enzym kleurt het antigeen aan op de plek waar het in de coupe zit", "Zien waar in een weefsel een eiwit zit", ["flow", "western", "elispot"]),
  X("lateral", "Laterale-flowtest", "Het monster trekt door een strip langs vastgezette antistoffen; gekleurde deeltjes vormen een lijn", "Zonder apparatuur binnen een kwartier een ja of nee krijgen", ["direct", "ouchterlony", "agglutinatie"]),
  X("ouchterlony", "Ouchterlony (dubbele immunodiffusie)", "Antigeen en antistof diffunderen in een gel naar elkaar toe en vormen een lijn van neerslag", "Nagaan of bloed van een mens of van een dier komt, met antiserum per soort", ["agglutinatie", "western", "lateral"]),
  X("agglutinatie", "Hemagglutinatie", "Antistoffen verbinden rode bloedcellen, zodat ze zichtbaar klonteren", "Een bloedgroep bepalen", ["ouchterlony", "flow", "lateral"])
];
const TST = Object.fromEntries(testen.map(t => [t.id, t]));

// ---------- Tekeningen ----------
const f = n => (+n).toFixed(1);
const svg = (b, h, titel, inh) => `<svg class="im" viewBox="0 0 ${b} ${h}" role="img" aria-label="${titel}">${inh}</svg>`;
const tekst = (x, y, t, anker = "middle", k = "") => `<text x="${f(x)}" y="${f(y)}" text-anchor="${anker}" class="im-t ${k}">${t}</text>`;
// Een antistof als Y; (x, y) is de voet, hoek in graden, vlag = enzym.
const anti = (x, y, k, { g = 0, enzym = false } = {}) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M0 0V-20M0 -20L-13 -38M0 -20L13 -38" class="im-a ${k}"/>${enzym ? '<circle cx="11" cy="-9" r="8" class="im-e"/><path d="M0 -9h4" class="im-a"/>' : ""}</g>`;
const ag = (x, y) => `<path d="M${x} ${y - 9}l10 9l-10 9l-10 -9z" class="im-ag"/>`;
const TEK = {
  direct: x => ag(x, 151) + anti(x, 104, "k2", { g: 180, enzym: true }),
  indirect: x => ag(x, 151) + anti(x, 104, "k1", { g: 180 }) + anti(x, 66, "k2", { g: 180, enzym: true }),
  sandwich: x => anti(x, 160, "k1") + ag(x, 113) + anti(x, 66, "k2", { g: 180, enzym: true }),
  competitie: (x, i) => anti(x, 160, "k1") + ag(x, 113) + (i % 2 ? `<circle cx="${x + 16}" cy="106" r="8" class="im-e"/>` : "")
};
export function svgElisa(id, titel = "Schema van een ELISA in een putje") {
  const legenda = [['<path d="M12 -9l9 9l-9 9l-9 -9z" class="im-ag"/>', "antigeen"], ['<path d="M12 9V0M12 0L5 -9M12 0L19 -9" class="im-a k1"/>', "antistof"], ['<circle cx="12" cy="0" r="8" class="im-e"/>', "enzym"]];
  return svg(420, 212, titel, `<path d="M30 24V160H390V24" class="im-put"/>${[90, 210, 330].map((x, i) => TEK[id](x, i)).join("")}${legenda.map(([t, n], i) => `<g transform="translate(${50 + i * 120} 192)">${t}</g>${tekst(80 + i * 120, 197, n, "start")}`).join("")}`);
}
const strip = (c, t) => svg(420, 120, "Getekende teststrip", `<rect x="20" y="22" width="380" height="66" rx="10" class="im-vak"/><circle cx="80" cy="55" r="18" class="im-wit"/><rect x="170" y="36" width="190" height="38" rx="4" class="im-wit"/>${t ? '<path d="M230 38v34" class="im-lijn"/>' : ""}${c ? '<path d="M300 38v34" class="im-lijn"/>' : ""}${tekst(230, 108, "T")}${tekst(300, 108, "C")}${tekst(80, 108, "monster")}`);
function bloed(groep, rh) {
  const klont = { A: groep.includes("A"), B: groep.includes("B"), D: rh };
  const vak = (x, naam, k) => {
    const c = `<circle cx="${x}" cy="62" r="42" class="im-wit"/>`;
    const p = k ? Array.from({ length: 19 }, (_, i) => { const h = i * 2.4, r = 8 * Math.sqrt(i) * .95; return `<circle cx="${f(x + Math.cos(h) * r)}" cy="${f(62 + Math.sin(h) * r)}" r="${3 + (i * 7 % 3)}" class="im-rood"/>`; }).join("") : `<circle cx="${x}" cy="62" r="36" class="im-egaal"/>`;
    return c + p + tekst(x, 126, naam);
  };
  return svg(420, 136, "Getekende bloedgroepkaart met drie velden: anti-A, anti-B en anti-D", vak(75, "anti-A", klont.A) + vak(210, "anti-B", klont.B) + vak(345, "anti-D", klont.D));
}
// Dubbele immunodiffusie: antiserum onderaan, twee monsters bovenaan. De lijnen liggen halverwege.
const OUCH = {
  gelijk: '<path d="M120 158Q160 122 210 112Q260 122 300 158" class="im-neer"/>',
  anders: '<path d="M112 146Q170 128 268 92" class="im-neer"/><path d="M308 146Q250 128 152 92" class="im-neer"/>',
  deels: '<path d="M120 158Q160 122 210 112Q260 122 300 158" class="im-neer"/><path d="M210 112L262 84" class="im-neer"/>',
  een: '<path d="M112 146Q160 126 232 104" class="im-neer"/>'
};
const ouchterlony = id => svg(420, 240, "Getekende gel met drie gaatjes en neerslaglijnen", `<rect x="40" y="10" width="340" height="220" rx="8" class="im-vak"/>${[[110, 72, "1"], [310, 72, "2"], [210, 188, "As"]].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="24" class="im-wit"/>${tekst(x, y + 5, t)}`).join("")}${OUCH[id]}`);
// Dotplot met vier kwadranten; q = aantallen linksboven, rechtsboven, linksonder, rechtsonder (samen 100).
function dotplot(rng, q, xas, yas) {
  const mid = [[130, 82], [300, 82], [130, 212], [300, 212]], punt = (cx, cy) => { const a = rng() * 6.283, r = Math.sqrt(-Math.log(1 - rng() * .95)); return `<circle cx="${f(Math.max(64, Math.min(376, cx + Math.cos(a) * r * 27)))}" cy="${f(Math.max(24, Math.min(266, cy + Math.sin(a) * r * 22)))}" r="2.1"/>`; };
  return svg(400, 310, `Dotplot van ${xas} tegen ${yas}, met de percentages per kwadrant`, `<rect x="56" y="16" width="328" height="258" class="im-wit"/><path d="M215 16V274M56 147H384" class="im-kruis"/><g class="im-punt">${q.flatMap((n, i) => Array.from({ length: Math.round(n * 2.6) }, () => punt(...mid[i]))).join("")}</g>${[[64, 34, "start"], [376, 34, "end"], [64, 266, "start"], [376, 266, "end"]].map(([x, y, a], i) => `<rect x="${a === "start" ? x - 3 : x - 35}" y="${y - 14}" width="38" height="19" class="im-label"/>${tekst(x, y, `${q[i]}%`, a, "vet")}`).join("")}${tekst(220, 300, `${xas} →`)}<g transform="translate(34 145) rotate(-90)">${tekst(0, 0, `${yas} →`)}</g>`);
}

const DOOR = "Schematische tekening, gemaakt voor deze app.";
const klein = s => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
export function pool() {
  const uit = [], mc = (key, groep, vraag, juist, fout, uitleg, extra = {}) => uit.push({ key, groep, maak: rng => { const o = opties(rng, juist, fout); return { vraag, opties: o.lijst, juist: o.juist, uitleg, ...(typeof extra === "function" ? extra(rng) : extra) }; } });
  for (const c of cellen) {
    const u = `<b>${c.naam}</b> (${c.deel}). ${c.doet}. Kenmerk: ${klein(c.merk)}.`, l = c.lijkt.map(i => CEL[i]);
    mc(`cel:${c.id}`, "cel", `Welke cel is dit? <b>${c.doet}.</b>`, c.naam, l.map(x => x.naam), u);
    mc(`doet:${c.id}`, "cel", `Wat doet een <b>${klein(c.naam)}</b>?`, c.doet, l.map(x => x.doet), u);
    mc(`merk:${c.id}`, "cel", `Welke cel herken je hieraan: <b>${klein(c.merk)}</b>?`, c.naam, l.map(x => x.naam), u);
  }
  for (const k of cytokinen) {
    const u = `<b>${k.naam}.</b> ${k.effect}. Belangrijkste bron: ${klein(k.bron)}.`, l = k.lijkt.map(i => CYT[i]);
    mc(`cyto:${k.id}`, "cyto", `Welk cytokine hoort hierbij? <b>${k.effect}.</b>`, k.naam, l.map(x => x.naam), u);
    mc(`effect:${k.id}`, "cyto", `Wat is een belangrijk effect van <b>${k.naam}</b>?`, k.effect, l.map(x => x.effect), u);
  }
  for (const a of antistoffen) {
    const rest = antistoffen.filter(x => x !== a), u = `<b>${a.id}.</b> ${a.kenmerk}. Vorm: ${klein(a.vorm)}.`;
    mc(`ig:${a.id}`, "ig", `Welke antistofklasse is dit? <b>${a.kenmerk}.</b>`, a.id, rest.map(x => x.id), u);
    mc(`kenmerk:${a.id}`, "ig", `Wat past bij <b>${a.id}</b>?`, a.kenmerk, rest.map(x => x.kenmerk), u);
  }
  for (const [id, vraag, juist, fout, waarom] of IGVRAAG) mc(`igv:${id}`, "ig", vraag, juist, fout, `<b>${juist}.</b> ${waarom}`);
  for (const t of testen) {
    const l = t.lijkt.map(i => TST[i]), u = `<b>${t.naam}.</b> ${t.principe}. Je gebruikt hem voor: ${klein(t.waarvoor)}.`;
    mc(`keuze:${t.id}`, "test", `Welke test kies je hiervoor: <b>${klein(t.waarvoor)}</b>?`, t.naam, l.map(x => x.naam), u);
    mc(`principe:${t.id}`, "test", `Hoe werkt deze test: <b>${t.naam}</b>?`, t.principe, l.map(x => x.principe), u);
    if (TEK[t.id]) mc(`schema:${t.id}`, "test", "Welke ELISA is hier getekend?", t.naam, l.map(x => x.naam), u, { beeld: svgElisa(t.id), bron: DOOR });
  }
  // Uitslagen
  const STRIP = [["positief", true, true, "Positief: het antigeen is aangetoond", "Er zijn twee lijnen. Ook een zwakke testlijn telt."], ["negatief", true, false, "Negatief: het antigeen is niet aangetoond", "Alleen de controlelijn is er. Er kan nog steeds een hoeveelheid onder de detectiegrens in zitten."],
    ["ongeldig", false, true, "Ongeldig: de test moet over", "Zonder controlelijn weet je niet of het monster goed door de strip is getrokken, ook niet als er een testlijn is."]];
  for (const [id, c, t, juist, waarom] of STRIP) mc(`strip:${id}`, "uitslag", "Dit is een laterale-flowtest van het <b>sandwichtype</b>, zoals een zelftest voor een virus. Wat is de uitslag?", juist, STRIP.map(s => s[3]), `<b>${juist}.</b> ${waarom}`, { beeld: strip(c, t), bron: DOOR });
  const POS = "Positief: er zit drug in het monster", NEG = "Negatief: er is geen drug boven de grenswaarde";
  mc("strip:drugpos", "uitslag", "Dit is een laterale-flowtest voor een <b>drug</b>, van het <b>competitieve type</b>. Wat is de uitslag?", POS, [NEG, "Ongeldig: de test moet over"], `<b>${POS}.</b> De drug uit het monster bezet de gekleurde antistoffen, die daardoor niet meer aan de testlijn binden. Bij dit type betekent <b>geen testlijn</b> dus positief. Bevestig zo'n uitslag met massaspectrometrie.`, { beeld: strip(true, false), bron: DOOR });
  mc("strip:drugneg", "uitslag", "Dit is een laterale-flowtest voor een <b>drug</b>, van het <b>competitieve type</b>. Wat is de uitslag?", NEG, [POS, "Ongeldig: de test moet over"], `<b>${NEG}.</b> Er is geen drug om de gekleurde antistoffen te bezetten, dus die binden aan de testlijn. Bij dit type betekent een testlijn negatief.`, { beeld: strip(true, true), bron: DOOR });
  for (const g of ["A", "B", "AB", "0"]) uit.push({ key: `bloed:${g}`, groep: "uitslag", maak: rng => {
    const rh = rng() < .6, naam = (x, r) => `${x} ${r ? "positief" : "negatief"}`, o = opties(rng, naam(g, rh), [naam(g, !rh), ...["A", "B", "AB", "0"].filter(x => x !== g).map(x => naam(x, rh))]);
    return { vraag: "Welke bloedgroep is dit? Rode bloedcellen zijn gemengd met drie antisera.", beeld: bloed(g, rh), opties: o.lijst, juist: o.juist,
      uitleg: `<b>${naam(g, rh)}.</b> Klontering betekent dat het antigeen op de cellen zit. ${g === "0" ? "Er is geen klontering met anti-A en anti-B, dus beide antigenen ontbreken." : `Er is klontering met ${[...g].map(x => `anti-${x}`).join(" en ")}.`} Met anti-D is er ${rh ? "ook klontering: resus positief" : "geen klontering: resus negatief"}.`, bron: DOOR }; } });
  const OU = [["gelijk", "De monsters bevatten hetzelfde antigeen", "De twee lijnen lopen in één boog door. Dit heet volledige identiteit."], ["anders", "De monsters bevatten twee verschillende antigenen, beide herkend door het antiserum", "De lijnen kruisen elkaar zonder elkaar te storen. Dit heet geen identiteit."],
    ["deels", "De antigenen lijken op elkaar, maar één monster mist een deel van de epitopen", "De lijnen lopen in elkaar over met een uitloper (spoor). Dit heet gedeeltelijke identiteit, bijvoorbeeld bij verwante diersoorten."], ["een", "Alleen monster 1 bevat het antigeen", "Er is één lijn, tussen monster 1 en het antiserum. Met antiserum tegen menselijk eiwit wijst dit bij monster 1 op bloed van een mens."]];
  for (const [id, juist, waarom] of OU) mc(`ouch:${id}`, "uitslag", "Ouchterlony-test: in gaatje <b>1</b> en <b>2</b> zit een monster, in <b>As</b> het antiserum. Wat zie je?", juist, OU.map(x => x[1]), `<b>${juist}.</b> ${waarom}`, { beeld: ouchterlony(id), bron: DOOR });
  // Flowcytometrie: kwadranten
  const FLOW = [["helper", "T-helpercellen", 3, "CD4 wel en CD8 niet"], ["cyto", "cytotoxische T-cellen", 0, "CD8 wel en CD4 niet"]];
  for (const [id, naam, i, waarom] of FLOW) uit.push({ key: `flow:${id}`, groep: "uitslag", maak: rng => {
    const h = heel(rng, 50, 66), c = heel(rng, 20, 30), beide = heel(rng, 1, 3), q = [c, beide, 100 - h - c - beide, h];
    return { vraag: `Je hebt alleen CD3-positieve cellen geselecteerd. Hoeveel procent daarvan zijn <b>${naam}</b>?`, beeld: dotplot(rng, q, "CD4", "CD8"), invoer: { soort: "getal", getal: q[i], antwoord: String(q[i]), eenheid: "%", marge: .001 },
      uitleg: `${naam.charAt(0).toUpperCase() + naam.slice(1)} hebben ${waarom}. Dat is het kwadrant ${i === 3 ? "rechtsonder" : "linksboven"}: <b>${q[i]}%</b>. Linksonder staan T-cellen zonder beide merkers.`, bron: DOOR }; } });
  uit.push({ key: "flow:ratio", groep: "uitslag", maak: rng => {
    const c = kies(rng, [20, 24, 25, 30, 40]), ratio = kies(rng, [.5, 1, 1.5, 2].filter(x => c * x + c < 96 && Number.isInteger(c * x))), h = c * ratio, q = [c, 1, 99 - c - h, h], t = String(ratio).replace(".", ",");
    return { vraag: "Je hebt alleen CD3-positieve cellen geselecteerd. Wat is de <b>CD4/CD8-ratio</b>?", beeld: dotplot(rng, q, "CD4", "CD8"), invoer: { soort: "getal", getal: ratio, antwoord: t, eenheid: "", marge: .03 },
      uitleg: `CD4 zonder CD8 is ${h}%, CD8 zonder CD4 is ${c}%. De ratio is ${h} / ${c} = <b>${t}</b>. Bij gezonde mensen ligt hij meestal tussen ongeveer 1 en 2,5; een lage ratio past onder meer bij hiv.`, bron: DOOR }; } });
  mc("elisa:hook", "uitslag", "Een sandwich-ELISA geeft bij een onverdund monster een <b>lager</b> signaal dan bij hetzelfde monster 100 keer verdund. Wat is er aan de hand?", "Er is zoveel antigeen dat het de vangantistof en de antistof met enzym apart bezet", ["Er zit helemaal geen antigeen in het monster", "Het enzym werkt alleen in een verdunde oplossing", "De vangantistof laat los van de plaat door de verdunning"], "Dit heet het hookeffect. Zonder sandwich blijft er geen enzym achter na het wassen. Meet daarom altijd een paar verdunningen.");
  mc("elisa:competitie", "uitslag", "In een <b>competitieve</b> ELISA geeft monster X een veel lagere absorptie dan de blanco zonder drug. Wat betekent dat?", "Er zit veel drug in monster X", ["Er zit geen drug in monster X", "Het wassen is mislukt", "De antistof herkent de drug niet"], "De drug uit het monster verdringt de gelabelde drug van de antistof. Hoe meer drug, hoe lager het signaal.");
  mc("elisa:blok", "uitslag", "In een ELISA zijn <b>alle</b> putjes sterk gekleurd, ook de blanco. Wat is de meest waarschijnlijke oorzaak?", "Te weinig geblokkeerd of gewassen, waardoor antistof met enzym aan het plastic blijft zitten", ["Er zat te weinig antigeen in de monsters", "Het substraat is vergeten", "De eerste antistof was te sterk verdund"], "Blokkeren met BSA of melkpoeder bedekt het lege plastic. Wassen haalt weg wat niet gebonden is.");
  return uit;
}
export const tekeningen = { strip, bloed, ouchterlony };
