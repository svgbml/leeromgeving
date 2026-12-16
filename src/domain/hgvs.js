// HGVS-trainer (Bio-informatica › Oefenen, les 14): een korte coderende sequentie, één variant,
// en de student schrijft de c.-notatie op. Zelf gemaakt oefenmateriaal, geen opgaven van de opleiding.
// Volgt de HGVS-regels uit les 14: de 3'-regel (meest 3' gelegen beschrijving), een kopie van de
// direct voorafgaande sequentie is een dup en geen ins, en bij del/dup noem je de basen niet.

const BASEN = "ACGT";
const kies = (rng, lijst) => lijst[Math.floor(rng() * lijst.length)];
const r = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));

// Een willekeurige coderende sequentie die met ATG begint en geen stopcodon in het leesraam heeft.
// Er zitten bewust een paar homopolymere stukjes in, anders komt de 3'-regel nooit aan bod.
export function maakSequentie(rng, lengte = 21) {
  const STOP = new Set(["TAA", "TAG", "TGA"]);
  let s = "ATG";
  while (s.length < lengte) {
    let codon;
    do {
      codon = rng() < 0.3 ? kies(rng, BASEN).repeat(3) : Array.from({ length: 3 }, () => kies(rng, BASEN)).join("");
    } while (STOP.has(codon));
    s += codon;
  }
  return s.slice(0, lengte);
}

// Schuif een verwijderd of verdubbeld stuk [b, e] (1-based, inclusief) zo ver mogelijk naar 3'.
export function schuif3(seq, b, e) {
  const k = e - b + 1;
  while (e < seq.length && seq[b - 1] === seq[e]) { b++; e++; }
  return [b, e, k];
}

const bereik = (b, e) => (b === e ? `${b}` : `${b}_${e}`);

// Maakt één opgave. soort: "sub" | "del" | "dup" | "ins", of leeg voor willekeurig.
export function maakOpgave(rng, soort) {
  const seq = maakSequentie(rng, kies(rng, [18, 21, 24]));
  soort ||= kies(rng, ["sub", "del", "del", "dup", "dup", "ins"]);
  // Niet aan het startcodon zitten: dat maakt de opgave niet leerzamer.
  const p = r(rng, 4, seq.length - 3);
  if (soort === "sub") {
    const ref = seq[p - 1], alt = kies(rng, [...BASEN].filter(x => x !== ref));
    const varSeq = seq.slice(0, p - 1) + alt + seq.slice(p);
    return { soort, seq, varSeq, antwoord: `c.${p}${ref}>${alt}`,
      uitleg: `Op positie ${p} staat in de referentie een ${ref} en in de variant een ${alt}: een substitutie, c.${p}${ref}>${alt}.` };
  }
  if (soort === "del" || soort === "dup") {
    const k = kies(rng, [1, 1, 2, 3]);
    const b0 = Math.min(p, seq.length - k), e0 = b0 + k - 1;
    const [b, e] = schuif3(seq, b0, e0);
    const stuk = seq.slice(b - 1, e);
    const varSeq = soort === "del" ? seq.slice(0, b - 1) + seq.slice(e) : seq.slice(0, e) + stuk + seq.slice(e);
    const verschoven = b !== b0;
    const antwoord = `c.${bereik(b, e)}${soort}`;
    const wat = soort === "del" ? "verdwijnt" : "komt er een tweede keer bij";
    return { soort, seq, varSeq, antwoord,
      uitleg: `${stuk} (${k} nt) ${wat}${verschoven ? `. Dat kan op meer plekken in dezelfde reeks; de 3'-regel kiest de laatste mogelijkheid, positie${k > 1 ? "s" : ""} ${bereik(b, e)}` : `, op positie${k > 1 ? "s" : ""} ${bereik(b, e)}`}. ${soort === "dup" ? "Omdat het een kopie is van wat er direct voor staat, is het een dup en geen ins. " : ""}De basen zelf schrijf je bij ${soort} niet op: ${antwoord}.` };
  }
  // Insertie die géén kopie is van de voorafgaande basen en niet naar 3' kan schuiven.
  for (let poging = 0; poging < 50; poging++) {
    const k = kies(rng, [2, 3, 4, 5]);
    const x = Array.from({ length: k }, () => kies(rng, BASEN)).join("");
    const voor = seq.slice(p - k, p), na = seq[p];
    if (x === voor || x[0] === na || x[k - 1] === seq[p - 1]) continue;
    const varSeq = seq.slice(0, p) + x + seq.slice(p);
    const kader = k % 3 === 0 ? "een veelvoud van drie, dus het leesraam blijft intact" : "geen veelvoud van drie, dus het leesraam verschuift (frameshift)";
    return { soort: "ins", seq, varSeq, antwoord: `c.${p}_${p + 1}ins${x}`,
      uitleg: `Tussen positie ${p} en ${p + 1} komt ${x} bij. Het is geen kopie van wat er direct voor staat, dus een ins; bij een ins noem je de ingevoegde basen wél. ${k} nucleotiden is ${kader}.` };
  }
  return maakOpgave(rng, "sub");
}

// Nakijken. Hoofdletters en spaties maken niet uit; zonder "c." of met de basen achter del/dup
// telt het als goed met een opmerking, want dat zijn de fouten die je in het verslag wilt kwijtraken.
export function kijkNa(invoer, opgave) {
  const norm = s => String(s ?? "").replace(/\s+/g, "").toUpperCase();
  const goed = norm(opgave.antwoord), x = norm(invoer);
  if (!x) return { goed: false, tip: "Vul een notatie in, bijvoorbeeld c.12A>G." };
  if (x === goed) return { goed: true };
  if (`C.${x}` === goed) return { goed: true, tip: "Goed, maar zet er c. voor: zonder die letter weet de lezer niet ten opzichte van welke referentie je telt." };
  if ((opgave.soort === "del" || opgave.soort === "dup") && x.startsWith(goed) && /^[ACGT]+$/.test(x.slice(goed.length))) {
    return { goed: true, tip: `Goed, maar HGVS raadt aan de basen na ${opgave.soort} weg te laten: ${opgave.antwoord}.` };
  }
  if (opgave.soort === "dup" && x.includes("INS")) return { goed: false, tip: "Kijk of de toegevoegde basen een kopie zijn van wat er direct voor staat: dan is het een dup." };
  if (/^C\.\d+(_\d+)?(DEL|DUP)$/.test(x) && x.slice(-3) === goed.slice(-3)) return { goed: false, tip: "Het type klopt, de positie niet. Denk aan de 3'-regel: bij een reeks gelijke basen kies je de laatste." };
  return { goed: false };
}
