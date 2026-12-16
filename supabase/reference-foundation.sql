-- Starter schema only. Apply to a new development Supabase project.
create table public.profiles (id uuid primary key references auth.users on delete cascade, display_name text not null, craft text, city text, created_at timestamptz not null default now());
create table public.communities (id uuid primary key default gen_random_uuid(), name text not null unique, description text, created_at timestamptz not null default now());
create table public.community_members (community_id uuid references public.communities on delete cascade, user_id uuid references auth.users on delete cascade, primary key(community_id,user_id));
create table public.community_messages (id uuid primary key default gen_random_uuid(), community_id uuid not null references public.communities on delete cascade, user_id uuid not null references auth.users on delete cascade, channel text not null, body text not null check(length(body) between 1 and 2000), created_at timestamptz not null default now());
create table public.projects (id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users on delete cascade, title text not null, description text not null, budget numeric not null check(budget>0), start_date date not null, end_date date not null check(end_date>=start_date));
alter table public.profiles enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;
alter table public.community_messages enable row level security;
alter table public.projects enable row level security;
create policy "own profile" on public.profiles for all to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy "read public spaces" on public.communities for select to authenticated using(true);
create policy "own membership" on public.community_members for all to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "member reads messages" on public.community_messages for select to authenticated using(exists(select 1 from public.community_members m where m.community_id=community_messages.community_id and m.user_id=auth.uid()));
create policy "member sends messages" on public.community_messages for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from public.community_members m where m.community_id=community_messages.community_id and m.user_id=auth.uid()));
create policy "owner projects" on public.projects for all to authenticated using(owner_id=auth.uid()) with check(owner_id=auth.uid());
create index community_messages_lookup on public.community_messages(community_id,channel,created_at);
-- Optional realtime publication in a development instance:
alter publication supabase_realtime add table public.community_messages;
