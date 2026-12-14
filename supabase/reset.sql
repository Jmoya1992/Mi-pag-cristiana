-- Refugio de Vida: BORRA todas las tablas de la red social (publicaciones, perfiles, reportes).
-- Usar solo para empezar de cero cuando todavía no hay datos reales.
-- Las cuentas de usuario y las fotos ya subidas no se borran.
drop trigger if exists on_auth_user_created on auth.users;
drop view if exists public.feed cascade;
drop table if exists public.reports, public.posts, public.profiles cascade;
drop function if exists public.handle_new_user() cascade;
drop function if exists public.hide_reported_post() cascade;
drop policy if exists "Cada usuario sube su foto" on storage.objects;
drop policy if exists "Cada usuario borra su foto" on storage.objects;
