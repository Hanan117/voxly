import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AppSidebar, { MobileHeader } from "@/components/shell/AppSidebar";
import ResetVocabButton from "@/components/vocab/ResetVocabButton";
import AudioSettings from "@/components/settings/AudioSettings";
import ChangePasswordForm from "@/components/settings/ChangePasswordForm";
import ClearRecordsButton from "@/components/settings/ClearRecordsButton";

export const metadata: Metadata = { title: "Voxly — Pengaturan" };

const CARD = "rounded-lg border border-outline bg-paper p-gutter-lg";
const CARD_TITLE = "font-label text-label-sm uppercase tracking-[0.14em] text-mute";
const ROW =
  "flex flex-col gap-gutter-xs sm:flex-row sm:items-center sm:justify-between sm:gap-gutter-md";

export default async function PengaturanPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const name = String(user.user_metadata?.full_name ?? "").trim() || "Belum diisi";
  const email = user.email ?? "—";

  return (
    <div
      className="w-full bg-surface text-ink"
      style={{ minHeight: "100dvh", fontFamily: "'Lexend', 'Inter', sans-serif" }}
    >
      <div className="min-h-[100dvh] w-full flex flex-col md:flex-row">
        <MobileHeader active="pengaturan" />
        <AppSidebar active="pengaturan" />

        <main className="flex-1 min-w-0 px-gutter-md py-gutter-lg sm:px-gutter-lg lg:px-gutter-xl">
          <div className="mx-auto w-full max-w-5xl flex flex-col gap-gutter-lg">
            <header className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div>
                <p className={CARD_TITLE}>Akun &amp; preferensi</p>
                <h1 className="mt-gutter-xs font-headline text-headline-lg-mobile text-ink sm:text-headline-lg">
                  Pengaturan
                </h1>
              </div>

              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="inline-flex h-9 items-center gap-gutter-xs rounded-full border border-outline px-gutter-md font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-surface-muted"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    logout
                  </span>
                  Keluar
                </button>
              </form>
            </header>

            <div className="grid gap-gutter-lg lg:grid-cols-2 lg:items-start">
              <section className={CARD} aria-labelledby="akun-title">
                <h2 id="akun-title" className={CARD_TITLE}>
                  Akun
                </h2>

                <dl className="mt-gutter-md flex flex-col gap-gutter-sm">
                  <div className={ROW}>
                    <dt className="font-label text-label-lg text-mute">Nama</dt>
                    <dd className="font-body text-body-md text-ink">{name}</dd>
                  </div>
                  <div className={ROW}>
                    <dt className="font-label text-label-lg text-mute">Email</dt>
                    <dd className="font-body text-body-md text-ink break-all">{email}</dd>
                  </div>
                </dl>

                <div className="mt-gutter-md border-t border-outline pt-gutter-md">
                  <h3 className="font-title text-title-md text-ink">Ganti kata sandi</h3>
                  <ChangePasswordForm email={email} />
                </div>
              </section>

              <div className="flex flex-col gap-gutter-lg">
                <section className={CARD} aria-labelledby="audio-title">
                  <h2 id="audio-title" className={CARD_TITLE}>
                    Audio latihan
                  </h2>
                  <AudioSettings />
                </section>

                <section className={CARD} aria-labelledby="data-title">
                  <h2 id="data-title" className={CARD_TITLE}>
                    Data
                  </h2>

                  <div className="mt-gutter-md flex flex-col gap-gutter-md">
                    <div className={ROW}>
                      <div>
                        <p className="font-label text-label-lg text-ink">Reset progres Vocab</p>
                        <p className="font-body text-body-md text-mute">
                          Semua kata kembali ke status baru.
                        </p>
                      </div>
                      <ResetVocabButton />
                    </div>

                    <div className={`${ROW} border-t border-outline pt-gutter-md`}>
                      <div>
                        <p className="font-label text-label-lg text-ink">Rekor lokal</p>
                        <p className="font-body text-body-md text-mute">
                          Skor terbaik Hear dan Say di browser ini.
                        </p>
                      </div>
                      <ClearRecordsButton />
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
