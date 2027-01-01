// Separable, antialiased bilinear resampling. Sampling one pixel per output
// position when reducing a multi-megapixel image changes the very textures
// the detector uses. Round once per pass, as in the reference transform.
const side=256;
function kernel(length,step){
 const scale=length/side,radius=Math.max(scale,1),rows=[];
 for(let out=0;out<side;out++){
  const center=(out+.5)*scale-.5,first=Math.max(0,Math.ceil(center-radius));
  const last=Math.min(length-1,Math.floor(center+radius));
  const weights=new Float64Array(last-first+1);
  let total=0;
  for(let i=first;i<=last;i++)total+=weights[i-first]=1-Math.abs(i-center)/radius;
  for(let i=0;i<weights.length;i++)weights[i]/=total;
  rows.push({start:first*step,weights})
 }
 return rows
}
function pass(src,dst,n,rows,line,step,outLine,outStep){
 for(let i=0;i<n;i++){
  let to=i*outLine;
  for(let j=0;j<side;j++,to+=outStep){
   const {start,weights}=rows[j];
   let r=0,g=0,b=0,k=i*line+start;
   for(let p=0;p<weights.length;p++,k+=step){
    const f=weights[p];
    r+=src[k]*f;g+=src[k+1]*f;b+=src[k+2]*f
   }
   dst[to]=Math.round(r);dst[to+1]=Math.round(g);dst[to+2]=Math.round(b);dst[to+3]=255
  }
 }
}
export function normalizeView(data,w,h){
 if(!Number.isInteger(w)||!Number.isInteger(h)||w<=0||h<=0||w>2048||h>2048||data.length!==4*w*h)throw Error('fail');
 const row=side*4,work=new Uint8ClampedArray(row*h),out=new Uint8ClampedArray(row*side);
 pass(data,work,h,kernel(w,4),w*4,4,row,4);
 pass(work,out,side,kernel(h,row),4,row,4,row);
 return out
}
// Avoid a second full-resolution photo on mobile. Cap working memory per
// crop, preserving the aspect of the source rectangle until normalization.
export function workingSize(w,h){
 const k=Math.min(1,2048/Math.max(w,h));
 return [Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))]
}
export function photoReader(){
 const canvas=document.createElement('canvas');
 const ctx=canvas.getContext('2d',{willReadFrequently:true,alpha:false});
 if(!ctx)throw Error('fail');
 return {
  draw(source,[x,y,width,height]){
   const [w,h]=workingSize(width,height);
   if(canvas.width!==w)canvas.width=w;
   if(canvas.height!==h)canvas.height=h;
   ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
   ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
   ctx.drawImage(source,x,y,width,height,0,0,w,h);
   return normalizeView(ctx.getImageData(0,0,w,h).data,w,h)
  },
  close(){canvas.width=canvas.height=1}
 }
}
