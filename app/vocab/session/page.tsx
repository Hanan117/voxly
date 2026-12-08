import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import VocabSession from "@/components/vocab/VocabSession";
import { createClient } from "@/lib/supabase/server";
import { getSessionQuestions } from "@/lib/vocab/service";

export const metadata: Metadata = { title: "Voxly — Sesi Vocab" };
export const dynamic = "force-dynamic";

type Props = { searchParams: { level?: string; focus?: string } };

export default async function VocabSessionPage({ searchParams }: Props) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const focusMistakes = searchParams.focus === "mistakes";
  const level = searchParams.level === "intermediate" ? "intermediate" : "beginner";

  let questions = null;
  let error: string | null = null;
  try {
    questions = focusMistakes
      ? await getSessionQuestions(user.id, { onlyDifficult: true, wordLimit: 6 })
      : await getSessionQuestions(user.id, { level });
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Gagal memuat kata.";
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="flex min-h-[100dvh] w-full flex-col items-center justify-center gap-gutter-md bg-paper px-gutter-md text-center">
        <p className="font-title text-title-md text-ink">
          {error ? "Sesi belum bisa dimulai" : focusMistakes ? "Tidak ada kata sulit" : "Tidak ada kata due"}
        </p>
        <p className="max-w-md font-body text-body-md text-mute">
          {error ??
            (focusMistakes
              ? "Kesalahan yang tercatat akan muncul di sini untuk dilatih ulang."
              : "Semua kata di level ini sudah dijadwalkan. Kembali besok untuk mengulang.")}
        </p>
        <Link
          href={focusMistakes ? "/vocab/kesalahan" : "/vocab"}
          className="inline-flex h-11 items-center rounded-full bg-primary px-gutter-lg font-label text-label-lg text-on-primary"
        >
          {focusMistakes ? "Kembali ke Kesalahan" : "Kembali ke Vocab"}
        </Link>
      </div>
    );
  }

  return <VocabSession questions={questions} level={focusMistakes ? "mistakes" : level} />;
}
