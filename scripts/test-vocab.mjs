// Tes logika murni Vocab. Pakai: node scripts/test-vocab.mjs
import assert from "node:assert/strict";
import { isTypedAnswerCorrect, levenshtein, normalize } from "../lib/vocab/scoring.mjs";
import { addDays, modeForProgress, nextReview, todayJakarta } from "../lib/vocab/srs.mjs";
import { buildLadderOrder, dropWordQuestions } from "../lib/vocab/session.mjs";
import { latestWrongByItem } from "../lib/vocab/mistakes.mjs";

const today = "2026-12-07";

assert.equal(addDays(today, 3), "2026-12-10");
assert.equal(addDays("2026-12-31", 1), "2027-01-01");
assert.match(todayJakarta(new Date("2026-12-07T17:30:00Z")), /^2026-12-0[78]$/);

const first = nextReview({}, true, today);
assert.deepEqual(first, { consecutive_correct: 1, status: "learning", next_review_at: "2026-12-10" });

const second = nextReview(first, true, today);
assert.equal(second.consecutive_correct, 2);
assert.equal(second.next_review_at, "2026-12-14");
assert.equal(second.status, "reviewing");

const third = nextReview(second, true, today);
assert.equal(third.next_review_at, "2026-12-28");

const fourth = nextReview(third, true, today);
assert.equal(fourth.consecutive_correct, 4);
assert.equal(fourth.status, "mastered");
assert.equal(fourth.next_review_at, "2027-01-06");

const wrong = nextReview(third, false, today);
assert.equal(wrong.consecutive_correct, 2);
assert.equal(wrong.next_review_at, "2026-12-08");
assert.equal(wrong.status, "reviewing");

assert.equal(modeForProgress(null), "flashcard");
assert.equal(modeForProgress({ consecutive_correct: 1 }), "choice");
assert.equal(modeForProgress({ consecutive_correct: 2 }), "gap");
assert.equal(modeForProgress({ consecutive_correct: 3 }), "type");

assert.equal(normalize("  Abandon "), "abandon");
assert.equal(levenshtein("abandon", "abandon"), 0);
assert.equal(levenshtein("abandon", "abandn"), 1);
assert.equal(isTypedAnswerCorrect("Abandon", "abandon"), true);
assert.equal(isTypedAnswerCorrect(" abandn ", "abandon"), false);
assert.equal(isTypedAnswerCorrect("anry", "angry"), false);
assert.equal(isTypedAnswerCorrect("angry", "angry"), true);
assert.equal(isTypedAnswerCorrect("abundan", "abandon"), false);
assert.equal(isTypedAnswerCorrect("ship", "shop"), false);
assert.equal(isTypedAnswerCorrect("shp", "ship"), false);
assert.equal(isTypedAnswerCorrect("CAT", "cat"), true);

const full = buildLadderOrder([0, 0, 0, 0]);
assert.equal(full.length, 16);
assert.deepEqual(full.slice(0, 4), [
  { wordIndex: 0, modeIndex: 0 },
  { wordIndex: 1, modeIndex: 0 },
  { wordIndex: 2, modeIndex: 0 },
  { wordIndex: 3, modeIndex: 0 },
]);
assert.deepEqual(buildLadderOrder([0, 2]), [
  { wordIndex: 0, modeIndex: 0 },
  { wordIndex: 0, modeIndex: 1 },
  { wordIndex: 0, modeIndex: 2 },
  { wordIndex: 1, modeIndex: 2 },
  { wordIndex: 0, modeIndex: 3 },
  { wordIndex: 1, modeIndex: 3 },
]);
assert.deepEqual(
  dropWordQuestions([{ word: "a" }, { word: "b" }, { word: "a" }], "a"),
  [{ word: "b" }],
);

const latest = latestWrongByItem([
  { item_id: "a", score: { correct: false, answer: "x" }, created_at: "2026-12-07T10:00:00Z" },
  { item_id: "a", score: { correct: true }, created_at: "2026-12-06T10:00:00Z" },
  { item_id: "b", score: { correct: true }, created_at: "2026-12-07T09:00:00Z" },
  { item_id: "c", score: { correct: false, answer: "y" }, created_at: "2026-12-05T10:00:00Z" },
]);
assert.equal(latest.size, 2);
assert.equal(latest.get("a").score.answer, "x");
assert.equal(latest.get("c").score.answer, "y");
assert.equal(latest.has("b"), false);

console.log("Semua tes Vocab lolos.");
