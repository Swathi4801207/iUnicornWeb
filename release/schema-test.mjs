import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const db=new PGlite()
await db.exec("create role anon;create role authenticated;create role service_role bypassrls;create schema auth; create schema storage;create table storage.buckets(id text primary key,name text, public boolean,file_size_limit bigint,allowed_mime_types text[]);create table storage.objects(bucket_id text,name text);create table auth.users(id uuid,email_confirmed_at timestamptz,deleted_at timestamptz,banned_until timestamptz);create function auth.uid() returns uuid language sql as 'select null::uuid';")
for(let f of fs.readdirSync('supabase/migrations').sort())await db.exec(fs.readFileSync('supabase/migrations/'+f,'utf8'))
await db.exec("set role service_role")
const p={email:'qa@sample.org',name:'QA',details:'Design',service:'Web',page:'/',form:'modal',channel:'website',entry:'enquiry'}
for(let i=0;i<2;i++){
 const id=crypto.randomUUID()
 for(let j=0;j<2;j++)assert.equal((await db.query("select public.iunicorn_submit_v16($1::jsonb) as saved",[JSON.stringify({...p,id})])).rows[0].saved,true)
}
assert.deepEqual((await db.query('select state from public.iu16_mail order by state')).rows.map(x=>x.state),['duplicate','duplicate','pending','pending'])
const jobId=crypto.randomUUID()
await db.query("select public.iu16_apply($1::jsonb)",[JSON.stringify({id:jobId,role:'Telecaller',email:'hiring@sample.org',name:'QA',schedule:'Full-time',phone:'+919876543210',note:'Career',resume_path:jobId+'.pdf'})])
assert.equal((await db.query('select count(*) from public.iu16_mail where submission=$1',[jobId])).rows[0].count,2)
await db.exec("select public.iu16_queue(gen_random_uuid(),'hour@sample.org','contact','a',i::text) from generate_series(1,6) i")
assert.equal((await db.query("select count(*) from public.iu16_mail where state='limited'")).rows[0].count,2)
await db.exec("select public.iu16_queue(gen_random_uuid(),i::text||'@sample.org','contact','a',i::text) from generate_series(1,110) i")
assert.equal((await db.query("select count(*) from public.iu16_mail where state='pending'")).rows[0].count,200)
await db.exec('set role anon')
await assert.rejects(db.query('select * from public.iu16_mail'))
await assert.rejects(db.query('select public.iunicorn_submit_v16(null)'))
console.log('PASS migrations, service role insert, replay, suppression, anon isolation')
await db.close()
