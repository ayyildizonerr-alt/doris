import {photoRegions,guard,classify} from './sequence.js?v=441';
import {measure,detailRegions,photoReport} from './evidence.js';

export function photoPlan(w,h){
 const wide=photoRegions(w,h);
 // Near-identical square crops must not turn a single response into a majority.
 if(w!==h){
  if(Math.abs(w-h)<.01*Math.min(w,h))wide.length=0;
  wide.unshift([0,0,w,h]);
 }
 return {wide:wide.length,rects:[...wide,...detailRegions(w,h)]}
}
function summary(scores,wide){
 const valid=scores.filter(v=>v!==null);
 for(const score of valid)classify(score);
 const high=v=>v!==null&&v>=.75,hit=list=>list.filter(high).length;
 const large=scores.slice(0,wide).filter(x=>x!==null);
 const close=scores.slice(wide).filter(x=>x!==null);
 return {wideHits:hit(large),wideCount:large.length,detailHits:hit(close),detailCount:close.length}
}

// The units are views, not independent photos. Count a view only once.
// Do not turn a one-model anomaly, a low-detail image or a missing second
// pass into a two-model agreement. The original tiny-only path is explicit.
export function combineViews(tiny,small,wide,unavailable=false){
 const count=tiny.length;
 if(!Number.isInteger(wide)||wide<1||wide>count)throw Error('fail');
 const first=summary(tiny,wide);
 const models=[first];
 if(!small){
  const base=photoReport(tiny.slice(0,wide),tiny.slice(wide));
  return {...base,models,unavailable}
 }
 if(small.length!==count||small.some((v,i)=>(v===null)!==(tiny[i]===null)))throw Error('fail');
 const second=summary(small,wide);
 models.push(second);
 const valid=second.wideCount+second.detailCount;
 const paired=tiny.map((v,i)=>v===null?null:Math.min(v,small[i]));
 const agreed=summary(paired,wide);
 const strongWide=m=>m.wideCount>0&&m.wideHits>=Math.ceil(m.wideCount*.6);
 const repeated=strongWide(agreed);
 const enough=second.wideCount>=Math.ceil(wide*.6);
 const corroboration=paired.filter(v=>v!==null&&v>=.5).length;
 const direct=small.slice(0,wide).filter(v=>v!==null);
 // PE-Small can recover a case missed by Tiny. For this intermediate
 // finding we need consistently high context AND close-up evidence,
 // plus non-weak responses from Tiny on at least two of the same views.
 const consistent=strongWide(second)&&direct.every(v=>v>=.75)
  &&direct.reduce((v,x)=>v+x,0)>=.85*direct.length
  &&second.detailHits>=2&&corroboration>=2;
 const bothLow=[tiny,small].every(values=>values.filter(v=>v!==null).every(v=>v<.5));
 let level='unsure',finding='borderline';
 if(!enough)finding='lowDetail';
 else if(repeated&&(wide>1||agreed.detailHits>0||
  (paired[0]>=.9&&models.every(m=>m.detailHits>0)))){
  level='strong';finding='jointWide'
 }else if(consistent){
  level='likely';finding='secondPattern'
 }else if(agreed.detailHits>=2||(agreed.detailHits===1&&models.every(m=>m.wideHits>0)&&corroboration>=3)){
  level='partial';finding='jointClose'
 }else if(models.some(m=>m.wideHits+m.detailHits>0)){
  level='mixed';finding='differentViews'
 }else if(bothLow){
  level='weak';finding='bothBelow'
 }
 return {level,count,dim:count-valid,models,findings:[finding],
  stats:{hits:agreed.wideHits+agreed.detailHits,valid}}
}

export async function analyzePhoto({width,height,draw,capture,first,second,signal,update}){
 const {wide,rects}=photoPlan(width,height),n=rects.length;
 const inputs=[],primary=[],extra=[];
 update('working',0,n);
 for(const [i,view] of rects.entries()){
  guard(signal);
  const pixels=draw(view);
  if(!i)capture(pixels);
  const skip=measure(pixels).dim;
  if(second)inputs.push(skip?null:pixels.slice());
  const value=skip?null:await first(pixels);
  if(!skip)classify(value);
  primary.push(value);
  guard(signal);update('working',i+1,n)
 }
 if(!second||!inputs.some(Boolean))return combineViews(primary,null,wide);
 // Release the first model before starting the second on memory-limited phones.
 try{
  guard(signal);
  const infer=await second();
  guard(signal);update('checkingViews',0,n);
  for(const [i,pixels] of inputs.entries()){
   guard(signal);
   const value=pixels?await infer(pixels):null;
   if(pixels)classify(value);
   extra.push(value);
   guard(signal);update('checkingViews',i+1,n)
  }
 }catch(e){
  guard(signal);
  if(e?.name==='AbortError')throw e;
  return combineViews(primary,null,wide,true)
 }
 return combineViews(primary,extra,wide)
}
