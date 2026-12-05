import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import PillarCards from "@/components/library/PillarCards";
import "@/app/styles/library.css";

export const metadata: Metadata = { title: "Voxly — Library (Natural)" };

const HEADLINE = ["Bagaimana", "pelajar", "menguasai", "bahasa", "Inggris", "bersama", "Voxly"];

export default function LibraryPage() {
  return (
    <div
      className="w-full bg-surface text-ink"
      style={{ minHeight: "100dvh", fontFamily: "'Lexend', 'Inter', sans-serif" }}
    >
      <div className="min-h-[100dvh] w-full flex flex-col md:flex-row">
        {/* Mobile Top Bar */}
        <header className="md:hidden flex items-center justify-between px-gutter-md py-gutter-sm bg-paper border-b border-outline">
          <a href="/" className="font-title text-title-md text-ink">Voxly</a>
          <span className="inline-flex items-center gap-gutter-xs h-9 px-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">local_library</span>
            <span>Library</span>
          </span>
        </header>

        {/* Left Sidebar (1 item: Library) */}
        <aside className="hidden md:flex md:w-60 md:shrink-0 md:min-h-[100dvh] flex-col justify-between bg-paper border-r border-outline p-gutter-lg">
          <div className="flex flex-col gap-gutter-xl">
            <a href="/" className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-ink">Voxly</span>
              <span className="font-label text-label-sm text-mute">Hear it. Say it. Own it.</span>
            </a>

            <nav aria-label="Navigasi Library" className="flex flex-col gap-gutter-xs">
              <a href="#library" aria-current="page" className="inline-flex items-center gap-gutter-sm w-full px-gutter-md h-11 rounded-full bg-primary text-on-primary font-label text-label-lg">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">local_library</span>
                <span>Library</span>
              </a>
            </nav>
          </div>

          <div className="pt-gutter-lg border-t border-outline flex items-center justify-between text-mute">
            <a href="/" className="font-label text-label-sm hover:text-ink transition-colors">Ruang Latihan</a>
            <form action="/auth/signout" method="post">
              <button type="submit" className="font-label text-label-sm hover:text-ink transition-colors cursor-pointer">Keluar</button>
            </form>
          </div>
        </aside>

        {/* Main Content */}
        <main className="stage-wrap flex-1 min-w-0">
          <h1 id="headline" className="elo-headline" aria-label="Bagaimana pelajar menguasai bahasa Inggris bersama Voxly">
            {HEADLINE.map((word, index) => (
              <Fragment key={word}>
                {index === 3 && <br className="hidden sm:inline" />}
                <span className="word-mask">
                  <span className="word-span" style={{ "--wi": index } as CSSProperties}>{word}</span>
                </span>
                {index < HEADLINE.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <div className="elo-rule" aria-hidden="true" />

          <p className="elo-lead">
            Setiap pembelajar punya ritme sendiri, namun tujuannya tetap sama: hasil latihan yang nyata dan terukur. Tiga pilar di bawah ini membentuk siklus belajar utuh — Hear, Say, Own.
          </p>

          <PillarCards />

          <div className="elo-cta">
            <a href="/" className="pill-btn">
              <span>Mulai Latihan di Ruang Belajar</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </main>
      </div>
    </div>
  );
}
