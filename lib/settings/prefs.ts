export type Voice = "en-US" | "en-GB";
export type Speed = "slow" | "normal" | "fast";

export const VOICE_KEY = "voxly:settings:voice";
export const SPEED_KEY = "voxly:settings:speed";

export const VOICE_OPTIONS: { value: Voice; label: string }[] = [
  { value: "en-US", label: "Amerika" },
  { value: "en-GB", label: "Inggris" },
];

export const SPEED_OPTIONS: { value: Speed; label: string; hint: string }[] = [
  { value: "slow", label: "Lambat", hint: "1.0×" },
  { value: "normal", label: "Normal", hint: "1.2×" },
  { value: "fast", label: "Cepat", hint: "1.4×" },
];

export const SPEED_RATE: Record<Speed, number> = { slow: 1, normal: 1.2, fast: 1.4 };

const DEFAULTS = { voice: "en-US" as Voice, speed: "normal" as Speed };

export function readPrefs() {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const voice = localStorage.getItem(VOICE_KEY);
    const speed = localStorage.getItem(SPEED_KEY);
    return {
      voice: voice === "en-GB" || voice === "en-US" ? voice : DEFAULTS.voice,
      speed: speed === "slow" || speed === "fast" || speed === "normal" ? speed : DEFAULTS.speed,
    };
  } catch {
    return DEFAULTS;
  }
}
