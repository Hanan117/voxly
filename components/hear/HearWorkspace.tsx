"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { HEAR_TEXTS } from "@/lib/hear/texts";
import { parsePassage, scoreSelection, sentenceRange } from "@/lib/hear/scoring.mjs";
import { readPrefs, SPEED_RATE, type Speed, type Voice } from "@/lib/settings/prefs";

const PLAY_LIMIT = 3;
const SLOW_RATE = 0.8;
const BEST_KEY = "voxly:hear:best";

type QuestionResult = ReturnType<typeof scoreSelection>;
type Totals = { hits: number; targets: number; falseClicks: number; perfect: number };

const EMPTY_TOTALS: Totals = { hits: 0, targets: 0, falseClicks: 0, perfect: 0 };

const PILL =
  "inline-flex h-9 items-center gap-gutter-xs rounded-full px-gutter-md font-label text-label-lg";

function bare(word: string) {
  return word.replace(/[.,!?;:"]+$/, "");
}

export default function HearWorkspace() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [result, setResult] = useState<QuestionResult | null>(null);
  const [playsLeft, setPlaysLeft] = useState(PLAY_LIMIT);
  const [totals, setTotals] = useState<Totals>(EMPTY_TOTALS);
  const [done, setDone] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [best, setBest] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [voice, setVoice] = useState<Voice>("en-US");
  const [speed, setSpeed] = useState<Speed>("normal");

  const item = HEAR_TEXTS[index];
  const passage = parsePassage(item.text);
  const isLast = index === HEAR_TEXTS.length - 1;
  const wordsRef = useRef<HTMLDivElement>(null);
  const playRef = useRef<() => void>(() => {});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BEST_KEY);
      if (raw) setBest(Number(raw) || 0);
    } catch {
      // localStorage bisa diblokir; main tetap jalan tanpa rekor.
    }
    const prefs = readPrefs();
    setVoice(prefs.voice);
    setSpeed(prefs.speed);
  }, []);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() === "p") {
        event.preventDefault();
        playRef.current();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function speakText(text: string, rate = SPEED_RATE[speed]) {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setError("Browser ini belum mendukung audio. Coba Chrome atau Edge.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice;
    utterance.rate = rate;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function play() {
    if (playsLeft <= 0 || speaking) return;
    setError(null);
    setPlaysLeft((left) => left - 1);
    speakText(passage.spoken.join(" "));
  }
  playRef.current = play;

  function toggle(wordIndex: number) {
    if (result) return;
    setSelected((current) =>
      current.includes(wordIndex)
        ? current.filter((value) => value !== wordIndex)
        : [...current, wordIndex],
    );
  }

  function check() {
    if (result || selected.length === 0) return;
    const scored: QuestionResult = scoreSelection(selected, passage.targets);
    setResult(scored);
    setTotals((current) => ({
      hits: current.hits + scored.hits.length,
      targets: current.targets + scored.total,
      falseClicks: current.falseClicks + scored.falseClicks.length,
      perfect:
        current.perfect +
        (scored.hits.length === scored.total && scored.falseClicks.length === 0 ? 1 : 0),
    }));
  }

  function advance() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    if (isLast) {
      const finalScore = Math.max(0, totals.hits - totals.falseClicks);
      if (finalScore > best) {
        setBest(finalScore);
        try {
          localStorage.setItem(BEST_KEY, String(finalScore));
        } catch {
          // Rekor tidak tersimpan, skor sesi tetap tampil.
        }
      }
      setDone(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected([]);
    setResult(null);
    setPlaysLeft(PLAY_LIMIT);
    setError(null);
  }

  function replayMissed() {
    if (!result || result.missed.length === 0) return;
    const [start, end] = sentenceRange(passage.spoken, result.missed[0]);
    speakText(passage.spoken.slice(start, end + 1).join(" "), SLOW_RATE);
  }

  function restart() {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setIndex(0);
    setSelected([]);
    setResult(null);
    setPlaysLeft(PLAY_LIMIT);
    setTotals(EMPTY_TOTALS);
    setDone(false);
    setError(null);
  }

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const buttons = Array.from(wordsRef.current?.querySelectorAll("button") ?? []);
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    buttons[(current + step + buttons.length) % buttons.length]?.focus();
  }

  function statusOf(wordIndex: number) {
    if (!result) return null;
    if (result.hits.includes(wordIndex)) return "benar";
    if (result.missed.includes(wordIndex)) return "terlewat";
    if (result.falseClicks.includes(wordIndex)) return "salah klik";
    return null;
  }

  function wordClass(wordIndex: number) {
    const base =
      "inline rounded-sm border-0 p-0 font-body text-body-lg leading-relaxed transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink disabled:pointer-events-none";
    if (!result) {
      return `${base} ${
        selected.includes(wordIndex)
          ? "bg-highlight text-on-highlight"
          : "bg-transparent text-ink hover:bg-highlight/40"
      }`;
    }
    if (result.hits.includes(wordIndex)) {
      return `${base} bg-success/10 text-ink underline decoration-success decoration-2 underline-offset-4`;
    }
    if (result.missed.includes(wordIndex)) {
      return `${base} bg-warning/10 text-ink underline decoration-warning decoration-2 underline-offset-4`;
    }
    if (result.falseClicks.includes(wordIndex)) {
      return `${base} bg-error/10 text-ink line-through decoration-error`;
    }
    return `${base} bg-transparent text-mute`;
  }

  const finalScore = Math.max(0, totals.hits - totals.falseClicks);
  const accuracy = totals.targets ? Math.round((totals.hits / totals.targets) * 100) : 0;

  return (
    <div className="min-h-[100dvh] w-full bg-paper text-ink">
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-md sm:px-gutter-lg">
          <nav
            className="flex w-full flex-wrap items-center justify-between gap-gutter-sm"
            aria-label="Navigasi Hear"
          >
            <Link
              href="/library"
              className={`${PILL} border border-outline text-ink hover:bg-surface-muted`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              Library
            </Link>
            <span className={`${PILL} bg-primary text-on-primary`} aria-current="page">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                headphones
              </span>
              Hear
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-mute">
          Latihan mendengar
        </p>
        <h1 className="mt-gutter-xs font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
          Hear
        </h1>
        <p className="mt-gutter-sm max-w-xl font-body text-body-lg text-mute">
          Putar audio maksimal 3×, lalu klik kata yang tidak sesuai dengan yang diucapkan.
        </p>

        {error ? (
          <p
            className="mt-gutter-md rounded-md border border-warning/40 bg-warning/10 p-gutter-md font-body text-body-md text-ink"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        {done ? (
          <section
            className="mt-gutter-xl rounded-lg border border-outline bg-surface p-gutter-lg text-center"
            aria-label="Hasil sesi Hear"
          >
            <span className="material-symbols-outlined text-[48px] text-success" aria-hidden="true">
              task_alt
            </span>
            <h2 className="mt-gutter-sm font-headline text-headline-lg-mobile text-ink sm:text-title-lg">
              Sesi selesai
            </h2>
            <p className="mt-gutter-sm font-body text-body-lg text-mute">
              {totals.hits} dari {totals.targets} kata benar.
            </p>

            <div className="mt-gutter-lg grid gap-gutter-sm sm:grid-cols-3">
              <div className="rounded-md border border-outline bg-paper p-gutter-md">
                <p className="font-display text-display-lg-mobile text-ink tabular-nums">
                  {finalScore}
                </p>
                <p className="font-label text-label-sm text-mute">Skor</p>
              </div>
              <div className="rounded-md border border-outline bg-paper p-gutter-md">
                <p className="font-display text-display-lg-mobile text-ink tabular-nums">
                  {accuracy}%
                </p>
                <p className="font-label text-label-sm text-mute">Akurasi</p>
              </div>
              <div className="rounded-md border border-outline bg-paper p-gutter-md">
                <p className="font-display text-display-lg-mobile text-ink tabular-nums">
                  {totals.perfect}/{HEAR_TEXTS.length}
                </p>
                <p className="font-label text-label-sm text-mute">Soal sempurna</p>
              </div>
            </div>

            <p className="mt-gutter-sm font-label text-label-sm text-mute tabular-nums">
              Rekor skor: {best}
            </p>

            <div className="mt-gutter-lg flex flex-wrap justify-center gap-gutter-sm">
              <button
                type="button"
                onClick={restart}
                className="inline-flex h-11 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary"
              >
                Main lagi
              </button>
              <Link
                href="/library"
                className="inline-flex h-11 items-center rounded-full border border-outline px-gutter-lg font-label text-label-lg text-ink"
              >
                Kembali ke Library
              </Link>
            </div>
          </section>
        ) : (
          <section
            className="mt-gutter-xl rounded-lg border border-outline bg-surface p-gutter-lg"
            aria-label="Latihan mendengarkan"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
              <h2 className="font-title text-title-md text-ink">{item.title}</h2>
              <span className="font-label text-label-sm text-mute tabular-nums">
                Soal {index + 1} / {HEAR_TEXTS.length} · {item.level}
              </span>
            </div>

            <div className="mt-gutter-sm h-1 w-full rounded-full bg-surface-muted">
              <div
                className="h-full rounded-full bg-primary transition-all duration-state-change"
                style={{
                  width: `${((index + (result ? 1 : 0)) / HEAR_TEXTS.length) * 100}%`,
                }}
              />
            </div>

            <div
              ref={wordsRef}
              onKeyDown={moveFocus}
              className="mt-gutter-md rounded-md border border-outline bg-paper p-gutter-lg font-body text-body-lg leading-relaxed text-ink"
            >
              {passage.display.map((word, wordIndex) => {
                const status = statusOf(wordIndex);
                return (
                  <span key={wordIndex}>
                    <button
                      type="button"
                      aria-pressed={selected.includes(wordIndex)}
                      aria-label={status ? `${word} — ${status}` : undefined}
                      disabled={Boolean(result)}
                      onClick={() => toggle(wordIndex)}
                      className={wordClass(wordIndex)}
                    >
                      {word}
                    </button>{" "}
                  </span>
                );
              })}
            </div>

            <div className="mt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={play}
                  disabled={playsLeft === 0 || speaking}
                  className="inline-flex h-11 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-surface-muted disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {speaking ? "graphic_eq" : "play_arrow"}
                  </span>
                  {speaking
                    ? "Memutar…"
                    : playsLeft > 0
                      ? `Putar (${playsLeft}× tersisa)`
                      : "Batas putar habis"}
                </button>
                {result && result.missed.length > 0 ? (
                  <button
                    type="button"
                    onClick={replayMissed}
                    disabled={speaking}
                    className="inline-flex h-11 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-surface-muted disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      slow_motion_video
                    </span>
                    Dengar kalimat 0.8×
                  </button>
                ) : null}
              </div>

              <button
                type="button"
                onClick={result ? advance : check}
                disabled={!result && selected.length === 0}
                className="inline-flex h-11 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary transition-transform duration-spring-pop ease-spring-pop hover:scale-[1.02] disabled:opacity-40"
              >
                {result ? (isLast ? "Lihat hasil" : "Berikutnya") : "Periksa"}
              </button>
            </div>

            {result ? (
              <div
                className="mt-gutter-md rounded-md border border-outline bg-paper p-gutter-md"
                role="status"
              >
                <p className="font-label text-label-lg text-ink tabular-nums">
                  Skor soal {result.score}/{result.total}
                </p>
                <ul className="mt-gutter-sm flex flex-col gap-gutter-xs font-body text-body-md">
                  {passage.targets.map((wordIndex) => {
                    const hit = result.hits.includes(wordIndex);
                    return (
                      <li key={wordIndex} className="flex flex-wrap items-center gap-gutter-xs">
                        <span className={hit ? "text-success" : "text-warning"} aria-hidden="true">
                          {hit ? "✓" : "✕"}
                        </span>
                        <span className="font-medium text-ink">
                          {bare(passage.display[wordIndex])}
                        </span>
                        <span className="text-mute">
                          terdengar “{bare(passage.spoken[wordIndex])}”
                        </span>
                        {hit ? null : <span className="text-warning">terlewat</span>}
                      </li>
                    );
                  })}
                  {result.falseClicks.length > 0 ? (
                    <li className="text-error">
                      Klik salah:{" "}
                      {result.falseClicks.map((wordIndex) => bare(passage.display[wordIndex])).join(", ")}
                    </li>
                  ) : null}
                </ul>
              </div>
            ) : null}

            <p className="mt-gutter-sm font-label text-label-sm text-mute">
              P = putar · ←/→ pindah kata · Enter pilih
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
