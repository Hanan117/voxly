"use client";

import { useState } from "react";
import Link from "next/link";
import { normalize } from "@/lib/vocab/scoring.mjs";
import { dropWordQuestions } from "@/lib/vocab/session.mjs";
import type { VocabMode, VocabQuestion } from "@/lib/vocab/types";

type AnswerResponse = {
  correct: boolean;
  correctAnswer: string;
  progress: { status: string; consecutive_correct: number; next_review_at: string };
};

type Done = { currentStreak: number; totalSessions?: number };

const MODE_LABEL: Record<VocabMode, string> = {
  flashcard: "Kartu pengenalan",
  choice: "Pilihan ganda",
  gap: "Isi rumpang",
  type: "Ketik kata",
};

const LEVEL_LABEL = { beginner: "Pemula", intermediate: "Menengah", mistakes: "Kata sulit" } as const;

export default function VocabSession({
  questions,
  level,
}: {
  questions: VocabQuestion[];
  level: keyof typeof LEVEL_LABEL;
}) {
  const [queue, setQueue] = useState<VocabQuestion[]>(questions);
  const [answered, setAnswered] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<AnswerResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState<Done | null>(null);

  const question = queue[0];
  const isLast = queue.length === 1;
  // Soal yang dilewati karena salah tidak lagi dihitung di denominator.
  const total = answered + queue.length - (result ? 1 : 0);
  const position = answered + (result ? 0 : 1);

  function speak() {
    if (question.audio_url) {
      void new Audio(question.audio_url).play().catch(() => {});
      return;
    }
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(question.word);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }

  async function submit(value: string) {
    if (submitting || result) return;
    setAnswer(value);
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/vocab/${question.id}/answer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: question.mode, answer: value }),
      });
      if (!response.ok) throw new Error("Jawaban gagal disimpan. Coba lagi.");
      const data: AnswerResponse = await response.json();
      setResult(data);
      setAnswered((count) => count + 1);
      if (data.correct) setCorrectCount((count) => count + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Jawaban gagal disimpan.");
      setAnswer("");
    } finally {
      setSubmitting(false);
    }
  }

  async function next() {
    if (!isLast) {
      const rest = queue.slice(1);
      // Salah = kata berhenti di sesi ini; mode berikutnya tidak dipaksakan.
      const remaining = result && !result.correct ? dropWordQuestions(rest, question.word) : rest;
      if (remaining.length > 0) {
        setQueue(remaining);
        setResult(null);
        setFlipped(false);
        setAnswer("");
        setError(null);
        return;
      }
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/vocab/session/complete", { method: "POST" });
      const data = response.ok ? await response.json() : { currentStreak: 0 };
      setDone(data);
    } catch {
      setDone({ currentStreak: 0 });
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center gap-gutter-lg bg-paper px-gutter-md text-center">
        <span className="material-symbols-outlined text-[48px] text-success" aria-hidden="true">
          task_alt
        </span>
        <div>
          <h1 className="font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
            Sesi selesai
          </h1>
          <p className="mt-gutter-sm font-body text-body-lg text-mute">
            {correctCount} dari {total} jawaban tepat. Streak kamu {done.currentStreak} hari.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-gutter-sm">
          <Link
            href={level === "mistakes" ? "/vocab/kesalahan" : "/vocab"}
            className="inline-flex h-11 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary"
          >
            {level === "mistakes" ? "Kembali ke Kesalahan" : "Kembali ke Vocab"}
          </Link>
          <Link
            href={level === "mistakes" ? "/vocab/session?focus=mistakes" : `/vocab/session?level=${level}`}
            className="inline-flex h-11 items-center rounded-full border border-outline px-gutter-lg font-label text-label-lg text-ink"
          >
            Sesi lagi
          </Link>
        </div>
      </div>
    );
  }

  const optionClass = (option: string) => {
    const base =
      "w-full rounded-md border px-gutter-md py-gutter-sm text-left font-body text-body-md transition-colors duration-state-change";
    if (!result) {
      return `${base} border-outline bg-surface text-ink hover:border-ink disabled:opacity-60`;
    }
    if (normalize(option) === normalize(result.correctAnswer)) {
      return `${base} border-success bg-success/10 text-ink`;
    }
    if (normalize(option) === normalize(answer)) {
      return `${base} border-error bg-error/10 text-ink`;
    }
    return `${base} border-outline bg-surface text-mute`;
  };

  return (
    <div className="min-h-[100dvh] w-full bg-paper text-ink">
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-gutter-md py-gutter-md sm:px-gutter-lg">
          <Link href="/vocab" className="font-label text-label-lg text-mute hover:text-ink">
            ← Vocab
          </Link>
          <span className="font-label text-label-sm text-mute">
            {LEVEL_LABEL[level]} · {Math.min(position, total)}/{total}
          </span>
        </div>
        <div className="mx-auto h-1 w-full max-w-3xl bg-surface-muted">
          <div
            className="h-full bg-primary transition-all duration-state-change"
            style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-mute">
          {MODE_LABEL[question.mode]}
        </p>

        <section className="mt-gutter-sm rounded-lg border border-outline bg-surface p-gutter-lg">
          {(question.mode === "flashcard" || question.mode === "choice") && (
            <div className="flex flex-col items-center gap-gutter-sm py-gutter-lg text-center">
              <p className="font-display text-display-lg-mobile text-ink sm:text-[56px]">
                {question.word}
              </p>
              <p className="font-label text-label-sm text-mute">
                {question.part_of_speech} · {question.cefr_level}
              </p>
              <button
                type="button"
                onClick={speak}
                className="inline-flex h-10 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink hover:bg-surface-muted"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  volume_up
                </span>
                Dengar
              </button>
            </div>
          )}

          {question.mode === "flashcard" &&
            (flipped ? (
              <div className="flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
                <p className="font-title text-title-md text-ink">{question.definition_id}</p>
                <p className="font-body text-body-md text-mute">{question.definition_en}</p>
                <ul className="list-disc space-y-gutter-xs pl-gutter-md font-body text-body-md text-ink">
                  {question.example_sentences.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
                <div className="mt-gutter-sm flex flex-wrap gap-gutter-sm">
                  <button
                    type="button"
                    disabled={submitting || Boolean(result)}
                    onClick={() => submit("difficult")}
                    className="inline-flex h-11 items-center rounded-full border border-outline px-gutter-lg font-label text-label-lg text-ink disabled:opacity-60"
                  >
                    Tandai Sulit
                  </button>
                  <button
                    type="button"
                    disabled={submitting || Boolean(result)}
                    onClick={() => submit("known")}
                    className="inline-flex h-11 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary disabled:opacity-60"
                  >
                    Sudah paham
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="mt-gutter-md inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary"
              >
                Balik kartu
              </button>
            ))}

          {question.mode === "choice" && (
            <div className="mt-gutter-md flex flex-col gap-gutter-sm" role="group" aria-label="Pilih definisi">
              {question.options?.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={optionClass(option)}
                  disabled={submitting || Boolean(result)}
                  onClick={() => submit(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {question.mode === "gap" && (
            <>
              <p className="py-gutter-lg font-title text-title-md text-ink">{question.prompt}</p>
              <div className="flex flex-col gap-gutter-sm" role="group" aria-label="Pilih kata">
                {question.options?.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={optionClass(option)}
                    disabled={submitting || Boolean(result)}
                    onClick={() => submit(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}

          {question.mode === "type" && (
            <>
              <div className="flex flex-col gap-gutter-sm py-gutter-lg">
                <p className="font-title text-title-md text-ink">{question.definition_id}</p>
                <p className="font-body text-body-md text-mute">{question.definition_en}</p>
                <button
                  type="button"
                  onClick={speak}
                  className="inline-flex h-10 w-fit items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink hover:bg-surface-muted"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    volume_up
                  </span>
                  Dengar
                </button>
              </div>
              <form
                className="flex flex-col gap-gutter-sm sm:flex-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (answer.trim()) void submit(answer);
                }}
              >
                <input
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  disabled={submitting || Boolean(result)}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-label="Ketik kata bahasa Inggris"
                  placeholder="Ketik kata bahasa Inggris…"
                  className="h-11 flex-1 rounded-md border border-outline bg-surface px-gutter-md font-body text-body-lg text-ink focus:border-ink focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={submitting || Boolean(result) || !answer.trim()}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary disabled:opacity-60"
                >
                  Periksa
                </button>
              </form>
            </>
          )}

          {error ? (
            <p className="mt-gutter-sm font-body text-body-md text-error" role="alert">
              {error}
            </p>
          ) : null}

          {result ? (
            <div
              className={`mt-gutter-md rounded-md border p-gutter-md ${
                result.correct ? "border-success bg-success/10" : "border-warning bg-warning/10"
              }`}
              role="status"
            >
              <p className="font-label text-label-lg text-ink">
                {question.mode === "flashcard"
                  ? result.correct
                    ? "Ditandai sudah paham."
                    : "Ditandai sulit — akan muncul lagi besok."
                  : result.correct
                    ? "Benar!"
                    : `Belum tepat. Jawaban: ${result.correctAnswer}`}
              </p>
              <button
                type="button"
                onClick={() => void next()}
                disabled={submitting}
                className="mt-gutter-sm inline-flex h-10 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary disabled:opacity-60"
              >
                {isLast ? "Selesai" : "Berikutnya"}
              </button>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
