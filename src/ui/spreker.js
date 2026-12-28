// Spraak via de browser (Web Speech API): geen server, geen opnames.
import { stukken, kiesStem } from "../domain/spraak.js";

const synth = () => globalThis.speechSynthesis;
export const kanSpreken = () => !!synth() && typeof SpeechSynthesisUtterance === "function";

// Stemmen komen in sommige browsers pas later binnen.
export function laadStemmen(ms = 1500) {
  if (!kanSpreken()) return Promise.resolve([]);
  const nu = synth().getVoices();
  if (nu.length) return Promise.resolve(nu);
  return new Promise(klaar => {
    const af = () => { clearTimeout(t); synth().removeEventListener?.("voiceschanged", af); klaar(synth().getVoices()); };
    const t = setTimeout(af, ms);
    synth().addEventListener?.("voiceschanged", af);
  });
}
export const stil = () => { if (kanSpreken()) synth().cancel(); };

// Leest een tekst voor; klaar (true) na het laatste stuk, false als hij is afgebroken.
export async function lees(tekst, { taal = "nl-NL", tempo = 1, stem = null, signal } = {}) {
  if (!kanSpreken()) return false;
  const v = stem || kiesStem(synth().getVoices(), taal.slice(0, 2));
  for (const deel of stukken(tekst)) {
    if (signal?.aborted) return false;
    const ok = await new Promise(klaar => {
      const u = new SpeechSynthesisUtterance(deel);
      u.lang = v?.lang || taal; u.rate = tempo; if (v) u.voice = v;
      const stop = r => { clearTimeout(wacht); signal?.removeEventListener("abort", af); klaar(r); };
      const af = () => stop(false);
      // Vangnet: een browser die "end" vergeet te melden, mag de ronde niet laten hangen.
      const wacht = setTimeout(() => { synth().cancel(); stop(true); }, 8000 + deel.length * 160 / tempo);
      u.onend = () => stop(true);
      u.onerror = e => stop(!["interrupted", "canceled", "not-allowed"].includes(e.error) && !signal?.aborted);
      signal?.addEventListener("abort", af, { once: true });
      synth().speak(u);
    });
    if (!ok) return false;
  }
  return !signal?.aborted;
}
