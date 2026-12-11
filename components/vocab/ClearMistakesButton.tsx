"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ClearMistakesButton() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy]);

  async function clear() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/vocab/mistakes", { method: "POST" });
      if (!response.ok) throw new Error("Gagal menghapus kesalahan. Coba lagi.");
      setOpen(false);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal menghapus kesalahan. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError(null);
          setOpen(true);
        }}
        className="inline-flex h-11 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-mute transition-colors duration-state-change hover:border-error hover:text-error"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          done_all
        </span>
        Hapus semua kesalahan
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-gutter-md"
          onClick={() => {
            if (!busy) setOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-mistakes-title"
            className="w-full max-w-md rounded-lg border border-outline bg-surface p-gutter-lg shadow-lg"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="clear-mistakes-title" className="font-title text-title-md text-ink">
              Hapus semua kesalahan?
            </h2>
            <p className="mt-gutter-sm font-body text-body-md text-mute">
              Semua kata di daftar Fault akan ditandai sudah dipahami. Progres review dan riwayat
              latihan tetap. Tindakan ini tidak bisa dibatalkan.
            </p>

            {error ? (
              <p className="mt-gutter-sm font-body text-body-md text-error" role="alert">
                {error}
              </p>
            ) : null}

            <div className="mt-gutter-lg flex flex-wrap justify-end gap-gutter-sm">
              <button
                ref={cancelRef}
                type="button"
                disabled={busy}
                onClick={() => setOpen(false)}
                className="inline-flex h-10 items-center rounded-full border border-outline px-gutter-lg font-label text-label-lg text-ink disabled:opacity-60"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void clear()}
                className="inline-flex h-10 items-center rounded-full bg-error px-gutter-lg font-label text-label-lg text-on-error disabled:opacity-60"
              >
                {busy ? "Menghapus…" : "Ya, hapus"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
