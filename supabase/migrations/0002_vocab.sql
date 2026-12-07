-- Vocab MVP: grants + progress fields + indexes (jalankan setelah 0001_init.sql)
-- =========================================

-- Grants: proyek ini membuat tabel lewat SQL Editor sehingga default privilege
-- Supabase tidak ikut terpasang. Buka akses untuk role server (service_role)
-- dan role login (authenticated, tetap dibatasi RLS).
grant usage on schema public to service_role, authenticated, anon;

grant select, insert, update, delete on all tables in schema public to service_role;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant select on all tables in schema public to anon;
grant execute on function touch_session(uuid) to service_role, authenticated;

-- "Tandai sulit" disimpan per pengguna, bukan di tabel konten.
alter table user_progress
  add column if not exists is_difficult boolean not null default false;

-- Query yang dipakai API: kata due per pengguna + daftar kata per level.
create index if not exists idx_user_progress_due
  on user_progress (user_id, item_type, next_review_at);

create index if not exists idx_vocab_level
  on vocab (level);
