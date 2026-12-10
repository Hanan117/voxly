import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voxly — Hear it. Say it. Own it.",
  description:
    "Latihan bahasa Inggris mandiri — 200 kosakata berjenjang, penilaian pelafalan otomatis, dan latihan mendengar aktif.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-[100dvh] w-full bg-paper text-ink font-body selection:bg-highlight selection:text-on-highlight">
        {children}
      </body>
    </html>
  );
}
