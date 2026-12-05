import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/hear";
import "@/app/styles/hear.css";

export const metadata: Metadata = { title };

export default function HearPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/hear.js" />;
}
