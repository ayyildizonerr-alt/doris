// Local C2PA *declaration* reader. This intentionally does not assign
// authenticity, validate certificates, follow a URL or load remote stores.
// Only read typed action fields in bounded JUMBF/CBOR or JSON assertions.
const decode=new TextDecoder('utf-8',{fatal:true});
const text=b=>decode.decode(b);
const ai=/^https?:\/\/cv\.iptc\.org\/newscodes\/digitalsourcetype\/(?:trainedAlgorithmicMedia|compositeWithTrainedAlgorithmicMedia)$/i;
const suffix=[0,17,0,16,128,0,0,170,0,56,155,113];
function actions(data){
 return Array.isArray(data?.actions)&&data.actions.some(a=>
  typeof a?.action==='string'&&a.action.startsWith('c2pa.')&&
  typeof a.digitalSourceType==='string'&&ai.test(a.digitalSourceType))
}
function cbor(b){
 // Bounded CBOR with definite strings and both map/array encodings. Skip binary payloads and irrelevant scalars.
 let i=0,items=0;
 const take=n=>{
  if(!Number.isSafeInteger(n)||n<0||n>b.length-i)throw Error();
  i+=n;return b.subarray(i-n,i)
 };
 function read(depth){
  if(depth>12||++items>4096)throw Error();
  const h=take(1)[0],type=h>>5,arg=h&31;
  const open=arg===31&&(type===4||type===5);
  if(arg>=28&&!open)throw Error();
  let n=arg;
  if(arg>=24&&!open){
   n=0;for(const octet of take(1<<(arg-24)))n=n*256+octet
  }
  if(type===2||type===3){
   const s=take(n);return type===3&&n<=512?text(s):null
  }
  if(type===6)return read(depth+1);
  if(type!==4&&type!==5)return null;
  if(n>1024)throw Error();
  const out=type===4?[]:Object.create(null);
  for(let j=0;open||j<n;j++){
   if(open&&b[i]===255){i++;break}
   if(j>=1024)throw Error();
   const item=read(depth+1);
   if(type===4)out.push(item);
   else{
    const value=read(depth+1);
    if(typeof item==='string'){
     if(Object.hasOwn(out,item))throw Error();
     out[item]=value
    }
   }
  }
  return out
 }
 const root=read(0);
 if(i!==b.length)throw Error();
 return root
}
function box(b,p){
 if(p+8>b.length)throw Error();
 const len=new DataView(b.buffer,b.byteOffset+p,4).getUint32(0);
 if(len<8||len>b.length-p)throw Error();
 return {tag:text(b.subarray(p+4,p+8)),body:b.subarray(p+8,p+len),next:p+len}
}
function descriptor(b){
 const desc=box(b,0),s=desc.body;
 if(desc.tag!=='jumd'||s.length<18||!suffix.every((v,i)=>v===s[i+4])||!(s[16]&2))return null;
 const z=s.subarray(17,273).indexOf(0);
 if(z<1)return null;
 return {type:text(s.subarray(0,4)),label:text(s.subarray(17,17+z)),rest:b.subarray(desc.next)}
}
export function readStore(bytes){
 const result={present:false,declared:false};
 let count=0;
 function walk(b,depth,expected){
  for(let pos=0;pos<b.length;){
   if(++count>512)throw Error();
   const part=box(b,pos);pos=part.next;
   if(depth===4){
    if(part.tag!==expected||part.body.length>128*1024)continue;
    if(part.tag==='cbor'&&actions(cbor(part.body)))return true;
    if(part.tag==='json'&&actions(JSON.parse(text(part.body))))return true;
    continue
   }
   if(part.tag!=='jumb')continue;
   const desc=descriptor(part.body);
   if(!desc)continue;
   const {type,label,rest}=desc;
   if(depth===0){
    if(type!=='c2pa'||label!=='c2pa')continue;
    result.present=true
   }else if(depth===1&&!['c2ma','c2um','c2cm'].includes(type))continue;
   else if(depth===2&&(type!=='c2as'||label!=='c2pa.assertions'))continue;
   else if(depth===3&&!['cbor','json'].includes(type))continue;
   else if(depth===3&&!/^c2pa\.actions(?:\.v2)?(?:__\d+)?$/.test(label))continue;
   if(walk(rest,depth+1,type))return true
  }
  return false
 }
 try{result.declared=walk(bytes,0)}catch{/* Unsupported or broken data is not evidence. */}
 return result
}
