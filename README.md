# Voxly

Aplikasi latihan bahasa Inggris mandiri: **Vocab, Say, Hear**.
Spesifikasi lengkap ada di `superpower/PRD/PRD.md`.

## Stack

- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS
- Supabase (Auth, PostgreSQL, Storage)
- OpenPronounce (layanan penilaian pelafalan)

## Struktur

```
app/                 Halaman Next.js (rute)
components/          Komponen bersama
lib/supabase/        Helper Supabase (browser, server, admin)
lib/legacy/          Markup prototipe desain (di-generate)
app/styles/          CSS prototipe (di-generate)
public/legacy/       Script prototipe (di-generate)
design/              Mockup HTML asli — sumber desain
supabase/migrations/ Skema database + RLS
superpower/PRD/      Dokumen produk
```

Halaman desain (`/`, `/login`, `/register`, `/library`, `/say`, `/hear`)
di-render dari prototipe di `design/` lewat `components/LegacyPage.tsx`.
`/vocab` sudah berupa halaman React native dengan API + database.
Kalau mockup diubah, jalankan:

```bash
node scripts/extract-legacy.mjs
```

## Menjalankan

```bash
bun install
cp .env.example .env.local   # isi kredensial Supabase
bun run dev
```

Buka `http://localhost:3000`.

## Environment

| Variabel | Dipakai |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | client + server |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | client + server |
| `SUPABASE_SERVICE_ROLE_KEY` | server only |
| `OPENPRONOUNCE_URL` | server only |

## Database

Jalankan berurutan di SQL Editor Supabase:

1. `supabase/migrations/0001_init.sql`
2. `supabase/migrations/0002_vocab.sql` (grant service role + kolom `is_difficult`)

Lalu isi 200 kata:

```bash
npm run seed:vocab          # validasi + upsert 200 kata
npm run test:vocab          # tes SRS + aturan ketik
```

Skema mengikuti PRD §8: konten tanpa policy SELECT (hanya lewat API),
progres pengguna dilindungi RLS per `user_id`.

## Vocab

- `/vocab` — jumlah kata due per level, progres dikuasai, streak.
- `/vocab/session` — 4 kata, tiap kata melewati 4 mode dalam satu sesi:
  flashcard → pilihan ganda → rumpang → ketik. Salah = kata berhenti untuk sesi itu.
- `POST /api/vocab/:id/answer` — server menilai jawaban dan memperbarui SRS.
- `POST /api/vocab/session/complete` — memanggil `touch_session` (streak).
- `POST /api/vocab/reset` — hapus progres + riwayat Vocab milik user (dengan konfirmasi di UI); streak tetap.

Audio memakai `audio_url` bila ada; jika kosong, fallback ke Web Speech API.
