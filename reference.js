import {library} from './p09-catalog.js';
import {fingerprint,resembles} from './fingerprints.js';

// Never send visitor files, hashes or descriptors to a server. Comparing the
// file length first also bounds Web Crypto allocation by the largest reference.
export async function exactReference(file,kind){
 const candidates=library.filter(x=>x.kind===kind&&x.bytes===file.size);
 if(!candidates.length||!globalThis.crypto?.subtle)return null;
 const bytes=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
 const digest=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
 return candidates.find(row=>row.sha256===digest)??null;
}
export function referenceCheck(kind,w,h,duration){
 const movie=kind==='video';
 const candidates=movie&&Math.abs(duration-5)>.12?[]:
  library.filter(r=>r.kind===kind&&Math.abs((w*r.height)/(h*r.width)-1)<.04);
 const views=[],n=movie?5:1;
 return {
  capture(rgba,elapsed){
   if(!candidates.length||views.length>=n)return;
   if(movie&&elapsed+.001<(views.length+.5)*duration/5)return;
   views.push(fingerprint(rgba))
  },
  async attach(report,file){
   try{
    const exact=await exactReference(file,kind);
    if(exact)return {...report,reference:exact.id,match:'exact'};
    if(views.length===n){
     const hits=candidates.filter(r=>views.every((p,i)=>resembles(p,r.views[i])));
     if(hits.length===1)return {...report,reference:hits[0].id,match:'similar'}
    }
   }catch{/* Optional source evidence cannot suppress a completed analysis. */}
   return report;
  }
 }
}
