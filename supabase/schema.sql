-- Refugio de Vida: base de datos y seguridad.
-- Pegar completo en Supabase > SQL Editor > Run.
-- Se puede ejecutar varias veces sin error y sin borrar datos.

-- 1. Perfiles (uno por usuario registrado)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  avatar_url text check (
    avatar_url is null
    or avatar_url like '%/storage/v1/object/public/avatars/' || id::text || '/%'
  ),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "Perfiles visibles para todos" on public.profiles;
create policy "Perfiles visibles para todos" on public.profiles
  for select using (true);
drop policy if exists "Cada usuario edita su perfil" on public.profiles;
create policy "Cada usuario edita su perfil" on public.profiles
  for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- Crea el perfil automáticamente al registrarse
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data->>'display_name'), ''),
                  split_part(new.email, '@', 1)), 60)
  );
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Publicaciones (pensamientos, testimonios, experiencias)
create table if not exists public.posts (
  id bigint generated always as identity primary key,
  author_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('pensamiento', 'testimonio', 'experiencia')),
  content text not null check (char_length(trim(content)) between 1 and 2000),
  is_anonymous boolean not null default false,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists posts_created_at_idx on public.posts (created_at desc);
alter table public.posts enable row level security;
-- La tabla solo la ve su autor; el público lee la vista "feed" (oculta al autor si es anónimo)
drop policy if exists "El autor ve sus publicaciones" on public.posts;
create policy "El autor ve sus publicaciones" on public.posts
  for select to authenticated using (auth.uid() = author_id);
drop policy if exists "Usuarios registrados publican" on public.posts;
create policy "Usuarios registrados publican" on public.posts
  for insert to authenticated with check (auth.uid() = author_id and hidden = false);
drop policy if exists "El autor borra sus publicaciones" on public.posts;
create policy "El autor borra sus publicaciones" on public.posts
  for delete to authenticated using (auth.uid() = author_id);

-- Vista pública: nunca expone quién escribió una publicación anónima
create or replace view public.feed as
select
  p.id,
  p.kind,
  p.content,
  p.is_anonymous,
  p.created_at,
  case when p.is_anonymous then null else pr.display_name end as author_name,
  case when p.is_anonymous then null else pr.avatar_url end as author_avatar,
  coalesce(p.author_id = auth.uid(), false) as is_mine
from public.posts p
join public.profiles pr on pr.id = p.author_id
where not p.hidden;
revoke all on public.feed from anon, authenticated;
grant select on public.feed to anon, authenticated;

-- 3. Reportes (moderación básica): 3 reportes ocultan la publicación
create table if not exists public.reports (
  post_id bigint not null references public.posts on delete cascade,
  reporter_id uuid not null default auth.uid() references auth.users on delete cascade,
  reason text check (char_length(reason) <= 300),
  created_at timestamptz not null default now(),
  primary key (post_id, reporter_id)
);
alter table public.reports enable row level security;
drop policy if exists "Usuarios registrados reportan" on public.reports;
create policy "Usuarios registrados reportan" on public.reports
  for insert to authenticated with check (auth.uid() = reporter_id);

create or replace function public.hide_reported_post()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.reports where post_id = new.post_id) >= 3 then
    update public.posts set hidden = true where id = new.post_id;
  end if;
  return new;
end;
$$;
drop trigger if exists on_report_created on public.reports;
create trigger on_report_created
  after insert on public.reports
  for each row execute function public.hide_reported_post();

-- 4. Fotos de perfil: carpeta pública, máximo 2 MB, solo imágenes
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "Cada usuario sube su foto" on storage.objects;
create policy "Cada usuario sube su foto" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "Cada usuario borra su foto" on storage.objects;
create policy "Cada usuario borra su foto" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
