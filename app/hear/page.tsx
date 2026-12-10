import type { Metadata } from "next";
import HearWorkspace from "@/components/hear/HearWorkspace";

export const metadata: Metadata = { title: "Voxly — Hear" };

export default function HearPage() {
  return <HearWorkspace />;
}
