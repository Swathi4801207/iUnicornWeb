import {handle} from '../supabase/functions/iunicorn-v16/enquiry.mjs'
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
const leads=JSON.parse(read('release/requests.json'));leads.find(x=>x.kind==='meeting').business.date=(new Date(Date.now()+604800000)).toISOString().slice(0,10)
await db.exec("insert into auth.users values('"+owner+"',now());set role service_role")
const relay=async(url,opts)=>opts.method==='PATCH'?Response.json([]):Response.json((await db.query('select public.iunicorn_submit_v16($1::jsonb) as ok',[JSON.parse(opts.body).payload])).rows[0].ok)
const post=async data=>(await handle(new Request('https://www.iunicornsolutions.com',{method:'POST',headers:{origin:'https://www.iunicornsolutions.com','Content-Type':'application/json'},body:JSON.stringify(data)}),k=>k==='IUNICORN_ORIGINS'?'https://www.iunicornsolutions.com':'mock',relay)).status
for(const lead of leads){
 assert.equal(await post({...lead,business:{...lead.business,consent:false}}),400)
 assert.equal(await post({...lead,business:{...lead.business,company:'  '}}),400)
 assert.equal(await post(lead),201)
 assert.equal(await post(lead),201)
}
for(const [kind,change] of [['meeting',{timezone:'invalid'}],['meeting',{date:'2001-01-01'}],['white',{website:'javascript:void(0)'}],['partner',{phone:'123'}],['pilot',{nda:'maybe'}]]){
 const lead=leads.find(l=>l.kind===kind)
 assert.equal(await post({...lead,business:{...lead.business,...change}}),400)
}
assert.equal(await post({...leads[0],id:crypto.randomUUID()}),429)
for(const [uid,n] of [['00000000-0000-4000-8000-000000000001',0],[owner,5]]){
 await db.exec("reset role;set role authenticated;set request.jwt.claim.sub='"+uid+"'")
 const rows=(await db.query("select * from public.iunicorn_enquiries")).rows
 assert.equal(rows.length,n)
 if(n)for(const r of rows){
  const lead=leads.find(l=>l.kind===r.lead_kind)
  assert.equal(r.business.company,lead.business.company)
  assert.equal(r.business.utm_source,'demo')
  assert.equal(r.cta_label,lead.cta)
 }
 assert.equal((await db.query("update public.iunicorn_enquiries set status='nda pending',follow_up='2030-12-30',internal_notes='demo' returning *")).rows.length,n)
 await assert.rejects(db.query("update public.iunicorn_enquiries set business=null"))
 if(n)await assert.rejects(db.query("update public.iunicorn_enquiries set status='invalid'"))
}
await db.close()
console.log('Browser payloads → handler → local Postgres, duplicate IDs, throttle, validation, notes and isolation passed')
