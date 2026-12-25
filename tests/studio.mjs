import {JSDOM} from 'jsdom'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
for(const reduced of [false,true]){
 const w=new JSDOM(readFileSync('dist/index.html','utf8'),{url:'https://www.iunicornsolutions.com/',runScripts:'outside-only',pretendToBeVisual:true}).window
 let tick
 w.matchMedia=()=>({matches:reduced})
 w.IntersectionObserver=class{constructor(fn){this.fn=fn} observe(el){if(el.classList.contains('labDemo'))this.fn([{isIntersecting:true}])}}
 w.setTimeout=(fn,ms)=>{if(ms===6500)tick=fn;return 1}
 w.eval(readFileSync('dist/app.js','utf8'))
 const q=s=>w.document.querySelector(s),all=s=>[...w.document.querySelectorAll(s)]
 assert.equal(all('.track img').length,58)
 assert.equal(new Set(all('.belt').map(x=>x.innerHTML)).size,1)
 q('.tech .motion').click();assert(q('.tech.still'))
 q('.tech .motion').click();assert(!q('.tech.still'))
 if(reduced)assert(!tick)
 else for(const stage of [1,2,0]){tick();assert(!all('.sample')[stage].hidden)}
 for(let i=0;i<3;i++){
  all('.stages button')[i].click()
  assert.equal(all('.sample:not([hidden])').length,1)
  assert(!all('.captions p')[i].hidden)
  assert.equal(q('.labBar button').getAttribute('aria-label'),'Play booking demo')
 }
 q('.labBar button').click();assert(tick)
 w.close()
}
console.log('Marquee, autoplay, steps, pause/resume and reduced motion passed')
