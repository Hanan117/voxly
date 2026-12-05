import type { Metadata } from "next";
import LegacyPage from "@/components/LegacyPage";
import { bodyClass, html, title } from "@/lib/legacy/register";
import "@/app/styles/register.css";

export const metadata: Metadata = { title };

export default function RegisterPage() {
  return <LegacyPage html={html} bodyClass={bodyClass} script="/legacy/register.js" />;
}
