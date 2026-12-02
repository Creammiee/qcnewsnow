-- QC News Now - Clean Supabase Database Schema
-- Upload or run in Supabase SQL Editor: https://supabase.com/dashboard/project/yuynwzntqeecatyddwhr/sql/new

create table if not exists public.posts (
  id text primary key,
  slug text not null unique,
  type text not null default 'article' check (type in ('article', 'link', 'embed', 'quick')),
  title text not null,
  summary text,
  content text,
  category text not null default 'District 5',
  barangay text,
  cover_image text,
  source_url text,
  source_name text,
  embed_html text,
  created_at timestamptz not null default now()
);

-- Indexes for feed ordering and category filtering
create index if not exists posts_created_at_idx on public.posts (created_at desc);
create index if not exists posts_category_idx on public.posts (category);

-- Enable Row Level Security (RLS)
alter table public.posts enable row level security;

-- Grant schema & table access for Data API roles
grant usage on schema public to anon, authenticated, service_role;
grant select on table public.posts to anon, authenticated;
grant insert, update, delete on table public.posts to authenticated;
grant all on table public.posts to service_role;

-- Public read access policy
drop policy if exists "Allow public read access on posts" on public.posts;
create policy "Allow public read access on posts"
  on public.posts
  for select
  to anon, authenticated
  using (true);

-- Authenticated staff write policies (authorized via Supabase Auth app_metadata.role)
drop policy if exists "Allow server actions write access on posts" on public.posts;

drop policy if exists "Allow staff insert on posts" on public.posts;
create policy "Allow staff insert on posts"
  on public.posts
  for insert
  to authenticated
  with check (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
  );

drop policy if exists "Allow staff update on posts" on public.posts;
create policy "Allow staff update on posts"
  on public.posts
  for update
  to authenticated
  using (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
  )
  with check (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
  );

drop policy if exists "Allow staff delete on posts" on public.posts;
create policy "Allow staff delete on posts"
  on public.posts
  for delete
  to authenticated
  using (
    ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
  );

-- Reload PostgREST schema cache immediately
notify pgrst, 'reload schema';
