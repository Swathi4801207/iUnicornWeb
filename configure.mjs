import {writeFileSync,readFileSync} from 'node:fs'
const ref='pfuxfxmbswrmkqfiuyhr'
if(process.env.IUNICORN_PROJECT_REF && process.env.IUNICORN_PROJECT_REF.trim()!==ref)throw Error('Unexpected project')
writeFileSync('dist/config.js',`window.enquiryEndpoint=window.careersEndpoint='https://${ref}.supabase.co/functions/v1/iunicorn-v16'
`)
if(!readFileSync('dist/index.html','utf8').includes('Client work &amp; product concepts'))throw Error('Use the V16 dist directory')
import './service-layout.mjs'

await import('./check-site.mjs')
