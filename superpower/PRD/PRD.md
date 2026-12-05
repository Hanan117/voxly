# PRD — Voxly

> Product Requirements Document · MVP v1.0 · Revisi Dokumen 2.2

---

## 1. Document Control

| Field | Value |
|---|---|
| Produk | Voxly |
| Tagline | *Hear it. Say it. Own it.* |
| Versi Dokumen | 2.2 (Final MVP) |
| Versi Produk | MVP v1.0 |
| Tanggal | 2 Desember 2026 |
| Pemilik | [Nama Anda] |
| Peran | Solo Developer (full-stack) |
| Target Rilis | 4 minggu |
| Strategi Deploy | Split Services (Vercel + Supabase + HF Spaces) → Migrasi VPS di v1.1 |

### Riwayat Revisi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2 Des 2026 | Draft awal |
| 0.2 | 2 Des 2026 | Koreksi jumlah kosakata (200 kata) |
| 1.0 | 2 Des 2026 | Final: nama Voxly, deployment Opsi C, restrukturisasi |
| 1.1 | 2 Des 2026 | Hapus semua referensi format ujian eksternal |
| 2.0 | 2 Des 2026 | Final: konsolidasi seluruh keputusan |
| 2.1 | 2 Des 2026 | Rename fitur: Vocab, Say, Hear |
| **2.2** | **2 Des 2026** | **Keamanan konten (RLS), kontrak OpenPronounce, batas rekaman, spike hari pertama, kredit & privasi** |

---

## 2. Ringkasan Produk

**Voxly** adalah aplikasi web latihan bahasa Inggris mandiri dengan tiga pilar:

| Pilar | Nama Fitur | Deskripsi |
|---|---|---|
| Kosakata | **Vocab** | 200 kata (100 pemula + 100 menengah) dengan 4 mode latihan berjenjang |
| Speaking | **Say** | 10 teks dengan penilaian otomatis fluency, pronunciation, overall |
| Listening | **Hear** | 20 soal latihan mendengar aktif dengan mekanik menandai kata yang salah |

**Target:** Pembelajar umum Indonesia yang ingin latihan terstruktur tanpa biaya berlangganan.

**Diferensiasi:** Penilaian pelafalan dan latihan diskriminasi fonem umumnya hanya tersedia di aplikasi berbayar. Voxly menghadirkannya dengan tools AI open-source (OpenPronounce, Kokoro) tanpa biaya API.

**Nilai inti:** Tiga fitur membentuk siklus belajar utuh — **Hear → Say → Own**.

---

## 3. Tujuan & Metrik

### 3.1 Tujuan MVP

1. Memvalidasi retensi harian pengguna.
2. Menguji apakah penilaian Say & Hear terasa adil dan bermanfaat.
3. Menyediakan fondasi teknis scalable untuk v1.1.

### 3.2 Metrik Keberhasilan (2 minggu pasca-rilis)

| Kategori | Metrik | Target |
|---|---|---|
| Akuisisi | Pengguna terdaftar | ≥ 30 |
| Aktivasi | Menyelesaikan 1 sesi Vocab | ≥ 70% |
| Aktivasi | Mencoba Say | ≥ 50% |
| Aktivasi | Menyelesaikan 1 soal Hear | ≥ 40% |
| Retensi | D2 retention | ≥ 25% |
| Kualitas | Skor Say "adil" (1–5) | ≥ 3.5 |
| Kualitas | Umpan balik Hear "membantu" (1–5) | ≥ 4.0 |

### 3.3 Anti-Metrik

- Jumlah pengguna terdaftar (fokus kualitas, bukan kuantitas)
- Waktu di aplikasi (latihan efektif bisa singkat)
- Jumlah fitur (fokus 3 pilar inti)

---

## 4. Persona

### 4.1 Utama — "Rina, Pelajar Mandiri"

| Atribut | Detail |
|---|---|
| Usia | 18–30 tahun |
| Level English | A2–B1 |
| Motivasi | Perbaiki English untuk kuliah/kerja, tanpa budget kursus |
| Perangkat | Laptop (malam) + HP (commuting) |
| Pain point | Pelafalan kurang, tidak tahu di mana salahnya |

### 4.2 Sekunder — "Budi, Persiapan Tes"

| Atribut | Detail |
|---|---|
| Usia | 20–35 tahun |
| Level English | B1–B2 |
| Motivasi | Latihan spesifik speaking & listening untuk tes bahasa Inggris |
| Pain point | Aplikasi persiapan tes resmi mahal |

---

## 5. Scope

### 5.1 In-Scope

| # | Fitur | Prioritas |
|---|---|---|
| 1 | **Vocab**: 200 kata, 4 mode, spaced repetition sederhana | P0 |
| 2 | **Say**: 10 teks, penilaian 3 komponen | P0 |
| 3 | **Hear**: 20 soal, penilaian +1/-1 | P0 |
| 4 | Dashboard: streak, progres, riwayat | P0 |
| 5 | Auth Google via Supabase | P0 |
| 6 | Dark mode | P1 |
| 7 | Responsif 360px–1440px | P1 |
| 8 | UI Bahasa Indonesia, konten English | P1 |
| 9 | Halaman kredit lisensi & privasi | P0 (kewajiban legal) |

### 5.2 Out-of-Scope (Backlog v1.1+)

- Login email/password
- Aplikasi native (Android/iOS)
- Notifikasi push/email
- Leaderboard, fitur sosial
- Generate konten dinamis
- Personalisasi AI adaptif
- Pembayaran
- Fitur guru/kelas
- Voice recording untuk self-review Vocab
- Skor prosodic & detail fonem per kata di UI Say
- Fine-tuning model penilaian

### 5.3 Prinsip Scope

> Kalau ragu → masuk v1.1. Setiap ide baru harus lolos pertanyaan: *"Apakah ini bagian dari 3 pilar inti MVP?"*

---

## 6. Fitur & User Stories

### 6.1 Vocab (Kosakata)

**Konten:** 100 kata pemula (CEFR A1–A2) + 100 kata menengah (CEFR B1–B2).

**Struktur data per kata:**

```json
{
  "word": "abundant",
  "level": "intermediate",
  "cefr_level": "B1",
  "part_of_speech": "adjective",
  "definition_en": "existing in large quantities; more than enough",
  "definition_id": "berlimpah, sangat banyak",
  "example_sentences": ["The region has abundant natural resources.", "Water was abundant during the rainy season."],
  "audio_url": "https://.../abundant.mp3",
  "synonyms": ["plentiful", "ample"],
  "antonyms": ["scarce", "limited"]
}
```

#### User Stories

| ID | Story | Acceptance Criteria |
|---|---|---|
| US-1.1 | Lihat daftar kata due hari ini | Halaman Vocab: jumlah kata due, dipisah per level, tombol "Mulai Sesi" (10 kata) |
| US-1.2 | Kenalan via flashcard + audio | Kartu: kata + play audio. "Balik" → definisi ID, EN, 2 kalimat. Tombol "Tandai Sulit" & "Lanjut" |
| US-1.3 | Pilihan ganda | 1 kata + 4 definisi (1 benar, 3 pengecoh level sama). Feedback instan hijau/merah |
| US-1.4 | Isi kalimat rumpang | Kalimat dari example_sentences, 1 kata hilang, 4 opsi |
| US-1.5 | Ketik kata | Definisi + audio, user ketik kata. Toleransi Levenshtein ≤ 1 **hanya untuk kata ≥ 5 huruf**; kata ≤ 4 huruf harus persis |
| US-1.6 | Lihat progres | Dikuasai per level X/100, kata sulit, status new/learning/reviewing/mastered |

> **Aturan penilaian:** browser mengirim jawaban yang dipilih/diketik; server yang menentukan benar/salah. Client tidak pernah mengirim flag `correct`.

#### Spaced Repetition (Sederhana)

| Status | Muncul Lagi |
|---|---|
| Baru | Besok |
| Benar 1x | 3 hari |
| Benar 2x | 7 hari |
| Benar 3x | 21 hari |
| Benar 4x+ | Mastered (review bulanan) |

**Jika salah:** status turun 1 level, interval reset.

### 6.2 Say (Read Aloud)

**Deskripsi:** Pengguna membaca teks bahasa Inggris sambil direkam, lalu mendapat skor tiga komponen.

**Konten:** 10 teks pendek (20–30 detik), level campuran, dari Simple English Wikipedia.

#### User Stories

| ID | Story | Acceptance Criteria |
|---|---|---|
| US-2.1 | Pilih teks & rekam | Daftar 10 teks (judul, level, durasi). Teks tampil besar. Tombol Rekam/Stop. Bisa dengar ulang sebelum menilai. Rekaman maks 30 detik |
| US-2.2 | Dapat skor | Audio (≤ 4 MB) → API route → OpenPronounce `POST /pronunciation`. Kondisi normal < 5 dtk; saat mesin dingin tampilkan "Menyiapkan mesin penilaian…" tanpa janji waktu. Jika `reliable=false` → pesan gagal, skor tidak ditampilkan sebagai nilai sah |
| US-2.3 | Lihat kata salah | Kata dengan `differences.words[].mispronounced=true` atau `missing=true` di-highlight merah. Tombol "Coba Lagi" |
| US-2.4 | Riwayat | Simpan di attempts. Halaman riwayat tampilkan 10 percobaan terakhir |

#### Mapping Skor

OpenPronounce mengembalikan `scores.total`, `scores.accuracy`, `scores.fluency`, `scores.prosodic`. MVP hanya memakai tiga pertama:

| OpenPronounce | UI |
|---|---|
| `scores.accuracy` | Pronunciation |
| `scores.fluency` | Fluency |
| `scores.total` | Overall |

- Tidak ada komponen "Content"; label lama diganti **Overall**.
- `scores.prosodic` disimpan di `attempts.score` tapi tidak ditampilkan di MVP.
- Endpoint yang dipakai: `POST {OPENPRONOUNCE_URL}/pronunciation` (multipart: `file`, `expected_text`, `lang=en`).
- Kata salah diambil dari `differences.words[]` (bukan dihitung ulang di client).

#### Perilaku Loading & Kegagalan

| Kondisi | UI |
|---|---|
| Respons < 5 dtk | Spinner biasa |
| 5–60 dtk | "Menyiapkan mesin penilaian… ini bisa sampai satu menit" |
| Timeout / error / 5xx | "Mesin penilaian sedang bangun. Coba lagi." + tombol coba ulang |
| `reliable=false` | "Rekaman belum bisa dinilai. Pastikan membaca seluruh teks dengan jelas." |

**Disclaimer UI:** *"Skor ini adalah alat bantu latihan, bukan penilaian resmi."*

**Privasi:** rekaman dikirim ke OpenPronounce untuk dinilai, lalu **tidak disimpan** oleh Voxly.

### 6.3 Hear (Highlight Incorrect Words)

**Deskripsi:** Latihan mendengar aktif. Pengguna mendengar audio sambil membaca teks. Di teks, 1–2 kata berbeda dari yang diucapkan. Pengguna harus menandai kata yang salah.

**Konten:** 20 soal, audio 15–30 detik, 1–2 kata diubah per soal.

**Format `changes` (JSONB):**

```json
[
  { "index": 4, "displayed": "abandon", "original": "abundant" }
]
```

`index` = posisi kata (0-based) di `displayed_text`.

#### User Stories

| ID | Story | Acceptance Criteria |
|---|---|---|
| US-3.1 | Dengar audio + baca teks | Setiap kata bisa diklik (elemen `<button>`). Play maks 3x, setelahnya nonaktif |
| US-3.2 | Tandai kata | Klik → kuning, klik lagi → batal. Counter "Anda menandai X kata" |
| US-3.3 | Dapat skor + feedback | Submit aktif setelah min 1 kata. Skor +1/-1, min 0. Feedback per kata sesuai tabel di bawah |
| US-3.4 | Riwayat Hear | Daftar soal dikerjakan + skor + tanggal |

#### Arti Feedback

| Status | Kondisi |
|---|---|
| **Benar** | Kata yang diubah, dan pengguna mengkliknya |
| **Terlewat** | Kata yang diubah, tapi tidak diklik |
| **Salah klik** | Kata yang tidak diubah, tapi diklik |
| *(tidak ditampilkan)* | Kata tidak diubah dan tidak diklik |

#### Formula

```
Skor Mentah = (klik_benar × +1) + (klik_salah × -1)
Skor Akhir  = max(Skor Mentah, 0)
```

#### Keamanan

> Endpoint `GET /api/hear/exercises/:id` **tidak boleh** mengirim `original_text` atau `changes` sebelum submit. Field yang dikirim hanya: `id`, `displayed_text`, `audio_url`, `level`.
>
> Selain itu, tabel `hear_exercises` **tidak boleh bisa dibaca langsung** dengan anon key (lihat §8). Jawaban hanya keluar dari API setelah submit dinilai server.

### 6.4 Dashboard

| ID | Story | Acceptance Criteria |
|---|---|---|
| US-4.1 | Ringkasan progres | Streak, kata dikuasai (X/100 per level), Say total & avg, Hear total & avg |
| US-4.2 | Riwayat 30 hari | Daftar aktivitas (tanggal, jenis, skor), filter per jenis |

#### Aturan Streak

- +1 jika menyelesaikan min 1 latihan per hari
- Reset ke 0 jika lewat 1 hari penuh tanpa latihan
- Timezone: WIB (UTC+7, `Asia/Jakarta`)
- Dihitung **di server** dalam satu fungsi SQL (`SECURITY DEFINER`, `SELECT … FOR UPDATE`) agar tidak dobel saat dua tab/request bersamaan
- `last_active_date` disimpan sebagai tanggal WIB, bukan UTC

---

## 7. Arsitektur Teknis

### 7.1 Stack

| Layer | Teknologi | Hosting |
|---|---|---|
| Frontend | Next.js 14 (App Router) + React | Vercel |
| API | Next.js API Routes (Node.js) | Vercel |
| Styling | Tailwind CSS (`darkMode: 'class'`) | — |
| Font | Inter (via next/font) | — |
| Auth | Supabase Auth (Google OAuth) | Supabase |
| Database | Supabase PostgreSQL | Supabase |
| Storage | Supabase Storage (audio publik, read-only) | Supabase |
| AI Say | OpenPronounce (Python, Docker, **AGPL-3.0**) | HF Spaces / Laptop (dev) |
| TTS (batch) | Kokoro / HeadTTS | Laptop (sekali) |

> **Lisensi OpenPronounce:** AGPL-3.0. Voxly memanggilnya sebagai service terpisah via HTTP dan **tidak menyalin kodenya** ke dalam aplikasi. Source OpenPronounce ditautkan di halaman `/credits`. Jika Voxly nanti dijual sebagai produk closed-source, diperlukan lisensi komersial dari OpenPronounce.

### 7.2 Diagram

```text
┌──────────────────────────────────────────────┐
│         BROWSER (Next.js @ Vercel)            │
│  Vocab  │    Say    │  Hear  │  Dashboard   │
└─────────────────┬────────────────────────────┘
                  │
         Next.js API Routes (Vercel)
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
┌───────────────┐   ┌──────────────────────┐
│   SUPABASE    │   │   OPENPRONOUNCE      │
│ PostgreSQL    │   │   (HF Spaces)        │
│ Storage       │   │                      │
│ Auth          │   │ POST /pronunciation  │
└───────────────┘   └──────────────────────┘
```

### 7.3 Keputusan Arsitektur

| # | Keputusan | Alasan |
|---|---|---|
| 1 | Web app dulu, mobile nanti | MVP cepat, MediaRecorder matang |
| 2 | Split services (bukan VPS awal) | Fokus fitur, DevOps nanti |
| 3 | OpenPronounce (bukan layanan berbayar) | Gratis, akurasi memadai, AGPL cocok untuk produk gratis |
| 4 | Konten statis terkurasi | Kualitas tinggi, biaya nol |
| 5 | Audio di-generate sekali di awal | Tidak bergantung API runtime |
| 6 | Spaced repetition sederhana | Cukup untuk 200 kata |
| 7 | Penilaian Hear via data statis | Lebih murah & cepat |
| 8 | Semua fitur butuh login | Progres bisa disimpan |
| 9 | Konten hanya dibaca lewat API server | Jawaban tidak bisa diambil langsung dari database |
| 10 | Audio publik read-only | Audio bukan rahasia; menghindari signed URL yang rapuh |

---

## 8. Skema Database

```sql
-- =========================================
-- KONTEN (di-seed sekali)
-- =========================================

CREATE TABLE vocab (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  word TEXT NOT NULL UNIQUE,
  level TEXT NOT NULL CHECK (level IN ('beginner','intermediate')),
  cefr_level TEXT,
  part_of_speech TEXT,
  definition_en TEXT NOT NULL,
  definition_id TEXT NOT NULL,
  example_sentences JSONB NOT NULL,
  audio_url TEXT,
  synonyms JSONB,
  antonyms JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE say_texts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL,
  title TEXT NOT NULL,
  text_content TEXT NOT NULL,
  duration_estimate_sec INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE hear_exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  original_text TEXT NOT NULL,
  displayed_text TEXT NOT NULL,
  -- [{"index":4,"displayed":"abandon","original":"abundant"}]
  changes JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- =========================================
-- PROGRES PENGGUNA
-- =========================================

CREATE TABLE user_progress (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('vocab','say','hear')),
  item_id UUID NOT NULL,
  status TEXT CHECK (status IN ('new','learning','reviewing','mastered')),
  consecutive_correct INT DEFAULT 0,
  next_review_at DATE,
  last_score JSONB,
  updated_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, item_type, item_id)
);

CREATE TABLE attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL,
  item_id UUID NOT NULL,
  score JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_attempts_user_type_date
  ON attempts(user_id, item_type, created_at DESC);

CREATE TABLE user_stats (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  current_streak INT DEFAULT 0,
  longest_streak INT DEFAULT 0,
  last_active_date DATE,
  total_sessions INT DEFAULT 0
);

-- =========================================
-- ROW LEVEL SECURITY
-- =========================================

-- Konten: tidak ada policy untuk anon/authenticated.
-- Semua akses lewat API Route memakai service role (bypass RLS).
ALTER TABLE vocab ENABLE ROW LEVEL SECURITY;
ALTER TABLE say_texts ENABLE ROW LEVEL SECURITY;
ALTER TABLE hear_exercises ENABLE ROW LEVEL SECURITY;

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own_progress" ON user_progress
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_attempts" ON attempts
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_stats" ON user_stats
  FOR ALL USING (auth.uid() = user_id);
```

> `hear_exercises` sengaja **tanpa** policy SELECT. Kalau ada policy `USING (true)`, siapa pun yang login bisa membaca `changes` lewat REST API Supabase dan seluruh mekanik soal bocor.

### Storage

- Bucket `audio-vocab` dan `audio-hear`: **public read**.
- Upload hanya lewat script seed dengan service role; tidak ada policy INSERT/UPDATE/DELETE untuk user.
- `audio_url` di database berisi public URL permanen.

```sql
CREATE POLICY "public_read_audio_vocab" ON storage.objects
  FOR SELECT USING (bucket_id = 'audio-vocab');

CREATE POLICY "public_read_audio_hear" ON storage.objects
  FOR SELECT USING (bucket_id = 'audio-hear');
```

> Audio Hear memang bisa diunduh siapa pun yang punya tautannya — itu bukan kebocoran jawaban. Yang harus dijaga adalah `original_text` dan `changes`.

### Streak (aturan implementasi)

- Satu fungsi SQL `touch_session(user_id)` dipanggil setiap sesi selesai.
- Jika `last_active_date = hari ini (WIB)` → tidak menambah streak.
- Jika `last_active_date = kemarin` → streak + 1.
- Jika lebih lama → streak = 1.
- `longest_streak` = nilai terbesar yang pernah dicapai.
- `total_sessions` + 1 per sesi.

---

## 9. API Routes

Semua endpoint butuh session login; tanpa session → `401`.

| Method | Endpoint | Deskripsi |
|---|---|---|
| GET | `/api/vocab/due` | Kata due hari ini |
| GET | `/api/vocab/:id` | Detail kata |
| POST | `/api/vocab/:id/answer` | Body `{ mode, answer }`; **server menilai** dan memperbarui progress |
| GET | `/api/say/texts` | Daftar 10 teks |
| POST | `/api/say/score` | Multipart audio → OpenPronounce `/pronunciation`; balikan skor + kata salah + `reliable` |
| GET | `/api/hear/exercises` | Daftar 20 soal (tanpa jawaban) |
| GET | `/api/hear/exercises/:id` | Detail soal: `id`, `displayed_text`, `audio_url`, `level` saja |
| POST | `/api/hear/:id/submit` | Body `{ selected: number[] }`; server hitung skor & feedback, lalu kembalikan `original_text` + `changes` |
| GET | `/api/user/stats` | Ringkasan progres & streak |
| GET | `/api/user/attempts` | Riwayat aktivitas |

### Catatan kontrak

**`POST /api/say/score`**
- Menerima `multipart/form-data` field `audio`, `text_id`.
- Validasi: durasi ≤ 30 dtk, ukuran ≤ 4 MB, MIME audio.
- Forward ke `POST {OPENPRONOUNCE_URL}/pronunciation` dengan `file`, `expected_text` (dari DB, bukan dari client), `lang=en`.
- `maxDuration = 60` pada route Vercel.
- Rate limit sederhana: maks 20 penilaian per user per jam (hitung dari `attempts`).
- Rekaman tidak ditulis ke disk/Storage.
- Respons: `{ scores: {pronunciation, fluency, overall}, words: [{word, mispronounced, missing}], reliable, reasons }`.
- Jika `reliable=false`, simpan attempt tapi UI tidak menampilkan skor sebagai nilai sah.

**`POST /api/vocab/:id/answer`**
- Client mengirim pilihan/ketikan, bukan benar/salah.
- Mode `type`: normalisasi huruf kecil + trim; Levenshtein ≤ 1 hanya jika panjang kata ≥ 5.
- Server memperbarui `user_progress` dan memanggil `touch_session`.

**`POST /api/hear/:id/submit`**
- Client mengirim indeks kata yang diklik.
- Server menghitung skor dan status per kata; `changes` baru dikirim di respons ini.

---

## 10. UI/UX

### 10.1 Prinsip Desain

1. Satu layar, satu tugas
2. Feedback instan
3. Progres selalu terlihat
4. Profesional & ramah
5. Mobile-first (360px → ke atas)
6. Kata yang bisa diklik memakai `<button>` dengan focus ring jelas (keyboard & screen reader)

### 10.2 Design Token

```css
/* Light Mode */
--bg-primary: #FFFFFF;
--bg-secondary: #F9FAFB;
--surface: #FFFFFF;
--text-primary: #111827;
--text-secondary: #6B7280;
--accent: #2563EB;
--success: #10B981;
--error: #EF4444;
--warning: #F59E0B;

/* Dark Mode */
--bg-primary: #0F172A;
--bg-secondary: #1E293B;
--surface: #1E293B;
--text-primary: #F1F5F9;
--text-secondary: #94A3B8;
--accent: #3B82F6;
--success: #34D399;
--error: #F87171;
--warning: #FBBF24;

/* Typography */
font-family: 'Inter', system-ui, sans-serif;
h1: 32px / 700
h2: 24px / 700
h3: 20px / 600
body: 16px / 400
small: 14px / 400

/* Shape */
radius-card: 12px
radius-button: 8px
spacing: 4px base (Tailwind default)
shadow: sm (card), md (hover)
```

### 10.3 Sitemap

```text
/                   → Landing / Dashboard
/login              → Login Google
/auth/callback      → OAuth callback
/dashboard          → Ringkasan progres
/vocab              → Daftar level & progres
/vocab/session      → Sesi 10 kata
/say                → Daftar teks
/say/:id            → Rekam & skor
/hear               → Daftar soal
/hear/:id           → Soal & feedback
/progress           → Progres lengkap
/history            → Riwayat aktivitas
/settings           → Tema, akun
/credits            → Lisensi konten, sumber, dan privasi
```

### 10.4 Wireframe Kunci

**Dashboard:**

```text
┌─────────────────────────────────┐
│  Voxly                          │
│  Hear it. Say it. Own it.       │
├─────────────────────────────────┤
│  🔥 Streak: 5 hari              │
│                                 │
│  [ Vocab ]  [ Say ]  [ Hear ]   │
│  45/100     3 sesi    8/20      │
└─────────────────────────────────┘
```

**Vocab — Sesi:**

```text
┌─────────────────────────────────┐
│ ← Kembali        Progress 3/10  │
│ ▓▓▓▓▓▓▓▓░░░░░░░░░░░░            │
├─────────────────────────────────┤
│         Kata #3 dari 10         │
│         abundant                │
│         🔊 (play audio)         │
│         [ Balik Kartu ]         │
├─────────────────────────────────┤
│ [ Tandai Sulit ]   [ Lanjut → ] │
└─────────────────────────────────┘
```

**Say — Hasil:**

```text
┌─────────────────────────────────┐
│ ← Kembali       Skor Anda       │
├─────────────────────────────────┤
│ ┌────────┐ ┌────────┐ ┌───────┐│
│ │Fluency │ │Overall │ │Pronun.││
│ │   79   │ │   82   │ │  86   ││
│ └────────┘ └────────┘ └───────┘│
│ "The region has abundant..."    │
│          ^^^^^^^^ (merah)       │
│ ℹ️ Alat bantu latihan.          │
│ [ Coba Lagi ]  [ Teks Lain ]    │
└─────────────────────────────────┘
```

**Hear — Soal:**

```text
┌─────────────────────────────────┐
│ ← Kembali        Soal 1/20      │
├─────────────────────────────────┤
│ 🔊 Play (2x tersisa)            │
│ The researcher found abandon    │
│ evidence to support the theory. │
│ Anda menandai: 1 kata           │
│         [ Submit ]              │
└─────────────────────────────────┘
```

**Hear — Feedback:**

```text
┌─────────────────────────────────┐
│ ← Kembali        Skor: 1        │
├─────────────────────────────────┤
│ Kata     │ Audio    │ Anda │ Status    │
│ abandon  │ abundant │ ✅   │ Benar     │
│ researcher│ researcher│ ❌  │ Terlewat  │
│ support  │ support  │ ✅   │ Salah klik│
│ ℹ️ abundant /əˈbʌndənt/ vs       │
│    abandon /əˈbændən/            │
│ [ Ulangi ]   [ Berikut ]         │
└─────────────────────────────────┘
```

---

## 11. Non-Functional Requirements

| Aspek | Target | Verifikasi |
|---|---|---|
| Performa | LCP < 2 detik (4G) | Lighthouse audit |
| Responsif | 360px–1440px | Chrome DevTools |
| Aksesibilitas | Kontras WCAG AA, navigasi keyboard | axe DevTools |
| Keamanan | RLS aktif di semua tabel; service role hanya server-side | Test 2 akun + tes akses langsung |
| Privasi Audio | Hanya ke OpenPronounce, tidak disimpan | Code review |
| Batas rekaman | ≤ 30 detik, ≤ 4 MB, dikompres di browser | Uji manual |
| Browser | Chrome, Edge, Safari, Firefox (2 versi terakhir) | Manual test |
| Dark Mode | Persist di localStorage, default ikut sistem | Manual test |
| Legal | Kredit CC BY-SA & AGPL, pernyataan privasi | Review halaman `/credits` |

### 11.1 Batas Rekaman

- `MediaRecorder` merekam mono, bitrate rendah (Opus/webm ~32 kbps).
- Maksimal 30 detik; tombol Stop otomatis pada 30 detik.
- File > 4 MB ditolak di client dengan pesan jelas sebelum dikirim.
- Server tetap memvalidasi ukuran dan durasi (jangan percaya client).

### 11.2 Kepatuhan, Kredit & Privasi

Halaman `/credits` wajib memuat:

1. **Teks Say:** bersumber dari Simple English Wikipedia, lisensi CC BY-SA 4.0, dengan tautan ke halaman sumber dan riwayat penulisnya.
2. **Penilaian pelafalan:** OpenPronounce, lisensi AGPL-3.0, tautan ke `https://github.com/OpenPronounce/OpenPronounce`.
3. **Privasi:** "Rekaman suara Anda dikirim ke layanan penilaian OpenPronounce (dihosting di Hugging Face Spaces) hanya untuk dinilai. Voxly tidak menyimpan rekaman."
4. **Disclaimer skor:** "Skor adalah alat bantu latihan, bukan penilaian resmi."

Aturan internal:
- Jangan menyalin kode OpenPronounce ke repo Voxly; panggil sebagai service.
- Jika layanan dimodifikasi, source modifikasinya wajib dipublikasikan (AGPL).
- Jika Voxly berubah menjadi closed-source/berbayar, beli lisensi komersial OpenPronounce atau hentikan penggunaan.

---

## 12. Deployment

### 12.1 Platform

| Komponen | Platform | Biaya | Batas |
|---|---|---|---|
| Next.js | Vercel Hobby (non-komersial) | Gratis | 100 GB bandwidth |
| PostgreSQL | Supabase Free | Gratis | 500 MB |
| Storage | Supabase Storage | Gratis | 1 GB |
| Auth | Supabase Auth | Gratis | 50.000 MAU |
| OpenPronounce | HF Spaces (CPU) | Gratis | 16 GB RAM, cold start berat |
| TTS | Laptop | Gratis | — |

### 12.2 Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx
OPENPRONOUNCE_URL=http://localhost:8000
# production: https://<user>-openpronounce.hf.space
```

`SUPABASE_SERVICE_ROLE_KEY` dan `OPENPRONOUNCE_URL` hanya dipakai di server; jangan pernah diberi prefix `NEXT_PUBLIC_`.

### 12.3 Konfigurasi Kritis

- **Google OAuth redirect:** `http://localhost:3000/auth/callback` (dev) + `https://voxly.app/auth/callback` (prod)
- **Supabase cookies production:** `cookieOptions: { secure: process.env.NODE_ENV === 'production' }`
- **Vercel function timeout:** `maxDuration = 60` untuk `/api/say/score`.
- **Cold start HF:** jangan janjikan 15 detik. Tampilkan pesan "Menyiapkan mesin penilaian…" dan tombol coba ulang jika timeout.
- **Keep-warm (opsional):** cron eksternal ping `/health` setiap 10 menit saat jam aktif; kalau tidak, terima cold start.
- **CORS:** tidak diperlukan. Browser tidak memanggil OpenPronounce langsung; semua lewat API route server-side.
- **Model:** mulai dengan konfigurasi default; jika terlalu lambat, coba model phoneme terdistilasi atau `--fast` sebelum menambah infrastruktur.

---

## 13. Timeline

**Total: 4 minggu (solo, part-time)**

| Minggu | Fokus | Deliverable | Milestone |
|---|---|---|---|
| 1 (hari 1) | **Spike OpenPronounce** | Deploy ke HF, catat cold start / waktu inference / `reliable` | Lulus/tidak lulus kriteria go/no-go |
| 1 (hari 2–7) | Pondasi + Vocab | Setup Next.js + Supabase + Google OAuth. UI Vocab 4 mode. Progress & streak. 200 kata di-seed | Login & selesaikan 1 sesi Vocab |
| 2 | Say | API route, UI rekam & skor, 10 teks di-seed | Rekam & dapat skor Say |
| 3 | Hear | 20 soal + audio di-seed. UI klik kata. Penilaian +1/-1 | Selesaikan 1 soal Hear |
| 4 | Poles & Uji | Dark mode final, responsif, kredit/privasi, uji 3–5 pengguna, deploy final | Live di Vercel |

### Kriteria Go/No-Go Spike (hari 1)

| Metrik | Lulus jika |
|---|---|
| Cold start sampai siap | ≤ 90 detik |
| Waktu menilai audio 30 dtk (hangat) | ≤ 15 detik |
| `reliable=true` pada rekaman bersih | ≥ 3 dari 5 |
| RAM saat inference | ≤ 16 GB |

Jika gagal:
1. Coba model phoneme terdistilasi / mode `--fast`.
2. Jika masih gagal, tunda Say ke v1.0.1 dan rilis Vocab + Hear dulu.
3. Jangan pindah ke API berbayar tanpa keputusan eksplisit (bertentangan dengan nilai produk).

### Aktivitas Paralel (Non-Blocking)

- Kurasi 200 kata (sela Minggu 1)
- Generate audio batch Kokoro (~15–20 menit)
- Pilih 10 teks + catat atribusi CC BY-SA (sela Minggu 2)
- Kurasi 20 soal Hear (sela Minggu 3)

---

## 14. Risiko & Mitigasi

| # | Risiko | Prob. | Dampak | Mitigasi |
|---|---|---|---|---|
| R1 | OpenPronounce lambat/tidak muat di HF Spaces | Tinggi | Tinggi | **Spike hari 1** dengan kriteria go/no-go; fallback model distilasi / tunda Say |
| R2 | Skor Say terasa tidak adil | Sedang | Tinggi | Uji 5 rekaman, disclaimer, survey |
| R3 | Audio TTS kurang natural | Rendah | Sedang | Uji beberapa suara Kokoro |
| R4 | Scope creep | Tinggi | Tinggi | Semua ide → backlog v1.1, review PRD mingguan |
| R5 | Supabase penuh | Rendah | Sedang | 220 MP3 < 10 MB, monitor mingguan |
| R6 | Cold start mengganggu | Tinggi | Rendah | Pesan loading jujur, tombol retry, keep-warm opsional |
| R7 | Auth gagal di production | Sedang | Tinggi | Set cookieOptions.secure, test preview |
| R8 | Waktu habis | Sedang | Tinggi | Minimum: Vocab + Say; Hear bisa v1.0.1 |
| R9 | Jawaban Hear bocor lewat REST Supabase | Sedang | Tinggi | RLS konten tanpa policy; tes baca langsung di DoD |
| R10 | Pelanggaran lisensi (AGPL/CC BY-SA) | Rendah | Tinggi | Halaman kredit + larangan menyalin kode OpenPronounce |

---

## 15. Migrasi VPS (v1.1)

### 15.1 Trigger

Migrasi jika salah satu terpenuhi:
- ≥ 50 pengguna aktif bulanan, atau
- Supabase > 400 MB, atau
- HF Spaces cold start mengganggu (survey negatif > 20%)

### 15.2 Target Infrastruktur

| Komponen | MVP | v1.1 |
|---|---|---|
| Next.js | Vercel | VPS (PM2) |
| PostgreSQL | Supabase | Self-host |
| Storage | Supabase | `/uploads` + Nginx |
| Auth | Supabase Auth | NextAuth.js |
| OpenPronounce | HF Spaces | localhost di VPS |

**VPS:** Oracle Cloud Always Free (ARM, 4 OCPU, 24 GB RAM).

### 15.3 Yang Berubah

| Komponen | Perubahan Kode |
|---|---|
| Frontend | Tidak ada |
| API Routes | Tidak ada |
| Schema DB | Tidak ada (hanya connection string) |
| Storage | Env saja |
| Auth | Refactor (½–1 hari) |
| OpenPronounce URL | Env saja |

**Estimasi:** 2–3 hari kerja. **Komitmen:** dimulai ≤ 30 hari setelah trigger.

---

## 16. Definition of Done

### Fungsional
- [ ] Login Google → dashboard dengan panduan awal
- [ ] Selesaikan 1 sesi Vocab 10 kata (4 mode)
- [ ] Rekam Say → skor + highlight kata salah
- [ ] Kerjakan 1 soal Hear → skor + feedback per kata
- [ ] Streak & progres tersimpan dan tampil
- [ ] Rekaman > 30 detik atau > 4 MB ditolak dengan pesan jelas

### Keamanan
- [ ] RLS aktif di semua tabel (konten + progres)
- [ ] Membaca `hear_exercises` langsung dengan anon key **gagal**
- [ ] `GET /api/hear/exercises/:id` tidak memuat `original_text`/`changes`
- [ ] Client tidak bisa mengirim flag `correct` untuk Vocab
- [ ] RLS user terverifikasi dengan 2 akun berbeda
- [ ] Service role key tidak ada di bundle client

### Kualitas
- [ ] Dark mode di semua halaman
- [ ] Responsif 360/768/1440px
- [ ] Tanpa error di Chrome, Safari, Firefox
- [ ] Tanpa error console saat navigasi
- [ ] Kata Hear dapat dioperasikan dengan keyboard
- [ ] Streak tidak dobel saat submit dua kali

### Legal & Operasional
- [ ] Live di Vercel
- [ ] OpenPronounce live di HF Spaces
- [ ] Halaman `/credits` berisi atribusi CC BY-SA, AGPL, dan privasi
- [ ] Minimal 3 penguji eksternal beri feedback tertulis
- [ ] README: setup, deploy, env var, cara seed konten

### Konten
- [ ] 200 kata (100 pemula + 100 menengah) di database
- [ ] 200 audio Vocab di Storage
- [ ] 10 teks Say + atribusi sumber
- [ ] 20 soal Hear + audio

---

## 17. Lampiran

### 17.1 Inventaris Konten

| Konten | Jumlah | Sumber | Lisensi | Status |
|---|---|---|---|---|
| Kata pemula | 100 | CEFR-J A1–A2, dikurasi | Kurasi sendiri | Akan disiapkan |
| Kata menengah | 100 | CEFR-J B1–B2, dikurasi | Kurasi sendiri | Akan disiapkan |
| Teks Say | 10 | Simple English Wikipedia | CC BY-SA 4.0 | Akan disiapkan |
| Soal Hear | 20 | Kurasi manual + minimal pairs | Kurasi sendiri | Akan disiapkan |
| Audio Vocab | 200 | Kokoro batch | — | Akan di-generate |
| Audio Hear | 20 | Kokoro batch | — | Akan di-generate |

### 17.2 Log Keputusan Produk

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2 Des 2026 | Web App (bukan mobile) | MVP cepat, MediaRecorder matang |
| 2 Des 2026 | 100 pemula + 100 menengah | Cukup untuk validasi |
| 2 Des 2026 | Auth: Google OAuth saja | Simpel, familiar |
| 2 Des 2026 | Deployment: Split → migrasi VPS | Fokus fitur dulu, DevOps nanti |
| 2 Des 2026 | Instruksi ID, konten EN | Ramah pemula Indonesia |
| 2 Des 2026 | Semua fitur butuh login | Progres bisa disimpan |
| 2 Des 2026 | Nama: **Voxly** | Terdengar modern, netral, mudah diingat |
| 2 Des 2026 | Tanpa referensi format ujian eksternal | Voxly adalah produk orisinal |
| 2 Des 2026 | Nama fitur: **Vocab, Say, Hear** | Pendek, jelas, konsisten dengan tagline |
| 2 Des 2026 | Konten hanya lewat API server | Mencegah kebocoran jawaban Hear |
| 2 Des 2026 | Audio publik read-only | Simpel; audio bukan rahasia |
| 2 Des 2026 | Endpoint Say `/pronunciation` | Kontrak asli OpenPronounce |
| 2 Des 2026 | Label skor "Overall" | OpenPronounce tidak punya skor "Content" |
| 2 Des 2026 | Spike OpenPronounce hari 1 | Say adalah risiko terbesar |

### 17.3 Backlog v1.1

- Migrasi VPS
- Login email/password
- Notifikasi harian
- Fitur "Kata Sulit" repeatable
- Riwayat rekaman Say
- Skor prosodic + detail fonem per kata
- Variasi suara TTS (male/female, British/American)
- Mode "Ujian Mini" (gabungan 3 fitur)
- Konten +300 kata, +20 teks, +50 soal Hear
- Leaderboard mingguan
- Fitur share hasil

### 17.4 Referensi Teknis

- OpenPronounce: `https://github.com/OpenPronounce/OpenPronounce` (AGPL-3.0; API: `POST /pronunciation`)
- OpenPronounce docs: `docs/reference.md` di repo
- Kokoro TTS: `https://github.com/hexgrad/kokoro`
- Supabase: `https://supabase.com/docs`
- Next.js: `https://nextjs.org/docs`
- HF Spaces: `https://huggingface.co/spaces`
- CEFR-J Wordlist: `https://cefr-j.org`
- CC BY-SA 4.0: `https://creativecommons.org/licenses/by-sa/4.0/`

### 17.5 Draf Teks Halaman `/credits`

```text
Kredit & Lisensi

Teks latihan Say
Sebagian teks latihan bersumber dari Simple English Wikipedia dan digunakan
di bawah lisensi CC BY-SA 4.0. Daftar artikel sumber dan penulisnya:
[daftar tautan per teks]

Penilaian pelafalan
Menggunakan OpenPronounce, perangkat lunak bebas berlisensi AGPL-3.0.
Source code: https://github.com/OpenPronounce/OpenPronounce

Privasi
Rekaman suara Anda dikirim ke layanan penilaian OpenPronounce yang dihosting
di Hugging Face Spaces, hanya untuk dinilai. Voxly tidak menyimpan rekaman.
Audio latihan (Vocab & Hear) dihasilkan dengan Kokoro TTS.

Skor adalah alat bantu latihan, bukan penilaian resmi.
```

---

## 18. Persetujuan

Dokumen ini adalah **kontrak MVP**. Setiap perubahan scope wajib melalui revisi dokumen dengan catatan di tabel riwayat revisi.

**Prinsip utama:** *Kalau ragu, masukkan ke v1.1. Fokus menyelesaikan MVP lebih berharga daripada menambah fitur yang belum tentu dipakai.*

| Peran | Nama | Tanggal |
|---|---|---|
| Product Owner / Developer | [Nama Anda] | 2 Desember 2026 |

---

## Ringkasan Perubahan 2.1 → 2.2

| Lokasi | Sebelum | Sesudah |
|---|---|---|
| §6.2 | `scores.total` → Content; `/score`; maks 15 dtk | `scores.total` → Overall; `/pronunciation`; pesan loading jujur + retry |
| §6.2 | Tidak ada perilaku gagal | Tabel loading/timeout/`reliable=false` |
| §6.3 | Status feedback ambigu | Tabel Benar / Terlewat / Salah klik + format `changes` |
| §8 | RLS hanya tabel progres | RLS semua tabel; `hear_exercises` tanpa policy baca |
| §8 | Bucket "privat" + `audio_url` | Bucket audio publik read-only |
| §8 | Streak tidak dijelaskan | Aturan fungsi server-side + WIB |
| §9 | `answer` tanpa kontrak | Server menilai; batas rekaman; rate limit; `maxDuration` |
| §11 | Tanpa batas rekaman/legal | Batas 30 dtk/4 MB; §11.2 kredit & privasi |
| §12 | CORS OpenPronounce | Dihapus (server-to-server); cold start & keep-warm |
| §13 | Say minggu 2 | Spike hari 1 + kriteria go/no-go |
| §14 | R1 tanpa angka | R1 diperbarui; R9 kebocoran jawaban; R10 lisensi |
| §16 | DoD tanpa keamanan konten | Tes baca langsung, larangan flag `correct`, kredit |
| §10.3 | Tanpa halaman kredit | `/credits` |
| §17.5 | — | Draf teks kredit |
