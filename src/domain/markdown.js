// Kleine, veilige Markdown-omzetter voor de verslagen (geen externe bibliotheek, werkt offline).
// Alles wordt eerst ge-escaped; daarna komen alleen bekende opmaakelementen terug.
// Ondersteunt: koppen #–####, alinea's, vet/cursief/code, links (alleen http/https), lijsten
// (genummerd en opsomming, ook ingesprongen), tabellen, citaten, horizontale lijnen, codeblokken
// tussen ``` (letterlijk, voor alignments en boomtekeningen) en afbeeldingen: ingesloten data-URI's
// van png en jpeg, of een eigen bestand onder img/ (png, jpeg, webp, svg), nooit een adres van buiten.
// Een svg staat altijd in een <img>, dus scripts daarin draaien niet. *Cursief* op de regel onder een afbeelding is het bijschrift.
// Uitbreidingen voor uitleg: kaders in GitHub-stijl (> [!KERN], > [!VOORBEELD], > [!NUT], > [!TIP], > [!LET OP], > [!VRAAG]) met een eigen
// icoon, en kleur- en grootte-markeringen {groen:…} {rood:…} {blauw:…} {grijs:…} {paars:…} {oranje:…}
// {groot:…}. Die worden een vaste set klassen; vrije HTML of inline styles bestaan niet. In een codeblok
// werken de markeringen alleen als het blok met ```kleur begint, zodat gewone blokken letterlijk blijven.
import { esc } from "./text.js";

// Zelfde id voor dezelfde koptekst, ook vanuit andere schermen ("Les 3 – PCR en primer design").
export const slug = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "kop";

// Backslash-escapes uit Google Docs-export (\_ \- \* …) en dubbele vet-markering in koppen.
const ontsnap = s => s.replace(/\\([\\`*_{}\[\]()#+\-.!|>~])/g, "$1");
const kopTekst = s => ontsnap(s.replace(/^\*\*(.*)\*\*$/, "$1").replace(/\*\*/g, "")).trim();

// Eigen afbeeldingen: alleen img/…, kleine letters, cijfers, - _ en /, met een bekende extensie.
// Geen "..", geen schema, geen query. Optioneel " =BxH" erachter, zodat de browser ruimte reserveert.
const LOKAAL = /^img\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\.(?:png|jpe?g|webp|svg)$/;
const afbeelding = (alt, src, b, h) => {
  const maat = b && h ? ` width="${b}" height="${h}"` : "";
  if (src.startsWith("data:")) return `<img src="${src}" alt="${esc(alt)}">`;
  // Eigen figuren hebben een tweede bestand voor smalle schermen, met de panelen in twee kolommen.
  if (src.startsWith("img/figuren/")) return `<a class="vs-zoom" href="${src}" target="_blank" rel="noopener"><picture><source media="(max-width:600px)" srcset="${src.replace(/\.svg$/, "-smal.svg")}"><img src="${src}" alt="${esc(alt)}"${maat} loading="lazy" decoding="async"></picture></a>`;
  // Klikken opent de volle grootte: op een telefoon is een schermafbeelding anders te klein om te lezen.
  return `<a class="vs-zoom" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(alt)}"${maat} loading="lazy" decoding="async"></a>`;
};

// Kleur en grootte: {kleur:tekst} → <span class="vs-k vs-k-kleur">. Werkt op al ge-escapete tekst
// (en dus nooit op HTML uit de bron); van binnen naar buiten, zodat {groot:{groen:x}} ook kan.
const KLEUREN = ["groen", "rood", "blauw", "grijs", "paars", "oranje", "groot"];
const MARK = new RegExp(`\\{(${KLEUREN.join("|")}):([^{}]*)\\}`, "g");
export function kleur(t) {
  for (let n = 0; n < 5 && MARK.test(t); n++) { MARK.lastIndex = 0; t = t.replace(MARK, (_, k, x) => `<span class="vs-k vs-k-${k}">${x}</span>`); }
  MARK.lastIndex = 0;
  return t;
}

// Kaders: > [!SOORT] eventueel een eigen titel. Iconen zijn vaste SVG's (decoratief, aria-hidden).
const ic = d => `<svg class="vs-call-ic" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const KADERS = {
  "KERN": { cls: "kern", titel: "Kern", icoon: ic('<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 8.5-8.5M16 7l3 3"/>') },
  "VOORBEELD": { cls: "voorbeeld", titel: "Voorbeeld", icoon: ic('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>') },
  "VRAAG": { cls: "vraag", titel: "Controlevragen", icoon: ic('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.5h.01"/>') },
  "NUT": { cls: "nut", titel: "Waar gebruik je het voor", icoon: ic('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>') },
  "TIP": { cls: "tip", titel: "Tip", icoon: ic('<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>') },
  "LET OP": { cls: "letop", titel: "Let op", icoon: ic('<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>') }
};

function inline(s) {
  // Codefragmenten en afbeeldingen eerst apart zetten, zodat er binnenin geen opmaak gebeurt.
  const apart = [];
  const opzij = html => `\u0000${apart.push(html) - 1}\u0000`;
  let t = s.replace(/!\[([^\]]*)\]\((data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/=]+)\)/g,
    (_, alt, src) => opzij(afbeelding(alt, src)));
  t = t.replace(/!\[([^\]]*)\]\(([^\s)]+)(?:\s+=(\d{1,4})x(\d{1,4}))?\)/g,
    (heel, alt, src, b, h) => LOKAAL.test(src) ? opzij(afbeelding(alt, src, b, h)) : heel);
  t = t.replace(/`([^`]+)`/g, (_, c) => opzij(`<code>${esc(c)}</code>`));
  t = esc(ontsnap(t));
  // Het adres apart zetten, zodat ** of __ in een URL geen <strong> in de href wordt.
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, tekst, url) => `<a href="${opzij(url)}" target="_blank" rel="noopener">${tekst}</a>`);
  t = t.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/__(.+?)__/g, "<strong>$1</strong>");
  t = t.replace(/(^|[^*\w])\*(?!\s)([^*]+?)\*(?!\w)/g, "$1<em>$2</em>");
  t = kleur(t);
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => apart[i]);
}

const isTabelRij = l => /^\s*\|.*\|\s*$/.test(l);
const isScheiding = l => /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(l);
const cellen = l => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(c => c.trim());
const lijstItem = l => l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
const isHek = l => /^\s*```/.test(l);

export function markdown(bron) {
  const regels = String(bron ?? "").replace(/\r\n?/g, "\n").split("\n");
  const uit = [], koppen = [], gebruikt = new Map();
  let i = 0;
  const uniek = s => { const n = gebruikt.get(s) || 0; gebruikt.set(s, n + 1); return n ? `${s}-${n + 1}` : s; };

  while (i < regels.length) {
    const l = regels[i];
    if (!l.trim()) { i++; continue; }

    if (isHek(l)) {
      // Codeblok: letterlijk overnemen, met spaties en al, zodat kolommen recht onder elkaar blijven.
      // Met ```kleur werken de kleurmarkeringen; de markering zelf telt niet mee voor de kolommen.
      const gekleurd = /^\s*```\s*kleur\s*$/.test(l);
      const blok = [];
      i++;
      while (i < regels.length && !isHek(regels[i])) blok.push(regels[i++]);
      i++;
      const code = esc(blok.join("\n"));
      uit.push(`<pre tabindex="0"${gekleurd ? ' class="vs-kleur"' : ""}><code>${gekleurd ? kleur(code) : code}</code></pre>`);
      continue;
    }

    const kop = l.match(/^(#{1,4})\s+(.*)$/);
    if (kop) {
      const niveau = kop[1].length, tekst = kopTekst(kop[2]), id = uniek(slug(tekst));
      koppen.push({ niveau, tekst, id });
      uit.push(`<h${niveau} id="${id}">${inline(tekst)}</h${niveau}>`);
      i++; continue;
    }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) { uit.push("<hr>"); i++; continue; }

    if (isTabelRij(l) && i + 1 < regels.length && isScheiding(regels[i + 1])) {
      let kopCellen = cellen(l);
      i += 2;
      const rijen = [];
      while (i < regels.length && isTabelRij(regels[i])) rijen.push(cellen(regels[i++]));
      // Google Docs exporteert een lege kopregel en zet de echte kop in de eerste rij.
      if (kopCellen.every(c => !c) && rijen.length) kopCellen = rijen.shift().map(c => c.replace(/^(\\?\*){2}|(\\?\*){2}$/g, ""));
      // Kolomnaam per cel (platte tekst): op de telefoon staan cellen onder elkaar en is de kop niet zichtbaar.
      const label = kopCellen.map(c => inline(c).replace(/<[^>]*>/g, "").replace(/"/g, "&quot;").trim());
      uit.push(`<div class="tabelwrap" tabindex="0"><table><thead><tr>${kopCellen.map(c => `<th scope="col">${inline(c)}</th>`).join("")}</tr></thead>
        <tbody>${rijen.map(r => `<tr>${r.map((c, k) => `<td${k && label[k] ? ` data-kop="${label[k]}"` : ""}>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }

    if (/^\s*>/.test(l)) {
      const blok = [];
      while (i < regels.length && /^\s*>/.test(regels[i])) blok.push(regels[i++].replace(/^\s*>\s?/, ""));
      const soort = /^\[!([A-Z ]+)\]\s*(.*)$/.exec(blok[0] || "");
      const kader = soort && KADERS[soort[1].trim()];
      if (kader) {
        const titel = soort[2].trim() ? inline(soort[2].trim()) : kader.titel;
        // Een regel [ANTWOORD] in het kader klapt alles eronder dicht, zodat je eerst zelf kunt nadenken.
        const knip = blok.findIndex(r => r.trim() === "[ANTWOORD]"), tot = knip < 0 ? blok.length : knip;
        const antwoord = knip < 0 ? "" : `<details class="vs-antwoord"><summary>Laat het antwoord zien</summary>${markdown(blok.slice(knip + 1).join("\n")).html}</details>`;
        uit.push(`<div class="vs-call vs-call-${kader.cls}" role="note"><p class="vs-call-t">${kader.icoon}<span>${titel}</span></p>${markdown(blok.slice(1, tot).join("\n")).html}${antwoord}</div>`);
      } else uit.push(`<blockquote>${markdown(blok.join("\n")).html}</blockquote>`);
      continue;
    }

    if (lijstItem(l)) {
      // Lijsten, ook geneste: een stapel open lijsten op inspringing.
      const stapel = [];
      let html = "";
      while (i < regels.length) {
        const m = lijstItem(regels[i]);
        if (!m) {
          // Vervolgregel van het vorige item (ingesprongen tekst) hoort er nog bij.
          if (regels[i].trim() && /^\s{2,}/.test(regels[i]) && stapel.length) { html = html.replace(/<\/li>$/, ` ${inline(regels[i].trim())}</li>`); i++; continue; }
          // Lege regel na zo'n vervolgregel, gevolgd door een nieuw item: de lijst loopt door.
          if (!regels[i].trim() && stapel.length && lijstItem(regels[i + 1] || "")) { i++; continue; }
          break;
        }
        const diepte = m[1].replace(/\t/g, "    ").length, soort = /\d/.test(m[2]) ? "ol" : "ul";
        while (stapel.length && diepte < stapel[stapel.length - 1].diepte) html += `</${stapel.pop().soort}></li>`;
        const top = stapel[stapel.length - 1];
        if (!top || diepte > top.diepte) {
          if (top) html = html.replace(/<\/li>$/, "");
          const start = soort === "ol" && parseInt(m[2], 10) !== 1 ? ` start="${parseInt(m[2], 10)}"` : "";
          html += `<${soort}${start}>`; stapel.push({ diepte, soort });
        }
        html += `<li>${inline(m[3])}</li>`;
        i++;
        if (i < regels.length && !regels[i].trim() && lijstItem(regels[i + 1] || "")) i++; // losse lege regel tussen items
      }
      while (stapel.length) { const s = stapel.pop(); html += `</${s.soort}>${stapel.length ? "</li>" : ""}`; }
      uit.push(html);
      continue;
    }

    const alinea = [regels[i++].trim()]; // altijd minstens één regel, anders blijft de lus hangen
    while (i < regels.length && regels[i].trim() && !/^(#{1,4})\s/.test(regels[i]) && !lijstItem(regels[i]) && !isTabelRij(regels[i]) && !/^\s*>/.test(regels[i]) && !isHek(regels[i])) alinea.push(regels[i++].trim());
    uit.push(`<p>${inline(alinea.join(" "))}</p>`);
  }
  return { html: uit.join("\n"), koppen };
}
