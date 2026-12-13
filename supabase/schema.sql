-- ============================================================
-- Cabaña El Hualle · Esquema Supabase
-- Ejecutar completo en: Supabase Dashboard → SQL Editor
-- Es idempotente: se puede volver a correr sin romper nada.
-- ============================================================

-- ---------- Tablas previas con otra estructura ----------
-- Si ya existen site_content / pricing_promos / reviews con columnas distintas,
-- se renombran a *_legacy (NO se borra nada) para crear las nuevas limpias.
do $$
declare
  spec record;
  missing int;
begin
  for spec in
    select * from (values
      ('site_content',   array['key','value']),
      ('pricing_promos', array['title','description','highlight','valid_until','active','sort_order']),
      ('reviews',        array['name','rating','comment','stay_date','approved']),
      ('media',          array['section','path','url','caption','alt','sort_order'])
    ) as t(tbl, cols)
  loop
    if to_regclass('public.' || spec.tbl) is not null then
      select count(*) into missing
      from unnest(spec.cols) c
      where not exists (
        select 1 from information_schema.columns
        where table_schema = 'public' and table_name = spec.tbl and column_name = c
      );
      if missing > 0 then
        execute format('alter table public.%I rename to %I', spec.tbl, spec.tbl || '_legacy_' || to_char(now(), 'YYYYMMDD_HH24MI'));
        raise notice 'Tabla % renombrada (estructura distinta)', spec.tbl;
      end if;
    end if;
  end loop;
end $$;

-- ---------- Administradores ----------
-- Solo los usuarios listados aquí pueden editar el sitio.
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
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "admins_self_read" on public.admins;
create policy "admins_self_read" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ---------- Textos y contacto (clave / valor) ----------
create table if not exists public.site_content (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;

drop policy if exists "content_public_read" on public.site_content;
create policy "content_public_read" on public.site_content
  for select using (true);
drop policy if exists "content_admin_write" on public.site_content;
create policy "content_admin_write" on public.site_content
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Promociones ----------
create table if not exists public.pricing_promos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  highlight text not null default '',          -- ej: "15% dcto." o "3x2"
  valid_until date,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.pricing_promos enable row level security;

drop policy if exists "promos_public_read" on public.pricing_promos;
create policy "promos_public_read" on public.pricing_promos
  for select using (active = true or public.is_admin());
drop policy if exists "promos_admin_write" on public.pricing_promos;
create policy "promos_admin_write" on public.pricing_promos
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ---------- Reseñas ----------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 60),
  rating int not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 10 and 1200),
  stay_date text check (stay_date is null or char_length(stay_date) <= 40),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;

drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read" on public.reviews
  for select using (approved = true or public.is_admin());
-- Cualquier visitante puede enviar una reseña, pero siempre queda pendiente
drop policy if exists "reviews_public_insert" on public.reviews;
create policy "reviews_public_insert" on public.reviews
  for insert to anon, authenticated with check (approved = false);
drop policy if exists "reviews_admin_update" on public.reviews;
create policy "reviews_admin_update" on public.reviews
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "reviews_admin_delete" on public.reviews;
create policy "reviews_admin_delete" on public.reviews
  for delete to authenticated using (public.is_admin());

-- ---------- Fotos ----------
create table if not exists public.media (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('hero','espacios','coilaco','liucura','entorno','anfitrion')),
  path text not null,
  url text not null,
  caption text not null default '',
  alt text not null default '',
  sort_order int not null default 0,
  original_size int,
  compressed_size int,
  created_at timestamptz not null default now()
);
alter table public.media enable row level security;

drop policy if exists "media_public_read" on public.media;
create policy "media_public_read" on public.media
  for select using (true);
drop policy if exists "media_admin_write" on public.media;
create policy "media_admin_write" on public.media
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Dimensiones para que la galería respete la orientación de cada foto
alter table public.media add column if not exists width int;
alter table public.media add column if not exists height int;

-- Sección "afuera" (quincho, juegos, la cabaña de noche), separada del recorrido interior
alter table public.media drop constraint if exists media_section_check;
alter table public.media add constraint media_section_check
  check (section in ('hero','espacios','afuera','coilaco','liucura','entorno','anfitrion'));

create index if not exists media_section_order_idx on public.media (section, sort_order);
create index if not exists reviews_approved_idx on public.reviews (approved, created_at desc);

-- ---------- Storage: bucket público cabana-media ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cabana-media', 'cabana-media', true, 2097152, array['image/webp','image/jpeg','image/png'])
on conflict (id) do update set public = true;

drop policy if exists "cabana_media_admin_insert" on storage.objects;
create policy "cabana_media_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'cabana-media' and public.is_admin());
drop policy if exists "cabana_media_admin_update" on storage.objects;
create policy "cabana_media_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'cabana-media' and public.is_admin());
drop policy if exists "cabana_media_admin_delete" on storage.objects;
create policy "cabana_media_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'cabana-media' and public.is_admin());

-- ---------- Permisos de la Data API ----------
-- (RLS sigue decidiendo qué filas se ven o modifican)
grant usage on schema public to anon, authenticated;
grant select on public.site_content, public.pricing_promos, public.media, public.reviews to anon, authenticated;
grant insert on public.reviews to anon, authenticated;
grant insert, update, delete on public.site_content, public.pricing_promos, public.media to authenticated;
grant update, delete on public.reviews to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- ============================================================
-- Después de crear tu usuario en Authentication → Users,
-- conviértelo en administrador reemplazando el correo:
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'tu-correo@ejemplo.cl';
--
-- Recomendado: Authentication → Providers → Email → desactivar "Allow new users to sign up"
-- ============================================================
