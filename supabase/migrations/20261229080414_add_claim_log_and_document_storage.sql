-- The activity log is written by the database, so a change and its log line are always saved together.
create function public.log_claim_change() returns trigger
language plpgsql set search_path = '' as $$
declare
  kuwait_today date := (now() at time zone 'Asia/Kuwait')::date;
begin
  if tg_op = 'INSERT' then
    insert into public.claim_history (claim_id, event_date, kind, status, employee_id)
    values (new.id, new.received_date, 'status', new.status, new.employee_id);
    return null;
  end if;
  -- The log opens with the date received, so a corrected date shows there too.
  if new.received_date <> old.received_date then
    update public.claim_history set event_date = new.received_date
    where id = (select min(h.id) from public.claim_history h where h.claim_id = new.id);
  end if;
  if new.employee_id <> old.employee_id then
    insert into public.claim_history (claim_id, event_date, kind, status, employee_id)
    values (new.id, kuwait_today, 'assign', new.status, new.employee_id);
  end if;
  if new.status <> old.status then
    insert into public.claim_history (claim_id, event_date, kind, status, employee_id)
    values (new.id, kuwait_today, 'status', new.status, new.employee_id);
  end if;
  return null;
end $$;

create trigger log_claim_change after insert or update on public.claims
for each row execute function public.log_claim_change();

-- Private: files open only through links the app's server creates.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('claim-documents', 'claim-documents', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png']);
