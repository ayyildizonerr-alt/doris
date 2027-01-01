// Only aggregate view counts reach the UI or clipboard. Never print an EXIF
// value, a per-pixel heatmap, a private file name, or a calibrated percentage.
export function photoEvidence(last,t,el,root){
 const {models,origin,visualLevel,count,dim,unavailable}=last;
 const summary=[],rows=el('div','photoModels');
 const explanations=last.findings.filter(k=>k!=='metadataNote').map(t);
 if(unavailable){
  root.append(el('p','partialRun',t('partialRun')));summary.push(t('partialRun'))
 }
 if(origin.declared){
  const record=t(origin.action?'credentialAI':'metadataNote');
  const visual=t('visualOnly')+' · '+t(visualLevel);
  root.append(el('p','',record),el('h3','',visual));
  summary.push(record,visual)
 }
 for(const txt of explanations)root.append(el('p','',txt));
 summary.push(...explanations);
 if(count>dim){
  const group=el('section','viewEvidence');
  group.append(el('h3','',t('viewCounts')));
  summary.push(t('viewCounts'));
  for(const [i,m] of models.entries()){
   const model=i?'PE-Small':'PE-Tiny',n=m.wideCount+m.detailCount,hits=m.wideHits+m.detailHits;
   const section=el('div','detector'),head=el('div','line');
   const total=hits+' / '+n;
   head.append(el('b','',model),el('strong',hits?'some':'',total));
   section.append(head);
   // Filled bars show a count, not the location of a suspect area.
   const bars=el('div','viewBars');
   bars.setAttribute('aria-hidden','true');
   for(let j=0;j<n;j++)bars.append(el('span',j<hits?'active':''));
   section.append(bars);
   const details=[];
   for(const key of ['wide','detail']){
    if(!m[key+'Count'])continue;
    const value=m[key+'Hits']+' / '+m[key+'Count'],name=t(key+'Count');
    const line=el('div','line');
    line.append(el('span','',name),el('b','',value));section.append(line);
    details.push(name+' '+value)
   }
   rows.append(section);summary.push(model+' · '+total+' ('+details.join(', ')+')')
  }
  group.append(rows,el('p','note',t('countsNote')));root.append(group);
  summary.push(t('countsNote'))
 }
 if(dim){
  const valid=t('regionCount')+' · '+(count-dim)+' / '+count;
  root.append(el('p','note',valid));summary.push(valid)
 }
 const file=el('details','moreDetails');
 const name=[t('fileDetails'),origin.format].filter(Boolean).join(' · ');
 file.append(el('summary','',name));
 const statements=[];
 if(origin.c2pa)statements.push(t(origin.action?'credentialAI':'credentialOnly'));
 if(origin.declared&&!origin.action)statements.push(t('metadataNote'));
 if(origin.limited)statements.push(t('notReadable'));
 else if(!origin.declared)statements.push(t('noRecord'));
 for(const txt of statements)file.append(el('p','note',txt));
 root.append(file);
 summary.push(name,...statements.filter(txt=>!summary.includes(txt)));
 return summary
}
