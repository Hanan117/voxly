import type { Metadata } from "next";
import SayWorkspace from "@/components/say/SayWorkspace";

export const metadata: Metadata = { title: "Voxly — Say" };

export default function SayPage() {
  return <SayWorkspace />;
}
