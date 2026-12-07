// Validasi + seed 200 kata Vocab. Pakai: node scripts/seed-vocab.mjs [--dry]
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const FILES = ["data/vocab-beginner.json", "data/vocab-intermediate.json"];
const REQUIRED = [
  "word",
  "level",
  "cefr_level",
  "part_of_speech",
  "definition_en",
  "definition_id",
  "example_sentences",
  "synonyms",
  "antonyms",
];

function loadEnv() {
  const file = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(file)) return {};
  return Object.fromEntries(
    fs
      .readFileSync(file, "utf8")
      .split(/\r?\n/)
      .filter((line) => /^[A-Z_]+=/.test(line))
      .map((line) => {
        const index = line.indexOf("=");
        return [line.slice(0, index), line.slice(index + 1).trim().replace(/^"|"$/g, "")];
      }),
  );
}

function validate(rows) {
  const errors = [];
  const seen = new Set();

  for (const row of rows) {
    for (const field of REQUIRED) {
      if (row[field] === undefined) errors.push(`${row.word ?? "?"}: field ${field} kosong`);
    }
    if (seen.has(row.word)) errors.push(`kata duplikat: ${row.word}`);
    seen.add(row.word);

    if (row.level === "beginner" && !/^A[12]$/.test(row.cefr_level ?? "")) {
      errors.push(`${row.word}: level beginner harus A1/A2`);
    }
    if (row.level === "intermediate" && !/^B[12]$/.test(row.cefr_level ?? "")) {
      errors.push(`${row.word}: level intermediate harus B1/B2`);
    }
    if (!Array.isArray(row.example_sentences) || row.example_sentences.length < 2) {
      errors.push(`${row.word}: butuh 2 contoh kalimat`);
    }
    const stem = row.word.slice(0, Math.max(3, row.word.length - 2));
    if (!(row.example_sentences ?? []).some((sentence) => sentence.toLowerCase().includes(stem))) {
      errors.push(`${row.word}: tidak ada contoh yang memakai kata ini`);
    }
  }

  return errors;
}

const rows = FILES.flatMap((file) => JSON.parse(fs.readFileSync(file, "utf8")));
const errors = validate(rows);

if (errors.length) {
  console.error(errors.slice(0, 20).join("\n"));
  console.error(`\n${errors.length} masalah ditemukan. Seed dibatalkan.`);
  process.exit(1);
}

console.log(`OK: ${rows.length} kata valid (${rows.filter((r) => r.level === "beginner").length} pemula, ${rows.filter((r) => r.level === "intermediate").length} menengah).`);

if (process.argv.includes("--dry")) process.exit(0);

const env = { ...loadEnv(), ...process.env };
if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY belum diisi.");
  process.exit(1);
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { error } = await supabase.from("vocab").upsert(rows, { onConflict: "word" });
if (error) {
  console.error("Seed gagal:", error.message);
  console.error(error.hint ?? "");
  process.exit(1);
}

console.log(`Seed selesai: ${rows.length} kata masuk/terbarui.`);
