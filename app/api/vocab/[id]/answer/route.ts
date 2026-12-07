import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getProgress, getWord, recordAnswer } from "@/lib/vocab/service";
import { modeForProgress } from "@/lib/vocab/srs.mjs";
import type { VocabMode } from "@/lib/vocab/types";

const MODES: VocabMode[] = ["flashcard", "choice", "gap", "type"];

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { mode?: string; answer?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const mode = body.mode as VocabMode;
  const answer = typeof body.answer === "string" ? body.answer.slice(0, 200) : "";
  if (!MODES.includes(mode) || !answer) {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const word = await getWord(params.id);
  if (!word) return NextResponse.json({ error: "not_found" }, { status: 404 });

  // Mode ditentukan server dari riwayat; client tidak bisa memilih mode termudah.
  const progress = await getProgress(user.id, word.id);
  if (modeForProgress(progress) !== mode) {
    return NextResponse.json({ error: "mode_mismatch" }, { status: 409 });
  }

  try {
    const result = await recordAnswer({ userId: user.id, word, progress, mode, answer });
    return NextResponse.json(result);
  } catch (error) {
    console.error("vocab answer failed", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
