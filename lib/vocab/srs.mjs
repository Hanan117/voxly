// Spaced repetition sederhana (PRD §6.1). Tanggal memakai zona Asia/Jakarta.

export const REVIEW_DAYS = [0, 3, 7, 21, 30];

export function todayJakarta(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(now);
}

export function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * @param {{ consecutive_correct?: number | null }} progress
 * @param {boolean} correct
 * @param {string} today ISO date
 */
export function nextReview(progress, correct, today) {
  const previous = progress?.consecutive_correct ?? 0;
  const consecutive = correct ? previous + 1 : Math.max(0, previous - 1);
  const interval = correct ? REVIEW_DAYS[Math.min(consecutive, 4)] : 1;
  const status =
    consecutive >= 4 ? "mastered" : consecutive >= 2 ? "reviewing" : "learning";

  return {
    consecutive_correct: consecutive,
    status,
    next_review_at: addDays(today, interval || 1),
  };
}

export function modeForProgress(progress) {
  const consecutive = progress?.consecutive_correct ?? 0;  if (consecutive >= 3) return "type";
  if (consecutive === 2) return "gap";
  if (consecutive === 1) return "choice";
  return "flashcard";
}
