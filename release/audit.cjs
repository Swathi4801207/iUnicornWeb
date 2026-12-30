const fs=require('fs'),{JSDOM}=require('jsdom'),assert=require('node:assert/strict')
const docs=new Map(),links=[],paths=new Set(),titles=new Set(),site='https://www.iunicornsolutions.com'
for(let name of fs.readdirSync('dist',{recursive:true}).filter(n=>n.endsWith('.html'))){
 const file='/'+name,html=fs.readFileSync('dist'+file,'utf8'),d=new JSDOM(html,{url:site+file}).window.document
 docs.set(file,d)
 for(const j of d.querySelectorAll('[type="application/ld+json"]'))JSON.parse(j.textContent)
 if(!['/forms.html','/admin/index.html'].includes(file)){
  assert(!d.querySelector('[name=robots][content*=noindex]'),file)
  const path=file==='/index.html'?'/':file.replace(/^\/(white-label-development|technology-partnership|mvp-development|mvp-cost-india)\.html$/,'/$1')
  assert.equal(d.querySelector('link[rel=canonical]')?.href,site+path)
  assert(!titles.has(d.title),file);titles.add(d.title);paths.add(site+path)
 }else assert(d.querySelector('[name=robots][content*=noindex]'))
 d.querySelectorAll('script,style').forEach(n=>n.remove())
 assert(!/\bUAT\b|private preview|\bdemo\b|GullyPlayer|SkillGrid|Include QA/i.test(d.body.textContent),file)
 for(const el of d.querySelectorAll('[href],[src]'))links.push([file,new URL(el.getAttribute('href')??el.getAttribute('src'),site+file)])
 for(const x of html.matchAll(/<script[^>]+ src="([^"]+)"/g))assert(fs.existsSync('dist'+x[1]))
}
for(const [file,u] of links){
 assert(!/localhost|chatgpt\.site|example\.com/.test(u.hostname),file)
 if(u.origin!==site)continue
 let path=u.pathname
 if(path.endsWith('/'))path+='index.html'
 if(!fs.existsSync('dist'+path))path+='.html'
 assert(fs.existsSync('dist'+path),file+' -> '+path)
 if(u.hash&&docs.has(path))assert(docs.get(path).getElementById(u.hash.slice(1)),file+' -> '+u.href)
}
assert.equal(paths.size,42)
assert.deepEqual(new Set([...fs.readFileSync('dist/sitemap.xml','utf8').matchAll(/<loc>([^<]+)/g)].map(x=>x[1])),paths)
console.log('PASS',docs.size,'HTML files,',paths.size,'canonical pages,',links.length,'link and asset references, markup and sitemap')

