-- QC News Now - Supabase Schema & Initial Seed
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/yuynwzntqeecatyddwhr/sql/new)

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

-- Grant table access for Data API roles
grant select on table public.posts to anon, authenticated;
grant insert, update, delete on table public.posts to authenticated;
grant all on table public.posts to service_role;

-- Public read access policy
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'posts'
      and policyname = 'Allow public read access on posts'
  ) then
    create policy "Allow public read access on posts"
      on public.posts
      for select
      to anon, authenticated
      using (true);
  end if;
end $$;

-- Drop older permissive anon write policy if present
drop policy if exists "Allow server actions write access on posts" on public.posts;

-- Authenticated staff write policies (authorized via Supabase Auth app_metadata.role)
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'posts'
      and policyname = 'Allow staff insert on posts'
  ) then
    create policy "Allow staff insert on posts"
      on public.posts
      for insert
      to authenticated
      with check (
        ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
      );
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'posts'
      and policyname = 'Allow staff update on posts'
  ) then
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
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'posts'
      and policyname = 'Allow staff delete on posts'
  ) then
    create policy "Allow staff delete on posts"
      on public.posts
      for delete
      to authenticated
      using (
        ((select auth.jwt()) -> 'app_metadata' ->> 'role') in ('admin', 'editor')
      );
  end if;
end $$;

-- Seed existing initial articles (idempotent via ON CONFLICT DO NOTHING)
insert into public.posts (
  id,
  slug,
  type,
  title,
  summary,
  category,
  barangay,
  embed_html,
  created_at
) values
(
  'post-1795880616985',
  'saan-napunta-ang-16-bilyon-ng-qc-district-5-6983',
  'embed',
  'Saan napunta ang ₱16 BILYON ng QC District 5',
  E'Saan napunta ang ₱16 BILYON ng QC District 5? 📊🤔\nBase sa tala ng DPWH at BetterGov mula 2016:\n❌ Bilyong pondo para sa mga covered court at multi-purpose buildings (na ang iba ay hindi pa rin tapos).\n❌ 15 taon nang hawak ng magkapatid na Alfred at PM Vargas ang kapangyarihan sa distrito.\n❌ Pero pagdating ng tag-ulan? Baha pa rin ang sumasalubong sa mga taga-Novaliches.\nAng pera ng taumbayan ay dapat napupunta sa proyektong direktang lumulutas sa paghihirap ng mga residente—hindi sa mga proyektong pang-papogi pero walang silbi kapag tumaas na ang tubig.\nTaga-District 5 ka ba? Ramdam mo ba ang ₱16B na pondo o ang baha sa lugar niyo? Comment sa baba. 👇\n#QuezonCity #District5 #Novaliches #BantayBudget #BetterGovPH #AlamNatinYan',
  'Community',
  'Novaliches Proper',
  '<iframe src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1316874140623168%2F&show_text=false&width=267&t=0" width="267" height="476" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>',
  '2026-11-28T15:43:36.985Z'
),
(
  'post-1795880036420',
  'kalingap-6418',
  'embed',
  'kaLINgap',
  E'Tuloy-tuloy lang sa pagtulong. Sama-sama tayong maniwala at tumulong sa ating mga kababayan, maging kaLINgap na!\n#AteRoseLin\n#kaLINgap\n#kaLINgapAko\n#LINgkodParaSaBayan',
  'District 5',
  'Novaliches Proper',
  '<iframe src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1161606103031931%2F&show_text=false&width=267&t=0" width="267" height="476" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe>',
  '2026-11-28T15:33:56.420Z'
)
on conflict (id) do nothing;
