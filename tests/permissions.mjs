import {PGlite} from '@electric-sql/pglite'
import {readFileSync as read,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite(),owner='3541a6f0-c92d-4dbe-97c2-36ea0bb18afd'
await db.exec(`create role anon;create role authenticated;create role service_role bypassrls;create schema auth;create schema storage;
create table auth.users(id uuid,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);
create function auth.uid() returns uuid language sql as $$select current_setting('request.jwt.claim.sub')::uuid$$;
create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
create table storage.objects(name text,bucket_id text);
alter table storage.objects enable row level security;
grant usage on schema storage to authenticated,anon;
grant select on storage.objects to authenticated,anon;`)
for(const f of readdirSync('supabase/migrations').sort())await db.exec(read('supabase/migrations/'+f,'utf8'))
await db.exec(`insert into auth.users values('${owner}',null);
insert into public.iunicorn_enquiries(request_id,name,email,service,details,source_page,form_type,channel) values(gen_random_uuid(),'Test','test@example.com','CRM','abc','/','inline','website');
insert into public.job_applications(id,role,name,email,phone,schedule,note,consent,resume_path) values('${owner}','Telecaller','Test','test@example.com','0000000000','Full-time','Test',true,'${owner}.pdf');
insert into storage.objects values('${owner}.pdf','iunicorn-resumes'),('orphan.pdf','iunicorn-resumes');`)
for(const [id,allowed] of [[owner,0],['00000000-0000-4000-8000-000000000001',0],[owner,1]]){
 if(allowed)await db.exec('update auth.users set email_confirmed_at=now()')
 await db.exec(`set role authenticated;set request.jwt.claim.sub='${id}'`)
 assert.equal((await db.query('select public.iunicorn_is_owner() as ok')).rows[0].ok,Boolean(allowed))
 for(const table of ['public.iunicorn_enquiries','public.job_applications','storage.objects'])assert.equal((await db.query('select * from '+table)).rows.length,allowed)
 assert.equal((await db.query("update public.iunicorn_enquiries set status='won' returning *")).rows.length,allowed)
 await assert.rejects(db.query("update public.iunicorn_enquiries set details='new'"))
 await db.exec('reset role')
}
await db.close();console.log('Owner, unconfirmed user, unrelated user, status and private PDF RLS passed in local Postgres')
