-- Voxly MVP schema (PRD §8)
-- =========================================
-- KONTEN (di-seed sekali)
-- =========================================

create table if not exists vocab (
  id uuid primary key default gen_random_uuid(),
  word text not null unique,
  level text not null check (level in ('beginner', 'intermediate')),
  cefr_level text,
  part_of_speech text,
  definition_en text not null,
  definition_id text not null,
  example_sentences jsonb not null,
  audio_url text,
  synonyms jsonb,
  antonyms jsonb,
  created_at timestamptz default now()
);

create table if not exists say_texts (
  id uuid primary key default gen_random_uuid(),
  level text not null,
  title text not null,
  text_content text not null,
  duration_estimate_sec int,
  created_at timestamptz default now()
);

create table if not exists hear_exercises (
  id uuid primary key default gen_random_uuid(),
  level text not null,
  audio_url text not null,
  original_text text not null,
  displayed_text text not null,
  -- [{"index":4,"displayed":"abandon","original":"abundant"}]
  changes jsonb not null,
  created_at timestamptz default now()
);

-- =========================================
-- PROGRES PENGGUNA
-- =========================================

create table if not exists user_progress (
  user_id uuid references auth.users (id) on delete cascade,
  item_type text not null check (item_type in ('vocab', 'say', 'hear')),
  item_id uuid not null,
  status text check (status in ('new', 'learning', 'reviewing', 'mastered')),
  consecutive_correct int default 0,
  next_review_at date,
  last_score jsonb,
  updated_at timestamptz default now(),
  primary key (user_id, item_type, item_id)
);

create table if not exists attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  item_type text not null,
  item_id uuid not null,
  score jsonb not null,
  created_at timestamptz default now()
);

create index if not exists idx_attempts_user_type_date
  on attempts (user_id, item_type, created_at desc);

create table if not exists user_stats (
  user_id uuid primary key references auth.users (id) on delete cascade,
  current_streak int default 0,
  longest_streak int default 0,
  last_active_date date,
  total_sessions int default 0
);

-- =========================================
-- ROW LEVEL SECURITY
-- Konten: tanpa policy. Akses hanya lewat API route (service role).
-- =========================================

alter table vocab enable row level security;
alter table say_texts enable row level security;
alter table hear_exercises enable row level security;
alter table user_progress enable row level security;
alter table attempts enable row level security;
alter table user_stats enable row level security;

drop policy if exists "own_progress" on user_progress;
create policy "own_progress" on user_progress
  for all using (auth.uid() = user_id);

drop policy if exists "own_attempts" on attempts;
create policy "own_attempts" on attempts
  for all using (auth.uid() = user_id);

drop policy if exists "own_stats" on user_stats;
create policy "own_stats" on user_stats
  for all using (auth.uid() = user_id);

-- =========================================
-- STREAK (server-side, WIB / Asia/Jakarta)
-- =========================================

create or replace function touch_session(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_today date := (now() at time zone 'Asia/Jakarta')::date;
  v_last date;
  v_streak int;
  v_longest int;
begin
  insert into user_stats (user_id) values (p_user_id)
  on conflict (user_id) do nothing;

  select last_active_date, current_streak, longest_streak
    into v_last, v_streak, v_longest
    from user_stats
    where user_id = p_user_id
    for update;

  if v_last = v_today then
    update user_stats set total_sessions = total_sessions + 1 where user_id = p_user_id;
    return;
  end if;

  v_streak := case when v_last = v_today - 1 then v_streak + 1 else 1 end;
  v_longest := greatest(v_longest, v_streak);

  update user_stats
    set current_streak = v_streak,
        longest_streak = v_longest,
        last_active_date = v_today,
        total_sessions = total_sessions + 1
    where user_id = p_user_id;
end;
$$;
