import { createAdminClient } from "@/lib/supabase/admin";
import { latestWrongByItem } from "./mistakes.mjs";
import { isTypedAnswerCorrect, normalize } from "./scoring.mjs";
import { buildLadderOrder, MODE_LADDER } from "./session.mjs";
import { modeForProgress, nextReview, todayJakarta } from "./srs.mjs";
import type {
  LevelSummary,
  VocabMistake,
  VocabMode,
  VocabProgress,
  VocabQuestion,
  VocabSummary,
  VocabWord,
} from "./types";

const LEVELS = ["beginner", "intermediate"] as const;

function db() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY belum diisi di .env.local");
  }
  return createAdminClient();
}

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function gapPrompt(word: VocabWord) {
  const examples = word.example_sentences ?? [];
  const pattern = new RegExp(`\\b${escapeRegExp(word.word)}\\w*`, "i");
  const sentence = examples.find((example) => pattern.test(example)) ?? examples[0];
  if (!sentence) return `… ____ …`;
  return pattern.test(sentence) ? sentence.replace(pattern, "____") : `${sentence} (____)`;
}

function buildQuestion(
  word: VocabWord,
  mode: VocabMode,
  pool: VocabWord[],
): VocabQuestion {
  const distractors = shuffle(pool.filter((item) => item.id !== word.id)).slice(0, 3);

  let options: string[] | null = null;
  if (mode === "choice") {
    options = shuffle([word.definition_id, ...distractors.map((item) => item.definition_id)]);
  } else if (mode === "gap") {
    options = shuffle([word.word, ...distractors.map((item) => item.word)]);
  }

  return {
    id: word.id,
    mode,
    word: word.word,
    level: word.level,
    cefr_level: word.cefr_level,
    part_of_speech: word.part_of_speech,
    definition_en: word.definition_en,
    definition_id: word.definition_id,
    example_sentences: word.example_sentences ?? [],
    audio_url: word.audio_url,
    prompt: mode === "gap" ? gapPrompt(word) : null,
    options,
  };
}

export async function getSummary(userId: string): Promise<VocabSummary> {
  const client = db();
  const today = todayJakarta();

  const [{ data: words }, { data: progress }, { data: stats }] = await Promise.all([
    client.from("vocab").select("id, level"),
    client
      .from("user_progress")
      .select("item_id, status, consecutive_correct, next_review_at, is_difficult")
      .eq("user_id", userId)
      .eq("item_type", "vocab"),
    client
      .from("user_stats")
      .select("current_streak, longest_streak")
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  const vocab = (words ?? []) as Pick<VocabWord, "id" | "level">[];
  const rows = (progress ?? []) as VocabProgress[];
  const byId = new Map(rows.map((row) => [row.item_id, row]));

  const levels: LevelSummary[] = LEVELS.map((level) => {
    const levelWords = vocab.filter((word) => word.level === level);
    const due = levelWords.filter((word) => {
      const row = byId.get(word.id);
      return !row?.next_review_at || row.next_review_at <= today;
    }).length;

    return {
      level,
      total: levelWords.length,
      due,
      mastered: levelWords.filter((word) => byId.get(word.id)?.status === "mastered").length,
    };
  });

  return {
    levels,
    streak: stats?.current_streak ?? 0,
    longestStreak: stats?.longest_streak ?? 0,
    difficult: rows.filter((row) => row.is_difficult).length,
    learning: rows.filter((row) => row.status === "learning" || row.status === "reviewing")
      .length,
  };
}

type MistakeAttempt = {
  item_id: string;
  score: { mode?: VocabMode; answer?: string; expected?: string; correct?: boolean } | null;
  created_at: string;
};

export async function getMistakes(userId: string): Promise<VocabMistake[]> {
  const client = db();

  const { data: progress, error } = await client
    .from("user_progress")
    .select("item_id")
    .eq("user_id", userId)
    .eq("item_type", "vocab")
    .eq("is_difficult", true);
  if (error) throw new Error(error.message);

  const ids = ((progress ?? []) as { item_id: string }[]).map((row) => row.item_id);
  if (!ids.length) return [];

  const [{ data: words }, { data: attempts }] = await Promise.all([
    client.from("vocab").select("id, word, level, definition_id").in("id", ids),
    client
      .from("attempts")
      .select("item_id, score, created_at")
      .eq("user_id", userId)
      .eq("item_type", "vocab")
      .in("item_id", ids)
      .order("created_at", { ascending: false }),
  ]);

  const wordsById = new Map(
    ((words ?? []) as Pick<VocabWord, "id" | "word" | "level" | "definition_id">[]).map(
      (word) => [word.id, word],
    ),
  );
  const latest = latestWrongByItem((attempts ?? []) as MistakeAttempt[]) as Map<
    string,
    MistakeAttempt
  >;

  return ids
    .map((id) => {
      const word = wordsById.get(id);
      if (!word) return null;
      const attempt = latest.get(id);
      return {
        id,
        word: word.word,
        level: word.level,
        definition_id: word.definition_id,
        mode: attempt?.score?.mode ?? null,
        answer: attempt?.score?.answer ?? null,
        correctAnswer: attempt?.score?.expected ?? null,
        at: attempt?.created_at ?? null,
      };
    })
    .filter((item): item is VocabMistake => item !== null)
    .sort((a, b) => (b.at ?? "").localeCompare(a.at ?? ""));
}

export async function getSessionQuestions(
  userId: string,
  options: {
    level?: VocabWord["level"];
    /** Sesi khusus kata yang pernah salah / ditandai sulit, lintas level. */
    onlyDifficult?: boolean;
    wordLimit?: number;
  } = {},
): Promise<VocabQuestion[]> {
  const { level, onlyDifficult = false, wordLimit = 4 } = options;
  const client = db();
  const today = todayJakarta();

  const wordsQuery = client.from("vocab").select("*").order("word");
  const [{ data: words }, { data: progress }] = await Promise.all([
    level ? wordsQuery.eq("level", level) : wordsQuery,
    client
      .from("user_progress")
      .select("item_id, status, consecutive_correct, next_review_at, is_difficult")
      .eq("user_id", userId)
      .eq("item_type", "vocab"),
  ]);

  const pool = (words ?? []) as VocabWord[];
  const rows = (progress ?? []) as VocabProgress[];
  const byId = new Map(rows.map((row) => [row.item_id, row]));

  const due = pool
    .filter((word) => {
      const row = byId.get(word.id);
      return Boolean(row?.next_review_at) && row!.next_review_at! <= today;
    })
    .sort((a, b) => {
      const left = byId.get(a.id)?.next_review_at ?? "";
      const right = byId.get(b.id)?.next_review_at ?? "";
      return left.localeCompare(right);
    });

  const fresh = pool.filter((word) => !byId.has(word.id));
  // Kata sulit yang belum due tetap diprioritaskan agar cepat diperbaiki.
  const difficultDue = due.filter((word) => byId.get(word.id)?.is_difficult);

  const ordered = onlyDifficult
    ? pool
        .filter((word) => byId.get(word.id)?.is_difficult)
        .sort((a, b) =>
          (byId.get(a.id)?.next_review_at ?? "").localeCompare(
            byId.get(b.id)?.next_review_at ?? "",
          ),
        )
    : [...difficultDue, ...due.filter((word) => !difficultDue.includes(word)), ...fresh];
  const chosen = ordered.slice(0, wordLimit);

  const stages = chosen.map((word) =>
    Math.max(0, MODE_LADDER.indexOf(modeForProgress(byId.get(word.id)))),
  );

  return buildLadderOrder(stages).map(({ wordIndex, modeIndex }) =>
    buildQuestion(chosen[wordIndex], MODE_LADDER[modeIndex] as VocabMode, pool),
  );
}

export async function getWord(wordId: string): Promise<VocabWord | null> {
  const { data } = await db().from("vocab").select("*").eq("id", wordId).maybeSingle();
  return (data as VocabWord | null) ?? null;
}

export async function getProgress(userId: string, wordId: string) {
  const { data } = await db()
    .from("user_progress")
    .select("item_id, status, consecutive_correct, next_review_at, is_difficult")
    .eq("user_id", userId)
    .eq("item_type", "vocab")
    .eq("item_id", wordId)
    .maybeSingle();
  return (data as VocabProgress | null) ?? null;
}

export type AnswerResult = {
  correct: boolean;
  correctAnswer: string;
  progress: { status: string; consecutive_correct: number; next_review_at: string };
};

export async function recordAnswer(options: {
  userId: string;
  word: VocabWord;
  progress: VocabProgress | null;
  mode: VocabMode;
  answer: string;
}): Promise<AnswerResult> {
  const { userId, word, progress, mode, answer } = options;
  const expected = mode === "flashcard" ? "known" : mode === "choice" ? word.definition_id : word.word;

  let correct = false;
  if (mode === "flashcard") correct = normalize(answer) === "known";
  else if (mode === "choice") correct = normalize(answer) === normalize(word.definition_id);
  else if (mode === "gap") correct = normalize(answer) === normalize(word.word);
  else correct = isTypedAnswerCorrect(answer, word.word);

  const review = nextReview(progress ?? {}, correct, todayJakarta());
  const isDifficult = Boolean(progress?.is_difficult) || !correct || normalize(answer) === "difficult";

  const client = db();
  const { error: progressError } = await client.from("user_progress").upsert(
    {
      user_id: userId,
      item_type: "vocab",
      item_id: word.id,
      status: review.status,
      consecutive_correct: review.consecutive_correct,
      next_review_at: review.next_review_at,
      is_difficult: isDifficult,
      last_score: { mode, correct, answer, expected },
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,item_type,item_id" },
  );
  if (progressError) throw new Error(progressError.message);

  const { error: attemptError } = await client.from("attempts").insert({
    user_id: userId,
    item_type: "vocab",
    item_id: word.id,
    score: { mode, correct, answer, expected },
  });
  if (attemptError) throw new Error(attemptError.message);

  return {
    correct,
    correctAnswer: expected,
    progress: {
      status: review.status,
      consecutive_correct: review.consecutive_correct,
      next_review_at: review.next_review_at,
    },
  };
}

export async function completeSession(userId: string) {
  const client = db();
  const { error } = await client.rpc("touch_session", { p_user_id: userId });
  if (error) throw new Error(error.message);

  const { data } = await client
    .from("user_stats")
    .select("current_streak, longest_streak, total_sessions")
    .eq("user_id", userId)
    .maybeSingle();

  return {
    currentStreak: data?.current_streak ?? 0,
    longestStreak: data?.longest_streak ?? 0,
    totalSessions: data?.total_sessions ?? 0,
  };
}
