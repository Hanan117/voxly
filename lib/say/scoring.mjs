// Penilaian Say versi lite: content dari transkrip, fluency dari kecepatan + jeda.
// Reuse levenshtein Vocab agar tidak ada duplikasi logika jarak kata.
import { levenshtein } from "../vocab/scoring.mjs";

const NUMBER_WORDS = {
  zero: "0",
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  eleven: "11",
  twelve: "12",
  thirteen: "13",
  fourteen: "14",
  fifteen: "15",
  sixteen: "16",
  seventeen: "17",
  eighteen: "18",
  nineteen: "19",
  twenty: "20",
  thirty: "30",
  forty: "40",
  fifty: "50",
  sixty: "60",
  seventy: "70",
  eighty: "80",
  ninety: "90",
  hundred: "100",
};

// "five" dan "5" dianggap kata yang sama.
function canonical(word) {
  return NUMBER_WORDS[word] ?? word;
}

const TENS = new Set(["10", "20", "30", "40", "50", "60", "70", "80", "90"]);

// "twenty one" dan "21" disamakan.
function mergeNumbers(words) {
  const merged = [];
  for (let i = 0; i < words.length; i += 1) {
    const current = words[i];
    const next = words[i + 1];
    if (TENS.has(current) && next && /^[1-9]$/.test(next)) {
      merged.push(String(Number(current) + Number(next)));
      i += 1;
    } else {
      merged.push(current);
    }
  }
  return merged;
}

export function tokenize(text) {
  const words = String(text ?? "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(canonical);
  return mergeNumbers(words);
}

// Salah dengar/salah ucap ditoleransi: beda 1 huruf untuk kata pendek,
// sampai 2 huruf untuk kata panjang (>= 5). Kuning tetap dihitung separuh.
function isClose(left, right) {
  if (left === right) return true;
  if (Math.min(left.length, right.length) < 3) return false;
  const allowed = Math.max(left.length, right.length) >= 5 ? 2 : 1;
  return levenshtein(left, right) <= allowed;
}

/**
 * Urutkan kata expected terhadap transkrip (LCS).
 * status: "match" (tepat), "close" (mirip/salah dengar), "missing".
 * @returns {{ total: number, matchedCount: number, exactCount: number, closeCount: number, status: ("match"|"close"|"missing")[], matched: boolean[], score: number }}
 */
export function alignContent(expected, recognized) {
  const left = tokenize(expected);
  const right = tokenize(recognized);
  const rows = left.length;
  const cols = right.length;

  const dp = Array.from({ length: rows + 1 }, () => new Uint16Array(cols + 1));
  for (let i = 1; i <= rows; i += 1) {
    for (let j = 1; j <= cols; j += 1) {
      dp[i][j] = isClose(left[i - 1], right[j - 1])
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }

  const status = new Array(rows).fill("missing");
  let i = rows;
  let j = cols;
  while (i > 0 && j > 0) {
    if (isClose(left[i - 1], right[j - 1])) {
      status[i - 1] = left[i - 1] === right[j - 1] ? "match" : "close";
      i -= 1;
      j -= 1;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i -= 1;
    } else {
      j -= 1;
    }
  }

  const matchedCount = status.filter((value) => value !== "missing").length;
  const exactCount = status.filter((value) => value === "match").length;
  const closeCount = matchedCount - exactCount;

  return {
    total: rows,
    matchedCount,
    exactCount,
    closeCount,
    status,
    matched: status.map((value) => value !== "missing"),
    // "close" bernilai separuh supaya tebakan mirip tidak jadi poin penuh.
    score: rows ? Math.round(((exactCount + closeCount * 0.5) / rows) * 100) : 0,
  };
}

/**
 * Fluency 0–100 dari kata per menit, dikurangi penalti jeda.
 * Pita ideal 90–160 wpm; di luar itu menurun. Tiap jeda memotong 3 poin (maks 25).
 * @returns {{ score: number, wpm: number }}
 */
export function wpmScore({ words, seconds, pauses = 0 }) {
  if (!words || !(seconds > 0)) return { score: 0, wpm: 0 };
  const wpm = Math.round(words / (seconds / 60));
  let pace;
  if (wpm < 90) pace = (wpm / 90) * 100;
  else if (wpm <= 160) pace = 100;
  else pace = Math.max(50, (160 / wpm) * 100);

  const penalty = Math.min(25, pauses * 3);
  return {
    score: Math.round(Math.max(0, Math.min(100, pace - penalty))),
    wpm,
  };
}

/**
 * Bila hampir semua kata tertangkap, pakai jumlah kata teks agar pengenal yang
 * melewatkan kata tidak menghukum fluency dua kali.
 */
export function fluencyWordCount({ recognizedWords, total, contentScore }) {
  return contentScore >= 80 ? Math.max(recognizedWords, total) : recognizedWords;
}
