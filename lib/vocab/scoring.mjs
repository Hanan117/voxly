// Penilaian jawaban "ketik" (PRD §9): harus persis sama setelah trim + huruf kecil.

export function normalize(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase();
}

export function levenshtein(a, b) {
  const left = normalize(a);
  const right = normalize(b);

  if (left === right) return 0;
  if (!left.length) return right.length;
  if (!right.length) return left.length;

  let previous = Array.from({ length: right.length + 1 }, (_, i) => i);

  for (let i = 1; i <= left.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= right.length; j += 1) {
      const substitution = previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1);
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, substitution);
    }
    previous = current;
  }

  return previous[right.length];
}

export function isTypedAnswerCorrect(answer, expected) {
  return normalize(answer) === normalize(expected);
}
