import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/say";
import "@/app/styles/say.css";

export const metadata: Metadata = { title };

export default function SayPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/say.js" />;
}
