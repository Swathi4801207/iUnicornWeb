import {JSDOM} from 'jsdom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const w=new JSDOM(fs.readFileSync('dist/index.html','utf8'),{runScripts:'outside-only',url:'https://www.iunicornsolutions.com/',pretendToBeVisual:true}).window
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
w.matchMedia=()=>({matches:true});w.IntersectionObserver=class{observe(){}}
w.enquiryEndpoint='https://test.example'
let sent
w.fetch=async(u,opts)=>{sent=JSON.parse(opts.body);return {ok:true,json:async()=>({saved:true})}}
w.eval(fs.readFileSync('dist/app.js','utf8'))
const q=s=>w.document.querySelector(s),f=q('#request form'),picker=q('.issues select')
assert.equal(picker.length,6)
for(const [i,b] of [...w.document.querySelectorAll('.issues button')].entries()){
 b.click()
 assert.equal(picker.selectedIndex,i)
 const link=q('.answer:not([hidden]) a')
 link.click()
 assert.equal(q('#source').textContent,picker.value===String(i)?picker.options[i].text:'Error')
 assert.equal(f.elements.service.value,link.dataset.type)
 for(const [k,v] of Object.entries({client:'Test',email:'test@example.org',brief:'test enquiry'}))f.elements[k].value=v
 await f.onsubmit({preventDefault(){}})
 assert.equal(sent.context,link.dataset.issue)
 assert.equal(sent.service,link.dataset.type)
 console.log(sent.service)
 q('#request').onclose()
}
w.close()
