-- Elite Furniture — Supabase schema
-- Run this in Supabase SQL Editor.

-- Enable extensions
create extension if not exists pgcrypto;

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text unique,
  role text not null default 'customer',
  created_at timestamptz not null default now()
);

-- Auto-create profile row on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, role)
  values (new.id, new.email, 'customer')
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Products
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_slug text not null check (category_slug in ('living','dining','bedrooms')),
  slug text not null,
  title text not null,
  subtitle text,
  description text,
  price_cents integer not null check (price_cents >= 0),
  compare_at_cents integer,
  currency text not null default 'USD',
  width_in numeric,
  depth_in numeric,
  height_in numeric,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index if not exists products_slug_unique on public.products (slug);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null,
  alt text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  sku text,
  color text,
  configuration text,
  price_cents integer,
  inventory integer,
  created_at timestamptz not null default now()
);

-- Promotions
create table if not exists public.promotions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  visibility text not null default 'public' check (visibility in ('public','members')),
  percent_off integer check (percent_off between 1 and 90),
  applies_to text not null default 'category' check (applies_to in ('all','category','product')),
  category_slug text check (category_slug in ('living','dining','bedrooms')),
  product_id uuid references public.products(id) on delete cascade,
  starts_at timestamptz,
  ends_at timestamptz,
  is_weekly boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create unique index if not exists promotions_slug_unique on public.promotions (slug);

-- Locations (optional for later)
create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address1 text not null,
  address2 text,
  city text not null,
  state text not null,
  zip text not null,
  phone text,
  hours_json jsonb,
  map_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Policies (optional for later)
create table if not exists public.policies (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  content_md text not null,
  updated_at timestamptz not null default now()
);

-- Customer inquiries (contact form)
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  phone text,
  message text not null,
  product_id uuid references public.products(id) on delete set null,
  source text,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create unique index if not exists policies_slug_unique on public.policies (slug);

-- =========================
-- Row Level Security (RLS)
-- =========================
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.variants enable row level security;
alter table public.promotions enable row level security;
alter table public.locations enable row level security;
alter table public.policies enable row level security;
alter table public.inquiries enable row level security;

-- Helper: is admin?
create or replace function public.is_admin(uid uuid)
returns boolean as $$
  select exists (select 1 from public.profiles p where p.id = uid and p.role = 'admin');
$$ language sql stable;

-- PROFILES
create policy "Users can read own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid());

create policy "Admins can read all profiles"
on public.profiles
for select
to authenticated
using (public.is_admin(auth.uid()));

create policy "Admins can update profiles"
on public.profiles
for update
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- PRODUCTS
create policy "Public can read active products"
on public.products
for select
to anon, authenticated
using (is_active = true);

create policy "Admins can manage products"
on public.products
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- IMAGES
create policy "Public can read product images"
on public.product_images
for select
to anon, authenticated
using (true);

create policy "Admins can manage product images"
on public.product_images
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- VARIANTS
create policy "Public can read variants"
on public.variants
for select
to anon, authenticated
using (true);

create policy "Admins can manage variants"
on public.variants
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- PROMOTIONS
create policy "Public can read active promotions"
on public.promotions
for select
to anon, authenticated
using (is_active = true);

create policy "Admins can manage promotions"
on public.promotions
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- LOCATIONS (optional)
create policy "Public can read active locations"
on public.locations
for select
to anon, authenticated
using (is_active = true);

create policy "Admins can manage locations"
on public.locations
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- POLICIES (optional)
create policy "Public can read policies"
on public.policies
for select
to anon, authenticated
using (true);

create policy "Admins can manage policies"
on public.policies
for all
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- INQUIRIES
create policy "Public can create inquiries"
on public.inquiries
for insert
to anon, authenticated
with check (true);

create policy "Admins can read inquiries"
on public.inquiries
for select
to authenticated
using (public.is_admin(auth.uid()));

create policy "Admins can update inquiries"
on public.inquiries
for update
to authenticated
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

-- =========================
-- Storage policies (manual steps recommended)
-- =========================
-- In Supabase Storage:
-- 1) Create bucket: products
-- 2) Make it public OR add policies so anon can read and admins can upload.
--
-- If you prefer SQL policies for Storage objects:
-- (NOTE: storage policies vary by Supabase setup; adjust as needed.)
--
-- Example:
-- create policy "Public read products"
-- on storage.objects for select
-- to anon
-- using (bucket_id = 'products');
--
-- create policy "Admins upload products"
-- on storage.objects for insert
-- to authenticated
-- with check (bucket_id = 'products' and public.is_admin(auth.uid()));
