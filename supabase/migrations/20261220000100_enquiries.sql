create table public.iunicorn_enquiries (
 request_id uuid primary key,
 created_at timestamptz not null default now(),
 name text not null check (length(name) between 1 and 80),
 email text not null check (length(email) between 3 and 254),
 service text not null, focus text, timeline text, details text not null check(length(details) between 1 and 1100),
 source_page text not null, form_type text not null, context text, channel text not null,
 status text not null default 'new'
);
alter table public.iunicorn_enquiries enable row level security;
revoke all on public.iunicorn_enquiries from public, anon, authenticated;
grant select, insert on public.iunicorn_enquiries to service_role;
create index iunicorn_email_created on public.iunicorn_enquiries (email,created_at desc);
create index iunicorn_created on public.iunicorn_enquiries (created_at desc);
create function public.iunicorn_submit(payload jsonb) returns boolean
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
 insert into public.iunicorn_enquiries(request_id,name,email,service,focus,timeline,details,source_page,form_type,context,channel)
 values(rid,payload->>'name',addr,payload->>'service',payload->>'focus',payload->>'timeline',payload->>'details',payload->>'page',payload->>'form',payload->>'context',payload->>'channel');
 return true;
end $$;
revoke all on function public.iunicorn_submit(jsonb) from public,anon,authenticated;
grant execute on function public.iunicorn_submit(jsonb) to service_role;
