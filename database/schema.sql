-- Assignment 6. Run once in your own Supabase development project's SQL Editor.
-- Transactional: an error rolls back the whole schema creation.
begin;

create table public.category (
  id integer generated always as identity primary key,
  name text not null unique check (length(trim(name)) > 0),
  image text not null check (image like 'https://%'),
  created_at timestamptz not null default now()
);

create table public.products (
  id integer generated always as identity primary key,
  name text not null check (length(trim(name)) > 0),
  image text not null check (image like 'https://%'),
  quantity text not null check (length(trim(quantity)) > 0),
  price numeric(10, 2) not null check (price >= 0),
  category_id integer not null references public.category(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (category_id, name)
);

create index products_category_id_idx on public.products(category_id);
alter table public.category enable row level security;
alter table public.products enable row level security;

-- Start closed, regardless of the project's default grants. A8 adds SELECT only.
revoke all on table public.category, public.products from public, anon, authenticated;
revoke all on sequence public.category_id_seq, public.products_id_seq from public, anon, authenticated;
commit;
