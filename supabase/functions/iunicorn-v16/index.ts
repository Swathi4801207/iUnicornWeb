import {handle as enquiry} from './enquiry.mjs'
import {handle as apply} from './apply.mjs'
Deno.serve((req:Request)=>{
 const form=req.headers.get('content-type')?.toLowerCase().startsWith('multipart/form-data;')
 return (form?apply:enquiry)(req,Deno.env.get,fetch)
})
