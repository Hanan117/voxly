import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { completeSession } from "@/lib/vocab/service";

export async function POST() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  try {
    return NextResponse.json(await completeSession(user.id));
  } catch (error) {
    console.error("vocab session complete failed", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
