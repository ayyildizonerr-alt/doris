import * as ort from './ort-1.23.2.mjs';
import parts from './parts.js?v=60';
const sigmoid=x=>1/(1+Math.exp(-x));
export async function assets(read,progress=()=>{},model='tiny') {
  if(!['tiny','small'].includes(model))throw Error('Model');
  const keys=['runtime',model];
  const total=keys.flatMap(k=>parts[k]).reduce((n,x)=>n+x[1],0);
  let done=0;
  async function load(key){
    const list=parts[key],bytes=new Uint8Array(list.reduce((n,x)=>n+x[1],0));
    let offset=0;
    for(const [name,size,checksum] of list){
      const data=await read(name);
      if(data.length!==size)throw Error('Size');
      if(globalThis.crypto?.subtle){
        const hash=await crypto.subtle.digest('SHA-256',data);
        if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==checksum)throw Error('Integrity');
      }
      bytes.set(data,offset);offset+=size;done+=size;progress(done,total)
    }
    return bytes;
  }
  const [runtime,weights]=await Promise.all(keys.map(load));
  return {runtime,weights}
}
export async function detector(read,progress,model){
 return compile(await assets(read,progress,model))
}
export async function compile({runtime,weights}){
  ort.env.wasm.numThreads=1;ort.env.logLevel='error';ort.env.wasm.wasmBinary=runtime;
  const net=await ort.InferenceSession.create(weights,{executionProviders:['wasm'],graphOptimizationLevel:'all'});
  const N=256*256,input=new Float32Array(N*3),tensor=new ort.Tensor('float32',input,[1,3,256,256]);
  return async data=>{
    if(!data||data.length!==4*N)throw Error('Input');
    for(let i=0;i<N;i++){input[i]=data[i*4]/255;input[i+N]=data[i*4+1]/255;input[i+2*N]=data[i*4+2]/255}
    const out=await net.run({[net.inputNames[0]]:tensor});
    try{
      const [a,b]=out.logits.data;
      if(!Number.isFinite(a)||!Number.isFinite(b))throw Error('Output');
      return sigmoid(a-b)
    }finally{Object.values(out).forEach(z=>z.dispose())}
  }
}
