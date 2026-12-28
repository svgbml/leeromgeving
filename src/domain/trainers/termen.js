// Labtermen Nederlands ↔ Engels (#98), zelf samengesteld. Een regel: Nederlands | Engels | uitleg (mag leeg).
// Meer goede antwoorden staan achter een /; de eerste is de vorm die de app toont en voorleest.
import { opties } from "./kern.js";
import { esc } from "../text.js";

export const THEMA = [["materiaal", "Glaswerk en materiaal"], ["apparaat", "Apparatuur"], ["handeling", "Handelingen"], ["techniek", "Technieken en moleculaire biologie"], ["micro", "Microbiologie en celkweek"], ["veilig", "Veiligheid"], ["meten", "Meten en statistiek"], ["forensisch", "Forensisch onderzoek"], ["verslag", "Zinnen voor je verslag"], ["valkuil", "Valse vrienden"]];

const LIJST = {
  materiaal: `bekerglas|beaker|
erlenmeyer|Erlenmeyer flask/conical flask|
maatcilinder|graduated cylinder/measuring cylinder|
maatkolf|volumetric flask|Voor een exact volume; een maatcilinder is minder nauwkeurig.
reageerbuis|test tube|
reageerbuisrek|test tube rack|
trechter|funnel|
scheitrechter|separatory funnel/separating funnel|
buret|burette/buret|
horlogeglas|watch glass|
vijzel en stamper|mortar and pestle|
petrischaal|Petri dish|
objectglas|microscope slide/slide|
dekglas|cover slip/coverslip/cover glass|
pipetpunt|pipette tip/tip|
spatel|spatula|
weegschuitje|weighing boat/weigh boat|
roervlo/roervlooi|stir bar/magnetic stir bar|
entoog|inoculation loop/inoculating loop|
spuitfles|wash bottle|
filtreerpapier|filter paper|
pincet|tweezers/forceps|Altijd meervoud in het Engels.
kroes|crucible|
cuvet|cuvette|
wattenstaafje|cotton swab/swab|`,
  apparaat: `zuurkast|fume hood/fume cupboard|Niet te verwarren met een veiligheidskabinet (biosafety cabinet).
veiligheidskabinet|biosafety cabinet/biological safety cabinet|Beschermt jou én het monster tegen micro-organismen.
broedstoof|incubator|
droogstoof|drying oven|
waterbad|water bath|
weegschaal|balance/scale|In een lab meestal balance.
analytische balans|analytical balance|
centrifuge|centrifuge|
schudplaat|shaker|
magneetroerder|magnetic stirrer|
verwarmingsplaat|hot plate/hotplate|
vriezer|freezer|
koelkast|refrigerator/fridge|
autoclaaf|autoclave|
lichtmicroscoop|light microscope|
stroombron|power supply|
gelbak|gel tank/electrophoresis tank/gel box|
plaatlezer|plate reader/microplate reader|
massaspectrometer|mass spectrometer|
gaschromatograaf|gas chromatograph|`,
  handeling: `afwegen|to weigh/weigh/weigh out|
verdunnen|to dilute/dilute|
oplossen|to dissolve/dissolve|
roeren|to stir/stir|
mengen|to mix/mix|
schudden|to shake/shake|
verhitten|to heat/heat|
afkoelen|to cool/cool/cool down|
aanvullen tot 100 mL|to make up to 100 mL/make up to 100 mL/bring to 100 mL|In een protocol ook vaak: bring the volume to 100 mL.
afdraaien (in de centrifuge)|to spin down/spin down/centrifuge|
pipetteren|to pipette/pipette/pipet|
overbrengen|to transfer/transfer|
toevoegen|to add/add|
verwijderen|to remove/remove/discard|
incuberen|to incubate/incubate|
spoelen|to rinse/rinse|Wash is met een wasmiddel of buffer, rinse is naspoelen.
filtreren|to filter/filter|
kalibreren/ijken|to calibrate/calibrate|
aflezen|to read off/read|
neerslaan|to precipitate/precipitate|
ontdooien|to thaw/thaw|
invriezen|to freeze/freeze|
afgieten|to decant/decant/pour off|
druppelsgewijs toevoegen|to add dropwise/add dropwise|
bewaren bij 4 °C|to store at 4 °C/store at 4 °C|`,
  techniek: `streng|strand|Dubbelstrengs is double-stranded.
smelttemperatuur|melting temperature|
aanhechting (van primers)|annealing|
verlenging|extension/elongation|
sjabloon|template|
restrictie-enzym|restriction enzyme|
kleverige uiteinden|sticky ends/cohesive ends|
stompe uiteinden|blunt ends|
laadbuffer|loading buffer/loading dye|
loopbuffer|running buffer|
slotje (in de gel)/laadslotje|well|Een well is ook een putje in een microtiterplaat.
bandje|band|
moleculair-gewichtsmarker|ladder/molecular weight marker/marker|
bovenstaande vloeistof/supernatant|supernatant|
neerslag|precipitate|Pellet is de korrel na centrifugeren.
antilichaam|antibody|
blokkeren|to block/block|
wasstap|wash step/washing step|
ijkreeks|standard series/calibration series|
verdunningsreeks|dilution series/serial dilution|
opzuivering/zuivering|purification|
opbrengst|yield|
genexpressie|gene expression|
leesraam|reading frame|
uitlijning|alignment|`,
  micro: `voedingsbodem|growth medium/culture medium|
bouillon|broth|
uitplaten|to plate/plate/plate out|
reinstrijk|streak plate|
kolonie|colony|Meervoud: colonies.
kolonievormende eenheid|colony-forming unit/colony forming unit|KVE wordt CFU.
reinkweek|pure culture|
besmetting (van een kweek)|contamination|
steriel werken|aseptic technique|
overnachtkweek|overnight culture|
remzone|zone of inhibition/inhibition zone|
gevoelig|susceptible/sensitive|
ziekteverwekker|pathogen|
gist|yeast|
schimmel|mould/mold/fungus|Mould is Brits, mold Amerikaans.
kweekfles|culture flask|
doorzetten van cellen|passaging/subculturing/splitting|
levensvatbaarheid|viability|
kiemgetal|bacterial count/viable count|`,
  veilig: `labjas|lab coat|
veiligheidsbril|safety goggles/safety glasses|Goggles sluiten rondom aan, glasses niet.
handschoenen|gloves|
nooddouche|safety shower/emergency shower|
oogdouche|eyewash station/eyewash|
brandblusser|fire extinguisher|
ontvlambaar|flammable|Inflammable betekent hetzelfde. Niet ontvlambaar is non-flammable.
bijtend|corrosive|
giftig|toxic/poisonous|
kankerverwekkend|carcinogenic|
schadelijk|harmful|
afval|waste|
veiligheidsinformatieblad|safety data sheet|Afgekort SDS, vroeger MSDS.
persoonlijke beschermingsmiddelen|personal protective equipment|Afgekort PPE.
morsen|to spill/spill|
gevaar|hazard|Hazard is de bron van gevaar, risk is de kans op schade.
prikaccident|needlestick injury|
scherp afval|sharps/sharps waste|`,
  meten: `gemiddelde|mean/average|
mediaan|median|
standaarddeviatie|standard deviation|
steekproef|sample|
betrouwbaarheidsinterval|confidence interval|
nulhypothese|null hypothesis|
uitschieter|outlier|
significant verschil|significant difference|
meetonzekerheid|measurement uncertainty|
juistheid|trueness/accuracy|ISO 5725: trueness is juistheid; accuracy (nauwkeurigheid) is juistheid en precisie samen.
precisie|precision|
herhaalbaarheid|repeatability|
reproduceerbaarheid|reproducibility|
aantoonbaarheidsgrens|limit of detection/detection limit|
bepaalbaarheidsgrens|limit of quantification/quantification limit|
ijklijn|calibration curve/standard curve|
helling|slope|
snijpunt met de y-as|y-intercept/intercept|
blanco|blank|
duplo|duplicate|In duplo is in duplicate.
verband|relationship/correlation|`,
  forensisch: `plaats delict|crime scene|
bewijsmateriaal|evidence|Geen meervoud: a piece of evidence, nooit evidences.
sporenonderzoek|trace evidence analysis/trace analysis|
stuk van overtuiging|exhibit/item of evidence|
bewijsketen (wie had het in handen)|chain of custody|
vingerspoor|fingermark/latent print|Mark is het spoor op de plaats delict, print de afdruk van een bekende persoon.
speeksel|saliva|
bloedspoor|bloodstain|
bloedspatpatroon|bloodstain pattern|
verdachte|suspect|
slachtoffer|victim|
getuige|witness|
referentiemonster|reference sample|
bemonsteren|to sample/sample/swab|
haarwortel|hair root|
vezel|fibre/fiber|Fibre is Brits, fiber Amerikaans.
DNA-mengsel|DNA mixture/mixed profile|
bewijskracht|evidential value/evidential weight|
aannemelijkheidsquotiënt|likelihood ratio|
gerechtelijke sectie|forensic autopsy/post-mortem examination|
drugs|illicit drugs|
schotresten|gunshot residue|`,
  verslag: `De monsters werden 10 minuten geïncubeerd bij 37 °C.|The samples were incubated at 37 °C for 10 minutes.|Methode: verleden tijd en lijdende vorm. De tijdsduur krijgt for.
De resultaten staan in tabel 1.|The results are shown in Table 1.|Table en Figure met een hoofdletter als er een nummer achter staat.
Figuur 2 laat zien dat de activiteit toeneemt.|Figure 2 shows that the activity increases.|Verwijzen naar een figuur doe je in de tegenwoordige tijd.
Er werd geen significant verschil gevonden.|No significant difference was found.|
Dit komt overeen met de literatuur.|This is consistent with the literature.|
Dit kan worden verklaard door een pipetteerfout.|This can be explained by a pipetting error.|
Het doel van dit onderzoek was de concentratie te bepalen.|The aim of this study was to determine the concentration.|
Uit de resultaten blijkt dat het enzym actief is.|The results indicate that the enzyme is active.|Indicate of suggest is voorzichtiger dan prove.
De metingen werden in drievoud uitgevoerd.|The measurements were performed in triplicate.|
In tegenstelling tot de verwachting daalde de pH.|Contrary to expectations, the pH decreased.|
Verder onderzoek is nodig.|Further research is needed.|
De oplossing werd aangevuld tot 100 mL.|The solution was made up to 100 mL.|`,
  valkuil: `eventueel|possibly/if necessary|Eventually betekent uiteindelijk.
uiteindelijk|eventually/finally|Eventueel is possibly.
actueel (nu)|current|Actual betekent werkelijk.
werkelijk|actual/real|Actueel is current.
controleren (nakijken)|to check/check|To control betekent beheersen of regelen.
bepalen (meten)|to determine/determine|
proef|experiment|Proof betekent bewijs.
bewijs (wiskundig, sluitend)|proof|Voor sporen en onderzoeksgegevens: evidence.
monster|sample|Monster is een griezel.
buisje|tube|
stof (chemisch)|substance/compound|Stof op de vloer is dust, textiel is fabric.
recept (in het lab)|recipe|Receipt is een kassabon.
voorschrift|protocol/procedure|Prescription is een doktersrecept.
oplossing (vloeistof)|solution|
vloeibaar|liquid|Fluid omvat ook gassen.
zuur|acid|Als bijvoeglijk naamwoord: acidic.
base|base|Als bijvoeglijk naamwoord: basic of alkaline.
stikstof|nitrogen|
waterstof|hydrogen|
zuurstof|oxygen|
koolstof|carbon|
kalium|potassium|Het symbool blijft K.
natrium|sodium|Het symbool blijft Na.
kwik|mercury|
lood|lead|`
};
const splits = s => s.split(/\/(?!\s*°)/).map(x => x.trim());
export const termen = Object.entries(LIJST).flatMap(([thema, blok]) => blok.split("\n").map(r => {
  const [nl, en, uitleg = ""] = r.split("|"), zin = thema === "verslag";
  return { id: `${thema}:${en.split("/")[0]}`, thema, nl: zin ? [nl] : splits(nl), en: zin ? [en] : splits(en), uitleg, zin };
}));

const spreekknop = t => `<button type="button" class="tr-link tr-spreek" data-actie="spreek" data-t="${esc(t)}">Luister: <span lang="en">${esc(t)}</span></button>`;
const uitleg = t => `<p><b>${esc(t.nl.join(" / "))}</b> is in het Engels <b lang="en">${esc(t.en.filter((x, i) => !(i && t.en.includes(`to ${x}`))).join(" / "))}</b>.${t.uitleg ? ` ${esc(t.uitleg)}` : ""}</p>${spreekknop(t.en[0])}`;
const eng = s => `<span lang="en">${esc(s)}</span>`;

// Bij een zin: het woord dat ontbreekt. De zin blijft dicht bij wat je in een verslag schrijft.
const GAT = ["were incubated", "are shown in", "shows", "was found", "consistent with", "explained by", "aim", "indicate", "in triplicate", "Contrary", "needed", "made up"];
const GATFOUT = [["are incubating", "have incubate", "incubated"], ["are showed in", "stand in", "shown at"], ["let see", "showing", "is shown"], ["is find", "was founded", "has find"], ["overcoming with", "consisting of", "equal by"], ["declared by", "explained with to", "cleared by"], ["goal for", "meaning", "sense"], ["indicates", "blink", "outcome"], ["in three", "in triple fold", "threefold done"], ["Against", "In opposite", "Different"], ["need", "necessity", "must"], ["filled in", "added on", "complemented"]];

export function pool() {
  const uit = [];
  for (const t of termen.filter(x => !x.zin)) {
    const maat = termen.filter(x => x.thema === t.thema && x !== t);
    uit.push({ key: `kies-en:${t.id}`, thema: t.thema, vorm: "kies", richting: "en", maak: rng => { const o = opties(rng, t.en[0], maat.map(x => x.en[0]).filter(x => !t.en.includes(x))); return { vraag: `Wat is het Engels voor <b>${esc(t.nl[0])}</b>?`, opties: o.lijst.map(eng), juist: o.juist, uitleg: uitleg(t) }; } });
    uit.push({ key: `kies-nl:${t.id}`, thema: t.thema, vorm: "kies", richting: "nl", maak: rng => { const o = opties(rng, t.nl[0], maat.map(x => x.nl[0])); return { vraag: `Wat betekent <b lang="en">${esc(t.en[0])}</b>?`, opties: o.lijst.map(esc), juist: o.juist, uitleg: uitleg(t) }; } });
    uit.push({ key: `typ-en:${t.id}`, thema: t.thema, vorm: "typ", richting: "en", maak: () => ({ vraag: `Schrijf het Engels voor <b>${esc(t.nl[0])}</b>.`, invoer: { label: "Engels", soort: "tekst", antwoord: t.en[0], ook: t.en.slice(1) }, uitleg: uitleg(t) }) });
    uit.push({ key: `typ-nl:${t.id}`, thema: t.thema, vorm: "typ", richting: "nl", maak: () => ({ vraag: `Schrijf het Nederlands voor <b lang="en">${esc(t.en[0])}</b>.`, invoer: { label: "Nederlands", soort: "tekst", antwoord: t.nl[0], ook: [...t.nl.slice(1), ...termen.filter(x => !x.zin && x.en.includes(t.en[0])).flatMap(x => x.nl)] }, uitleg: uitleg(t) }) });
  }
  termen.filter(x => x.zin).forEach((t, i) => uit.push({ key: `zin:${t.id}`, thema: t.thema, vorm: "kies", richting: "en", maak: rng => {
    const o = opties(rng, GAT[i], GATFOUT[i]);
    return { vraag: `Vul aan: <span lang="en">${esc(t.en[0]).replace(GAT[i], "<b>…</b>")}</span><span class="tr-casus">${esc(t.nl[0])}</span>`, opties: o.lijst.map(eng), juist: o.juist, uitleg: uitleg(t) }; } }));
  return uit;
}
export { GAT };
