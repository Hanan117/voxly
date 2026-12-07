// Urutan sesi Vocab: tiap kata melewati 4 mode, dikelompokkan per putaran.

export const MODE_LADDER = ["flashcard", "choice", "gap", "type"];

/**
 * stages: tahap awal tiap kata (0..3). Hasilnya urutan soal putaran-per-putaran:
 * semua flashcard dulu, lalu semua pilihan ganda, dan seterusnya.
 * Kata yang tahapnya sudah lebih tinggi tidak diulang dari awal.
 * @param {number[]} stages
 * @returns {{ wordIndex: number, modeIndex: number }[]}
 */
export function buildLadderOrder(stages) {
  const order = [];
  for (let round = 0; round < MODE_LADDER.length; round += 1) {
    stages.forEach((stage, wordIndex) => {
      if (stage <= round) order.push({ wordIndex, modeIndex: round });
    });
  }
  return order;
}

/**
 * Buang sisa soal untuk kata yang dijawab salah (tidak naik mode di sesi ini).
 * @template {{ word: string }} T
 * @param {T[]} rest
 * @param {string} word
 * @returns {T[]}
 */
export function dropWordQuestions(rest, word) {
  return rest.filter((question) => question.word !== word);
}
