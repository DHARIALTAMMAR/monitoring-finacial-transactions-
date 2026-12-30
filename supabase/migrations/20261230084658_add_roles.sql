-- Every new account waits as 'pending' and sees nothing until the head of department lets it in.
-- The first head is set by hand: update public.profiles set role = 'head' where id = '...';
alter table public.profiles add column role text not null default 'pending' check (role in ('pending', 'employee', 'head'));

-- People still add their own profile, but cannot choose its role.
revoke insert on public.profiles from authenticated;
grant insert (id, name, department, birth_date, phone) on public.profiles to authenticated;

-- Outside the API, for use inside the rules below.
create schema private;
grant usage on schema private to authenticated;
create function private.my_role() returns text
language sql stable security definer set search_path = ''
as $$ select role from public.profiles where id = (select auth.uid()) $$;
create function private.is_staff() returns boolean
language sql stable set search_path = ''
as $$ select coalesce(private.my_role() in ('employee', 'head'), false) $$;
create function private.is_head() returns boolean
language sql stable set search_path = ''
as $$ select coalesce(private.my_role() = 'head', false) $$;
revoke execute on all functions in schema private from public;
grant execute on all functions in schema private to authenticated;

-- Signing in is no longer enough: every rule now asks for a role.
alter policy "staff" on public.providers using ((select private.is_staff())) with check ((select private.is_staff()));
alter policy "staff" on public.courses using ((select private.is_staff())) with check ((select private.is_staff()));
alter policy "staff" on public.claims using ((select private.is_staff())) with check ((select private.is_staff()));
alter policy "staff read" on public.claim_documents using ((select private.is_staff()));
alter policy "staff add" on public.claim_documents with check ((select private.is_staff()));
alter policy "staff remove" on public.claim_documents using ((select private.is_staff()));
alter policy "staff read" on public.claim_history using ((select private.is_staff()));
alter policy "staff read claim files" on storage.objects using (bucket_id = 'claim-documents' and (select private.is_staff()));
alter policy "staff add claim files" on storage.objects with check (bucket_id = 'claim-documents' and (select private.is_staff()));
-- A file goes only after its document was removed from the claim.
alter policy "staff remove claim files" on storage.objects using (bucket_id = 'claim-documents' and (select private.is_staff())
  and not exists (select 1 from public.claim_documents d where d.file_path = name));

-- Restrictive rules narrow the ones above: only the head deletes providers, courses and approved claims.
create policy "head deletes" on public.providers as restrictive for delete to authenticated using ((select private.is_head()));
create policy "head deletes" on public.courses as restrictive for delete to authenticated using ((select private.is_head()));
create policy "head deletes approved" on public.claims as restrictive for delete to authenticated
using ((select private.is_head()) or status not in ('payment', 'completed'));
create policy "head removes from approved" on public.claim_documents as restrictive for delete to authenticated
using ((select private.is_head()) or exists (
  select 1 from public.claims c where c.id = claim_id and c.status not in ('payment', 'completed')));

-- Only the head approves (moves to 'payment') or reopens a paid claim, and an approved amount stays as approved.
create function private.check_claim_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is null or private.is_head() then return new; end if;
  if tg_op = 'INSERT' then
    if new.status <> 'received' then raise exception 'A new claim starts as received'; end if;
    return new;
  end if;
  if new.status <> old.status and (new.status = 'payment' or old.status = 'completed' or (new.status = 'completed' and old.status <> 'payment')) then
    raise exception 'Only the head of department can do this';
  end if;
  if new.status in ('payment', 'completed') and (new.amount <> old.amount or new.course_id <> old.course_id) then
    raise exception 'The claim is already approved';
  end if;
  return new;
end $$;
revoke execute on function private.check_claim_change() from public;
create trigger check_claim_change before insert or update on public.claims
for each row execute function private.check_claim_change();

-- The app always keeps one head.
create function private.keep_a_head() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is not null and old.role = 'head' and (tg_op = 'DELETE' or new.role <> 'head') then
    perform pg_advisory_xact_lock(727001);
    if not exists (select 1 from public.profiles where role = 'head' and id <> old.id) then
      raise exception 'The last head of department must stay';
    end if;
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
revoke execute on function private.keep_a_head() from public;
create trigger keep_a_head before update or delete on public.profiles
for each row execute function private.keep_a_head();

-- The head sees who has an account, without phone numbers or birth dates.
create function public.list_accounts()
returns table (id uuid, name text, department text, role text, email text, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select p.id, p.name, p.department, p.role, u.email::text, p.created_at
  from public.profiles p join auth.users u on u.id = p.id
  where private.is_head() order by p.created_at
$$;
create function public.set_account_role(account uuid, new_role text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.is_head() then raise exception 'Only the head of department can do this'; end if;
  update public.profiles set role = new_role where id = account;
  if not found then raise exception 'No such account'; end if;
end $$;
revoke execute on function public.list_accounts(), public.set_account_role(uuid, text) from public, anon;
grant execute on function public.list_accounts(), public.set_account_role(uuid, text) to authenticated;
