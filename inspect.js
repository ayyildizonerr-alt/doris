import {analyzePhoto} from './photo.js';
import {photoReader} from './photo-view.js';
import {referenceCheck} from './reference.js';
import {originHint,photoOrigin} from './provenance.js';
import {measure,videoProfile,reuseExact,applyOrigin} from './evidence.js';
import {guard,scanSequence} from './sequence.js?v=441';

function reader(){
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=256;
 const c=canvas.getContext('2d',{willReadFrequently:true,alpha:false});
 return function read(source){
  c.fillStyle='#fff';c.fillRect(0,0,256,256);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';
  // Retain both edges, applying track rotation before resizing.
  source.draw(c,0,0,256,256);
  const data=c.getImageData(0,0,256,256).data;
  return {data,...measure(data)}

 }
}

function lane(signal){
 const worker=new Worker(new URL('./vision/worker.js?v=60',import.meta.url),{type:'module'});
 let pending=null;
 const stop=()=>{worker.terminate();pending?.(new DOMException('Cancelled','AbortError'))};
 function send(data,transfer=[]){
  return new Promise((resolve,reject)=>{
   guard(signal);
   if(pending)throw Error('fail');
   const fail=()=>done(Error('fail')),cancel=()=>done(new DOMException('Canceled','AbortError'));
   const timer=setTimeout(fail,120000);
   function done(error,value){
    clearTimeout(timer);signal.removeEventListener('abort',cancel);
    worker.onerror=worker.onmessageerror=worker.onmessage=pending=null;
    error?reject(error):resolve(value)
   }
   pending=done;
   signal.addEventListener('abort',cancel,{once:true});worker.onerror=worker.onmessageerror=fail;
   worker.onmessage=({data:r})=>{
    if(r.type==='ready'||r.type==='result')done(null,r.value);
    else fail()
   };
   try{worker.postMessage(data,data.pixels?[data.pixels.buffer]:transfer)}catch{fail()}
  })
 }
 return {send,stop,draw:reader()}
}
export function laneCount(cores,memory){
 if(cores<4||memory<=2)return 1;
 if(cores>=6&&memory>=6)return 3;
 return 2
}
async function startPool(list,count,signal,update,model='tiny',cache){
 const {assets}=await import('./vision/engine.js?v=60');
 guard(signal);
 const data=await assets(async name=>{
  if(cache?.name===name)return cache.bytes;
  const url=new URL('./vision/',import.meta.url);
  const r=await fetch(new URL(name,url),{signal,cache:'force-cache',credentials:'same-origin'});
  if(!r.ok)throw Error('fail');
  const bytes=new Uint8Array(await r.arrayBuffer());
  if(cache&&name.endsWith('.wasm')){cache.name=name;cache.bytes=bytes}
  return bytes;
 },(a,b)=>update(model==='small'?'loadingSecond':'loaded',a,b),model);
 guard(signal);
 // Load the model once. If more workers would exceed device limits continue with the first.
 async function init(){
  const item=lane(signal);
  try{await item.send({type:'init',assets:data},count===1?[data.runtime.buffer,data.weights.buffer]:[]);return item}
  catch(e){item.stop();throw e}
 }
 const workers=await Promise.allSettled(Array.from({length:count},init));
 for(const result of workers)if(result.status==='fulfilled')list.push(result.value);
 if(!list.length)throw workers[0].reason;
 guard(signal)
}
export function modelsFor(kind,dual=true){
 return kind==='photo'&&dual?['tiny','small']:['tiny']
}
export async function inspect(kind,file,preview,signal,update,dual=true){
 const [baseModel,secondModel]=modelsFor(kind,dual);
 let video;
 const pool=[],hint=kind==='photo'?photoOrigin(file):originHint(file);
 const runtime={};
 try{
  if(kind==='video'){
   update('reading',0,0);
   const {openVideo}=await import('./read-video.js?v=441');
   video=await openVideo(file,signal);
  }
  guard(signal);update('loaded',0,0);
  const size=video?Math.min(video.total,laneCount(navigator.hardwareConcurrency||2,navigator.deviceMemory||4)):1;
  await startPool(pool,size,signal,update,baseModel,secondModel?runtime:undefined);
  const infer=(pixels,i=0)=>pool[i].send({type:'run',pixels});
  if(kind==='photo'){
   const w=preview.naturalWidth,h=preview.naturalHeight;
   const lookup=referenceCheck('photo',w,h);
   const source=photoReader();
   try{
    const report=await analyzePhoto({
     width:w,height:h,draw:view=>source.draw(preview,view),capture:data=>lookup.capture(data,0),
     first:infer,signal,update,
     second:secondModel?async()=>{
      source.close();
      pool.pop().stop();
      update('loadingSecond',0,0);
      await startPool(pool,1,signal,update,secondModel,runtime);
      return infer
     }:null
    });
    guard(signal);
    const origin=await hint;
    guard(signal);
    return await lookup.attach({...applyOrigin(report,origin.declared),origin,visualLevel:report.level},file)
   }finally{source.close()}
  }
  try{
   const {quickScan,takePrediction}=await import('./quick.js?v=441');
   const draw=(sample,i)=>pool[i].draw(sample),lanes=pool.length;
   let cache,shown=false;
   if(video.total>16){
    const quick=await quickScan({...video,signal,draw,lanes,infer,progress:(n,d)=>update('assessing',n,d)});
    guard(signal);cache=quick.cache;
    if(quick.level){shown=true;update('preliminary',0,0,quick.level)}
   }
   const observer=videoProfile(video.duration);
   const lookup=referenceCheck('video',preview.videoWidth,preview.videoHeight,video.duration);
   const fullDraw=(sample,i)=>{
    const pic=draw(sample,i);
    lookup.capture(pic.data,sample.timestamp-video.first);
    return pic;
   };
   const result=await scanSequence({...video,signal,draw:fullDraw,lanes,observer,
     onStartSummary:shown?undefined:level=>update('preliminary',0,0,level,'start'),
     infer:reuseExact((data,i,time)=>takePrediction(cache,time,data)??infer(data,i)),
     progress:(n,d,elapsed)=>update('scanning',n,d,elapsed,video.duration)});
   return await lookup.attach(applyOrigin(observer.finish(result),await hint),file);
  }catch(e){
    guard(signal);
    throw Error(e.message==='fail'?'fail':'incomplete')
  }
 }finally{pool.forEach(item=>item.stop());video?.close()}
}
