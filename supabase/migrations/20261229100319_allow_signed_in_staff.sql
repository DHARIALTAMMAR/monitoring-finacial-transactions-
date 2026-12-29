-- Everyone who can sign in may work with all claims. While public sign-ups are on in the
-- Auth settings, that means anyone with an email, so keep only made-up data here.
create policy "staff" on public.providers for all to authenticated using (true) with check (true);
create policy "staff" on public.courses for all to authenticated using (true) with check (true);
create policy "staff" on public.claims for all to authenticated using (true) with check (true);

create policy "staff read" on public.claim_documents for select to authenticated using (true);
create policy "staff add" on public.claim_documents for insert to authenticated with check (true);
create policy "staff remove" on public.claim_documents for delete to authenticated using (true);

-- The log can be read but not edited: only the trigger writes it, with its owner's rights.
create policy "staff read" on public.claim_history for select to authenticated using (true);
alter function public.log_claim_change() security definer;
revoke execute on function public.log_claim_change() from public, anon, authenticated;

create policy "staff read claim files" on storage.objects for select to authenticated using (bucket_id = 'claim-documents');
create policy "staff add claim files" on storage.objects for insert to authenticated with check (bucket_id = 'claim-documents');
create policy "staff remove claim files" on storage.objects for delete to authenticated using (bucket_id = 'claim-documents');
