create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  plan text not null default 'free' check (plan in ('free', 'paid')),
  premium_enabled boolean not null default false,
  monthly_creations int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  type text not null check (type in ('app', 'site', 'saas', 'landing', 'admin')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.project_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null default 'pixgo',
  status text not null,
  amount numeric(10,2) not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_history enable row level security;
alter table public.payments enable row level security;

create policy if not exists "profile_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy if not exists "profile_update_own" on public.profiles
  for update using (auth.uid() = id);

create policy if not exists "project_select_own" on public.projects
  for select using (auth.uid() = user_id);

create policy if not exists "project_insert_own" on public.projects
  for insert with check (auth.uid() = user_id);

create policy if not exists "history_select_own" on public.project_history
  for select using (auth.uid() = user_id);

create policy if not exists "history_insert_own" on public.project_history
  for insert with check (auth.uid() = user_id);

create policy if not exists "payments_select_own" on public.payments
  for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
