const fs=require('fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom')
const read=p=>fs.readFileSync('dist/'+p,'utf8')
const home=new JSDOM(read('index.html')).window.document
let urls=[...home.querySelectorAll('.case>a')].map(a=>a.href)
assert.equal(new Set(urls).size,20)
for(let [i,url] of urls.entries()){
 const w=new JSDOM(read(url),{url:'https://example.org'+url,runScripts:'outside-only'}).window,d=w.document
 w.scrollTo=()=>{}
 assert.equal(d.querySelectorAll(".scenario li").length,3)
 assert.equal(d.querySelectorAll("main img").length,1)
 w.eval(read('routes.js'));w.eval(read('pages.js'))
 assert.equal(d.querySelector('.trail span').textContent,d.querySelector('h1').textContent)
 assert.equal(d.querySelector('.storyNext a:last-child').getAttribute('href'),urls[(i+1)%20])
 assert.equal(new URL(d.querySelector('.storyActions a').href).searchParams.get('from'),url)
 for(let el of d.querySelectorAll('main img'))assert(fs.existsSync('dist'+el.getAttribute('src')))
 for(let el of d.querySelectorAll('[type="application/ld+json"]'))JSON.parse(el.textContent)
 w.close()
}
console.log('Passed all 20 detail routes, images, breadcrumbs, linked enquiries, structured data and next links')
