// Gedeeld door tools/bioinformatica-screenshots.cjs en tools/bioinformatica-schetsen.cjs:
// rode ring + muispijl + stapnummer op een element, en opslaan als webp (breedte 1400 px).
const { execFileSync } = require("node:child_process");
const { mkdirSync } = require("node:fs");
const { join } = require("node:path");

const UIT = join(__dirname, "..", "img", "bioinformatica");
const TMP = join(require("node:os").tmpdir(), "bioinf-shots");
mkdirSync(UIT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const BREED = 1400;

// Muispijl (klassieke cursor, zwart met witte rand), punt linksboven.
const PIJL = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="46" viewBox="0 0 17 23"><path d="M1 1v17.5l4.3-4.1 2.9 6.9 3-1.3-2.9-6.7h6.1z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

// Ring om het element, pijl op het midden (bij brede elementen iets naar links) en een stapnummer.
async function wijs(page, loc, nr, { pijl = true, scroll = true, pos = "lb" } = {}) {
  if (scroll) await loc.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  const box = await loc.boundingBox();
  if (!box) throw new Error("element niet zichtbaar");
  await page.evaluate(({ box, PIJL, nr, pijl, pos }) => {
    const el = (css, html = "") => { const d = document.createElement("div"); d.className = "__wijs"; d.innerHTML = html; Object.assign(d.style, { position: "fixed", zIndex: 2147483647, pointerEvents: "none" }, css); document.body.append(d); return d; };
    el({ left: box.x - 7 + "px", top: box.y - 7 + "px", width: box.width + 14 + "px", height: box.height + 14 + "px", border: "3px solid #d61f1f", borderRadius: "10px", boxShadow: "0 0 0 3px rgba(255,255,255,.9), 0 0 14px rgba(214,31,31,.45)" });
    if (pijl) el({ left: box.x + Math.min(box.width / 2, 70) + "px", top: box.y + box.height / 2 + "px" }, PIJL);
    // Stapnummer: linksboven (lb), rechtsboven (rb), links (l) of rechts (r) van de ring.
    const plek = { lb: [box.x - 24, box.y - 24], rb: [box.x + box.width - 6, box.y - 24], l: [box.x - 44, box.y + box.height / 2 - 15], r: [box.x + box.width + 14, box.y + box.height / 2 - 15] }[pos];
    if (nr) el({ left: plek[0] + "px", top: plek[1] + "px", width: "30px", height: "30px", borderRadius: "50%", background: "#d61f1f", color: "#fff", font: "700 17px/30px Arial,sans-serif", textAlign: "center", boxShadow: "0 0 0 3px #fff" }, String(nr));
  }, { box, PIJL, nr, pijl, pos });
  return box;
}
const wis = page => page.evaluate(() => document.querySelectorAll(".__wijs").forEach(e => e.remove()));

function bewaar(png, naam) {
  try { execFileSync("convert", [png, "-resize", `${BREED}x>`, "-quality", "80", join(UIT, naam + ".webp")]); }
  catch { execFileSync("cp", [png, join(UIT, naam + ".png")]); }
  console.log("✓", naam);
}

module.exports = { UIT, TMP, BREED, wijs, wis, bewaar };
