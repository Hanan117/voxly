import type { Metadata } from "next";
import Link from "next/link";
import VocabNav from "@/components/vocab/VocabNav";
import ClearMistakesButton from "@/components/vocab/ClearMistakesButton";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getMistakes } from "@/lib/vocab/service";
import type { VocabMistake, VocabMode } from "@/lib/vocab/types";

export const metadata: Metadata = { title: "Voxly — Kesalahan Vocab" };
export const dynamic = "force-dynamic";

const LEVEL_LABEL = { beginner: "Pemula", intermediate: "Menengah" } as const;

const MODE_LABEL: Record<VocabMode, string> = {
  flashcard: "Kartu pengenalan",
  choice: "Pilihan ganda",
  gap: "Isi rumpang",
  type: "Ketik kata",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

function mistakeLine(item: VocabMistake) {
  if (item.mode === "flashcard") return "Kamu menandai kata ini sulit.";
  if (!item.correctAnswer) return "Pernah dijawab salah.";
  return (
    <>
      Jawabanmu <span className="text-error">{item.answer || "—"}</span> · benar{" "}
      <span className="text-success">{item.correctAnswer}</span>
    </>
  );
}

export default async function VocabMistakesPage() {
  const user = await getCurrentUser();

  let mistakes: VocabMistake[] = [];
  let error: string | null = null;
  try {
    mistakes = await getMistakes(user.id);
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Gagal memuat kesalahan.";
  }

  return (
    <div className="min-h-[100dvh] w-full bg-paper text-ink">
      <header className="border-b border-outline bg-surface">
        <div className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-md sm:px-gutter-lg">
          <VocabNav active="kesalahan" mistakes={mistakes.length} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-gutter-md py-gutter-xl sm:px-gutter-lg">
        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-mute"></p>
        <h1 className="mt-gutter-xs font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
          Fault
        </h1>
        <p className="mt-gutter-sm max-w-xl font-body text-body-lg text-mute">
          Kata yang pernah kamu jawab salah atau tandai sulit. Latih ulang untuk membetulkannya.
        </p>

        {error ? (
          <p className="mt-gutter-lg rounded border border-error/30 bg-surface p-gutter-md font-body text-body-md text-error">
            Kesalahan belum bisa dimuat: {error}
          </p>
        ) : null}

        {!error && mistakes.length === 0 ? (
          <p className="mt-gutter-xl rounded-lg border border-outline bg-surface p-gutter-lg font-body text-body-md text-mute">
            Belum ada kesalahan tercatat. Kata yang salah akan muncul di sini.
          </p>
        ) : null}

        {mistakes.length > 0 ? (
          <>
            <div className="mt-gutter-lg flex flex-wrap items-center gap-gutter-sm">
              <Link
                href="/vocab/session?focus=mistakes"
                className="inline-flex h-11 items-center gap-gutter-sm rounded-full bg-primary px-gutter-md font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-ink/90"
              >
                Latih ulang kata sulit
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <ClearMistakesButton />
            </div>
            <p className="mt-gutter-xs font-label text-label-sm text-mute">
              Satu sesi melatih maksimal 6 kata, dimulai dari mode yang paling kamu butuhkan.
            </p>

            <ul className="mt-gutter-lg flex flex-col gap-gutter-sm">
              {mistakes.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-outline bg-surface p-gutter-md"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-gutter-xs">
                    <p className="font-title text-title-md text-ink">{item.word}</p>
                    <span className="font-label text-label-sm text-mute">
                      {LEVEL_LABEL[item.level]}
                      {item.at ? ` · ${formatDate(item.at)}` : ""}
                    </span>
                  </div>
                  <p className="mt-gutter-xs font-body text-body-md text-mute">
                    {item.definition_id}
                  </p>
                  <p className="mt-gutter-sm font-body text-body-md text-ink">
                    {mistakeLine(item)}
                  </p>
                  <p className="mt-gutter-xs font-label text-label-sm text-mute">
                    {item.mode ? MODE_LABEL[item.mode] : "—"}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </main>
    </div>
  );
}
