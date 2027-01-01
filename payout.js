// Para talebi ve vaat edilen ödeme için Android ile aynı sezgisel eşik.
export function unusualPayout(context) {
  const money=/(₺\s*)?\b(\d{1,3}(?:[. ]\d{3}){1,4}|\d{1,12})(?:,(\d{1,2}))?\s*(bin|milyon|k)?\s*(tl\b|lira[a-z]*\b|₺)?/g;
  let prev;
  for (const m of context.matchAll(money)) {
    const [full,symbol,digits,fraction,unit,currency]=m;
    const end=m.index+full.length;
    if(!symbol&&!currency&&!unit)continue;
    if(unit&&!currency&&/[a-z]/.test(full.slice(-1))&&/[a-z]/.test(context[end]||''))continue;
    const value=Number(digits.replace(/[. ]/g,'')+'.'+(fraction||'0'))*(unit==='milyon'?1e6:unit?1e3:1);
    if(value<=0)continue;
    const a=prev;
    prev={start:m.index,end,value};
    if(!a||m.index-a.end>170||value<a.value*1.5)continue;
    const before=context.slice(Math.max(0,a.start-48),a.start);
    const between=context.slice(a.end,m.index);
    const after=context.slice(end,end+62);
    const request=/\b(?:ver|verin|verirsen|gonder|gonderin|gonderirsen|yolla|at|atin|yatir|yatirin|yatirirsan|yatirarak|aktar|ode|istiyor[a-z]*|talep edi[a-z]*)\b/;
    if(!request.test(between.slice(0,70))&&!/\b(?:gonder|yatir|yolla|ver|aktar)\s*$/.test(before))continue;
    const payout=/\b(?:kazan(?:in|ac[a-z]*|ir[a-z]*)?|getiri[a-z]*|kazanc[a-z]*|kar|gelir|verece[a-z]*|vericem|vercem|veririm|odeye[a-z]*|odicem|oderim|gonderece[a-z]*|gondericem|gonderirim|alacaksin[a-z]*|yatacak[a-z]*)\b/.test(after);
    const recipient=/\b(?:sana|size|bana|bize|gunluk|her gun|aylik|her ay|ayda|haftalik|her hafta|haftada|geri|karsiliginda)\b/.test(between+' '+after);
    if(payout&&(recipient||/\b(?:kazan[a-z]*|getiri[a-z]*|kazanc[a-z]*|kar)\b/.test(after)))return true;
  }
  return false;
}
