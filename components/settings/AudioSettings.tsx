"use client";

import { useEffect, useState } from "react";
import {
  readPrefs,
  SPEED_KEY,
  SPEED_OPTIONS,
  VOICE_KEY,
  VOICE_OPTIONS,
  type Speed,
  type Voice,
} from "@/lib/settings/prefs";

const PILL = (active: boolean) =>
  `inline-flex h-10 md:h-9 items-center rounded-full px-gutter-md font-label text-label-lg transition-colors duration-state-change ${
    active ? "bg-primary text-on-primary" : "border border-outline text-ink hover:bg-surface-muted"
  }`;

const ROW = "flex flex-col gap-gutter-xs sm:flex-row sm:items-center sm:justify-between sm:gap-gutter-md";

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // localStorage bisa diblokir; pilihan tetap berlaku di sesi ini.
  }
}

export default function AudioSettings() {
  const [voice, setVoice] = useState<Voice>("en-US");
  const [speed, setSpeed] = useState<Speed>("normal");

  useEffect(() => {
    const prefs = readPrefs();
    setVoice(prefs.voice);
    setSpeed(prefs.speed);
  }, []);

  return (
    <div className="mt-gutter-md flex flex-col gap-gutter-md">
      <div className={ROW}>
        <span className="font-label text-label-lg text-ink">Suara</span>
        <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Pilihan suara">
          {VOICE_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={voice === option.value}
              onClick={() => {
                setVoice(option.value);
                save(VOICE_KEY, option.value);
              }}
              className={PILL(voice === option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${ROW} border-t border-outline pt-gutter-md`}>
        <span className="font-label text-label-lg text-ink">Kecepatan</span>
        <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Pilihan kecepatan">
          {SPEED_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={speed === option.value}
              onClick={() => {
                setSpeed(option.value);
                save(SPEED_KEY, option.value);
              }}
              className={PILL(speed === option.value)}
            >
              {option.label}{" "}
              <span className="ml-gutter-xs text-label-sm opacity-70">{option.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
