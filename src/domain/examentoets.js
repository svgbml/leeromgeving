// Oefentoets op basis van de officiële oefentoets.
//
// De gewone oefentoets bouwt vragen uit de begrippenkaarten: die toetsen of je de stof kent. De
// echte toets doet iets anders — je krijgt gegevens (een sequentie, een analysetabel, een
// plasmidekaart) en moet daar zelf een regel op loslaten. Daarom staat die vraagvorm apart in een
// eigen bank (data/oefentoetsen/<module>-toets-1.json, versleuteld want het is lesmateriaal van de
// opleiding) en zet dit bestand die bank om in de vraagitems die de toetsweergave al kan tekenen.
//
// De bank kent twee soorten vragen. `vragen` zijn de officiële, ontleed uit de oefentoets.
// `varianten` zijn zelfgeschreven vragen op het patroon van een officiële vraag; `van` zegt welke.
// Een toets mengt die twee: de officiële vragen laten zien hoe er gevraagd wordt, de varianten
// voorkomen dat je de antwoorden uit je hoofd leert in plaats van de denkstap.
//
// Matrixvragen (per rij één kolom aanklikken) kan de toetsweergave niet tekenen en passen ook niet
// in het koppel-vraagtype, want daar hoort bij elke rij precies één optie. Ze worden hier daarom
// uit elkaar gehaald in losse meerkeuzevragen, één per rij — precies zoals ze in Remindo ook per
// rij worden nagekeken.

const mixMet = rnd => lijst => {
  const a = lijst.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const heeftBank = bank => Array.isArray(bank?.vragen) && bank.vragen.length > 0;
export { heeftBank };

// Het antwoordmodel bij een vraag uit de bank: de sleutel, en de uitleg eronder als die er is.
// Staat er geen sleutel, dan zijn de kernpunten samen het model — dat is bij de varianten zo.
function modelVan(v) {
  const kern = v.kern?.length ? `<ul>${v.kern.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
  return [v.sleutel || kern, v.waarom].filter(Boolean).join("<br><br>");
}

const groepVan = v => `Les ${v.les_nr} · ${v.onderwerp}`;

// Punten eerlijk verdelen over de rijen van een matrixvraag: de rest gaat naar de eerste rijen.
export function verdeelPunten(totaal, n) {
  const heel = Math.floor(totaal / n), rest = Math.round(totaal - heel * n);
  return Array.from({ length: n }, (_, i) => heel + (i < rest ? 1 : 0));
}

function basis(v, extra) {
  return {
    id: v.id, punten: v.punten, behaald: null, answer: null,
    groep: groepVan(v), bron: v.gegenereerd ? "variant" : "officieel",
    model: modelVan(v), valkuil: v.valkuil || "",
    ...(v.afbeelding ? { afbeelding: v.afbeelding } : {}), ...(v.afbeeldingen ? { afbeeldingen: v.afbeeldingen } : {}),
    ...extra
  };
}

// --- één bankvraag naar één of meer toetsitems ---
function itemsVan(v, mix) {
  if (v.matrix) {
    const { kolommen, rijen } = v.matrix;
    const punten = v.matrix.punten || verdeelPunten(v.punten, rijen.length);
    return rijen.map(([label, goed], i) => {
      const opts = mix(kolommen.map((text, k) => ({ id: `k${k}`, text })));
      return basis({ ...v, id: `${v.id}-r${i}`, punten: punten[i] }, {
        kind: "mc", variant: "antwoord", opts, correct: `k${goed}`,
        prompt: v.vraag, intro: `<b>${label}</b>`
      });
    });
  }
  if (v.paren) {
    const paren = v.paren.map((p, i) => ({ id: `p${i}`, term: p.term, oms: p.oms }));
    return [basis(v, {
      kind: "koppel", prompt: v.vraag, paren,
      opties: mix(paren.map(p => ({ id: p.id, text: p.oms }))), antwoord: {}
    })];
  }
  if (v.volgorde) {
    let start = mix(v.volgorde.map((_, i) => i));
    if (start.every((k, i) => k === i)) start = start.slice().reverse();
    return [basis(v, { kind: "volgorde", prompt: v.vraag, stappen: v.volgorde, antwoord: start })];
  }
  if (Array.isArray(v.opties) && v.opties.length) {
    const opts = mix(v.opties.map((text, i) => ({ id: `o${i}`, text })));
    return [basis(v, { kind: "mc", variant: "antwoord", prompt: v.vraag, opts, correct: `o${v.correct}` })];
  }
  if (Array.isArray(v.kern) && v.kern.length) {
    // Bij een open vraag is elk kernpunt één punt waard; dat is hoe het puntenmodel in de app werkt.
    return [basis({ ...v, punten: v.kern.length }, {
      kind: "open", variant: "open", prompt: v.vraag, kern: v.kern, tekst: "", gemist: []
    })];
  }
  return [];
}

// De casus waar een vraag bij hoort, als blok boven de vraag. `gegeven` wordt de achtergrondlijst:
// dat is wat je op de echte toets aan figuren en tabellen bij je hebt.
// Optioneel in de bank: `tekst` (de casusbeschrijving) en `afbeelding`/`afbeeldingen` (zie toets-casus.js).
const casusBlok = (c, items, letter, n) => ({
  id: c.id, titel: c.titel,
  tekst: c.tekst || `Lessen ${(c.lessen || []).join(" en ")}. Je krijgt bij deze casus de gegevens hieronder.`,
  achtergrond: c.gegeven || [], afbeelding: c.afbeelding || null, afbeeldingen: c.afbeeldingen || [], bron: "",
  punten: items.reduce((s, i) => s + i.punten, 0), letter, n
});

/**
 * Stelt een toets samen uit de examenbank.
 * @param {object} bank  Het ingelezen bankbestand.
 * @param {{n?: number, aandeel?: number, lessen?: number[], random?: () => number}} opts
 *   `aandeel` is het deel officiële vragen (0 = alleen varianten, 1 = alleen officieel).
 * @returns {{items: object[], aanpassing: string[]}}
 */
export function bouwExamenToets(bank, { n = 20, aandeel = 0.5, lessen = [], random = Math.random } = {}) {
  const aanpassing = [];
  if (!heeftBank(bank)) return { items: [], aanpassing };
  const mix = mixMet(random);
  const past = v => !lessen.length || lessen.includes(v.les_nr);

  const officieel = mix((bank.vragen || []).filter(past));
  const varianten = mix((bank.varianten || []).filter(past));

  // Eerst het gevraagde deel officiële vragen, dan varianten; blijft er ruimte over omdat er te
  // weinig varianten zijn, dan vullen de overgebleven officiële vragen die op.
  const wil = Math.min(Math.round(n * aandeel), officieel.length);
  const gekozen = officieel.slice(0, wil);
  gekozen.push(...varianten.slice(0, n - gekozen.length));
  gekozen.push(...officieel.slice(wil, wil + Math.max(0, n - gekozen.length)));
  if (gekozen.length < n) aanpassing.push("minder vragen dan gevraagd: de bank is op");
  if (!gekozen.length) return { items: [], aanpassing };

  // Vragen uit dezelfde casus bij elkaar houden, net als op de echte toets.
  const casussen = Object.fromEntries((bank.casussen || []).map(c => [c.id, c]));
  const perCasus = new Map();
  for (const v of gekozen) {
    const sleutel = v.casus && casussen[v.casus] ? v.casus : `los:${v.id}`;
    if (!perCasus.has(sleutel)) perCasus.set(sleutel, []);
    perCasus.get(sleutel).push(v);
  }

  const items = [];
  for (const [sleutel, vragen] of mix([...perCasus.entries()])) {
    const groep = vragen.flatMap(v => itemsVan(v, mix));
    if (!groep.length) continue;
    const c = casussen[sleutel];
    // Eén losse vraag uit een casus heeft geen casusblok nodig; de gegevens staan dan in de intro.
    if (c && groep.length >= 2) {
      groep.forEach((it, i) => { it.casus = casusBlok(c, groep, "ABCDEFGHIJ"[i] || "?", groep.length); });
    } else if (c) {
      const lijst = (c.gegeven || []).map(x => `<li>${x}</li>`).join("");
      groep[0].intro = `${groep[0].intro ? `${groep[0].intro}<br>` : ""}<b>${c.titel}.</b>${lijst ? `<ul>${lijst}</ul>` : ""}`;
    }
    items.push(...groep);
  }
  return { items, aanpassing };
}

/** Hoeveel vragen zitten er in de bank, gesplitst naar soort. */
export function bankTelling(bank, lessen = []) {
  const past = v => !lessen.length || lessen.includes(v.les_nr);
  return {
    officieel: (bank?.vragen || []).filter(past).length,
    varianten: (bank?.varianten || []).filter(past).length
  };
}
