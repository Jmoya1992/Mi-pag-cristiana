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

-- La vista pública "feed" se crea en la sección 5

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

-- 5. Frase destacada que aparece en la nube (opcional; si falta, se usa el inicio del texto)
--    y vista pública: nunca expone quién escribió una publicación anónima
alter table public.posts add column if not exists highlight text
  check (highlight is null or char_length(highlight) <= 160);

create or replace view public.feed as
select
  p.id,
  p.kind,
  p.content,
  p.is_anonymous,
  p.created_at,
  case when p.is_anonymous then null else pr.display_name end as author_name,
  case when p.is_anonymous then null else pr.avatar_url end as author_avatar,
  coalesce(p.author_id = auth.uid(), false) as is_mine,
  p.highlight
from public.posts p
join public.profiles pr on pr.id = p.author_id
where not p.hidden;
revoke all on public.feed from anon, authenticated;
grant select on public.feed to anon, authenticated;

-- 6. Moderación automática: bloquea publicaciones y nombres con insultos o groserías.
-- Para agregar o quitar palabras: Supabase > Table Editor > banned_words.
--   prefix = true bloquea toda palabra que empiece así (ej. "pendej" bloquea pendejo, pendeja, pendejada).
create table if not exists public.banned_words (
  word text primary key,
  prefix boolean not null default false
);
alter table public.banned_words enable row level security; -- sin políticas: la lista no es pública

-- Normaliza: minúsculas, sin tildes, números usados como letras (p0rn0 -> porno),
-- y letras repetidas (putaaaa -> puta)
create or replace function public.normalize_text(t text)
returns text language sql immutable set search_path = '' as $$
  select regexp_replace(
    translate(lower(coalesce(t, '')),
              'áàäâéèëêíìïîóòöôúùüûñ01345@$',
              'aaaaeeeeiiiioooouuuunoieasas'),
    '(.)\1+', '\1', 'g');
$$;

create or replace function public.es_ofensivo(t text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.banned_words b
    where public.normalize_text(t)
      ~ ('\m' || public.normalize_text(b.word) || case when b.prefix then '' else '\M' end)
  );
$$;
revoke all on function public.es_ofensivo(text) from public;
grant execute on function public.es_ofensivo(text) to anon, authenticated;

create or replace function public.block_offensive_post()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if public.es_ofensivo(new.content) or public.es_ofensivo(new.highlight) then
    raise exception 'contenido_ofensivo' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists check_offensive_post on public.posts;
create trigger check_offensive_post
  before insert or update on public.posts
  for each row execute function public.block_offensive_post();

create or replace function public.block_offensive_name()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if public.es_ofensivo(new.display_name) then
    raise exception 'nombre_ofensivo' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists check_offensive_name on public.profiles;
create trigger check_offensive_name
  before insert or update of display_name on public.profiles
  for each row execute function public.block_offensive_name();

insert into public.banned_words (word, prefix) values
  -- palabras exactas
  ('puta', false), ('puto', false), ('putas', false), ('putos', false), ('putita', false),
  ('putamadre', false), ('putada', false), ('marica', false), ('maricas', false),
  ('maricon', false), ('maricones', false), ('maricona', false), ('pinche', false), ('pinches', false),
  ('chinga', false), ('chingar', false), ('verga', false), ('vergas', false), ('coño', false),
  ('carajo', false), ('joder', false), ('jodete', false), ('zorra', false), ('zorras', false),
  ('huevon', false), ('huevona', false), ('guevon', false), ('weon', false), ('weona', false),
  ('wevon', false), ('boludo', false), ('boluda', false), ('subnormal', false),
  ('follar', false), ('follando', false), ('chucha', false), ('mamon', false), ('mamona', false),
  ('pajero', false), ('pajera', false), ('sorete', false), ('cagon', false), ('lameculos', false),
  ('ctm', false), ('hdp', false), ('ptm', false), ('csm', false), ('mrd', false), ('hpta', false),
  -- raíces (bloquean toda palabra que empiece así)
  ('mierd', true), ('pendej', true), ('cabron', true), ('hijueput', true), ('hijoeput', true),
  ('hijodeput', true), ('hijaeput', true), ('malparid', true), ('gonorre', true), ('chingad', true),
  ('culer', true), ('gilipoll', true), ('imbecil', true), ('idiota', true), ('estupid', true),
  ('mongolic', true), ('cojud', true), ('pelotud', true), ('malnacid', true), ('conchetu', true),
  ('conchatu', true), ('conchesu', true), ('porn', true), ('jodid', true), ('tarad', true),
  -- ampliación: más variantes de Latinoamérica y España
  ('putazo', false), ('puton', false), ('putona', false), ('putero', false), ('puteria', false), ('putisima', false),
  ('mariconazo', false), ('maricona', false), ('perra', false), ('perras', false), ('zorron', false),
  ('culo', false), ('culos', false), ('culiao', false), ('culiado', false), ('culiar', false),
  ('cojon', false), ('cojones', false), ('ojete', false), ('joto', false), ('jotos', false),
  ('mamada', false), ('mamadas', false), ('chingas', false), ('chingues', false), ('chingate', false),
  ('baboso', false), ('babosa', false), ('tetona', false), ('tetonas', false), ('xxx', false),
  ('pinga', false), ('pija', false), ('wey', false), ('guey', false), ('mmv', false), ('alv', false),
  ('vergaz', true), ('vergot', true), ('mamaverg', true), ('mamaguev', true), ('mamahuev', true),
  ('chupaverg', true), ('chupapij', true), ('chupaping', true), ('comeverg', true), ('careverg', true),
  ('caraverg', true), ('chuchetu', true), ('chuchatu', true), ('chuchasu', true), ('cagad', true),
  ('punet', true), ('triplehijueput', true), ('hijuemadr', true), ('hijaeput', true), ('desgraciad', true),
  ('malcriad', true), ('mequetref', true), ('gonorre', true), ('carech', true), ('caremonda', true),
  ('putamadr', true), ('putodefens', true), ('concha de tu', true), ('concha tu', true), ('chinga tu', true),
  ('tu puta', true), ('imbesil', true), ('inbecil', true), ('cavron', true), ('mrda', false), ('vete a la mierd', true), ('anda a la mierd', true),
  -- inglés
  ('fuck', true), ('shit', true), ('bitch', true), ('asshole', true), ('motherf', true), ('cunt', true),
  ('nigg', true), ('fagg', true), ('dick', false), ('dicks', false), ('whore', false), ('whores', false),
  ('slut', false), ('sluts', false), ('wtf', false), ('stfu', false), ('pussy', false), ('cock', false)
on conflict (word) do nothing;
