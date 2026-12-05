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

Halaman desain (`/`, `/login`, `/register`, `/library`, `/vocab`, `/say`, `/hear`)
di-render dari prototipe di `design/` lewat `components/LegacyPage.tsx`.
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

Jalankan `supabase/migrations/0001_init.sql` di SQL Editor Supabase.
Skema mengikuti PRD §8: konten tanpa policy SELECT (hanya lewat API),
progres pengguna dilindungi RLS per `user_id`.
