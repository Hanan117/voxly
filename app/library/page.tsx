import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/library";
import "@/app/styles/library.css";

export const metadata: Metadata = { title };

export default function LibraryPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/library.js" />;
}
