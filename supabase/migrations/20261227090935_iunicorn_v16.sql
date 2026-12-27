-- V16 replaces the unapplied V15 partnership migration on this project. Do not replay V15.
set local lock_timeout = '4s';
alter table public.iunicorn_enquiries
 add column phone text, add column company text, add column budget text,
 add column lead_kind text not null default 'general' check(lead_kind in ('general','partner','white','profile','meeting','pilot')),
 add column business jsonb,
 add column follow_up date,
 add column internal_notes text check(length(internal_notes)<=3000),
 add constraint business_shape check ((lead_kind='general' and business is null) or
 (lead_kind<>'general' and business is not null and jsonb_typeof(business)='object' and business @> '{"consent":true}' and business ?& array['company','country','landing']));
grant update(follow_up,internal_notes) on public.iunicorn_enquiries to authenticated;
alter policy owner_edit on public.iunicorn_enquiries with check (
 (select public.iunicorn_is_owner()) and status in ('new','contacted','qualified','won','closed','discussion scheduled','nda pending','proposal sent','negotiation','pilot started','converted','on hold'));
create table public.iu16_mail (
 submission uuid not null, target text not null check(target in ('customer','admin')),
 created_at timestamptz not null default now(), state text not null default 'pending',
 recipient_hash text not null, fingerprint text not null, primary key(submission,target)
);
create index iu16_mail_recent on public.iu16_mail(created_at);
alter table public.iu16_mail enable row level security;
revoke all on public.iu16_mail from public,anon,authenticated;
grant select,insert,update on public.iu16_mail to service_role;
grant select(submission,target,state,created_at) on public.iu16_mail to authenticated;
create policy owner_read on public.iu16_mail for select to authenticated using ((select public.iunicorn_is_owner()));

create function public.iu16_queue(rid uuid,addr text,category text,item text,body text) returns void
language plpgsql security invoker set search_path='' as $$
declare
 who text:=encode(sha256(convert_to(lower(trim(addr)),'UTF8')),'hex');
 fp text:=encode(sha256(convert_to(concat_ws('|',who,category,item,lower(regexp_replace(trim(body),'[[:space:]]+',' ','g'))),'UTF8')),'hex');
 dest text;
 result text;
begin
 perform pg_advisory_xact_lock(hashtext('iu16_budget'));
 foreach dest in array array['customer','admin'] loop
  result:=case
   when dest='customer' and (lower(addr)='hr@iunicornsolutions.com' or lower(addr) ~ '@(example\.(com|net|org)|.*\.(invalid|test))$') then 'skipped'
   when exists(select 1 from public.iu16_mail where fingerprint=fp and target=dest and created_at>now()-interval '15 minutes' and state not in ('duplicate','limited')) then 'duplicate'
   when (select count(*) from public.iu16_mail where recipient_hash=who and target=dest and created_at>now()-interval '1 hour' and state not in ('duplicate','limited','skipped'))>=5
    or (select count(*) from public.iu16_mail where created_at>now()-interval '24 hours' and state not in ('duplicate','limited','skipped'))>=200 then 'limited'
   else 'pending' end;
  insert into public.iu16_mail(submission,target,recipient_hash,fingerprint,state) values(rid,dest,who,fp,result);
 end loop;
end $$;
revoke all on function public.iu16_queue(uuid,text,text,text,text) from public,anon,authenticated;
grant execute on function public.iu16_queue(uuid,text,text,text,text) to service_role;

create function public.iu16_apply(payload jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
declare rid uuid:=(payload->>'id')::uuid;
begin
 insert into public.job_applications(id,role,name,email,phone,schedule,portfolio,note,consent,resume_path)
 values(rid,payload->>'role',payload->>'name',lower(payload->>'email'),payload->>'phone',payload->>'schedule',payload->>'portfolio',payload->>'note',true,payload->>'resume_path');
 perform public.iu16_queue(rid,payload->>'email','jobs',payload->>'role',payload->>'note');
 return true;
end $$;
revoke all on function public.iu16_apply(jsonb) from public,anon,authenticated;
grant execute on function public.iu16_apply(jsonb) to service_role;

create function public.iunicorn_submit_v16(payload jsonb) returns boolean
language plpgsql security invoker set search_path='' as $$
declare
 rid uuid := (payload->>'id')::uuid;
 addr text := lower(payload->>'email');
begin
 perform pg_advisory_xact_lock(hashtext('iunicorn_submit'));
 if exists(select 1 from public.iunicorn_enquiries where request_id=rid) then
  return exists(select 1 from public.iunicorn_enquiries where request_id=rid and email=addr and details=payload->>'details' and lead_kind=coalesce(payload->>'kind','general') and business is not distinct from (payload->'business') and service=payload->>'service');
 end if;
 if (select count(*) from public.iunicorn_enquiries where created_at>now()-interval '1 minute')>=60
 or (select count(*) from public.iunicorn_enquiries where email=addr and created_at>now()-interval '10 minutes')>=5 then return false; end if;
 insert into public.iunicorn_enquiries(request_id,name,email,service,focus,timeline,details,source_page,form_type,context,channel,enquiry_type,source_section,cta_label,requested_service,submit_label,campaign,lead_kind,business,phone,company,budget)
 values(rid,payload->>'name',addr,payload->>'service',payload->>'focus',payload->>'timeline',payload->>'details',payload->>'page',payload->>'form',payload->>'context',payload->>'channel',
 case when payload->>'entry'='campaign' or payload->>'page' in ('/start','/start.html','/start/') then 'campaign' when payload->>'entry'='contact' then 'contact' else 'enquiry' end,
 nullif(payload->>'section',''),nullif(payload->>'cta',''),coalesce(nullif(payload->>'initial',''),payload->>'service'),nullif(payload->>'submit_label',''),nullif(payload->>'campaign',''),coalesce(payload->>'kind','general'),payload->'business',payload->>'phone',payload->>'company',payload->>'budget');
 perform public.iu16_queue(rid, addr, coalesce(payload->>'kind',payload->>'entry','enquiry'), payload->>'service',payload->>'details');
 return true;
end $$;
revoke all on function public.iunicorn_submit_v16(jsonb) from public,anon,authenticated;
grant execute on function public.iunicorn_submit_v16(jsonb) to service_role;
