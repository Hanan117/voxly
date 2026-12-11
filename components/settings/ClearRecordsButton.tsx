"use client";

import { useState } from "react";

const RECORD_KEYS = ["voxly:hear:best", "voxly:say:best"];

export default function ClearRecordsButton() {
  const [confirming, setConfirming] = useState(false);
  const [done, setDone] = useState(false);

  function clear() {
    try {
      RECORD_KEYS.forEach((key) => localStorage.removeItem(key));
      setDone(true);
    } catch {
      // localStorage bisa diblokir; tidak ada yang perlu dihapus.
    }
    setConfirming(false);
  }

  if (confirming) {
    return (
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <button
          type="button"
          onClick={clear}
          className="inline-flex h-10 md:h-9 items-center rounded-full bg-error px-gutter-md font-label text-label-lg text-on-error"
        >
          Ya, hapus
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="inline-flex h-10 md:h-9 items-center rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink"
        >
          Batal
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-gutter-sm">
      {done ? <span className="font-label text-label-sm text-success">Rekor lokal dihapus.</span> : null}
      <button
        type="button"
        onClick={() => {
          setDone(false);
          setConfirming(true);
        }}
        className="inline-flex h-10 md:h-9 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-mute transition-colors duration-state-change hover:border-error hover:text-error"
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          delete
        </span>
        Hapus rekor
      </button>
    </div>
  );
}
