import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import { displayName, getCurrentUser } from "@/lib/auth/current-user";
import PillarCards from "@/components/library/PillarCards";
import AppSidebar, { MobileHeader } from "@/components/shell/AppSidebar";
import "@/app/styles/library.css";

export const metadata: Metadata = { title: "Voxly — Library (Natural)" };

const HEADLINE = ["Bagaimana", "pelajar", "menguasai", "bahasa", "Inggris", "bersama", "Voxly"];

export default async function LibraryPage() {
  const user = await getCurrentUser();

  return (
    <div
      className="w-full bg-surface text-ink"
      style={{ minHeight: "100dvh", fontFamily: "'Lexend', 'Inter', sans-serif" }}
    >
      <div className="min-h-[100dvh] w-full flex flex-col md:flex-row">
        <MobileHeader active="library" />
        <AppSidebar active="library" userName={displayName(user)} />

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
