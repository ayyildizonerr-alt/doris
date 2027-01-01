import {readStore} from './credentials.js';
// This detects a declaration, not a signature. Never read names, display
// free-form fields, search the compressed media payload or fetch embedded URLs.
const decoder=new TextDecoder();
const text=b=>decoder.decode(b);
const source=/\b(?:Iptc4xmpExt|iptcExt):DigitalSourceType(?:\s*=\s*["']|\s*>\s*(?:<rdf:Bag>\s*<rdf:li>\s*)?)https?:\/\/cv\.iptc\.org\/newscodes\/digitalsourcetype\/(?:trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia)(?=["'\s<])/i;
const creator=/^(?:Midjourney|DALL[· -]?E|Stable Diffusion(?: WebUI)?|ComfyUI|Adobe Firefly|InvokeAI|Fooocus|OpenAI Sora|Runway Gen-\d|Google Veo|Kling AI|Pika Labs)(?:$|[\s/]+v?\d)/i;
function xmp(b){
 const s=text(b).replace(/<!--[\s\S]*?-->/g,'');
 return source.test(s)||creator.test((s.match(/\bxmp:CreatorTool(?:\s*=\s*["']|\s*>)([^"'<]{1,100})/i)?.[1]||'').trim())
}
function pngEntry(type,b){
 const end=b.indexOf(0);if(end<=0||end>79)return false;
 const key=text(b.subarray(0,end)).trim().toLowerCase();
 let pos=end+1;
 if(type==='iTXt'){
  if(b[pos]!==0||b[pos+1]!==0)return false;
  pos+=2;
  for(let i=0;i<2;i++){const z=b.indexOf(0,pos);if(z<0)return false;pos=z+1}
 }
 const field=b.subarray(pos);
 if(key==='xml:com.adobe.xmp')return xmp(field);
 if(key==='software')return creator.test(text(field).trim());
 if(key==='parameters'){
  const s=text(field);
  return /\bSteps:\s*\d+/i.test(s)&&/\bSampler:\s*[^,\n]+/i.test(s)&&/\bSeed:\s*-?\d+/i.test(s)
 }
 if(key==='prompt'||key==='workflow')return /"(?:class_type|type)"\s*:\s*"(?:KSampler(?:Advanced)?|SamplerCustom(?:Advanced)?|FluxSampler)"/.test(text(field));
 return false
}
function exif(b){
 const v=new DataView(b.buffer,b.byteOffset,b.length);
 const le=v.getUint16(0)===0x4949;
 if((!le&&v.getUint16(0)!==0x4d4d)||v.getUint16(2,le)!==42)return false;
 const off=v.getUint32(4,le),count=Math.min(512,v.getUint16(off,le));
 for(let j=0;j<count;j++){
  const e=off+2+12*j;
  if(v.getUint16(e,le)!==305||v.getUint16(e+2,le)!==2)continue;
  const n=v.getUint32(e+4,le),start=v.getUint32(e+8,le);
  if(n>4&&n<=256&&start+n<=b.length)return creator.test(text(b.subarray(start,start+n)).replace(/\0.*$/s,'').trim())
 }
 return false
}
const cap=1536*1024;
// A file picker can supply a misleading extension. Determine the container
// from its header. Only inspect structured fields; do not infer anything
// from a missing EXIF entry, a filename, resolution or a color profile.
export async function photoOrigin(file){
 const info={format:'',declared:false,c2pa:false,action:false,limited:false};
 let left=cap;
 const read=async(a,b)=>new Uint8Array(await file.slice(a,b).arrayBuffer());
 function store(b){
  const result=readStore(b);
  info.c2pa||=result.present;info.action||=result.declared
 }
 function metadata(type,b){
  try{
   if(type==='exif'){
    const offset=text(b.subarray(0,6))==='Exif\0\0'?6:0;
    info.declared||=exif(b.subarray(offset))
   }else if(type==='xmp')info.declared||=xmp(b);
   else if(type==='tEXt'||type==='iTXt')info.declared||=pngEntry(type,b);
   else if(type==='store')store(b)
  }catch{info.limited=true}
 }
 try{
  const head=await read(0,32),d=new DataView(head.buffer);
  if(d.getUint16(0)===0xffd8){
   info.format='JPEG';
   const bytes=await read(0,cap),v=new DataView(bytes.buffer);
   let p=2,boxes=0,group;
   while(p+4<=bytes.length&&bytes[p]===255&&boxes++<512){
    const code=bytes[p+1],n=v.getUint16(p+2),end=p+2+n;
    if(code===218||code===217)break;
    if(code===255){p++;continue}
    if(n<2||end>bytes.length){info.limited=true;break}
    const b=bytes.subarray(p+4,end);
    if(code===225){
     if(text(b.subarray(0,29))==='http://ns.adobe.com/xap/1.0/\0')metadata('xmp',b.subarray(29));
     if(text(b.subarray(0,6))==='Exif\0\0')metadata('exif',b)
    }else if(code===235&&b.length>=16&&b[0]===74&&b[1]===80&&text(b.subarray(12,16))==='jumb'){
     // JPEG XT APP11 repeats the superbox length and type in each fragment.
     const id=v.getUint16(p+6),seq=v.getUint32(p+8),length=v.getUint32(p+12);
     if(seq===1)group={id,seq:0,length,size:0,parts:[]};
     if(group&&id===group.id&&seq===group.seq+1&&length===group.length&&length<=cap){
      const part=b.subarray(seq===1?8:16);
      group.parts.push(part);group.size+=part.length;group.seq=seq;
      if(group.size===length){
       const all=new Uint8Array(length);let i=0;
       for(const fragment of group.parts){all.set(fragment,i);i+=fragment.length}
       store(all);group=null
      }
     }
    }
    p=end
   }
   if(group||boxes>512)info.limited=true
  }else{
   const png=d.getUint32(0)===0x89504e47&&d.getUint32(4)===0x0d0a1a0a;
   const webp=text(head.subarray(0,4))==='RIFF'&&text(head.subarray(8,12))==='WEBP';
   if(!png&&!webp)return {...info,limited:true};
   info.format=webp?'WebP':'PNG';
   const tags=webp?{'EXIF':'exif','XMP ':'xmp','C2PA':'store'}:{eXIf:'exif',tEXt:'tEXt',iTXt:'iTXt',caBX:'store'};
   // Skip over compressed image chunks to find trailing WebP metadata.
   const end=webp?Math.min(file.size,d.getUint32(4,true)+8):file.size;
   let p=webp?12:8,j=0,window,start;
   while(p+8<=end&&j++<512){
    if(!window||p+8>start+window.length){
     start=p;window=await read(p,Math.min(end,p+8192))
    }
    const h=window.subarray(p-start,p-start+8);
    const type=text(h.subarray(png?4:0,png?8:4));
    const n=new DataView(h.buffer,h.byteOffset,8).getUint32(png?0:4,webp);
    const next=p+8+n+(png?4:n%2);
    if(next>end){info.limited=true;break}
    if(png&&type==='IEND')break;
    if(Object.hasOwn(tags,type)){
     if(n<=left){left-=n;metadata(tags[type],await read(p+8,p+8+n))}
     else info.limited=true
    }
    p=next
   }
   if(j>512)info.limited=true
  }
 }catch{info.limited=true}
 info.declared||=info.action;
 return info
}
async function movie(file){
 let boxes=0,left=cap;
 const read=async(a,b)=>new Uint8Array(await file.slice(a,b).arrayBuffer());
 async function walk(start,end,depth){
  if(depth>6)return false;
  for(let p=start;p+8<=end&&boxes++<128;){
   const head=await read(p,Math.min(p+32,end)),v=new DataView(head.buffer);
   const name=text(head.subarray(4,8));
   let len=v.getUint32(0)||end-p,skip=8;
   if(len===1){if(v.getUint32(8)!==0)return false;len=v.getUint32(12);skip=16}
   if(len<skip||len>end-p)return false;
   const begin=p+skip,next=p+len;
   if(['moov','udta','meta','ilst'].includes(name)){
    if(await walk(begin+(name==='meta'?4:0),next,depth+1))return true
   }else if(['XMP_','uuid','©too','�too'].includes(name)&&len<=left){
    left-=len;const block=await read(begin,next);
    if(name==='XMP_'&&xmp(block))return true;
    if(name==='uuid'&&Array.from(block.subarray(0,16),x=>x.toString(16).padStart(2,'0')).join('')==='be7acfcb97a942e89c71999491e3afac'&&xmp(block.subarray(16)))return true;
    if(name.endsWith('too')&&text(block.subarray(4,8))==='data'&&creator.test(text(block.subarray(16)).replace(/\0+$/,'').trim()))return true
   }
   p=next
  }
  return false
 }
 return walk(0,file.size,0)
}
export async function originHint(file){
 try{
  const header=new Uint8Array(await file.slice(0,32).arrayBuffer());
  if(text(header.subarray(4,8))==='ftyp')return await movie(file);
  if(header[0]===0x1a)return false;
  return (await photoOrigin(file)).declared
 }catch{return false}
}
