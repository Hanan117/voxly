import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  // RLS "own_progress"/"own_attempts" membatasi ke baris milik user ini.
  const [progress, attempts] = await Promise.all([
    supabase
      .from("user_progress")
      .delete()
      .eq("user_id", user.id)
      .eq("item_type", "vocab")
      .select("item_id"),
    supabase.from("attempts").delete().eq("user_id", user.id).eq("item_type", "vocab").select("id"),
  ]);

  if (progress.error || attempts.error) {
    console.error("vocab reset failed", progress.error ?? attempts.error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    deletedProgress: progress.data?.length ?? 0,
    deletedAttempts: attempts.data?.length ?? 0,
  });
}
