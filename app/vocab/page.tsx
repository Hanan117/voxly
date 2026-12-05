import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/vocab";
import "@/app/styles/vocab.css";

export const metadata: Metadata = { title };

export default function VocabPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/vocab.js" />;
}
