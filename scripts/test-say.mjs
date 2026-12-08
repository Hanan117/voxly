// Tes logika murni Say. Pakai: node scripts/test-say.mjs
import assert from "node:assert/strict";
import { alignContent, fluencyWordCount, tokenize, wpmScore } from "../lib/say/scoring.mjs";

assert.deepEqual(tokenize("Hello, world! It's fine."), ["hello", "world", "its", "fine"]);
assert.deepEqual(tokenize("grandmother's house"), ["grandmothers", "house"]);
assert.deepEqual(tokenize("I have five apples and 5 pears"), [
  "i",
  "have",
  "5",
  "apples",
  "and",
  "5",
  "pears",
]);
assert.deepEqual(tokenize("twenty one apples"), ["21", "apples"]);
assert.deepEqual(tokenize("5 apples"), ["5", "apples"]);
assert.deepEqual(tokenize(""), []);

const exact = alignContent("I like tea", "I like tea");
assert.equal(exact.score, 100);
assert.deepEqual(exact.status, ["match", "match", "match"]);

const numbers = alignContent("five minutes", "5 minutes");
assert.equal(numbers.score, 100);
assert.deepEqual(numbers.status, ["match", "match"]);

const compound = alignContent("twenty one apples", "21 apples");
assert.equal(compound.score, 100);
assert.deepEqual(compound.status, ["match", "match"]);

const extra = alignContent("I like tea", "I really like tea");
assert.equal(extra.score, 100);

const fuzzy = alignContent("I like reading", "I like readin");
assert.equal(fuzzy.closeCount, 1);
assert.deepEqual(fuzzy.status, ["match", "match", "close"]);
assert.equal(fuzzy.score, 83);

const shortFuzzy = alignContent("the mat", "the mad");
assert.deepEqual(shortFuzzy.status, ["match", "close"]);
assert.equal(shortFuzzy.score, 75);

const homophone = alignContent("The ship is big", "The sheep is big");
assert.deepEqual(homophone.status, ["match", "close", "match", "match"]);
assert.equal(homophone.score, 88);

const sinkThink = alignContent("I think it is good", "I sink it is good");
assert.equal(sinkThink.status[1], "close");

const wrongShort = alignContent("cat", "dog");
assert.equal(wrongShort.score, 0);
assert.deepEqual(wrongShort.status, ["missing"]);

const partial = alignContent("I like tea", "I like");
assert.equal(partial.total, 3);
assert.equal(partial.matchedCount, 2);
assert.equal(partial.score, 67);
assert.deepEqual(partial.status, ["match", "match", "missing"]);

const none = alignContent("I like tea", "");
assert.equal(none.score, 0);
assert.deepEqual(none.status, ["missing", "missing", "missing"]);

const ideal = wpmScore({ words: 40, seconds: 20 });
assert.equal(ideal.wpm, 120);
assert.equal(ideal.score, 100);

const slow = wpmScore({ words: 40, seconds: 40 });
assert.equal(slow.wpm, 60);
assert.equal(slow.score, 67);

const fast = wpmScore({ words: 50, seconds: 15 });
assert.equal(fast.wpm, 200);
assert.equal(fast.score, 80);

const paused = wpmScore({ words: 40, seconds: 20, pauses: 3 });
assert.equal(paused.score, 91);

const capPenalty = wpmScore({ words: 40, seconds: 20, pauses: 20 });
assert.equal(capPenalty.score, 75);

assert.deepEqual(wpmScore({ words: 0, seconds: 10 }), { score: 0, wpm: 0 });
assert.deepEqual(wpmScore({ words: 10, seconds: 0 }), { score: 0, wpm: 0 });

assert.equal(fluencyWordCount({ recognizedWords: 38, total: 40, contentScore: 88 }), 40);
assert.equal(fluencyWordCount({ recognizedWords: 50, total: 40, contentScore: 100 }), 50);
assert.equal(fluencyWordCount({ recognizedWords: 20, total: 40, contentScore: 50 }), 20);

console.log("Semua tes Say lolos.");
