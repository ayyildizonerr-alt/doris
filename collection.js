import {library} from './p09-catalog.js';
export const topics={
 FP01:['Kirpi','Hedgehog','Igel','Hérisson','Erizo'],
 FP02:['Yeşil elma','Green apple','Grüner Apfel','Pomme verte','Manzana verde'],
 FP03:['Shiba Inu','Shiba Inu','Shiba Inu','Shiba Inu','Shiba Inu'],
 FP04:['Ev kedisi','Cat','Hauskatze','Chat','Gato'],
 FP05:['Kızılgerdan','Robin','Rotkehlchen','Rouge-gorge','Petirrojo'],
 FP06:['Dağ manzarası','Mountains','Berge','Montagnes','Montañas'],
 FP07:['Ormanlık vadi','Forest valley','Waldtal','Vallée boisée','Valle boscoso'],
 FP08:['Çorba','Soup','Suppe','Soupe','Sopa'],
 FP09:['Et yemeği','Meat dish','Fleischgericht','Plat de viande','Plato de carne'],
 FP10:['Pırasa','Leek','Lauch','Poireau','Puerro'],
 VP01:['Kedi','Cat','Katze','Chat','Gato'],
 VP02:['Köpek','Dog','Hund','Chien','Perro'],
 VP03:['Kuğular','Swans','Schwäne','Cygnes','Cisnes'],
 VP04:['Buharlı tren','Steam train','Dampfzug','Train à vapeur','Tren de vapor'],
 VP05:['Boynuzgaga','Hornbill','Hornvogel','Calao','Cálao']
};
export function collection(kind,li,t,el,load){
 const rows=library.filter(x=>x.kind===kind);
 const box=el('details','collection');
 box.append(el('summary','',t('archive')+' · '+rows.length),el('p','note',t('blindInfo')));
 const list=el('div','pairList');
 for(const topic of Object.keys(topics)){
  const pair=rows.filter(x=>x.topic===topic);
  if(!pair.length)continue;
  const title=topics[topic][li],row=el('div','pair');
  row.append(el('span','',title));
  for(const asset of pair){
   const b=el('button','pairPick',asset.id);
   b.setAttribute('aria-label',title+' · '+asset.id);
   b.onclick=()=>load(b,'p09/'+asset.name,kind==='photo'?'image/jpeg':'video/mp4');
   row.append(b)
  }
  list.append(row)
 }
 box.append(list);return box;
}
export function showSource(last,t,el,sourceLink,root){
 const ref=library.find(r=>r.id===last.reference&&r.kind===last.kind);
 if(!ref)return [];
 const isExact=last.match==='exact';
 const label=t(ref.ai?'sourceAI':'sourceCamera')+(ref.generator?' · '+ref.generator:'');
 const title=t(isExact?'sameFile':'closeFile')+' · '+ref.id;
 const detail=t(isExact?'sameNote':'closeNote');
 const section=el('section','referenceNote');
 section.append(el('small','',title),el('h3','',label),el('p','note',detail));
 const links=el('div','creditLine');
 links.append(sourceLink([ref.author==='non'?'Wikimedia Commons':ref.author,ref.page]),sourceLink([ref.license,ref.url]));
 section.append(links);
 root.append(section);
 return [title,label,detail,ref.page];
}
