-- The sole owner is pinned to a Supabase Auth UUID. No first-login grants.
create function public.iunicorn_is_owner() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.users u where u.id=(select auth.uid())
 and u.id='3541a6f0-c92d-4dbe-97c2-36ea0bb18afd'::uuid
 and u.email_confirmed_at is not null and u.deleted_at is null and (u.banned_until is null or u.banned_until<now()))
$$;
revoke execute on function public.iunicorn_is_owner() from public,anon;
grant execute on function public.iunicorn_is_owner() to authenticated;
grant select,update(status) on public.iunicorn_enquiries,public.job_applications to authenticated;
create policy owner_read on public.iunicorn_enquiries for select to authenticated using ((select public.iunicorn_is_owner()));
create policy owner_edit on public.iunicorn_enquiries for update to authenticated using ((select public.iunicorn_is_owner())) with check ((select public.iunicorn_is_owner()) and status in ('new','contacted','qualified','won','closed'));
create policy owner_read on public.job_applications for select to authenticated using ((select public.iunicorn_is_owner()));
create policy owner_edit on public.job_applications for update to authenticated using ((select public.iunicorn_is_owner())) with check ((select public.iunicorn_is_owner()) and status in ('new','reviewed','interview','hired','closed'));
alter policy protect_iunicorn_resumes on storage.objects to anon;
create policy resume_access on storage.objects as restrictive for all to authenticated using (bucket_id <> 'iunicorn-resumes' or (select public.iunicorn_is_owner())) with check (bucket_id <> 'iunicorn-resumes');
create policy owner_download on storage.objects for select to authenticated using (bucket_id='iunicorn-resumes' and (select public.iunicorn_is_owner()) and exists(select 1 from public.job_applications j where j.resume_path=objects.name));
