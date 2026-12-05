import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/index";
import "@/app/styles/index.css";

export const metadata: Metadata = { title };

export default function HomePage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/index.js" />;
}
