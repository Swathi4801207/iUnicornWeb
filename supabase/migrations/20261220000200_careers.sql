insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('iunicorn-resumes','iunicorn-resumes',false,5242880,array['application/pdf'])
on conflict(id) do update set public=false,file_size_limit=5242880,allowed_mime_types=array['application/pdf'];
create policy protect_iunicorn_resumes on storage.objects as restrictive for all to anon,authenticated
using (bucket_id <> 'iunicorn-resumes') with check (bucket_id <> 'iunicorn-resumes');

create table public.job_applications(
 id uuid primary key,
 created_at timestamptz not null default now(),
 role text not null check(role in ('Digital Marketing Executive','Telecaller','Business Development Executive','Graphic Designer','Video Editor')),
 name text not null, email text not null, phone text not null,
 schedule text not null check(schedule in ('Full-time','Part-time')),
 portfolio text, note text not null, consent boolean not null check(consent),
 resume_path text unique not null check(resume_path=id::text||'.pdf'),
 status text not null default 'new'
);
alter table public.job_applications enable row level security;
revoke all on public.job_applications from public,anon,authenticated;
grant insert on public.job_applications to service_role;
create index job_applications_recent on public.job_applications(created_at desc);

create table public.career_limits(slot timestamptz primary key, attempts int not null);
alter table public.career_limits enable row level security;
revoke all on public.career_limits from public,anon,authenticated;
grant select,insert,update,delete on public.career_limits to service_role;
create function public.allow_career_upload() returns boolean language plpgsql security invoker set search_path='' as $$
declare n int;
begin
 delete from public.career_limits where slot < now()-interval '1 hour';
 insert into public.career_limits values(date_trunc('minute',now()),1)
 on conflict(slot) do update set attempts=public.career_limits.attempts+1 returning attempts into n;
 return n<=20;
end $$;
revoke execute on function public.allow_career_upload() from public,anon,authenticated;
grant execute on function public.allow_career_upload() to service_role;
