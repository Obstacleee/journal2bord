-- =========================================================
-- Journal2Bord — schéma de la base Supabase
-- Photos / vidéos (table memories) + images fixes du site
-- (table site_images) + bucket de stockage "memories".
-- =========================================================

-- ---------- Administrateurs (les seuls autorisés à ajouter / modifier) ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "admins_self_read" on public.admins;
create policy "admins_self_read" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ---------- Souvenirs (photos & vidéos) ----------
create table if not exists public.memories (
  id bigint generated always as identity primary key,
  category text not null check (category in ('albanie', 'majorque', 'paris', 'lifestyle')),
  year int not null check (year between 1990 and 2100),
  type text not null check (type in ('image', 'video')),
  media_path text not null,          -- chemin du fichier dans le bucket "memories"
  poster_path text,                  -- vignette d'une vidéo (facultatif)
  location text,
  title text,
  featured boolean not null default false,
  sort_order int,
  created_at timestamptz not null default now()
);

create index if not exists memories_category_idx on public.memories (category);
create index if not exists memories_order_idx on public.memories (sort_order, created_at);

alter table public.memories enable row level security;

drop policy if exists "memories_public_read" on public.memories;
create policy "memories_public_read" on public.memories
  for select using (true);

drop policy if exists "memories_admin_insert" on public.memories;
create policy "memories_admin_insert" on public.memories
  for insert to authenticated with check (public.is_admin());

drop policy if exists "memories_admin_update" on public.memories;
create policy "memories_admin_update" on public.memories
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "memories_admin_delete" on public.memories;
create policy "memories_admin_delete" on public.memories
  for delete to authenticated using (public.is_admin());

-- ---------- Images fixes du site (accueil, couvertures des albums) ----------
create table if not exists public.site_images (
  slot text primary key check (slot in (
    'hero', 'hero_secondary',
    'cover_albanie', 'cover_majorque', 'cover_paris', 'cover_lifestyle'
  )),
  media_path text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_images enable row level security;

drop policy if exists "site_images_public_read" on public.site_images;
create policy "site_images_public_read" on public.site_images
  for select using (true);

drop policy if exists "site_images_admin_write" on public.site_images;
create policy "site_images_admin_write" on public.site_images
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Stockage des fichiers ----------
insert into storage.buckets (id, name, public)
values ('memories', 'memories', true)
on conflict (id) do update set public = true;

drop policy if exists "memories_bucket_admin_insert" on storage.objects;
create policy "memories_bucket_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'memories' and public.is_admin());

drop policy if exists "memories_bucket_admin_update" on storage.objects;
create policy "memories_bucket_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'memories' and public.is_admin());

drop policy if exists "memories_bucket_admin_delete" on storage.objects;
create policy "memories_bucket_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'memories' and public.is_admin());
