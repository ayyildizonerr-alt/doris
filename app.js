import {photoEvidence} from './photo-result.js';
import {collection,showSource} from './collection.js';
import {contextAlerts} from './contexts.js';
import {turkiyeSources,adviceTR} from './turkiye.js';
import {limits,validate} from './selection.js';
import {icon} from './icons-v2.js?v=441';
import {words,langs,names} from './languages.js?v=441';
import {references} from './content.js?v=441';
import {explanation} from './analyzer-v2.js?v=441';
import {check} from './risk.js?v=441';
import {inspect} from './inspect.js?v=441';
const $=id=>document.getElementById(id),el=(tag,cl='',content='')=>{
 const x=document.createElement(tag);x.className=cl;if(content)x.textContent=content;return x;
};
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
const lang=get('doris.locale')||navigator.language.slice(0,2);
let li=langs.includes(lang)?langs.indexOf(lang):1;
const t=k=>words[k]?.[li]||k;
const modes=['message','photo','video'],hashes=['analiz','fotograf','video','gecmis','rehber','gizlilik','kaynaklar'];
const icons=['bubble','image','film'];
let page=0,kind='message',current=null,url=null,controller=null,last=null,group=0,toastTime,serial=0,weights;
const dark=()=>document.documentElement.classList.contains('dark');
function notify(s){$('toast').hidden=false;$('toast').textContent=s;clearTimeout(toastTime);toastTime=setTimeout(()=>$('toast').hidden=true,3200)}
function fill(x,ic,key){
 x.replaceChildren(icon(ic),el('span','',t(key)));return x;
}
function button(ic,key,fn,cl='text'){
 const b=fill(el('button',cl),ic,key);b.onclick=fn;return b;
}
function link(i,key,ic,active){
 const a=fill(el('a',active?'active':''),ic,key);
 a.href='#'+hashes[i];if(active)a.setAttribute('aria-current','page');return a;
}
function theme(){
 const btn=$('theme');btn.replaceChildren(icon(dark()?'sun':'moon'));btn.setAttribute('aria-label',t('theme'));btn.title=t('theme');
}
document.documentElement.classList.toggle('dark',get('doris.theme')==='dark');
$('theme').onclick=()=>{document.documentElement.classList.toggle('dark');put('doris.theme',dark()?'dark':'light');theme()};
for(const [i,name] of names.entries())$('lang').add(new Option(name,langs[i]));
$('lang').onchange=()=>{li=$('lang').selectedIndex;group=0;put('doris.locale',langs[li]);draw()};
document.querySelectorAll('[data-icon]').forEach(x=>x.replaceChildren(icon(x.dataset.icon)));
function draw(){
 document.documentElement.lang=langs[li];$('lang').selectedIndex=li;$('lang').setAttribute('aria-label',t('lang'));
 $('locale').textContent=langs[li].toUpperCase();theme();
 document.querySelectorAll('[data-t]').forEach(x=>x.textContent=t(x.dataset.t));
 $('nav').replaceChildren(link(0,'nav','scan',page<3),link(3,'hist','history',page===3),link(4,'guide','book',page>=4));
 $('home').hidden=page>=3;$('other').hidden=page<3;
 document.title='DORİS · '+t(page<3?kind:page===3?'hist':'guide');
 if(page>=3){secondary();return}
 const prefix='mpv'[page], [a,b]=t(prefix+'Title').split('~');
 $('heading').replaceChildren(a,el('span','',b));$('intro').textContent=t(prefix+'Intro');
 $('tabs').replaceChildren(...modes.map((key,i)=>link(i,key,icons[i],i===page)));
 $('text').placeholder=t('hint');$('message').hidden=!!page;$('media').hidden=!page;
 if(page){
  $('deviceFiles').hidden=typeof window.showOpenFilePicker!=='function'||window.self!==window.top;
  $('pastePhoto').hidden=page!==1;
  $('photoTarget').placeholder=t('pasteGuide');$('photoTarget').setAttribute('aria-label',t('pastePhoto'));
  // The link out of an embedded browser points at this page's own address, wherever the site is hosted.
  $('launch').href=location.origin+location.pathname+'?v=61&mod='+hashes[page];
  $('pageLink').setAttribute('aria-label',t('copyLink'));
  $('file').accept=page===1?'image/*':'video/*';
  $('file').setAttribute('aria-label',t(kind+'Pick'));
  $('otherFile').setAttribute('aria-label',t('manualPicker'));
  $('pickLabel').textContent=t(kind+'Pick');
  $('types').textContent=limits[kind].formats+' · '+limits[kind].mb+' MB · ≥160 px'+(page===2?' · 0.5 s – 4 h':'');
  $('info').textContent=t(kind+'Info');photoOptions()
 }
 count();examples();busy();showResult(false)
}
function photoOptions(){
 const photo=page===1,dual=photo&&$('dual').checked;
 $('photoOptions').hidden=!photo;
 $('modeHelp').textContent=t(dual?'dualHelp':'singleHelp');
 $('size').textContent=t(photo?'modelFiles':'size')+' · '+(dual?'≈72 MB':'≈25 MB');
}
$('dual').onchange=()=>{
 if(!controller&&page===1){clearResult();feedback();photoOptions()}
};
function count(){
 const n=$('text').value.length;$('count').textContent=n+' / 5000';$('count').classList.toggle('over',n>5000);
 $('clear').hidden=!n;$('text').setAttribute('aria-invalid',n>5000?'true':'false');
}
function changeText(s){$('text').value=s;edited();$('text').focus()}
function edited(){count();clearResult();$('status').textContent=''}
$('text').oninput=edited;$('clear').onclick=()=>changeText('');
$('text').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run()}};
$('paste').onclick=async()=>{
 const turn=serial;
 try{const s=await navigator.clipboard.readText();if(turn===serial&&s)changeText(s);else if(!s)throw Error()}
 catch{$('text').focus();notify(t('clipboard'))}
};
function clearResult(){last=null;$('output').hidden=true;$('output').replaceChildren();$('examples').hidden=!!controller}
let pickerTimer,decodeTimer;
function feedback(key='',type=''){
 const status=$('status');status.className=type;status.textContent=key?t(key):'';
 if(key==='tooBig')status.textContent+=' '+limits[kind].mb+' MB.';
}
function hint(open){
 $('pickerHelp').hidden=!open;$('helpButton').setAttribute('aria-expanded',String(open));
 $('pageLink').hidden=true;
}
function cleanup(){
 serial++;clearTimeout(pickerTimer);clearTimeout(decodeTimer);
 controller?.abort();controller=null;clearResult();feedback();hint(false);$('pasteArea').hidden=true;$('photoTarget').value='';
 const old=$('player').firstChild;
 if(old){old.onerror=old.onload=old.onloadedmetadata=null;old.pause?.();old.removeAttribute('src');old.load?.()}
 $('player').replaceChildren();if(url)URL.revokeObjectURL(url);url=current=null;
 $('preview').hidden=true;$('pickBox').hidden=false;
 $('file').value='';$('otherFile').value='';$('filename').textContent='';busy()
}
function fileChosen(f){
 if(!f||controller||page<1||page>2)return;
 cleanup();
 const problem=validate(kind,f);
 if(problem){feedback(problem,'error');return}
 const p=el(page===1?'img':'video'),turn=serial,video=page===2;
 let ready=false;
 function fail(key){
  if(turn!==serial)return;
  cleanup();feedback(key,'error');
 }
 function decoded(){
  if(turn!==serial||ready)return;
  const w=video?p.videoWidth:p.naturalWidth,h=video?p.videoHeight:p.naturalHeight;
  if(!w||!h)return fail(kind+'Decode');
  if(Math.min(w,h)<160||w*h>55000000)return fail('resolution');
  if(video&&(!Number.isFinite(p.duration)||p.duration<.5||p.duration>14400))return fail('duration');
  ready=true;clearTimeout(decodeTimer);current=f;
  $('filename').textContent+=' · '+w+' × '+h;
  feedback('fileReady','ready');busy()
 }
 if(video){p.controls=true;p.playsInline=true;p.preload='metadata';p.onloadedmetadata=decoded}
 else{p.alt=t('photo');p.onload=decoded}
 p.onerror=()=>fail(kind+'Decode');
 $('preview').hidden=false;$('pickBox').hidden=true;
 $('filename').textContent=f.name+' · '+(f.size/1e6).toFixed(2)+' MB';
 feedback('opening','ready');$('player').append(p);
 decodeTimer=setTimeout(()=>fail(kind+'Decode'),25000);
 try{url=URL.createObjectURL(f);p.src=url;if(video)p.load()}catch{fail('format')}
}
function manualPaste(){
 $('pasteArea').hidden=false;
 $('photoTarget').value='';$('photoTarget').focus();
 feedback('pasteGuide','ready')
}
$('pastePhoto').onclick=async()=>{
 const turn=++serial;
 if(!navigator.clipboard?.read){manualPaste();return}
 try{
  const items=await navigator.clipboard.read();
  for(const item of items){
   const mime=item.types.find(m=>/^image\/(png|jpeg|webp|avif)$/i.test(m));
   if(!mime)continue;
   const blob=await item.getType(mime);
   if(turn===serial)fileChosen(new File([blob],'image.'+mime.split('/')[1],{type:mime}));
   return
  }
 }catch{}
 if(turn===serial)manualPaste()
};
$('photoTarget').onbeforeinput=e=>e.preventDefault();
$('photoTarget').oninput=()=>{$('photoTarget').value=''};
$('deviceFiles').onclick=async()=>{
 const turn=++serial;
 try{
  const [handle]=await window.showOpenFilePicker({multiple:false});
  const item=await handle.getFile();
  if(turn===serial)fileChosen(item);
 }catch(e){
  if(turn===serial&&e.name!=='AbortError'){hint(true);$('otherFile').focus()}
 }
};
for(const input of [$('file'),$('otherFile')]){
 input.addEventListener('click',()=>{
  const started=++serial;clearTimeout(pickerTimer);feedback('openingPicker','ready');
  pickerTimer=setTimeout(()=>{
   if(started===serial&&!current&&!controller&&!$('pickBox').hidden){hint(true);feedback('stuck','error')}
  },2000);
 });
 input.addEventListener('change',()=>{
  clearTimeout(pickerTimer);const chosen=input.files?.[0];
  if(chosen)fileChosen(chosen);else feedback()
 });
 input.addEventListener('cancel',()=>{clearTimeout(pickerTimer);feedback()})
}
$('helpButton').onclick=()=>hint($('pickerHelp').hidden);
$('pageLink').onclick=()=>{$('pageLink').select()};
$('copyLink').onclick=async()=>{
 const link=$('launch').href;
 const field=$('pageLink');field.hidden=false;field.value=link;field.setAttribute('aria-label',t('copyLink'));
 try{await navigator.clipboard.writeText(link);notify(t('copiedOutside'))}
 catch{field.focus();field.select();notify(t('manualCopy'))}
};
$('launch').onclick=()=>{hint(true);$('pageLink').hidden=false;$('pageLink').value=$('launch').href};

$('remove').onclick=()=>{cleanup();$('file').focus()};
$('media').ondragover=e=>{e.preventDefault();$('drop').classList.add('hover')};
$('media').ondragleave=()=>$('drop').classList.remove('hover');
$('media').ondrop=e=>{e.preventDefault();$('drop').classList.remove('hover');fileChosen(e.dataTransfer.files[0])};
document.addEventListener('paste',e=>{
 if((page===1||page===2)&&!controller&&e.clipboardData?.files?.length){
  e.preventDefault();fileChosen(e.clipboardData.files[0])
 }
});
const demos=[['cam','photo.jpg','image/jpeg'],['gen','ai.png','image/png'],['clip','selale.mp4','video/mp4']];
async function loadDemo(b,name,mime){
 if(controller)return;
 const turn=++serial;clearTimeout(pickerTimer);b.disabled=true;feedback('opening','ready');
 try{
  const r=await fetch('./samples/'+name);if(!r.ok)throw Error();
  const data=await r.blob();
  if(turn===serial){
   fileChosen(new File([data],name.split('/').pop(),{type:mime}));
   $('preview').scrollIntoView({block:'center'})
  }
 }catch{if(turn===serial)feedback('fail','error')}finally{b.disabled=false}
}
function examples(){
 $('examples').hidden=!!last||!!controller;
 $('more').hidden=page!==0;$('cards').replaceChildren();
 $('collection').replaceChildren();
 if(page===1||page===2)$('collection').append(collection(kind,li,t,el,loadDemo));
 if(!page&&li===0&&[1,3,4].includes(group)){
  for(const [ic,title,msg] of (group===3?[
   ['alert','Soruşturma iddiası','Adınız FETÖ dosyasında geçiyor, hemen bu numaraya geri dönüş yapın.'],
   ['lock','Kod talebi','Güvenlik birimi, size gelen kodu okuyabilir misiniz?'],
   ['clock','Planlı bakım','24 Ekim 03.00–05.00 arası planlı bakım yapılacaktır. Bilginize.']
  ]:group===4?[
   ['box','Adres güncelleme','Kargonuz adres hatası nedeniyle teslim edilemedi. 1,90 TL adres güncelleme ücretini ödeyin: kargo-adres-guncelle.example'],
   ['bubble','Hesap uyarısı','WhatsApp hesabın kapanmasın diye bu mesajı 10 kişiye ilet.'],
   ['book','Ödev mesajı','Kod örneğini sınıf grubuna iletir misin?']
  ]:[
   ['wallet','HGS borcu','Geçiş ücreti bildirimi. Sorgulama için otoyol.example'],
   ['box','Evde paketleme','Evde paketleme başvurunuz onaylandı. Kimliğinizin iki yüzünü WhatsApp’tan gönderin.'],
   ['alert','Sahte dosya bildirimi','Hakkınızda MASAK dosyası var. Hukuk büromuzla iletişime geçin.']
  ])){
   const b=el('button','sample '+ic),v=el('span','badge'),label=el('span','sampleLabel');
   v.append(icon(ic));label.append(el('b','',title),el('span','excerpt',msg));
   b.append(v,label);b.onclick=()=>changeText(msg);$('cards').append(b)
  }
 }else if(!page)for(const k of (group?['gift','life','clock']:['bank','box','person'])){
  const b=el('button','sample '+k),v=el('span','badge'),label=el('span','sampleLabel');
  v.append(icon(k));label.append(el('b','',t(k)),el('span','excerpt',t(k+'Msg')));
  b.append(v,label);b.onclick=()=>changeText(t(k+'Msg'));$('cards').append(b)
 }else for(const [k,name,mime]of (page===1?demos.slice(0,2):page===2?demos.slice(2):[])){
  const b=button(icons[page],k,()=>loadDemo(b,name,mime),'sample demo');$('cards').append(b)
 }
}
$('more').onclick=()=>{group=(group+1)%(li===0?5:2);examples()};
function busy(){
 const loading=!!controller;$('run').hidden=!!page&&!current&&!loading;fill($('run'),loading?'close':'search',loading?'stop':page?'runFile':'run');
 $('run').classList.toggle('cancel',loading);$('progress').hidden=!loading||!page;
 if(!loading){
  $('eta').hidden=true;$('quick').hidden=true;$('earlyLevel').textContent=''
 }else if(!$('quick').hidden)$('earlyLevel').textContent=t($('earlyLevel').dataset.kind);
 $('examples').hidden=!!last||loading;
 for(const id of ['text','clear','paste','remove','file','otherFile','dual'])$(id).disabled=loading;
}
async function loadWeights(signal){
 if(weights)return weights;
 const timeout=new AbortController(),cancel=()=>timeout.abort(),timer=setTimeout(cancel,8000);
 signal.addEventListener('abort',cancel);
 try{
  const r=await fetch('./sms-v4.bin',{signal:timeout.signal});if(!r.ok)throw Error();
  const w=new Float32Array(await r.arrayBuffer());if(w.length!==262145||!w.every(Number.isFinite))throw Error();
  weights=w;return w;
 }catch{return null}
 finally{clearTimeout(timer);signal.removeEventListener('abort',cancel)}
}
async function run(){
 if(controller){controller.abort();controller=null;busy();feedback('cancelled');return}
 if(page&&!current)return;
 const raw=$('text').value;
 if(!page&&(!/[\p{L}\p{N}]/u.test(raw)||raw.length>5000)){$('status').textContent=t('bad');$('text').focus();return}
 clearResult();serial++;feedback();
 const job=controller=new AbortController();busy();$('progress').removeAttribute('value');$('status').textContent=t('loaded');
 try{
  let r;
  if(!page){
   const w=await loadWeights(job.signal);if(job.signal.aborted)return;
   r={...check(raw,w),fallback:!w};
  }else{
   $('player').querySelector('video')?.pause();
   let started=0;
   r=await inspect(kind,current,$('player').firstChild,job.signal,(key,n,d,at,duration)=>{
    if(job.signal.aborted)return;
    if(key==='preliminary'){
     $('earlyLevel').dataset.kind=at;$('earlyLevel').textContent=t(at);
     const noteKey=duration==='start'?'startNote':'earlyNote';
     $('earlyNote').dataset.t=noteKey;$('earlyNote').textContent=t(noteKey);
     $('quick').hidden=false;
     const rect=$('quick').getBoundingClientRect();
     if(rect.top>0&&rect.bottom>innerHeight)$('quick').scrollIntoView({block:'center'});
     return
    }
    const progress=$('progress'),eta=$('eta');
    progress.setAttribute('aria-label',t(key));
    eta.hidden=true;
    if(!d){progress.removeAttribute('value');$('status').textContent=t(key);return}
    progress.max=d;progress.value=n;
    const pct=Math.floor(n/d*100);
    let status=t(key);
    if(key==='loaded'||key==='assessing'||key==='loadingSecond')status+=' '+pct+'%';
    if(key==='working'||key==='checkingViews'){
     const model=key==='checkingViews'?'PE-Small':'PE-Tiny';
     status=model+' · '+t('working')+' '+n+' / '+d
    }
    if(key==='scanning'){
     if(!started)started=performance.now();
     status+=' · '+n+' / '+d+' · '+pct+'%';
     eta.hidden=false;
     const estimate=(performance.now()-started)*.001*(d-n)/Math.max(1,n);
     eta.textContent=timestamp(at)+' / '+timestamp(duration)+(n>=5&&n<d?' · '+t('remaining')+' '+timeLeft(estimate):'');
    }
    $('status').textContent=status;
   },$('dual').checked);
  }
  if(job.signal.aborted)return;
  last={...r,at:Date.now(),kind};$('status').textContent='';showResult(true)
 }catch(e){
  if(!job.signal.aborted)feedback(['limited','format','codec','incomplete'].includes(e.message)?e.message:page?'fail':'bad','error')
 }finally{if(controller===job){controller=null;busy()}}
}
$('run').onclick=()=>run();
const historyKey='doris.summaries.v1';
const levels=['high','caution','notice','unclear','mixed','weak','strong','unsure','declared','animated','recurring','partial','likely'];
function read(){
 try{
  const data=JSON.parse(get(historyKey));
  return data.filter(q=>q&&(!q.kind||modes.includes(q.kind))&&levels.includes(q.level)&&Number.isFinite(q.at)&&q.at>0&&q.at<9e13).slice(0,30).map(q=>({
   at:q.at,kind:modes.includes(q.kind)?q.kind:'message',level:q.level,
   focus:q.focus===true,count:Number.isSafeInteger(q.count)&&q.count>0?q.count:null,codes:Array.isArray(q.codes)?q.codes.filter(k=>typeof k==='string'&&Object.hasOwn(words,k)).slice(0,12):[]
  }))
 }catch{return []}
}
function write(rows){if(put(historyKey,JSON.stringify(rows.slice(0,30))))return true;notify(t('storage'));return false}
const clock=n=>[Math.floor(n/3600)||null,Math.floor(n/60)%60,Math.floor(n%60)].filter(x=>x!==null).map(x=>String(x).padStart(2,'0')).join(':');
const timestamp=s=>clock(Math.max(0,s))+'.'+String(Math.floor((Math.max(0,s)*1000+.00001)%1000)).padStart(3,'0');
const timeLeft=s=>clock(Math.ceil(s));
const note=key=>el('p','note',t(key));
function showResult(scroll){
 if(!last)return;
 const {level,codes,at,kind,fallback,count:total,dim,duration,findings=[],stats}=last,x=$('output');
 x.hidden=false;$('examples').hidden=true;
 // The caution advice names a link only when the message has one.
 const message=kind==='message',advice=!message?'verify':level==='caution'&&!codes.includes('link')?'cautionPlain':level+'Text';
 const title=el('div','headline '+level),copy=el('div');
 copy.append(el('small','',t('result')+' · '+t(kind)),el('h2','',t(level)));
 title.append(icon(level==='high'?'alert':['unclear','weak','notice'].includes(level)?'info':'warn'),copy);
 x.replaceChildren(title);
 if(fallback)x.append(note('modelDown'));
 const detailText=kind==='photo'?[]:findings.map(t);
 const custom=message&&li===0&&level==='high'&&contextAlerts($('text').value)[0]?.note;
 if(message){
  if(codes.length){
   x.append(el('h3','',t('why')));const flags=el('ul','flags');
   for(const k of codes){
    const liItem=el('li'),detail=el('details');
    detail.append(el('summary','',t(k)),el('p','note',li===0&&k!=='stat'?explanation($('text').value,k):t(k+'Tip')));
    if(codes.length===1)detail.open=true;
    liItem.append(detail);flags.append(liItem);
   }
   x.append(flags)
  }
  const local=li===0&&level==='high'&&adviceTR($('text').value);
  x.append(el('h3','',t('advice')),el('p','',custom||(local?local[1]:t(advice))));
  if(local)x.append(sourceLink(turkiyeSources[local[0]]));
  x.append(note('limit'));
 }else{
  if(kind==='photo'){
   detailText.push(...photoEvidence(last,t,el,x),...showSource(last,t,el,sourceLink,x))
  }else{
   const sourceLines=showSource(last,t,el,sourceLink,x);
   const summary=el('div','scanSummary');
   summary.append(el('b','',t('complete')+' · '+total+' / '+total),el('span','',timestamp(duration)));
   x.append(summary);
   if(dim)x.append(note(t('dim')+' '+dim))

   if(stats?.valid){
    detailText.push(t('frameHits')+' · '+stats.hits+' / '+stats.valid);
    if(findings.includes('across'))detailText.push(t('repeatZones')+' · '+stats.support+' / '+stats.zones)
   }
   if(detailText.length){
    const box=el('section','evidence');
    box.append(el('h3','',t('why')));
    for(const line of detailText)box.append(el('p','',line));
    x.append(box)
   }
   detailText.push(...sourceLines);
  }
  x.append(el('p','',t('verify')));
  const limits=el('details','moreDetails');
  limits.append(el('summary','',t('method')),note(kind==='video'?'videoMethod':'photoMethod'),note(kind==='video'?'videoLimits':'photoInfo'),note('real'),note('compareInfo'));
  if(last.models?.length===2)limits.append(note('dualMethod'));
  x.append(limits)
 }
 const tools=el('div','actions');
 const save=button('save','save',()=>{
  if(write([{at,kind,level,count:kind==='video'?total:undefined,codes:codes||[]},...read().filter(q=>q.at!==at)])){notify(t('saved'));showResult(false)}
 });
 if(read().some(q=>q.at===at)){fill(save,'check','saved');save.disabled=true}
 tools.append(save,button('copy','copy',async()=>{
  const text=['DORİS · '+t(kind),t(level),...(codes||[]).map(t),...detailText,custom||t(advice),t(message?'limit':kind==='video'?'videoLimits':'photoInfo'),...(kind==='video'?[t('complete')+' '+total+' / '+total]:[])].join('\n');
  try{await navigator.clipboard.writeText(text);notify(t('copied'))}
  catch{const ta=el('textarea','manual');ta.value=text;ta.readOnly=true;x.append(ta);ta.select()}
 }),button('plus','new',()=>{cleanup();$('text').value='';count();(page?$('file'):$('text')).focus();$('panel').scrollIntoView({block:'center'})},'primary small'));
 x.append(tools);
 if(scroll){x.focus({preventScroll:true});x.scrollIntoView({block:'start'})}
}
function historyPage(root){
 const rows=read();
 root.append(el('h1','',t('hist')),el('p','',t('historyInfo')));
 if(!rows.length){const none=el('div','panel blank');none.append(icon('history'),el('h2','',t('empty')),link(0,'nav','scan',false));root.append(none);return}
 const list=el('div','panel pad');
 for(const row of rows){
  const item=el('article','record'),summary=el('div');
  summary.append(el('small','',t(row.kind)+' · '+new Date(row.at).toLocaleString(langs[li])),el('h3',row.level,t(row.level)));
  if(row.kind==='video')summary.append(note(row.count?t('complete')+' · '+row.count+' / '+row.count:row.focus?'focusInfo':'previous'));
  if(row.codes.length)summary.append(el('p','note',row.codes.map(t).join(' · ')));
  item.append(icon(icons[modes.indexOf(row.kind)]),summary,button('trash','delete',()=>{
    if(confirm(t('delete')+'? '+t('confirm'))&&write(read().filter(v=>v.at!==row.at)))secondary()
  }));list.append(item)
 }
 root.append(list,button('trash','erase',()=>{if(confirm(t('erase')+'? '+t('confirm'))&&write([]))secondary()}))
}
function sourceLink([name,href]){
 const a=el('a','reference',name);a.href=href;a.target='_blank';a.rel='noopener noreferrer';a.prepend(icon('book'));return a
}
function secondary(){
 const root=$('other');root.replaceChildren();
 if(page===3){historyPage(root);return}
 root.append(el('h1','',t('guide')));
 const guide=el('div','panel pad');root.append(guide);
 for(const [key,...lines]of [['advice','extra','highText'],['help','recover'],['method','modelText','evidence'],['photo','photoMethod','dualMethod','photoInfo','real'],['video','videoInfo','videoLimits'],['privacy','data','historyInfo'],['sources']]){
  const section=el('section','guide');
  section.append(el('h2','',t(key)));
  lines.forEach(k=>section.append(el('p','',t(k))));
  if(key==='sources'){
   const local=el('div','refs turkiye');
   for(const item of turkiyeSources)local.append(sourceLink(item));
   section.append(el('h3','','Türkiye'),local);
   const links=el('div','refs');
   links.append(sourceLink([t('credits09'),'./samples/p09/attribution.txt']));
   for(const [name,href]of references){
    const a=el('a','',name);a.href=href;a.target='_blank';a.rel='noopener noreferrer';links.append(a)
   }
   section.append(el('h3','',['Diğer kaynaklar','Other sources','Weitere Quellen','Autres sources','Otras fuentes'][li]),links)
  }
  guide.append(section);
  if((page===5&&key==='privacy')||(page===6&&key==='sources'))requestAnimationFrame(()=>section.scrollIntoView({block:'start'}))
 }
}
const routeName=()=>location.hash.slice(1)||new URLSearchParams(location.search).get('mod')||'analiz';
function route(name=routeName()){
 cleanup();page=Math.max(0,hashes.indexOf(name));kind=modes[page]||'message';
 $('text').value='';draw();window.scrollTo(0,0)
}
// Embedded viewers may intercept hash navigation. Render immediately after a real tap.
document.addEventListener('click',event=>{
 const a=event.target.closest('a[href^="#"]');
 if(!a||event.defaultPrevented||event.button!==0||event.shiftKey||event.ctrlKey||event.metaKey||event.altKey)return;
 const name=a.getAttribute('href').slice(1);
 if(!hashes.includes(name))return;
 event.preventDefault();
 if(hashes[page]===name)return;
 try{history.pushState(null,'','#'+name)}catch{}
 route(name);
});
const syncRoute=()=>{if(hashes[page]!==routeName())route()};
window.addEventListener('popstate',syncRoute);
window.addEventListener('hashchange',syncRoute);
window.addEventListener('pagehide',()=>{cleanup();$('text').value='';count()});
route();
