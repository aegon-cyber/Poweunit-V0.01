-- F1 News Website schema and policies
-- Run this SQL in Supabase SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  content text not null,
  category text not null,
  cover_image_path text not null,
  is_hero boolean not null default false,
  published_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_news_updated_at on public.news;
create trigger set_news_updated_at
before update on public.news
for each row execute function public.set_updated_at();

alter table public.news enable row level security;

drop policy if exists "Public can read published news" on public.news;
create policy "Public can read published news"
on public.news
for select
to public
using (published_at <= now());

insert into storage.buckets (id, name, public)
values ('news-images', 'news-images', true)
on conflict (id) do update
set name = excluded.name,
    public = excluded.public;

drop policy if exists "Public can read news images" on storage.objects;
create policy "Public can read news images"
on storage.objects
for select
to public
using (bucket_id = 'news-images');

-- Optional seed data:
-- insert into public.news (slug, title, summary, content, category, cover_image_path, is_hero, published_at)
-- values (
--   'australia-gp-preview',
--   'Australia GP Preview',
--   'What to watch this race weekend.',
--   'Long-form story here...',
--   'Race Weekend',
--   '2026/australia-preview.jpg',
--   true,
--   now()
-- );
