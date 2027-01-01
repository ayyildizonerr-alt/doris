import {photoLevel, classify} from './sequence.js?v=441';

// A 32×32 brightness grid is held only for the previous frame. No thumbnails
// or raw scores leave this scan. Contrast uses all pixels, including borders.
export function measure(data,stride=4){
 if(data.length!==65536*stride)throw Error('incomplete');
 let sum=0,squares=0,flat=0,edges=0,prev=0;
 const grid=new Uint8Array(1024);
 for(let p=0,i=0;p<65536;p++,i+=stride){
  const v=data[i]*.299+data[i+1]*.587+data[i+2]*.114;
  sum+=v;squares+=v*v;
  if(p&255){const d=Math.abs(prev-v);flat+=d<1.5;edges+=d>25}
  // Center pixel of each 8 by 8 block in a 256-pixel wide image.
  if((p&0x0707)===0x0404)grid[((p>>11)<<5)+((p&255)>>3)]=Math.round(v);
  prev=v
 }
 return {grid,dim:squares/65536-(sum/65536)**2<20,graphic:flat>65280*.72&&edges>65280*.003}
}

export function videoProfile(duration){
 const bins=Array.from({length:8},()=>({valid:0,hits:0}));
 let checkpoint=null,checkpointTime=0,shifts=0;
 let prev=null,moving=0,graphic=0,hits=0,valid=0,distinct=0,anchor;
 return {
  add({grid,dim,graphic:plain},score,t){
   if(dim){prev=null;checkpoint=null;return}
   const bin=bins[Math.max(0,Math.min(7,Math.floor(8*t/duration)))];
   valid++;bin.valid++;
   if(plain)graphic++;
   if(prev){
    let delta=0;
    for(let i=0;i<1024;i++)delta+=Math.abs(grid[i]-prev[i]);
    if(delta>1024*1.3)moving++
   }
   // Slow panning may have almost identical adjacent frames. Check for
   // spatial change over a longer interval, after removing global exposure drift.
   if(!checkpoint||t-checkpointTime>=Math.min(1,duration/4)){
    if(checkpoint){
     let drift=0,changed=0;
     for(let i=0;i<1024;i++)drift+=grid[i]-checkpoint[i];
     for(let i=0;i<1024;i++)if(Math.abs(grid[i]-checkpoint[i]-drift/1024)>20)changed++;
     if(changed>=24)shifts++;
    }
    checkpoint=grid;checkpointTime=t;
   }
   prev=grid;
   if(classify(score)==='strong'){
    hits++;bin.hits++;
    let distance=0;
    if(anchor)for(let i=0;i<1024;i++)distance+=Math.abs(grid[i]-anchor[i]);
    if(!anchor||distance>1024*7){distinct++;anchor=grid}
   }
  },
  finish(base){
   const zones=bins.filter(b=>b.valid>0).length;
   const support=bins.filter(b=>b.hits>=2&&b.hits>=b.valid*.35).length;
   const usable=valid>=Math.ceil(base.count*.6),dynamic=moving>=Math.max(2,valid*.04);
   const widespread=usable&&zones>=5&&support>=3&&hits>=valid*.25&&distinct>=3&&dynamic;
   const graphicStyle=usable&&dynamic&&graphic>=valid*.65;
   let level=base.level;
   const findings=[];
   if(!usable)findings.push('lowDetail');
   else if(widespread){
    level=graphicStyle?'animated':level==='strong'?'strong':'recurring';
    findings.push('across');
   }else if(valid>10&&moving===0&&shifts<2&&hits){
    level='mixed';findings.push('staticVideo');
   }else if(level==='mixed')findings.push('limitedSignal');
   else if(level==='weak')findings.push('below');
   else if(level==='unsure')findings.push('borderline');
   if(graphicStyle)findings.push('graphics');
   return {...base,level,findings,stats:{hits,valid,support,zones}}
  }
 }
}

// Avoid recomputing a prediction only if all RGBA bytes match. Each decoded
// frame still contributes independently to coverage and motion statistics.
export function reuseExact(run){
 let copy,answer;
 return (pixels,lane,time)=>{
  if(copy?.length===pixels.length){
   let i=0;
   for(;i<pixels.length&&copy[i]===pixels[i];i++);
   if(i===pixels.length)return answer;
   copy.set(pixels);
  }else copy=pixels.slice();
  answer=run(pixels,lane,time);return answer
 }
}
export function detailRegions(w,h){
 const short=Math.min(w,h);
 if(short<320)return [];
 const side=Math.max(256,Math.round(.62*short));
 return [[0,0],[1,0],[0,1],[1,1],[.5,.5]].map(([x,y])=>[Math.round(x*(w-side)),Math.round(y*(h-side)),side,side])
}
export function photoReport(main,detail){
 const valid=a=>a.filter(x=>x!==null);
 const hits=a=>a.filter(x=>classify(x)==='strong').length;
 const large=valid(main),small=valid(detail);
 const focus=hits(small),overall=hits(large),count=main.length+detail.length;
 let level=photoLevel(large,main.length);
 const findings=[];
 if(large.length<Math.ceil(main.length*.6))findings.push('lowDetail');
 else if(focus>=2&&level!=='strong'){
  level='partial';findings.push('detailSignal')
 }else if(level==='strong'){
  findings.push('broadSignal');
  if(small.length>=3&&!focus)findings.push('cropsDiffer')
 }else if(focus||overall){level='mixed';findings.push('cropLimit')}
 else if(level==='weak'&&small.filter(x=>x>=.5).length>=2){level='unsure';findings.push('borderline')}
 else findings.push(level==='weak'?'below':'borderline');
 return {level,count,dim:count-small.length-large.length,findings,stats:{hits:focus+overall,valid:large.length+small.length}}
}
export function applyOrigin(report,hint){
 if(!hint)return report;
 return {...report,level:'declared',findings:['metadataNote',...report.findings]}
}
