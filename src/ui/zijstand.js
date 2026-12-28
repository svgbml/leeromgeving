// Het standblok in de zijbalk onder de modulekeuze (ontwerpen B9, PR-A1, PPO-B1): per vleugel
// één getal met een balk en een regel eronder. Alleen echte data; lukt laden niet, dan geen blok.
import { esc } from "../domain/text.js";
import { moduleSummary } from "../domain/stats.js";
import { projectenVan } from "../domain/project.js";
import { labStand } from "../domain/samenhang.js";
import { pijlersVan, pijlerStand } from "../domain/ppo.js";
import { app, prog, samenvattingKaarten, laadVleugelData, laadDeadlines, projectKeuze, opdrachtStatus, laadPPO, labVinkjes, trainerStanden } from "../core/store.js";
import { $ } from "../core/dom.js";
import { telling, luGroep } from "./projectdossier.js";
import { laadPijlerBewijs } from "./ppo-bord.js";

const b = x => `<b>${esc(String(x))}</b>`;
const blok = (kop, n, van, label, regels) => {
  const pct = van ? Math.round(n / van * 100) : 0;
  return `<p>${kop} ${b(`${n}/${van}`)}</p>
    <div class="sprog-bar" role="img" aria-label="${esc(label)}"><span style="width:${pct}%"></span></div>
    ${regels.filter(Boolean).map(r => `<p>${r}</p>`).join("")}`;
};

async function theorie(m) {
  const s = moduleSummary(await samenvattingKaarten(m), prog(m.id));
  return blok("Beheerst", s.beheerst, s.totaal, `${s.totaal ? Math.round(s.beheerst / s.totaal * 100) : 0} procent beheerst`, [
    `Vandaag ${b(s.due)} herhalen + ${b(s.nieuw)} nieuw`,
    s.zwakste ? `Zwakst: ${esc(s.zwakste.groep)} ${b(`${s.zwakste.pct}%`)}` : ""
  ]);
}

async function lab(m) {
  const data = await laadVleugelData(m, "lab");
  const st = labStand(data, labVinkjes()[m.id] || {});
  if (!st.totaal) return "";
  return blok("Uitgewerkt", st.gedaan, st.totaal, `${st.gedaan} van de ${st.totaal} labsessies uitgewerkt`, []);
}

async function project(m) {
  const [data, ddata] = await Promise.all([laadVleugelData(m, "project"), laadDeadlines(m).catch(() => null)]);
  const projecten = projectenVan(data);
  if (!projecten.length) return "";
  const t = telling(data, projecten, projectKeuze(m.id), opdrachtStatus(m.id));
  const klaar = t.af, van = t.totaal;
  if (!van) return "";
  const cijfer = (luGroep(ddata)?.rijen || []).find(a => /^cijfer/i.test(a.beoordeling || "") && !a.herkansing);
  return blok("Ingeleverd", klaar, van, `${klaar} van de ${van} opdrachten ingeleverd of beoordeeld`,
    [cijfer?.termijn ? `${esc(cijfer.toets || "Eindbeoordeling")}: ${b(cijfer.termijn)}` : ""]);
}

async function ppo() {
  const p = await laadPPO();
  const per = await laadPijlerBewijs(p);
  if (!per) return "";
  const st = pijlerStand(per);
  return blok("Pijlers met bewijs", st.gevuld, st.totaal, `${st.gevuld} van de ${st.totaal} pijlers hebben bewijs`,
    [st.leeg.length ? `Nog zonder bewijs: ${st.leeg.map(b).join(", ")}` : ""]);
}

async function trainers() {
  const s = Object.values(trainerStanden()).flatMap(t => Object.values(t.items));
  const n = s.reduce((x, i) => x + i.ok + i.no, 0), goed = s.reduce((x, i) => x + i.ok, 0), fout = s.filter(i => i.f).length;
  return n ? blok("Goed", goed, n, `${goed} van de ${n} opgaven goed`, [`Nog fout: ${b(fout)}`]) : "";
}

const PER = { theorie, lab, project, ppo, trainers };
let beurt = 0;

// Tekent het blok voor de vleugel die nu open is; een latere aanroep wint van een tragere eerdere.
export async function tekenZijstand(vleugel) {
  const vak = $("#zijstand");
  if (!vak || !app.mod) return;
  const ik = ++beurt;
  let html = "";
  try { html = await (PER[vleugel] || theorie)(app.mod); } catch { html = ""; }
  if (ik !== beurt) return;
  vak.innerHTML = html;
  vak.hidden = !html;
}
