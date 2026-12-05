import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/login";
import "@/app/styles/login.css";

export const metadata: Metadata = { title };

export default function LoginPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/login.js" />;
}
