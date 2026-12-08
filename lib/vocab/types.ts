export type VocabMode = "flashcard" | "choice" | "gap" | "type";

export type VocabWord = {
  id: string;
  word: string;
  level: "beginner" | "intermediate";
  cefr_level: string | null;
  part_of_speech: string | null;
  definition_en: string;
  definition_id: string;
  example_sentences: string[];
  audio_url: string | null;
};

export type VocabProgress = {
  item_id: string;
  status: "new" | "learning" | "reviewing" | "mastered" | null;
  consecutive_correct: number | null;
  next_review_at: string | null;
  is_difficult: boolean | null;
};

export type VocabQuestion = {
  id: string;
  mode: VocabMode;
  word: string;
  level: VocabWord["level"];
  cefr_level: string | null;
  part_of_speech: string | null;
  definition_en: string;
  definition_id: string;
  example_sentences: string[];
  audio_url: string | null;
  /** Kalimat rumpang untuk mode gap. */
  prompt: string | null;
  /** 4 opsi untuk mode choice (definisi) atau gap (kata). */
  options: string[] | null;
};

export type LevelSummary = {
  level: VocabWord["level"];
  total: number;
  due: number;
  mastered: number;
};

export type VocabMistake = {
  id: string;
  word: string;
  level: VocabWord["level"];
  definition_id: string;
  mode: VocabMode | null;
  /** Jawaban user saat terakhir salah (atau "difficult" dari kartu). */
  answer: string | null;
  correctAnswer: string | null;
  /** Waktu percobaan salah terakhir, ISO string. */
  at: string | null;
};

export type VocabSummary = {
  levels: LevelSummary[];
  streak: number;
  longestStreak: number;
  difficult: number;
  learning: number;
};
