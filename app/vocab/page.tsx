import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ResetVocabButton from "@/components/vocab/ResetVocabButton";
import { getSummary } from "@/lib/vocab/service";
import type { VocabSummary } from "@/lib/vocab/types";

export const metadata: Metadata = { title: "Voxly — Vocab" };
export const dynamic = "force-dynamic";

const LEVEL_LABEL = { beginner: "Pemula", intermediate: "Menengah" } as const;
const LEVEL_HINT = {
  beginner: "A1–A2 · kata sehari-hari",
  intermediate: "B1–B2 · kata untuk ekspresi lebih kaya",
} as const;

export default async function VocabPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  let summary: VocabSummary | null = null;
  let error: string | null = null;
  try {
    summary = await getSummary(user.id);
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Gagal memuat progres.";
  }

  return (
    <div className="min-h-[100dvh] w-full bg-paper text-ink">
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-gutter-md py-gutter-md sm:px-gutter-lg">
          <Link href="/" className="font-title text-title-md text-ink">
            Voxly
          </Link>
          <nav className="flex items-center gap-gutter-sm" aria-label="Navigasi Vocab">
            <Link
              href="/library"
              className="inline-flex h-9 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-surface-muted"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              Library
            </Link>
            <span className="inline-flex h-9 items-center gap-gutter-xs rounded-full bg-primary px-gutter-md font-label text-label-lg text-on-primary">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                menu_book
              </span>
              Vocab
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-mute">Spaced repetition</p>
        <h1 className="mt-gutter-xs font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
          Vocab
        </h1>
        <p className="mt-gutter-sm max-w-xl font-body text-body-lg text-mute">
          Empat mode berjenjang dalam satu sesi: kenali kartu, pilih definisi, isi rumpang,
          lalu ketik sendiri. Server yang menilai setiap jawaban.
        </p>

        {error ? (
          <p className="mt-gutter-lg rounded border border-error/30 bg-surface p-gutter-md font-body text-body-md text-error">
            Progres belum bisa dimuat: {error}
          </p>
        ) : null}

        {summary ? (
          <>
            <section className="mt-gutter-xl grid gap-gutter-md sm:grid-cols-2" aria-label="Level kata">
              {summary.levels.map((item) => {
                const percent = item.total ? Math.round((item.mastered / item.total) * 100) : 0;
                return (
                  <article
                    key={item.level}
                    className="flex flex-col rounded-lg border border-outline bg-surface p-gutter-lg"
                  >
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-title text-title-md text-ink">{LEVEL_LABEL[item.level]}</h2>
                      <span className="font-label text-label-sm text-mute">{LEVEL_HINT[item.level]}</span>
                    </div>

                    <p className="mt-gutter-md font-display text-display-lg-mobile text-ink sm:text-[56px]">
                      {item.due}
                      <span className="ml-gutter-xs font-body text-body-md text-mute">kata due</span>
                    </p>

                    <div className="mt-gutter-sm h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className="h-full rounded-full bg-success transition-all duration-state-change"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="mt-gutter-xs font-label text-label-sm text-mute">
                      Dikuasai {item.mastered}/{item.total}
                    </p>

                    {item.due > 0 ? (
                      <Link
                        href={`/vocab/session?level=${item.level}`}
                        className="mt-gutter-lg inline-flex h-11 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-md font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-ink/90"
                      >
                        Mulai Sesi (4 kata · 4 mode)
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    ) : (
                      <span className="mt-gutter-lg inline-flex h-11 items-center justify-center rounded-full border border-outline px-gutter-md font-label text-label-lg text-mute">
                        Semua kata sudah dijadwalkan
                      </span>
                    )}
                  </article>
                );
              })}
            </section>

            <section className="mt-gutter-lg grid grid-cols-2 gap-gutter-sm sm:grid-cols-4" aria-label="Statistik">
              {[
                { label: "Streak", value: `${summary.streak} hari` },
                { label: "Terpanjang", value: `${summary.longestStreak} hari` },
                { label: "Sedang dipelajari", value: summary.learning },
                { label: "Ditandai sulit", value: summary.difficult },
              ].map((stat) => (
                <div key={stat.label} className="rounded-md border border-outline bg-surface p-gutter-md">
                  <p className="font-label text-label-sm text-mute">{stat.label}</p>
                  <p className="mt-gutter-xs font-title text-title-md text-ink">{stat.value}</p>
                </div>
              ))}
            </section>

            <div className="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline pt-gutter-md">
              <p className="font-body text-body-md text-mute">
                Ingin mulai dari nol? Semua kata bisa dikembalikan ke status baru.
              </p>
              <ResetVocabButton />
            </div>
          </>
        ) : null}
      </main>
    </div>
  );
}
