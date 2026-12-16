// Bomen lezen (Bio-informatica › Oefenen, les 13): willekeurige gewortelde bomen met vijf of zes
// taxa, getekend als SVG, met vragen over zustergroepen, clades en topologie. Zelf gemaakt
// oefenmateriaal. Pure functies: geen DOM, dus te testen in Node.
//
// Een boom is { naam } voor een tip of { kind: [links, rechts] } voor een knoop.

const kies = (rng, lijst) => lijst[Math.floor(rng() * lijst.length)];
const meng = (rng, lijst) => { const a = [...lijst]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Willekeurige binaire boom door steeds twee groepen samen te voegen.
export function maakBoom(rng, namen) {
  let groepen = meng(rng, namen).map(naam => ({ naam }));
  while (groepen.length > 1) {
    const i = Math.floor(rng() * groepen.length);
    const a = groepen.splice(i, 1)[0];
    const j = Math.floor(rng() * groepen.length);
    const b = groepen.splice(j, 1)[0];
    groepen.push({ kind: [a, b] });
  }
  return groepen[0];
}

// Een gewortelde boom met een outgroup: de outgroup splitst als eerste af.
export function maakBoomMetOutgroup(rng, namen, outgroup) {
  return { kind: [maakBoom(rng, namen), { naam: outgroup }] };
}

export const tips = b => (b.naam ? [b.naam] : b.kind.flatMap(tips));
export const knopen = b => (b.naam ? [] : [b, ...b.kind.flatMap(knopen)]);

// De clades (tipverzamelingen van elke knoop), als gesorteerde tekst: "A,B,C".
export const clades = b => knopen(b).map(k => tips(k).sort().join(","));

// Topologie zonder volgorde van de takken: draaien om een knoop verandert hem niet.
export const vorm = b => (b.naam ? b.naam : `(${b.kind.map(vorm).sort().join(",")})`);
export const zelfdeTopologie = (a, b) => vorm(a) === vorm(b);

// Newick, voor wie de boom in een programma wil plakken.
export const newick = b => (b.naam ? b.naam : `(${b.kind.map(newick).join(",")})`);

// Draai willekeurig takken om: zelfde verwantschap, ander plaatje.
export function draai(rng, b) {
  if (b.naam) return { naam: b.naam };
  const kind = b.kind.map(k => draai(rng, k));
  return { kind: rng() < 0.5 ? kind.reverse() : kind };
}

// Wissel twee tips van plaats (niet de outgroup): meestal een andere topologie.
export function wisselTips(b, x, y) {
  if (b.naam) return { naam: b.naam === x ? y : b.naam === y ? x : b.naam };
  return { kind: b.kind.map(k => wisselTips(k, x, y)) };
}

// De zustergroep van een tip of clade: de andere tak onder dezelfde knoop.
export function zustergroep(b, doel) {
  const d = [...doel].sort().join(",");
  for (const k of knopen(b)) {
    const [l, r] = k.kind;
    if (tips(l).sort().join(",") === d) return tips(r).sort();
    if (tips(r).sort().join(",") === d) return tips(l).sort();
  }
  return null;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Rechthoekig cladogram. Tips rechts op één lijn; elke knoop staat één stap links van zijn
// diepste kind. currentColor, zodat de boom in licht en donker thema leesbaar is.
export function svgBoom(b, { titel = "Fylogenetische boom", breedte = 300 } = {}) {
  const rij = 34, rand = 14, labelRuimte = 40;
  const t = tips(b);
  const hoogte = t.length * rij + rand;
  let y = 0;
  const diepte = k => (k.naam ? 0 : 1 + Math.max(...k.kind.map(diepte)));
  const max = diepte(b);
  const stap = (breedte - labelRuimte - rand * 2) / (max + 1);
  const lijnen = [], labels = [];
  const teken = k => {
    if (k.naam) {
      const ky = rand + (y++) * rij + rij / 2;
      const kx = rand + (max + 1) * stap;
      labels.push(`<text x="${kx + 6}" y="${ky + 5}" font-size="15" font-weight="600" fill="currentColor">${esc(k.naam)}</text>`);
      return { x: kx, y: ky };
    }
    const ps = k.kind.map(teken);
    const x = rand + (max - diepte(k)) * stap + stap * 0.5;
    for (const p of ps) lijnen.push(`M${x} ${p.y}H${p.x}`);
    lijnen.push(`M${x} ${ps[0].y}V${ps[ps.length - 1].y}`);
    return { x, y: (ps[0].y + ps[ps.length - 1].y) / 2 };
  };
  const wortel = teken(b);
  lijnen.push(`M${rand / 2} ${wortel.y}H${wortel.x}`);
  return `<svg class="boom-svg" viewBox="0 0 ${breedte} ${hoogte}" width="${breedte}" height="${hoogte}" role="img" aria-label="${esc(titel)}: ${esc(newick(b))}">
    <path d="${lijnen.join("")}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>${labels.join("")}</svg>`;
}

// Eén vraag over één boom. Geeft { vraag, opties, correct, uitleg, bomen: [boom, …] }.
export function maakBoomvraag(rng, soort) {
  const namen = kies(rng, [["A", "B", "C", "D"], ["A", "B", "C", "D", "E"]]);
  const og = namen.length === 4 ? "E" : "F";
  const boom = maakBoomMetOutgroup(rng, namen, og);
  soort ||= kies(rng, ["zus", "clade", "topo"]);

  if (soort === "zus") {
    const doel = kies(rng, namen);
    const zus = zustergroep(boom, [doel]);
    const goed = zus.join(", ");
    const kandidaten = [...clades(boom), ...tips(boom)].filter(c => c !== zus.join(",") && !c.split(",").includes(doel) && c !== og);
    const fout = meng(rng, [...new Set(kandidaten.map(c => c.split(",").join(", ")))]).slice(0, 2);
    const opties = meng(rng, [goed, ...fout, og].filter((x, i, a) => a.indexOf(x) === i)).slice(0, 4);
    if (!opties.includes(goed)) opties[0] = goed;
    return { soort, bomen: [boom], vraag: `Wat is de zustergroep van <b>${doel}</b>? ${og} is de outgroup.`, opties, correct: opties.indexOf(goed),
      uitleg: `Loop vanaf ${doel} terug naar de eerste knoop. Alles wat aan de andere tak van die knoop hangt, is de zustergroep: ${goed}. De volgorde van boven naar onder zegt niets.` };
  }
  if (soort === "clade") {
    const echt = clades(boom).filter(c => c.split(",").length >= 2 && c.split(",").length < namen.length);
    const kandidaat = rng() < 0.5 && echt.length ? kies(rng, echt).split(",")
      : meng(rng, namen).slice(0, kies(rng, [2, 3]));
    const set = [...kandidaat].sort().join(",");
    const isClade = clades(boom).includes(set);
    const opties = ["Ja, het is een clade (monofyletisch)", "Nee, het is geen clade"];
    return { soort, bomen: [boom], vraag: `Vormen <b>${kandidaat.sort().join(", ")}</b> samen een clade?`, opties, correct: isClade ? 0 : 1,
      uitleg: isClade
        ? `Ja: er is één knoop waarvan precies deze taxa en geen andere afstammen. Die knoop en al zijn nakomelingen vormen de clade.`
        : `Nee: de meest recente gemeenschappelijke voorouder van ${kandidaat.join(", ")} heeft ook nog andere nakomelingen. Wie die voorouder neemt, moet alle nakomelingen meenemen.` };
  }
  // topo: is de tweede tekening dezelfde boom?
  let tweede;
  const anders = rng() < 0.5;
  if (anders) {
    for (let i = 0; i < 20; i++) {
      const [x, y] = meng(rng, namen).slice(0, 2);
      tweede = draai(rng, wisselTips(boom, x, y));
      if (!zelfdeTopologie(boom, tweede)) break;
    }
  } else {
    for (let i = 0; i < 20; i++) { tweede = draai(rng, boom); if (newick(tweede) !== newick(boom)) break; }
  }
  const zelfde = zelfdeTopologie(boom, tweede);
  const opties = ["Ja, dezelfde topologie", "Nee, een andere topologie"];
  return { soort: "topo", bomen: [boom, tweede], vraag: "Hebben boom 1 en boom 2 dezelfde topologie?", opties, correct: zelfde ? 0 : 1,
    uitleg: zelfde
      ? "Ja. De takken zijn alleen om hun knoop gedraaid. Dat verandert niets aan wie met wie het meest verwant is: vergelijk de clades, niet de volgorde van de namen."
      : "Nee. Er is minstens één clade die in de ene boom wel en in de andere niet voorkomt. Kijk per knoop welke taxa eronder hangen." };
}
