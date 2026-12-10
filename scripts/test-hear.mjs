// Tes logika murni Hear + validitas konten. Pakai: node scripts/test-hear.mjs
import assert from "node:assert/strict";
import { HEAR_TEXTS } from "../lib/hear/texts.ts";
import { parsePassage, scoreSelection, sentenceRange } from "../lib/hear/scoring.mjs";

const sample = parsePassage("I went to the {{beach|lake}} after {{breakfast|lunch}}.");
assert.deepEqual(sample.display, ["I", "went", "to", "the", "beach", "after", "breakfast."]);
assert.deepEqual(sample.spoken, ["I", "went", "to", "the", "lake", "after", "lunch."]);
assert.deepEqual(sample.targets, [4, 6]);

const plain = parsePassage("No markers here.");
assert.deepEqual(plain.targets, []);
assert.deepEqual(plain.display, plain.spoken);

const perfect = scoreSelection([1, 3], [1, 3]);
assert.deepEqual(perfect.hits, [1, 3]);
assert.deepEqual(perfect.missed, []);
assert.deepEqual(perfect.falseClicks, []);
assert.equal(perfect.score, 2);

const withFalseClick = scoreSelection([1, 5], [1, 3]);
assert.deepEqual(withFalseClick.hits, [1]);
assert.deepEqual(withFalseClick.missed, [3]);
assert.deepEqual(withFalseClick.falseClicks, [5]);
assert.equal(withFalseClick.score, 0);

const allWrong = scoreSelection([2, 4], [1, 3]);
assert.equal(allWrong.score, 0);
assert.deepEqual(allWrong.missed, [1, 3]);

const empty = scoreSelection([], []);
assert.deepEqual(empty, { hits: [], missed: [], falseClicks: [], score: 0, total: 0 });

const tokens = ["First", "one.", "Second", "one", "here.", "Third."];
assert.deepEqual(sentenceRange(tokens, 0), [0, 1]);
assert.deepEqual(sentenceRange(tokens, 3), [2, 4]);
assert.deepEqual(sentenceRange(tokens, 5), [5, 5]);

const levels = { A1: 0, A2: 0, B1: 0 };
const ids = new Set();
for (const item of HEAR_TEXTS) {
  assert.ok(!ids.has(item.id), `id duplikat: ${item.id}`);
  ids.add(item.id);
  assert.ok(item.level in levels, `level tidak dikenal: ${item.id}`);
  levels[item.level] += 1;

  const passage = parsePassage(item.text);
  const words = passage.display.length;
  assert.ok(words >= 90 && words <= 100, `${item.id}: ${words} kata, harus 90–100`);
  assert.ok(
    passage.targets.length >= 3 && passage.targets.length <= 5,
    `${item.id}: ${passage.targets.length} target, harus 3–5`,
  );

  passage.targets.forEach((index) => {
    assert.notEqual(
      passage.display[index].toLowerCase(),
      passage.spoken[index].toLowerCase(),
      `${item.id}: kata target sama dengan audio`,
    );
    assert.ok(passage.spoken[index].trim(), `${item.id}: kata audio kosong`);
  });

  assert.ok(item.text.includes("{{"), `${item.id}: tidak punya penanda`);
}

assert.equal(HEAR_TEXTS.length, 20);
assert.deepEqual(levels, { A1: 7, A2: 7, B1: 6 });

console.log("Semua tes Hear lolos.");
