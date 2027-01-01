import {compile} from './engine.js?v=60';
let scan;
self.onmessage=async({data})=>{
 try{
  if(data.type==='init'){
   scan=await compile(data.assets);postMessage({type:'ready'})
  }else postMessage({type:'result',value:await scan(data.pixels)})
 }catch{postMessage({type:'error'})}
}
