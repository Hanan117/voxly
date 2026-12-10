// Logika murni Hear: parse teks bertanda {{tampil|diucapkan}} dan hitung skor.

const MARKER = /^\{\{([^|}]+)\|([^}]+)\}\}(.*)$/;

/**
 * Pecah teks jadi kata tampil dan kata yang diucapkan.
 * Tanda baca di luar kurung ikut ke kata, mis. {{beach|lake}}.
 * @param {string} text
 * @returns {{ display: string[], spoken: string[], targets: number[] }}
 */
export function parsePassage(text) {
  const display = [];
  const spoken = [];
  const targets = [];

  for (const token of String(text ?? "").trim().split(/\s+/)) {
    const match = token.match(MARKER);
    if (match) {
      targets.push(display.length);
      display.push(match[1] + match[3]);
      spoken.push(match[2] + match[3]);
    } else {
      display.push(token);
      spoken.push(token);
    }
  }

  return { display, spoken, targets };
}

/**
 * Skor satu soal: +1 tiap kata target yang diklik, −1 tiap klik salah, minimum 0.
 * @param {number[]} selected
 * @param {number[]} targets
 * @returns {{ hits: number[], missed: number[], falseClicks: number[], score: number, total: number }}
 */
export function scoreSelection(selected, targets) {
  const targetSet = new Set(targets);
  const picked = new Set(selected);
  const hits = targets.filter((index) => picked.has(index));
  const falseClicks = selected.filter((index) => !targetSet.has(index));
  return {
    hits,
    missed: targets.filter((index) => !picked.has(index)),
    falseClicks,
    score: Math.max(0, hits.length - falseClicks.length),
    total: targets.length,
  };
}

/**
 * Rentang token kalimat yang memuat kata pada indeks tertentu.
 * Dipakai untuk memutar ulang satu kalimat dengan lambat.
 * @param {string[]} tokens
 * @param {number} index
 * @returns {[number, number]} indeks awal dan akhir (inklusif)
 */
export function sentenceRange(tokens, index) {
  let start = index;
  let end = index;
  while (start > 0 && !/[.!?]$/.test(tokens[start - 1])) start -= 1;
  while (end < tokens.length - 1 && !/[.!?]$/.test(tokens[end])) end += 1;
  return [start, end];
}
