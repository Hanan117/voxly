"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { alignContent, fluencyWordCount, tokenize, wpmScore } from "@/lib/say/scoring.mjs";
import { estimateSeconds, SAY_TEXTS, type SayText } from "@/lib/say/texts";
import { readPrefs, SPEED_RATE, type Speed, type Voice } from "@/lib/settings/prefs";

const FILTERS = ["Semua", "A1", "A2", "B1"] as const;
type Filter = (typeof FILTERS)[number];

const MAX_SECONDS = 60;
const BEST_KEY = "voxly:say:best";

type Score = {
  content: ReturnType<typeof alignContent>;
  fluency: ReturnType<typeof wpmScore>;
  seconds: number;
  pauses: number;
};

const PILL =
  "inline-flex h-9 items-center gap-gutter-xs rounded-full px-gutter-md font-label text-label-lg";

export default function SayWorkspace() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [textId, setTextId] = useState(SAY_TEXTS[0].id);
  const [status, setStatus] = useState<"idle" | "recording" | "scoring" | "ready">("idle");
  const [elapsed, setElapsed] = useState(0);
  const [score, setScore] = useState<Score | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [liveText, setLiveText] = useState("");
  const [supported, setSupported] = useState(true);
  const [bestScores, setBestScores] = useState<Record<string, number>>({});
  const [voice, setVoice] = useState<Voice>("en-US");
  const [speed, setSpeed] = useState<Speed>("normal");

  const selected = SAY_TEXTS.find((item) => item.id === textId) ?? SAY_TEXTS[0];
  const selectedRef = useRef(selected);
  selectedRef.current = selected;

  const recordingRef = useRef(false);
  const unsupportedRef = useRef(false);
  const startedAtRef = useRef(0);
  const transcriptRef = useRef("");
  const chunksRef = useRef<BlobPart[]>([]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<any>(null);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const stopRef = useRef<() => void>(() => {});
  const speechStartRef = useRef(0);
  const lastSpeechEndRef = useRef(0);
  const lastSpeechAtRef = useRef(0);
  const pauseRef = useRef(0);
  const restartGuardRef = useRef(false);
  const scoreTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visible = SAY_TEXTS.filter((item) => filter === "Semua" || item.level === filter);

  function clearAudio() {
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    setAudioUrl(null);
  }

  function clearScoreTimer() {
    if (scoreTimerRef.current) {
      clearTimeout(scoreTimerRef.current);
      scoreTimerRef.current = null;
    }
  }

  function chooseText(text: SayText) {
    if (recordingRef.current) return;
    clearScoreTimer();
    window.speechSynthesis?.cancel();
    setTextId(text.id);
    setStatus("idle");
    setScore(null);
    setError(null);
    setElapsed(0);
    setLiveText("");
    transcriptRef.current = "";
    clearAudio();
    document.getElementById("say-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function speakExample() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(selected.text);
    utterance.lang = voice;
    utterance.rate = SPEED_RATE[speed];
    window.speechSynthesis.speak(utterance);
  }

  async function start() {
    if (recordingRef.current) return;
    clearScoreTimer();
    window.speechSynthesis?.cancel();
    setError(null);
    setScore(null);
    setLiveText("");
    setElapsed(0);
    transcriptRef.current = "";
    speechStartRef.current = 0;
    lastSpeechEndRef.current = 0;
    lastSpeechAtRef.current = 0;
    pauseRef.current = 0;
    restartGuardRef.current = false;
    clearAudio();

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setError("Mikrofon tidak bisa diakses. Izinkan akses mikrofon di browser ini.");
      return;
    }

    streamRef.current = stream;
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) chunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
      audioUrlRef.current = URL.createObjectURL(blob);
      setAudioUrl(audioUrlRef.current);
      stream.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
    recorder.start();
    recorderRef.current = recorder;

    const Ctor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (Ctor) {
      const recognition = new Ctor();
      recognition.lang = voice;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.onresult = (event: any) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          if (result.isFinal) {
            transcriptRef.current = `${transcriptRef.current} ${result[0].transcript}`.trim();
            lastSpeechAtRef.current = Date.now();
          } else {
            interim += result[0].transcript;
          }
        }
        setLiveText(interim);
      };
      recognition.onspeechstart = () => {
        const now = Date.now();
        if (!speechStartRef.current) {
          speechStartRef.current = now;
        } else if (
          !restartGuardRef.current &&
          lastSpeechEndRef.current &&
          now - lastSpeechEndRef.current > 1500
        ) {
          pauseRef.current += 1;
        }
        restartGuardRef.current = false;
        lastSpeechAtRef.current = now;
      };
      recognition.onspeechend = () => {
        const now = Date.now();
        lastSpeechEndRef.current = now;
        lastSpeechAtRef.current = now;
      };
      recognition.onerror = (event: any) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setError("Izin pengenalan suara ditolak. Rekaman tetap bisa diputar ulang.");
        }
      };
      recognition.onend = () => {
        if (recordingRef.current) {
          restartGuardRef.current = true;
          try {
            recognition.start();
          } catch {
            // Chrome kadang menolak restart; rekaman tetap berjalan.
            restartGuardRef.current = false;
          }
        }
      };
      try {
        recognition.start();
        recognitionRef.current = recognition;
      } catch {
        unsupportedRef.current = true;
      }
    } else {
      unsupportedRef.current = true;
    }

    startedAtRef.current = Date.now();
    recordingRef.current = true;
    setStatus("recording");
    tickRef.current = setInterval(() => {
      const seconds = (Date.now() - startedAtRef.current) / 1000;
      setElapsed(seconds);
      if (seconds >= MAX_SECONDS) stopRef.current();
    }, 200);
  }

  function stop() {
    if (!recordingRef.current) return;
    recordingRef.current = false;
    if (tickRef.current) {
      clearInterval(tickRef.current);
      tickRef.current = null;
    }

    const recordingSeconds = Math.min(
      MAX_SECONDS,
      Math.max(1, (Date.now() - startedAtRef.current) / 1000),
    );
    setElapsed(recordingSeconds);

    // Pakai durasi bicara bila event dikenali, agar diam di awal/akhir tidak dihitung.
    const speechStart = speechStartRef.current;
    const speechEnd = lastSpeechAtRef.current;
    const seconds =
      speechStart && speechEnd > speechStart
        ? Math.min(MAX_SECONDS, Math.max(1, (speechEnd - speechStart) / 1000))
        : recordingSeconds;
    const pauses = pauseRef.current;
    try {
      recorderRef.current?.stop();
    } catch {
      // Sudah berhenti.
    }
    recognitionRef.current?.stop?.();
    recognitionRef.current = null;

    const recognized = transcriptRef.current.trim();
    if (!recognized) {
      setStatus("ready");
      setScore(null);
      setError(
        unsupportedRef.current
          ? "Penilaian belum tersedia di browser ini. Pakai Chrome atau Edge. Rekaman tetap bisa diputar ulang."
          : "Tidak ada suara yang dikenali. Coba rekam lagi dengan suara lebih jelas.",
      );
      return;
    }

    const content = alignContent(selectedRef.current.text, recognized);
    const recognizedWords = tokenize(recognized).length;
    const words = fluencyWordCount({
      recognizedWords,
      total: content.total,
      contentScore: content.score,
    });
    const fluency = wpmScore({ words, seconds, pauses });
    const overall = Math.round((fluency.score + content.score) / 2);

    setStatus("scoring");
    scoreTimerRef.current = setTimeout(() => {
      setScore({ content, fluency, seconds, pauses });
      setStatus("ready");
      setBestScores((previous) => {
        const id = selectedRef.current.id;
        if ((previous[id] ?? 0) >= overall) return previous;
        const next = { ...previous, [id]: overall };
        try {
          localStorage.setItem(BEST_KEY, JSON.stringify(next));
        } catch {
          // localStorage bisa diblokir; skor tetap tampil.
        }
        return next;
      });
      scoreTimerRef.current = null;
    }, 900);
  }
  stopRef.current = stop;

  useEffect(() => {
    const Ctor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSupported(Boolean(Ctor));
    try {
      const raw = localStorage.getItem(BEST_KEY);
      if (raw) setBestScores(JSON.parse(raw) as Record<string, number>);
    } catch {
      // Data lama rusak/hilang: mulai dari kosong.
    }
    const prefs = readPrefs();
    setVoice(prefs.voice);
    setSpeed(prefs.speed);
  }, []);

  useEffect(() => {
    return () => {
      recordingRef.current = false;
      clearScoreTimer();
      if (tickRef.current) clearInterval(tickRef.current);
      recognitionRef.current?.abort?.();
      window.speechSynthesis?.cancel();
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    };
  }, []);

  const timer = `${String(Math.floor(elapsed)).padStart(2, "0")} / 60`;

  return (
    <div className="min-h-[100dvh] w-full bg-paper text-ink">
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-md sm:px-gutter-lg">
          <nav
            className="flex w-full flex-wrap items-center justify-between gap-gutter-sm"
            aria-label="Navigasi Say"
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
                mic
              </span>
              Say
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-mute">Baca nyaring</p>
        <h1 className="mt-gutter-xs font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
          Say
        </h1>
        <p className="mt-gutter-sm max-w-xl font-body text-body-lg text-mute">
          Pilih teks, rekam suaramu, lalu lihat skor Fluency dan Content. Penilaian berjalan di
          browser (Chrome/Edge) dan butuh internet.
        </p>

        {!supported ? (
          <p
            className="mt-gutter-md rounded-md border border-warning/40 bg-warning/10 p-gutter-md font-body text-body-md text-ink"
            role="status"
          >
            Penilaian suara hanya tersedia di Chrome atau Edge. Rekam dan putar ulang tetap bisa.
          </p>
        ) : null}

        <section className="mt-gutter-xl" aria-label="Pilih teks bacaan">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-ink">Pilih Teks</h2>
            <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Filter level">
              {FILTERS.map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  className={`inline-flex h-8 items-center rounded-full px-gutter-md font-label text-label-sm transition-colors duration-state-change ${
                    filter === value
                      ? "bg-primary text-on-primary"
                      : "border border-outline text-ink hover:bg-surface-muted"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-gutter-md grid gap-gutter-sm sm:grid-cols-2">
            {visible.map((item) => {
              const active = item.id === selected.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={status === "recording" || status === "scoring"}
                  onClick={() => chooseText(item)}
                  className={`flex items-center justify-between gap-gutter-sm rounded-md border px-gutter-md py-gutter-sm text-left transition-colors duration-state-change disabled:opacity-60 ${
                    active
                      ? "border-primary bg-primary/5"
                      : "border-outline bg-surface hover:bg-surface-muted"
                  }`}
                >
                  <span className="font-label text-label-lg text-ink">{item.title}</span>
                  <span className="shrink-0 text-right font-label text-label-sm text-mute tabular-nums">
                    <span className="block">
                      {item.level} · ~{estimateSeconds(item.text)} dtk
                    </span>
                    {bestScores[item.id] ? (
                      <span className="block text-success">Best {bestScores[item.id]}</span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          id="say-workspace"
          className="mt-gutter-xl scroll-mt-gutter-md rounded-lg border border-outline bg-surface p-gutter-lg"
          aria-label="Latihan Say"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
            <h2 className="font-title text-title-md text-ink">{selected.title}</h2>
            <span className="font-label text-label-sm text-mute tabular-nums">
              {selected.level} · ~{estimateSeconds(selected.text)} detik
            </span>
          </div>

          <p className="mt-gutter-md font-body text-body-lg leading-relaxed text-ink">
            {score
              ? selected.text.split(/(\s+)/).map((part, index) => {
                  if (/^\s+$/.test(part)) return part;
                  const word = part
                    .toLowerCase()
                    .replace(/['’]/g, "")
                    .replace(/[^a-z0-9]/g, "");
                  if (!word) return part;
                  const wordIndex = countWordsBefore(selected.text, index);
                  const status = score.content.status[wordIndex];
                  if (status === "match") return <span key={index}>{part}</span>;
                  return (
                    <mark
                      key={index}
                      className={`rounded-sm px-1 text-ink underline decoration-2 underline-offset-2 ${
                        status === "close"
                          ? "bg-warning/15 decoration-warning decoration-dotted"
                          : "bg-error/15 decoration-error decoration-solid"
                      }`}
                    >
                      {part}
                    </mark>
                  );
                })
              : selected.text}
          </p>

          <div className="mt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={speakExample}
                disabled={status === "recording" || status === "scoring"}
                className="inline-flex h-11 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-surface-muted disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  volume_up
                </span>
                Dengar contoh
              </button>

              {status === "recording" ? (
                <button
                  type="button"
                  onClick={stop}
                  className="inline-flex h-11 items-center gap-gutter-xs rounded-full bg-error px-gutter-lg font-label text-label-lg text-on-error"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    stop
                  </span>
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void start()}
                  disabled={status === "scoring"}
                  className="inline-flex h-11 items-center gap-gutter-xs rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary disabled:opacity-60"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {status === "scoring" ? "hourglass_top" : "mic"}
                  </span>
                  {status === "scoring"
                    ? "Mengevaluasi…"
                    : audioUrl
                      ? "Rekam Ulang"
                      : "Rekam Suara"}
                </button>
              )}

              {audioUrl ? (
                <audio
                  src={audioUrl}
                  controls
                  className="h-11 max-w-[220px]"
                  aria-label="Putar ulang rekaman"
                />
              ) : null}
            </div>

            <span className="font-label text-label-sm text-mute tabular-nums">
              {status === "recording"
                ? `Merekam… ${timer}`
                : status === "scoring"
                  ? "Mengevaluasi rekaman…"
                  : `Maks 60 detik · ${timer}`}
            </span>
          </div>

          {status === "scoring" ? (
            <div
              className="mt-gutter-md flex items-center gap-gutter-sm rounded-md border border-outline bg-paper p-gutter-md"
              role="status"
              aria-live="polite"
            >
              <span
                className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-outline border-t-primary"
                aria-hidden="true"
              />
              <span className="font-body text-body-md text-mute">Mengevaluasi rekaman…</span>
            </div>
          ) : null}

          {status === "recording" && liveText ? (
            <p className="mt-gutter-sm font-body text-body-md text-mute" aria-live="polite">
              Terdengar: {liveText}
            </p>
          ) : null}

          {error ? (
            <p className="mt-gutter-md font-body text-body-md text-error" role="alert">
              {error}
            </p>
          ) : null}

          {score ? (
            <div className="mt-gutter-lg border-t border-outline pt-gutter-md">
              <div className="grid gap-gutter-sm sm:grid-cols-2">
                <div className="rounded-md border border-outline bg-paper p-gutter-md text-center">
                  <p className="font-display text-display-lg-mobile text-ink tabular-nums">
                    {score.fluency.score}
                  </p>
                  <p className="font-label text-label-sm text-mute">Fluency</p>
                  <p className="mt-gutter-xs font-label text-label-sm text-mute tabular-nums">
                    {score.fluency.wpm} kata/menit
                    {score.pauses > 0 ? ` · ${score.pauses} jeda` : ""}
                  </p>
                </div>
                <div className="rounded-md border border-outline bg-paper p-gutter-md text-center">
                  <p className="font-display text-display-lg-mobile text-ink tabular-nums">
                    {score.content.score}
                  </p>
                  <p className="font-label text-label-sm text-mute">Content</p>
                  <p className="mt-gutter-xs font-label text-label-sm text-mute tabular-nums">
                    {score.content.matchedCount}/{score.content.total} kata tertangkap
                    {score.content.closeCount > 0 ? ` · ${score.content.closeCount} mirip` : ""}
                  </p>
                </div>
              </div>
              <div className="mt-gutter-sm rounded-md bg-primary p-gutter-md text-center text-on-primary">
                <p className="font-display text-display-lg-mobile tabular-nums">
                  {Math.round((score.fluency.score + score.content.score) / 2)}
                </p>
                <p className="font-label text-label-sm">Overall</p>
              </div>
              <p className="mt-gutter-sm font-body text-body-md text-ink">
                {diagnosis(score)}
              </p>
              <p className="mt-gutter-xs font-body text-body-md text-mute">
                Kuning = dikenali sebagai kata mirip (bisa salah ucap atau salah dengar), merah =
                tidak tertangkap. Skor ini alat bantu latihan, bukan penilaian resmi.
              </p>
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}

/** Hitung indeks kata (bukan token) dari posisi token pada hasil split. */
function countWordsBefore(text: string, tokenIndex: number) {
  let count = 0;
  const tokens = text.split(/(\s+)/);
  for (let i = 0; i < tokenIndex; i += 1) {
    if (/^\s+$/.test(tokens[i])) continue;
    const word = tokens[i].toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]/g, "");
    if (word) count += 1;
  }
  return count;
}

function diagnosis(score: Score) {
  const missing = score.content.total - score.content.matchedCount;
  const parts: string[] = [
    missing === 0 ? "Semua kata tertangkap." : `Kurang ${missing} kata.`,
  ];
  if (score.fluency.wpm < 90) parts.push("Coba baca sedikit lebih cepat.");
  else if (score.fluency.wpm > 160) parts.push("Coba baca sedikit lebih lambat.");
  else parts.push("Kecepatan sudah bagus.");
  if (score.pauses > 3) parts.push("Kurangi jeda.");
  return parts.join(" ");
}
