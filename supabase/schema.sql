-- ============================================================================
-- CIPTA DIGITAL — SKEMA SUPABASE
-- Jalankan fail ini dalam Supabase → SQL Editor, kemudian jalankan seed.sql.
-- Selamat dijalankan semula (idempotent).
-- ============================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- PENTADBIR
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------- PRODUK
create table if not exists public.products (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  kind text not null default 'game' check (kind in ('game', 'bonus')),
  name text not null,
  subtitle text not null default '',
  price numeric(10, 2) not null default 0 check (price >= 0),
  levels integer not null default 30 check (levels >= 0),
  description text not null default '',
  features text[] not null default '{}',
  image_url text not null default '',
  art text not null default 'generic',
  theme text not null default 'purple',
  button_text text not null default '',
  demo_url text not null default '',
  demo_enabled boolean not null default true,
  active boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- Pautan game penuh disimpan berasingan supaya TIDAK boleh dibaca oleh orang awam.
create table if not exists public.product_links (
  product_id text primary key references public.products (id) on delete cascade,
  game_url text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- TETAPAN
-- Kunci: combo, contact, pages (semua boleh dibaca awam — jangan simpan rahsia di sini)
create table if not exists public.settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- FAQ
create table if not exists public.faqs (
  id text primary key default gen_random_uuid()::text,
  question text not null,
  answer text not null,
  needs_review boolean not null default false,
  active boolean not null default true,
  sort_order integer not null default 0
);

-- ---------------------------------------------------------------- TESTIMONI
create table if not exists public.testimonials (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  role text not null default '',
  rating integer not null default 5 check (rating between 1 and 5),
  review text not null,
  image_url text not null default '',
  consent boolean not null default false,
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- PESANAN
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  ref text not null unique,
  access_token text not null,
  customer_name text not null,
  email text not null,
  phone text not null,
  items jsonb not null,
  includes_combo boolean not null default false,
  total numeric(10, 2) not null check (total > 0),
  status text not null default 'PENDING' check (status in ('PENDING', 'PAID', 'FAILED', 'CANCELLED')),
  gateway text not null default 'whatsapp',   -- bayaran melalui WhatsApp, disahkan manual oleh admin
  payment_note text,                          -- catatan admin semasa mengesahkan bayaran
  paid_at timestamptz,
  delivery_status text not null default 'NOT_SENT'
    check (delivery_status in ('NOT_SENT', 'SENT', 'FAILED', 'EMAIL_NOT_CONFIGURED')),
  delivered_at timestamptz,
  delivery_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists orders_email_idx on public.orders (email);
create index if not exists orders_created_idx on public.orders (created_at desc);
-- Naik taraf daripada versi lama (jika jadual sudah wujud)
alter table public.orders add column if not exists payment_note text;
alter table public.orders alter column gateway set default 'whatsapp';

-- ---------------------------------------------------------------- RLS
alter table public.admins enable row level security;
alter table public.products enable row level security;
alter table public.product_links enable row level security;
alter table public.settings enable row level security;
alter table public.faqs enable row level security;
alter table public.testimonials enable row level security;
alter table public.orders enable row level security;

drop policy if exists "admins read self" on public.admins;
create policy "admins read self" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "products public read" on public.products;
create policy "products public read" on public.products for select using (true);
drop policy if exists "products admin write" on public.products;
create policy "products admin write" on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "links admin only" on public.product_links;
create policy "links admin only" on public.product_links for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "settings public read" on public.settings;
create policy "settings public read" on public.settings for select using (true);
drop policy if exists "settings admin write" on public.settings;
create policy "settings admin write" on public.settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "faqs public read" on public.faqs;
create policy "faqs public read" on public.faqs for select using (active or public.is_admin());
drop policy if exists "faqs admin write" on public.faqs;
create policy "faqs admin write" on public.faqs for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "testimonials public read" on public.testimonials;
create policy "testimonials public read" on public.testimonials for select
  using ((active and consent) or public.is_admin());
drop policy if exists "testimonials admin write" on public.testimonials;
create policy "testimonials admin write" on public.testimonials for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Pesanan: hanya admin boleh membaca. Penciptaan & kemas kini status dibuat oleh
-- server (/api) menggunakan service role key yang memintas RLS.
drop policy if exists "orders admin read" on public.orders;
create policy "orders admin read" on public.orders for select to authenticated using (public.is_admin());

-- ---------------------------------------------------------------- STORAN GAMBAR
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media admin insert" on storage.objects;
create policy "media admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin update" on storage.objects;
create policy "media admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin());
drop policy if exists "media admin delete" on storage.objects;
create policy "media admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());

-- ============================================================================
-- JADIKAN PENGGUNA SEBAGAI ADMIN (jalankan selepas mencipta pengguna di
-- Authentication → Users). Gantikan e-mel di bawah:
--
--   insert into public.admins (user_id)
--   select id from auth.users where email = 'admin@domain-anda.my';
-- ============================================================================
