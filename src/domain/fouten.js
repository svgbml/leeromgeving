// Foutenboek (#105): welke sleutels in een foutenronde horen, laatste fout eerst.
// `fouten` is { sleutel: ISO-datum }; er staan ook toetsvragen in, die geen kaart zijn. `isKaart` filtert die eruit.
export const foutSleutels = (fouten, isKaart) => Object.entries(fouten || {})
  .filter(([k, v]) => v && isKaart(k)).sort((a, b) => String(b[1]).localeCompare(String(a[1]))).map(([k]) => k);
