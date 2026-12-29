-- Endesha kwenye Supabase > SQL Editor. Salama kurudia; haifuti data.
create table if not exists public.kv_store (
  file_name  text primary key,
  data       jsonb,
  updated_at timestamptz default now()
);
-- Muhimu: funga table kwa anon key (server inatumia service role key, inapita RLS)
alter table public.kv_store enable row level security;
