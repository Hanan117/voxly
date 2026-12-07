"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

type Pillar = {
  key: string;
  title: string;
  outcome: string;
  cardClass: string;
  icon: ReactNode;
  stats: { value: string; label: string }[];
  image: string;
  alt: string;
  href: string;
  modal: { tag: string; title: string; desc: string };
};

const PILLARS: Pillar[] = [
  {
    key: "vocab",
    title: "Vocab",
    outcome: "Kosakata aktif bertambah konsisten",
    cardClass: "card-ink-dark",
    icon: (
      <svg className="w-6 h-6 shrink-0 opacity-90" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    stats: [
      { value: "+200", label: "kata A1–B2 terkurasi" },
      { value: "4 Mode", label: "spaced repetition" },
    ],
    image: "/images/pillar_vocab_3d.jpg",
    alt: "Ilustrasi 3D buku kosakata hijau terbuka dengan kartu kata Achieve, Confident, dan Progress melayang di latar hijau gelap",
    href: "/vocab",
    modal: {
      tag: "Pilar 1 · Kosakata",
      title: "Vocab — 200 Kata Terkurasi",
      desc: "100 kata pemula (CEFR A1–A2) dan 100 kata menengah (CEFR B1–B2) dengan 4 mode latihan: Flashcard + audio Kokoro, Pilihan Ganda, Kalimat Rumpang, dan Ketik Kata.",
    },
  },
  {
    key: "say",
    title: "Say",
    outcome: "Pelafalan jelas & percaya diri",
    cardClass: "card-paper-light",
    icon: (
      <svg className="w-6 h-6 shrink-0 opacity-90" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="9" y="2" width="6" height="11" rx="3" />
        <path d="M5 10a7 7 0 0 0 14 0" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <line x1="8" y1="21" x2="16" y2="21" />
      </svg>
    ),
    stats: [
      { value: "3 Skor", label: "fluency, pronun, overall" },
      { value: "<5 dtk", label: "penilaian otomatis AI" },
    ],
    image: "/images/pillar_say_3d.jpg",
    alt: "Ilustrasi 3D mikrofon studio hitam di atas podium krem dengan gelombang suara hijau sage dan balon kata Speak with confidence!",
    href: "/say",
    modal: {
      tag: "Pilar 2 · Speaking",
      title: "Say — Penilaian Pelafalan Otomatis",
      desc: "10 teks bacaan pendek (20–30 detik) dari Simple English Wikipedia. Rekam suara Anda dan dapatkan skor Pronunciation, Fluency, dan Overall beserta highlight kata yang perlu diperbaiki.",
    },
  },
  {
    key: "hear",
    title: "Hear",
    outcome: "Telinga peka terhadap detail kata",
    cardClass: "card-charcoal",
    icon: (
      <svg className="w-6 h-6 shrink-0 opacity-90" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
    stats: [
      { value: "20 Soal", label: "minimal pairs & audio" },
      { value: "+1 / -1", label: "umpan balik per kata" },
    ],
    image: "/images/pillar_hear_3d.jpg",
    alt: "Ilustrasi 3D headphone hitam di atas podium dengan gelombang suara hijau sage, cincin emas, dan chip kata ship dan sheep di latar hijau gelap",
    href: "/hear",
    modal: {
      tag: "Pilar 3 · Listening",
      title: "Hear — Diskriminasi Fonem Aktif",
      desc: "20 soal mendengarkan aktif dengan audio Kokoro TTS. Tandai 1–2 kata yang berbeda dari ucapan pembicara dengan sistem skor +1/-1 dan penjelasan perbandingan bunyi.",
    },
  },
];

export default function PillarCards() {
  const [active, setActive] = useState<Pillar | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <section className="cards-grid" aria-label="Tiga pilar latihan Voxly">
        {PILLARS.map((pillar, index) => (
          <button
            key={pillar.key}
            type="button"
            className={`res-card ${pillar.cardClass} text-left`}
            style={{ "--ci": index } as CSSProperties}
            onClick={() => setActive(pillar)}
            aria-haspopup="dialog"
            aria-label={`Buka detail pilar ${pillar.title}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="card-title">{pillar.title}</h2>
                <p className="card-outcome">{pillar.outcome}</p>
              </div>
              {pillar.icon}
            </div>

            <div className="stats-row">
              <div>
                <div className="stat-num">{pillar.stats[0].value}</div>
                <div className="stat-lbl">{pillar.stats[0].label}</div>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div>
                <div className="stat-num">{pillar.stats[1].value}</div>
                <div className="stat-lbl">{pillar.stats[1].label}</div>
              </div>
            </div>

            <div className="photo-stack">
              <div className="paper-layer paper-layer-1" aria-hidden="true" />
              <div className="paper-layer paper-layer-2" aria-hidden="true" />
              <div className="photo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pillar.image} alt={pillar.alt} />
              </div>
            </div>
          </button>
        ))}
      </section>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pm-title"
          onClick={() => setActive(null)}
        >
          <div
            className="w-full max-w-md bg-surface border border-outline rounded-lg p-gutter-xl shadow-2xl flex flex-col gap-gutter-md"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-mute uppercase">{active.modal.tag}</span>
              <button
                type="button"
                aria-label="Tutup detail"
                className="w-9 h-9 rounded-full bg-paper border border-outline inline-flex items-center justify-center text-ink hover:bg-surface-muted"
                onClick={() => setActive(null)}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
              </button>
            </div>
            <h3 id="pm-title" className="font-headline text-title-lg text-ink">{active.modal.title}</h3>
            <p className="font-body text-body-md text-mute">{active.modal.desc}</p>
            <div className="pt-gutter-sm flex items-center justify-end gap-gutter-sm">
              <a
                href={active.href}
                className="inline-flex items-center gap-gutter-xs h-11 px-gutter-lg rounded-full bg-primary text-on-primary font-label text-label-lg"
              >
                <span>Buka Ruang Latihan</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
