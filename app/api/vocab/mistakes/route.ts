import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  // Hanya cabut tanda sulit; progres review dan riwayat jawaban tetap utuh.
  const { data, error } = await supabase
    .from("user_progress")
    .update({ is_difficult: false })
    .eq("user_id", user.id)
    .eq("item_type", "vocab")
    .eq("is_difficult", true)
    .select("item_id");

  if (error) {
    console.error("vocab clear mistakes failed", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, cleared: data?.length ?? 0 });
}
