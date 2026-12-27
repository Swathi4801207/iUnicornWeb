import {readFileSync,writeFileSync} from 'node:fs'
const lines=readFileSync('service-profiles.txt','utf8').trim().split('\n')
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')
const seen=new Set()
for(const line of lines){
 const [key,headline,fit,example,industries,measure,...steps]=line.split('|').map(esc)
 if(seen.has(key)||steps.length!==8||!line.endsWith('.'))throw Error(key)
 seen.add(key)
 const file='dist/service_pages/'+key+'.html'
 let html=readFileSync(file,'utf8').replace(/<!-- service guide -->[\s\S]*?<!-- end guide -->/,'').replace(/topic layout-\d/,'topic serviceHero')
 const cards=[['Startup fit',fit],['First product idea',example],['Industries',industries]].map(([label,text],i)=>'<article><svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+['M3 18L10 11L14 15L21 5M14 5H21V12','M9 21H15M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17Z','M2 21H22M4 21V7L12 3V21M12 9H20V21M8 9V10M8 14V15M16 13V14M16 17V18'][i]+'"/></svg><h3>'+label+'</h3><p>'+text+'</p></article>').join('')
 const roadmap=[0,2,4,6].map(i=>'<details name="delivery-'+key+'" '+(i?'':'open')+'><summary><span>0'+(i/2+1)+'</span>'+steps[i]+'</summary><p>'+steps[i+1]+'</p></details>').join('')
 const guide='<!-- service guide --><section class="wrap serviceGuide"><div class="tag">Is this right for you?</div><h2>'+headline+'</h2><div class="fitGrid">'+cards+'</div><div class="deliveryGrid"><div><div class="tag">Delivery roadmap</div><h2>From idea to launch</h2><p>'+measure+'</p></div><div>'+roadmap+'</div></div></section><!-- end guide -->'
 if(!html.includes('<section class="night">'))throw Error(file)
 writeFileSync(file,html.replace('<section class="night">',guide+'<section class="night">'))
}
if(seen.size!==10)throw Error('Incomplete service profiles')
