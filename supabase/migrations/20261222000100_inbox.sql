alter table public.iunicorn_enquiries
 add column enquiry_type text not null default 'enquiry' check(enquiry_type in ('contact','campaign','enquiry')),
 add column source_section text, add column cta_label text, add column requested_service text,
 add column submit_label text, add column campaign text;
update public.iunicorn_enquiries set enquiry_type=case when source_page in ('/start','/start.html','/start/') then 'campaign' when form_type='inline' then 'contact' else 'enquiry' end;
create index iunicorn_inbox on public.iunicorn_enquiries(enquiry_type,created_at desc);
create or replace function public.iunicorn_submit(payload jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
declare
 rid uuid := (payload->>'id')::uuid;
 addr text := lower(payload->>'email');
begin
 perform pg_advisory_xact_lock(hashtext('iunicorn_submit'));
 if exists(select 1 from public.iunicorn_enquiries where request_id=rid) then
  return exists(select 1 from public.iunicorn_enquiries where request_id=rid and email=addr and details=payload->>'details');
 end if;
 if (select count(*) from public.iunicorn_enquiries where created_at>now()-interval '1 minute')>=60
 or (select count(*) from public.iunicorn_enquiries where email=addr and created_at>now()-interval '10 minutes')>=5 then return false; end if;
 insert into public.iunicorn_enquiries(request_id,name,email,service,focus,timeline,details,source_page,form_type,context,channel,enquiry_type,source_section,cta_label,requested_service,submit_label,campaign)
 values(rid,payload->>'name',addr,payload->>'service',payload->>'focus',payload->>'timeline',payload->>'details',payload->>'page',payload->>'form',payload->>'context',payload->>'channel',
 case when payload->>'page' in ('/start','/start.html','/start/') then 'campaign' when payload->>'form'='inline' then 'contact' else 'enquiry' end,
 nullif(payload->>'section',''),nullif(payload->>'cta',''),coalesce(nullif(payload->>'initial',''),payload->>'service'),nullif(payload->>'submit_label',''),nullif(payload->>'campaign',''));
 return true;
end $$;
revoke all on function public.iunicorn_submit(jsonb) from public,anon,authenticated;
grant execute on function public.iunicorn_submit(jsonb) to service_role;
