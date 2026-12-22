-- ============================================================
-- KARAOKÊ DO SAM - Banco de dados (Supabase)
-- ============================================================
-- Como usar:
-- 1. Entre em supabase.com e abra o seu projeto
-- 2. No menu da esquerda, clique em "SQL Editor"
-- 3. Clique em "New query", cole TODO este texto e clique em "Run"
-- Pronto! As tabelas do Karaokê serão criadas.
-- ============================================================

create extension if not exists pgcrypto;

-- Perfis de quem canta
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  photo_url text,
  total_points int not null default 0,
  best_score int not null default 0,
  created_at timestamptz not null default now()
);

-- Cada música cantada e a nota
create table if not exists public.performances (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  song text not null,
  artist text,
  score int not null,
  created_at timestamptz not null default now()
);

-- Fila de músicas pedidas
create table if not exists public.queue_items (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  song text not null,
  artist text,
  status text not null default 'aguardando',
  created_at timestamptz not null default now()
);

-- Mural de comentários da festa
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  text text not null,
  created_at timestamptz not null default now()
);

-- Reações nos comentários (aplausos, coração, risada)
create table if not exists public.reactions (
  id uuid primary key default gen_random_uuid(),
  comment_id uuid references public.comments(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  emoji text not null,
  created_at timestamptz not null default now()
);

-- Músicas favoritas de cada perfil
create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references public.profiles(id) on delete cascade,
  song text not null,
  artist text,
  created_at timestamptz not null default now()
);

-- Segurança: libera leitura e escrita públicas (festa em família,
-- sem senha). Quem tem o link pode participar.
alter table public.profiles enable row level security;
alter table public.performances enable row level security;
alter table public.queue_items enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.favorites enable row level security;

do $$
declare t text;
begin
  foreach t in array array['profiles','performances','queue_items','comments','reactions','favorites']
  loop
    execute format('drop policy if exists "publico leitura" on public.%I', t);
    execute format('drop policy if exists "publico escrita" on public.%I', t);
    execute format('drop policy if exists "publico atualiza" on public.%I', t);
    execute format('drop policy if exists "publico apaga" on public.%I', t);
    execute format('create policy "publico leitura" on public.%I for select using (true)', t);
    execute format('create policy "publico escrita" on public.%I for insert with check (true)', t);
    execute format('create policy "publico atualiza" on public.%I for update using (true) with check (true)', t);
    execute format('create policy "publico apaga" on public.%I for delete using (true)', t);
  end loop;
end $$;

-- Permissões para o site público usar as tabelas
grant select, insert, update, delete on public.profiles to anon, authenticated;
grant select, insert, update, delete on public.performances to anon, authenticated;
grant select, insert, update, delete on public.queue_items to anon, authenticated;
grant select, insert, update, delete on public.comments to anon, authenticated;
grant select, insert, update, delete on public.reactions to anon, authenticated;
grant select, insert, update, delete on public.favorites to anon, authenticated;

-- PIN do perfil (opcional): guarda só o hash do PIN de 4 números,
-- nunca o PIN puro. Rode esta linha uma vez para ativar o PIN.
alter table public.profiles add column if not exists pin_hash text;


-- Salas de festa com código: fila e mural separados por sala.
-- Sala geral = room_code vazio (null). Rode estas linhas uma vez
-- para ativar as salas (o site funciona sem elas, tudo na sala geral).
alter table public.queue_items add column if not exists room_code text;
alter table public.comments add column if not exists room_code text;

-- 21/12/2026: QR code da sala, reações com emoji, voto da plateia e
-- modo sem nota NÃO precisam de tabela nem coluna nova. As reações e
-- os votos viajam pelo canal realtime (broadcast) do Supabase, e a
-- nota final ajusta a linha já existente em performances/profiles.
