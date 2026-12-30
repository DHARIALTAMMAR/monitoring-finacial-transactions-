-- One row for each account. Email and password stay in auth.users.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (btrim(name) <> '' and length(name) <= 80),
  department text not null check (department in ('finance', 'maintenance', 'it', 'hr', 'stores', 'services', 'training')),
  birth_date date not null check (birth_date >= '1900-01-01'),
  phone text not null check (phone ~ '^\+?[0-9]{8,15}$'),
  created_at timestamptz not null default now()
);

-- People see and add only their own profile. Nobody can edit one yet.
alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select, insert on public.profiles to authenticated;
create policy "own read" on public.profiles for select to authenticated using (id = (select auth.uid()));
create policy "own add" on public.profiles for insert to authenticated with check (id = (select auth.uid()));

-- Deletes the caller's own account, and the profile with it. Claims and courses stay.
create function public.delete_account() returns void
language sql security definer set search_path = ''
as $$ delete from auth.users where id = (select auth.uid()); $$;
revoke execute on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;
