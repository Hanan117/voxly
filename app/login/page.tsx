import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";
import GoogleButton from "@/components/auth/GoogleButton";
import "@/app/styles/login.css";

export const metadata: Metadata = { title: "Voxly — Masuk" };

type Props = {
  searchParams: { registered?: string; error?: string };
};

export default function LoginPage({ searchParams }: Props) {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col justify-between px-gutter-md sm:px-gutter-lg py-gutter-md sm:py-gutter-lg antialiased">
      {/* Minimal Top Header */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-mute hover:text-ink transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          <span>Beranda</span>
        </Link>

        <Link href="/" className="inline-flex items-baseline gap-gutter-sm font-title text-title-lg text-ink text-center select-none">
          Voxly
          <span className="text-label-sm font-label text-mute font-medium tracking-normal">Studio</span>
        </Link>

        <span className="font-label text-label-sm text-mute hidden sm:inline tabular-nums">Hear · Say · Own</span>
      </header>

      {/* Centered Auth Card */}
      <main className="mx-auto flex w-full max-w-md flex-1 items-center py-gutter-lg">
        <section className="bg-surface border border-outline rounded-lg p-gutter-md sm:p-gutter-xl shadow-sm">
          <div className="flex flex-col gap-gutter-xs mb-gutter-lg">
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-ink text-balance">Masuk ke Voxly</h1>
          </div>

          <GoogleButton />

          <div className="my-gutter-md flex items-center gap-gutter-sm" aria-hidden="true">
            <span className="h-px flex-1 bg-outline" />
            <span className="font-label text-label-sm text-mute">atau</span>
            <span className="h-px flex-1 bg-outline" />
          </div>

          <LoginForm registered={searchParams.registered === "1"} authError={searchParams.error === "auth"} />

          {/* Switch to Register */}
          <p className="mt-gutter-lg text-center font-body text-body-md text-mute">
            Belum punya akun?{" "}
            <Link href="/register" className="font-label text-label-lg text-ink underline underline-offset-4 hover:opacity-80">
              Daftar gratis
            </Link>
          </p>
        </section>
      </main>

      {/* Footer Note */}
      <footer className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-gutter-sm text-mute">
        <span className="font-label text-label-sm">Gratis tanpa biaya berlangganan · Rekaman suara tidak disimpan</span>
        <a href="#credits" className="font-label text-label-sm hover:text-ink transition-colors">Kredit &amp; Privasi</a>
      </footer>
    </div>
  );
}
