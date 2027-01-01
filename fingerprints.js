// Coarse color layout for a conservative local similarity search only.
// A hit is a separate source note. It is never an input to model inference.
export function fingerprint(rgba){
 if(rgba.length!==256*256*4)throw Error('frame');
 const sums=new Uint32Array(16*16*3);
 for(let n=0;n<65536;n++){
  const i=(((n>>>12)<<4)+((n>>>4)&15))*3;
  sums[i]+=rgba[n*4];sums[i+1]+=rgba[n*4+1];sums[i+2]+=rgba[n*4+2];
 }
 return Uint8Array.from(sums,n=>(n+128)>>>8);
}
export function resembles(data,encoded){
 const other=atob(encoded);
 if(!data||data.length!==768||data.length!==other.length)return false;
 let diff=0,square=0,sum=0,contrast=0;
 for(let i=0;i<data.length;i++){
  const d=data[i]-other.charCodeAt(i);
  diff+=Math.abs(d);square+=d*d;
  if(i%3===1){sum+=data[i];contrast+=data[i]**2}
 }
 return contrast/256-(sum/256)**2>100&&diff<7*data.length&&square<144*data.length;
}
