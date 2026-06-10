-- SourceKita MVP Supabase Schema
-- Copy and run this file in the Supabase SQL Editor.

create extension if not exists "pgcrypto";

create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create or replace function public.is_sourcekita_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.admin_profiles
    where admin_profiles.id = auth.uid()
      and admin_profiles.role = 'admin'
  );
end;
$$ language plpgsql security definer set search_path = public;

-- Tables
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text default 'admin',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  category text not null,
  short_description text not null,
  description text,
  features text[] default '{}',
  price integer not null default 0,
  image_url text,
  preview_url text,
  tech_stack text[] default '{}',
  license_type text default 'personal',
  download_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products add column if not exists image_url text;
alter table public.products add column if not exists preview_url text;

create table if not exists public.bundles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  short_description text not null,
  description text,
  product_ids uuid[] default '{}',
  original_price integer not null default 0,
  bundle_price integer not null default 0,
  discount_label text,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null,
  customer_whatsapp text not null,
  customer_email text,
  items jsonb not null default '[]'::jsonb,
  total_price integer not null default 0,
  payment_method text default 'whatsapp_manual',
  status text default 'pending',
  note text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  constraint orders_status_check check (status in ('pending', 'waiting_payment', 'paid', 'cancelled', 'delivered'))
);

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  bundle_id uuid references public.bundles(id) on delete set null,
  title text not null,
  description text,
  license_scope text,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.roadmap_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  status text default 'planned',
  sort_order integer default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  constraint roadmap_items_status_check check (status in ('planned', 'in_progress', 'done'))
);

-- updated_at triggers
-- Drop first so this file is safe to rerun during MVP iteration.
drop trigger if exists update_admin_profiles_updated_at on public.admin_profiles;
drop trigger if exists update_products_updated_at on public.products;
drop trigger if exists update_bundles_updated_at on public.bundles;
drop trigger if exists update_orders_updated_at on public.orders;
drop trigger if exists update_licenses_updated_at on public.licenses;
drop trigger if exists update_faqs_updated_at on public.faqs;
drop trigger if exists update_roadmap_items_updated_at on public.roadmap_items;

create trigger update_admin_profiles_updated_at before update on public.admin_profiles for each row execute function public.update_updated_at_column();
create trigger update_products_updated_at before update on public.products for each row execute function public.update_updated_at_column();
create trigger update_bundles_updated_at before update on public.bundles for each row execute function public.update_updated_at_column();
create trigger update_orders_updated_at before update on public.orders for each row execute function public.update_updated_at_column();
create trigger update_licenses_updated_at before update on public.licenses for each row execute function public.update_updated_at_column();
create trigger update_faqs_updated_at before update on public.faqs for each row execute function public.update_updated_at_column();
create trigger update_roadmap_items_updated_at before update on public.roadmap_items for each row execute function public.update_updated_at_column();

-- Indexes
create index if not exists products_slug_idx on public.products(slug);
create index if not exists products_category_idx on public.products(category);
create index if not exists products_is_active_idx on public.products(is_active);
create index if not exists bundles_slug_idx on public.bundles(slug);
create index if not exists bundles_is_active_idx on public.bundles(is_active);
create index if not exists orders_order_code_idx on public.orders(order_code);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_created_at_idx on public.orders(created_at desc);

-- Row Level Security
alter table public.admin_profiles enable row level security;
alter table public.products enable row level security;
alter table public.bundles enable row level security;
alter table public.orders enable row level security;
alter table public.licenses enable row level security;
alter table public.faqs enable row level security;
alter table public.roadmap_items enable row level security;

-- Policies
-- Drop first so this file is safe to rerun during MVP iteration.
drop policy if exists "Admins can read own profile" on public.admin_profiles;
drop policy if exists "Admins can manage admin profiles" on public.admin_profiles;
drop policy if exists "Public can read active products" on public.products;
drop policy if exists "Admins can manage products" on public.products;
drop policy if exists "Public can read active bundles" on public.bundles;
drop policy if exists "Admins can manage bundles" on public.bundles;
drop policy if exists "Public can create orders" on public.orders;
drop policy if exists "Admins can manage orders" on public.orders;
drop policy if exists "Public can read active licenses" on public.licenses;
drop policy if exists "Admins can manage licenses" on public.licenses;
drop policy if exists "Public can read active faqs" on public.faqs;
drop policy if exists "Admins can manage faqs" on public.faqs;
drop policy if exists "Public can read active roadmap items" on public.roadmap_items;
drop policy if exists "Admins can manage roadmap items" on public.roadmap_items;

create policy "Admins can read own profile" on public.admin_profiles for select to authenticated using (id = auth.uid());
create policy "Admins can manage admin profiles" on public.admin_profiles for all to authenticated using (public.is_sourcekita_admin()) with check (public.is_sourcekita_admin());

create policy "Public can read active products" on public.products for select to anon, authenticated using (is_active = true);
create policy "Admins can manage products" on public.products for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

create policy "Public can read active bundles" on public.bundles for select to anon, authenticated using (is_active = true);
create policy "Admins can manage bundles" on public.bundles for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

create policy "Public can create orders" on public.orders for insert to anon, authenticated with check (true);
create policy "Admins can manage orders" on public.orders for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

create policy "Public can read active licenses" on public.licenses for select to anon, authenticated using (is_active = true);
create policy "Admins can manage licenses" on public.licenses for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

create policy "Public can read active faqs" on public.faqs for select to anon, authenticated using (is_active = true);
create policy "Admins can manage faqs" on public.faqs for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

create policy "Public can read active roadmap items" on public.roadmap_items for select to anon, authenticated using (is_active = true);
create policy "Admins can manage roadmap items" on public.roadmap_items for all to authenticated using (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin')) with check (exists (select 1 from public.admin_profiles where admin_profiles.id = auth.uid() and admin_profiles.role = 'admin'));

-- Seed data
insert into public.products (title, slug, category, short_description, description, features, price, preview_url, tech_stack, license_type, is_active) values
('Source Code POS Warung Madura', 'source-code-pos-warung-madura', 'POS', 'Aplikasi kasir sederhana untuk warung dan UMKM.', 'Source code POS untuk pencatatan penjualan, katalog produk digital, dan laporan transaksi.', array['Kasir cepat', 'Laporan transaksi', 'Desain responsif'], 199000, 'https://warungmadura-pos.web.id', array['React', 'TypeScript', 'Tailwind'], 'personal', true),
('Source Code GrosirOrder', 'source-code-grosirorder', 'E-Commerce', 'Sistem order grosir dengan alur checkout praktis.', 'Template sistem grosir untuk katalog produk, order WhatsApp, dan manajemen transaksi manual.', array['Katalog grosir', 'Checkout WhatsApp', 'Riwayat order'], 299000, 'https://example.com/warung-jablay', array['React', 'Vite', 'Supabase-ready'], 'personal', true),
('Source Code Website Klinik', 'source-code-website-klinik', 'Website', 'Website klinik modern untuk profil layanan dan booking.', 'Source code website klinik dengan section layanan, dokter, testimoni, dan CTA booking.', array['Landing page klinik', 'CTA booking', 'FAQ layanan'], 279000, 'https://example.com/website-klinik', array['React', 'TypeScript', 'Tailwind'], 'personal', true)
on conflict (slug) do nothing;

update public.products set preview_url = 'https://warungmadura-pos.web.id' where slug = 'source-code-pos-warung-madura' and preview_url is null;
update public.products set preview_url = 'https://example.com/warung-jablay' where slug = 'source-code-grosirorder' and preview_url is null;
update public.products set preview_url = 'https://example.com/website-klinik' where slug = 'source-code-website-klinik' and preview_url is null;

insert into public.bundles (title, slug, short_description, description, product_ids, original_price, bundle_price, discount_label, is_active) values
('Bundle UMKM Go-Digital', 'bundle-umkm-go-digital', 'Paket source code untuk digitalisasi bisnis kecil.', 'Bundle berisi template POS, katalog order, dan landing page untuk kebutuhan UMKM.', '{}', 498000, 349000, 'Hemat 30%', true),
('SaaS Fullstart Edition', 'saas-fullstart-edition', 'Paket starter untuk membangun produk SaaS lebih cepat.', 'Bundle template dashboard, checkout, dan konten pendukung untuk MVP SaaS.', '{}', 578000, 399000, 'Best Value', true)
on conflict (slug) do nothing;

insert into public.faqs (question, answer, sort_order, is_active) values
('Apakah source code bisa diedit?', 'Bisa. Semua produk SourceKita dirancang agar dapat dikustomisasi sesuai kebutuhan project.', 1, true),
('Bagaimana proses pengiriman file?', 'Setelah pembayaran dikonfirmasi, file atau akses download akan dikirim secara manual oleh owner SourceKita.', 2, true),
('Apakah ada lisensi penggunaan?', 'Ada. Detail lisensi mengikuti jenis produk atau bundle yang dibeli.', 3, true);

insert into public.roadmap_items (title, description, status, sort_order, is_active) values
('Integrasi Supabase Backend', 'Menyiapkan database, auth admin, dan order management untuk MVP SourceKita.', 'in_progress', 1, true),
('Dashboard Admin Production', 'Membangun dashboard owner untuk mengelola produk, bundle, FAQ, lisensi, dan roadmap.', 'planned', 2, true),
('Delivery Digital Otomatis', 'Menyiapkan alur pengiriman link download setelah pembayaran terverifikasi.', 'planned', 3, true);
