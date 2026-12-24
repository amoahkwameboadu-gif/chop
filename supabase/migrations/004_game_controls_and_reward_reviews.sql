-- CHOP Games controls and administrator-reviewed reward claims.
create table if not exists public.game_settings (
  id integer primary key default 1 check (id = 1),
  games_enabled boolean not null default true,
  catcher_enabled boolean not null default true,
  frenzy_enabled boolean not null default true,
  difficulty_level text not null default 'hard' check (difficulty_level in ('hard','very_hard','expert')),
  reward_requests_enabled boolean not null default true,
  max_reward_ghs numeric(6,2) not null default 5.00 check (max_reward_ghs >= 0 and max_reward_ghs <= 5),
  daily_reward_limit integer not null default 10 check (daily_reward_limit between 0 and 100),
  require_admin_approval boolean not null default true,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
insert into public.game_settings (id) values (1) on conflict (id) do nothing;

create table if not exists public.game_reward_requests (
  id uuid primary key default gen_random_uuid(),
  game_name text not null check (game_name in ('CHOP Catcher','CHOP Frenzy')),
  player_name text not null check (char_length(player_name) between 2 and 80),
  phone text not null check (char_length(phone) between 7 and 25),
  claimed_score integer not null check (claimed_score >= 0),
  requested_reward_ghs numeric(6,2) not null check (requested_reward_ghs > 0 and requested_reward_ghs <= 5),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.game_settings enable row level security;
alter table public.game_reward_requests enable row level security;

drop policy if exists "Public can read game settings" on public.game_settings;
create policy "Public can read game settings" on public.game_settings for select to anon, authenticated using (true);
drop policy if exists "Admins manage game settings" on public.game_settings;
create policy "Admins manage game settings" on public.game_settings for all to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "Players can submit reward requests" on public.game_reward_requests;
create policy "Players can submit reward requests" on public.game_reward_requests for insert to anon, authenticated
with check (status = 'pending' and reviewed_by is null and reviewed_at is null and requested_reward_ghs <= 5);
drop policy if exists "Admins review reward requests" on public.game_reward_requests;
create policy "Admins review reward requests" on public.game_reward_requests for select to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
drop policy if exists "Admins update reward requests" on public.game_reward_requests;
create policy "Admins update reward requests" on public.game_reward_requests for update to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
