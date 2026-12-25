create schema iunicorn_private;
revoke all on schema iunicorn_private from public,anon;
grant usage on schema iunicorn_private to authenticated;
alter function public.iunicorn_is_owner() set schema iunicorn_private;
create function public.iunicorn_is_owner() returns boolean language sql stable security invoker set search_path='' as $$
 select iunicorn_private.iunicorn_is_owner()
$$;
revoke all on function public.iunicorn_is_owner() from public,anon;
grant execute on function public.iunicorn_is_owner() to authenticated;
