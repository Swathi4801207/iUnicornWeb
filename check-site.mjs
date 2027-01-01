import {readFileSync as read, writeFileSync, readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
const origin='https://www.iunicornsolutions.com'
const get=f=>read('dist/'+f,'utf8')
const urls=new Set(), titles=new Set()
const listings=[...get('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert(get('robots.txt').includes('Sitemap: '+origin+'/sitemap.xml'))
const files=readdirSync('dist',{recursive:true,withFileTypes:true})
const preview=process.env.VERCEL_ENV==='preview'
for(const entry of files){
 if(!entry.isFile())continue
 const path=(entry.parentPath??entry.path)+'/'+entry.name
 assert(!/\.(sql|ts|py|md|mjs|zip|env)$/i.test(path),path)
 if(!path.endsWith('.html'))continue
 const html=read(path,'utf8')
 if(['dist/forms.html','dist/admin/index.html'].includes(path)){
   assert(html.includes('noindex'),path)
   continue
 }
 const url=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
 assert(url?.startsWith(origin+'/')&&!urls.has(url)&&listings.includes(url),path)
 urls.add(url)
 const title=html.match(/<title>(.*?)<\/title>/)?.[1]
 assert(title&&!titles.has(title)&&html.includes('content="index,follow"'),path)
 titles.add(title)
 const types=new Set()
 for(const [,json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
   JSON.parse(json,(key,value)=>{if(key==='@type')for(const type of [value].flat())types.add(type);return value})
 }
 for(const type of ['Organization','LocalBusiness'])assert(types.has(type),path+' '+type)
 if(['/mvp-development','/mobile-app-development-company','/custom-erp-crm-development','/white-label-software-development-india','/dynamic-website-development'].includes(url.slice(origin.length))){
   for(const type of ['Service','FAQPage'])assert(types.has(type),path+' '+type)
 }
 if(preview)writeFileSync(path,html.replace('content="index,follow"','content="noindex,nofollow"'))
}
assert.equal(listings.length,urls.size)
assert(get('config.js').includes('/functions/v1/iunicorn-v16'))
console.log(urls.size,'canonical pages checked',preview?'preview noindex':'production')
