-- V15. Apply once after owner isolation. Legacy enquiry_type remains intact.
alter table public.iunicorn_enquiries
 add column lead_kind text not null default 'general' check(lead_kind in ('general','partner','white','profile','meeting','pilot')),
 add column business jsonb,
 add column follow_up date,
 add column internal_notes text check(length(internal_notes)<=3000),
 add constraint business_shape check ((lead_kind='general' and business is null) or
 (lead_kind<>'general' and business is not null and jsonb_typeof(business)='object' and business @> '{"consent":true}' and business ?& array['company','country','landing']));
grant update(follow_up,internal_notes) on public.iunicorn_enquiries to authenticated;
alter policy owner_edit on public.iunicorn_enquiries with check (
 (select public.iunicorn_is_owner()) and status in ('new','contacted','qualified','won','closed','discussion scheduled','nda pending','proposal sent','negotiation','pilot started','converted','on hold'));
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
 insert into public.iunicorn_enquiries(request_id,name,email,service,focus,timeline,details,source_page,form_type,context,channel,enquiry_type,source_section,cta_label,requested_service,submit_label,campaign,lead_kind,business)
 values(rid,payload->>'name',addr,payload->>'service',payload->>'focus',payload->>'timeline',payload->>'details',payload->>'page',payload->>'form',payload->>'context',payload->>'channel',
 case when payload->>'page' in ('/start','/start.html','/start/') then 'campaign' when payload->>'form'='inline' then 'contact' else 'enquiry' end,
 nullif(payload->>'section',''),nullif(payload->>'cta',''),coalesce(nullif(payload->>'initial',''),payload->>'service'),nullif(payload->>'submit_label',''),nullif(payload->>'campaign',''),coalesce(payload->>'kind','general'),payload->'business');
 return true;
end $$;
revoke all on function public.iunicorn_submit(jsonb) from public,anon,authenticated;
grant execute on function public.iunicorn_submit(jsonb) to service_role;
