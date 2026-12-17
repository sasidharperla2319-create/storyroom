-- STORY ROOM: India-Only Local Connect Normalized Schema (Phase 2+ PostgreSQL / Supabase)
create table if not exists public.states (
  id text primary key,
  name text not null unique,
  kind text not null check (kind in ('State', 'Union Territory'))
);

create table if not exists public.districts (
  id text primary key,
  state_id text not null references public.states(id) on delete cascade,
  name text not null,
  unique (state_id, name)
);

create table if not exists public.cities (
  id text primary key,
  state_id text not null references public.states(id) on delete cascade,
  district_id text references public.districts(id) on delete set null,
  name text not null,
  tier text not null default 'Tier 2',
  aliases text[] not null default '{}',
  is_validated boolean not null default true,
  unique (state_id, district_id, name)
);

create table if not exists public.localities (
  id text primary key,
  city_id text not null references public.cities(id) on delete cascade,
  name text not null,
  unique (city_id, name)
);

create table if not exists public.user_locations (
  user_id uuid primary key references auth.users(id) on delete cascade,
  city_id text not null references public.cities(id),
  locality_id text references public.localities(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.location_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  discoverable boolean not null default true,
  visibility_level text not null default 'city' check (visibility_level in ('city', 'locality', 'hidden')),
  updated_at timestamptz not null default now()
);

create table if not exists public.saved_locations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  city_id text not null references public.cities(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, city_id)
);

create table if not exists public.location_requests (
  id uuid primary key default gen_random_uuid(),
  requested_by uuid not null references auth.users(id) on delete cascade,
  state_id text not null references public.states(id),
  district_name text,
  city_name text not null,
  locality_name text,
  status text not null default 'Pending validation' check (status in ('Pending validation', 'Approved', 'Rejected')),
  created_at timestamptz not null default now()
);

create index if not exists idx_cities_state on public.cities(state_id);
create index if not exists idx_cities_name on public.cities(name);
create index if not exists idx_localities_city on public.localities(city_id);

alter table public.user_locations enable row level security;
alter table public.location_preferences enable row level security;
alter table public.saved_locations enable row level security;
alter table public.location_requests enable row level security;

create policy "own user_locations" on public.user_locations for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own location_preferences" on public.location_preferences for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own saved_locations" on public.saved_locations for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own location_requests" on public.location_requests for all to authenticated using (requested_by = auth.uid()) with check (requested_by = auth.uid());
