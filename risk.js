import {contextAlerts} from './contexts.js';
import {domesticSignals} from './turkiye.js';
import {analyze,normalise} from './analyzer-v2.js?v=441';
const D=131072;
export function mlScore(raw,weights){
  if(!weights||weights.length!==2*D+1) return null;
  const x=raw.normalize('NFKD').toLowerCase().replaceAll('ı','i').replace(/\p{Mn}/gu,'').replace(/[0-9]+/g,'0').replace(/[^a-z0-9]+/g,' ').trim();
  if(x.length<12)return null;
  const s=' '+x+' ',features=new Set();
  for(let i=0;i<s.length;i++){
    let h=0;
    for(let j=i;j<Math.min(i+5,s.length);j++){h=(h*257+s.charCodeAt(j))&(D-1);if(j>=i+2)features.add(h)}
  }
  let dot=0,sq=1e-12;
  for(const i of features){const idf=weights[i+1];dot+=idf*weights[D+i+1];sq+=idf*idf}
  return 1/(1+Math.exp(-weights[0]-dot/Math.sqrt(sq)));
}
const warning=/\b(?:dememeli\w*|never|do not|dont|will not|won't|beware|avoid|no (?:envies|compartas|entregues|pagues|des|hagas)|nunca|jamas|ne .{0,38} (?:pas|jamais)|ne jamais|n'envoyez pas|niemals|nicht weiter|geben sie nie|nicht teilen|vermeyin|paylasmayin|gondermeyin|dolandiricilik uyarisi|guvenmeyin|tiklamayin|yollamayin|kurmayin|istemeyiz|guvenme|paylasma)\b/;
const asks=/\b(?:send|tell|enter|give|forward|read|share|confirm|verify|reply|type|pass me|needs? your|requires? your|provide|text me|submit|what is your|update|envia\w*|dime|dame|introdu\w+|facilita\w*|comparte|confirma(?:me|d|r|lo)?|verifi(?:ca|que|ez|e|er)|envoy\w+|donne\w*|communiqu\w+|transmet\w+|sais\w+|confirm(?:ez|e|er)|partage\w*|sende\w*|nenn\w*|gib|geben|schick\w*|bestatig(?:e|en|t)|mitteilen|teil\w*|angeb\w*)\b/;
const secrets=/\b(?:otp|one[ -]time (?:password|pin|code|passcode)|(?:verification|security|sms|access|login|authentication|6[ -]digit|confirmation|whatsapp|google) (?:number|pin|code)|code (?:de |d)?(?:validation|verification|securite|acces|connexion|confirmation)|pin|tan|passcode|password\w*|c[o0]ntrasena\w*|codigo (?:sms|de acceso|de seguridad|de verificacion|de confirmacion)|mot de passe|passwort\w*|(?:sicherheits|bestatigungs|verifizierungs|sms)[ -]?code|cvv|cvc|card (?:number|details|information)|datos (?:bancarios|de (?:tu |la )?tarjeta)|coordonnees bancaires|kartendaten|kreditkarten\w*|numero de carte|recovery phrase|seed phrase|social security number|passport (?:scan|photo)|kimlik (?:resm\w*|gorsel\w*)|foto de tu dni)\b/;
const pressure=/\b(?:immediately|urgente?|within \d+ (?:hours?|min\w*)|right now|urgent\w*|final (?:notice|warning)|expires? today|suspended|locked|suspendid\w*|bloque\w*|de inmediato|maintenant|immediatement|suspendu\w*|derniere relance|sofort|dringend|gesperrt|letzte (?:mahnung|warnung)|son ikaz|bugun son|kisitlanacak)\b/;
const softUrgency=/\b(?:immediately|urgente?|within \d+ (?:hours?|min\w*)|right now|urgent\w*|de inmediato|maintenant|immediatement|sofort|dringend)\b/g;
// Urgency with a request to call or reply is kept as a caution.
const reachOut=/\b(?:call|ring|text|reply|get back|contact|llam\w*|contacta\w*|respond\w*|rappel\w*|contacte\w*|repond\w*|ruf\w*|melde\w*|antwort\w*)\b/;
// Telling the reader to click or open something is a call to action, not a shared address.
const clickCall=/\b(?:tikla\w*|(?:link|baglanti|adres|site)\w* (?:gir(?:in|iniz|ip|erek)?|ac(?:in|iniz|ip|arak)?|git(?:in|iniz)?)\b|click\w*|tap (?:here|the|on)|(?:open|follow) (?:the|this) link|haz clic|pulsa\w*|pincha\w*|cliqu\w*|klick\w*)\b/;
const transfer=/\b(?:deposit|pay|wire|transfer|send|buy|purchase|top[ -]?up|enviar|envia\w*|paga\w*|abona\w*|transfie\w*|transferencia|virement|verse\w*|payez|paye|reglez|envoy\w*|uberweis\w*|zahl\w*|bezahl(?:en|e)?|schick\w*|sende\w*|gonder(?:in|ir|ebilir)?|yolla(?:yin|r)?|yatir(?:in|mani)?|ode(?:yin|melisin)?|aktar(?:in)?)\b/;
const financial=/[$£€₺¥₹]|\b(?:usd|eur|gbp|tl|lira|bin lira|para|dolar|odeme\w*|money|bank transfer|funds|bill|fee\w*|cash|gift cards?|bitcoin|usdt|btc|crypto\w*|deposit|wallet|iban\w*|ammount|payment|dinero|transferencia|euros?|tasa\w*|tarifa\w*|pago|frais|argent|virement|paiement|geld|betrag|rechnung|uberweisung|gebuhr\w*)\b/;
const service=/\b(?:bank\w*|account|parcel|package|delivery|customs|toll\w*|redelivery|tax refund|post office|amazon|netflix|paypal|banco|cuenta|colis|compte|banque|livraison|paquete|entrega|paket\w*|konto\w*|dhl|fedex|usps|ups|ptt|e-?devlet|kargo\w*|hgs|trafik ceza\w*|gonderi\w*|musteri hizmetleri|vergi iade\w*)\b/;
const familiar=/\b(?:mum|mom|dad|hi ma|new number|lost my phone|broke my phone|my phone is broken|mama|papa|maman|nouveau numero|nuevo numero|neue nummer|handy kaputt|anne\w*|baba\w*|yeni numara\w*|telefonum (?:kirildi|bozuldu|calindi))\b/;
const benefit=/\b(?:you(?:ve)? (?:have )?won|winnings|prize\w*|lottery|cashback|claim your|gift voucher|winner|premio|ganaste|ganador\w*|gagne\w*|cadeau|gewinn\w*|gewonnen|odul(?! toren| geces)\w*|hediye ceki|kazandiniz)\b/;
const action=/\b(?:click|tap|log[ -]?in|sign[ -]?in|visit|update|verify|check|confirm|validate|follow|claim|refund|pay|open|release|collect|apply|cancel|puls\w*|actuali\w*|acced\w*|enlace|haz clic|valida\w*|cliqu\w*|lien|mettre a jour|confirme\w*|verifi\w+|klick\w*|pruf\w*|anmelden|aktualisier\w*|bestatig\w*|tikla\w*|guncelle\w*|giris yap\w*|odeme\w*|sorgula\w*|iptal\w*|dogrula\w*|incele\w*|borc\w*|itiraz\w*|ceza\w*|yonlendir\w*)\b/;
const scheme=/\b(?:guaranteed (?:profit|income|returns?|investment)|risk[ -]?free (?:investment|return|profit)|double your (?:money|investment|funds)|ganancias garantizadas|beneficios garantizados|rendement garanti|profit garanti|garantierte rendite|garantili (?:getiri|kazanc|kar)|garanti (?:kazanc|getiri)|(?:gunluk|aylik|haftalik) %\s*\d+.{0,25}(?:garanti|kar|kazanc|getiri)|hesab\w* kiraya|iban\w* kullandir|yatirim.{0,45}katina|sanal gorev|unlock (?:your )?(?:earnings|commission)|earnings.{0,30}deposit)\b/;
const task=/\b(?:tasks?|likes?|rate products|earn daily|easy money|easy job|job offer|work (?:from home|remotely)|remote job|side hustle|part[ -]?time|trabajo|tareas|empleo|trabaja|travail|emploi|taches|nebenjob|aufgaben|homeoffice|gorev\w*|begen\w*|paketleme|ek is|evden calis\w*|is teklifi|ek gelir|urun puanla\w*|yorum yap\w*)\b/;
const improper=/\b(?:telegram|whatsapp|deposit|prepay|top[ -]?up|activation fee|training fee|upfront|commission|comision|envia dinero|depot|kaution|primi|yatir\w*|on odeme|kapora|teminat|komisyon|uyelik ucreti|kayit ucreti|usdt|crypto\w*)\b/;
const threat=/\b(?:arrest warrant|will (?:be arrested|publish|leak|expose|share your photos)|leak your|send your (?:pictures|photos|video) to|publicare tus|orden de arresto|publier vos|mandat darret|haftbefehl|bilder veroffentlichen|tutuklan\w+|ifsa eder\w*|ailene atar\w*|rezil eder\w*)\b/;
const remote=/\b(?:install|download|allow|enable|share|grant|instal\w*|descarg\w*|telecharg\w*|autorisez|freigeben|herunterladen|indirin|kurun|izni ver\w*)\b/;
const app=/\b(?:anydesk|teamviewer|rustdesk|remote (?:control|access)|your screen|screen shar\w*|acceso remoto|tu pantalla|acces a distance|votre ecran|fernzugriff|bildschirm|apk|ekran paylas\w*)\b/;
const address=/\b(?:h(?:tt|xx)ps?:\/\/|www\.|[a-z0-9-]{1,60}(?:\.|\[\.\])(?:co|com|net|org|de|tr|es|fr|me|ly|cc|top|xyz|vip|info|ru|cn|uk|io|site|icu|cfd|sbs|shop|app|click|link|zip|buzz|support|pro|help|live|online|world|test|invalid|example)\b)/;
function knownAmount(s){
 return familiar.test(s)&&/\b\d{3,7}\s*(?:bin |tl |lira )?(?:at|atabilir|atar|yolla|yollar|gonder|gonderir|gonderebilir|aktar|aktarir)\b/.test(s)&&(pressure.test(s)||/\b(?:acil|hemen|ivedi)\b/.test(s));
}
export function check(raw,weights){
 const core=analyze(raw);
 const text=normalise(raw).replace(/’/g,'').replace(/\[\s*\.\s*\]/g,'.');
 const clauses=text.split(/[!?;]|\.(?=\s|$)|\b(?:but|instead|however|pero|mais|aber|ama|fakat|ancak)\b/).map(x=>x.trim()).filter(Boolean);
 const active=clauses.filter(x=>!warning.test(x)),s=active.join(' ');
 const tags=new Set(core.codes);
 let high=core.level==='high';
 const web=address.test(s),urgent=pressure.test(s),pay=((knownAmount(s))||financial.test(s)&&transfer.test(s))&&!/(?:transferencia realizada|virement effectue|uberweisung abgeschlossen|payment successful|transfer complete)/.test(s);
 const prize=benefit.test(s),brand=service.test(s),known=familiar.test(s);
 const personal=active.some(c=>
 (/\b(?:kimlik\w*|nufus cuzdan\w*|ehliyet\w*|pasaport\w*|kart\w*)\b/.test(c)&&/\b(?:on arka|arka yuzu\w*|on yuzu\w*|fotograf\w*|resmi\w*|gorsel\w*|kopya\w*)\b/.test(c)&&/\b(?:at|atar|atsana|gonder\w*|yolla\w*|paylas\w*|ilet\w*)\b/.test(c))||
 (/\b(?:telefon\w*|bankadan|mobil|mesaj\w*|gelen|sms|ekran\w*)\b/.test(c)&&/\b(?:alti|dort|[46])\s*(?:rakam|hane|sayi)\w*\b/.test(c)&&/\b(?:oku|okur|soyle|soyler|gonder|ilet|aktar|yolla|yaz|paylas)(?:in|iniz|ir|ur|yin|yiniz)?\b/.test(c))||(asks.test(c)&&secrets.test(c))||/\b(?:send me (?:the |your )?code|read (?:me )?(?:the |your )?code|give me the code|send (?:me )?a (?:photo|copy) of your (?:id|passport)|verification code.{0,30}send (?:it|me)|otp.{0,30}reply|reply.{0,12}code|send.{0,25}gift card (?:code|number)|kodu (?:at|ilet|yolla|gonder)|sifre\w* bildir\w*)\b/.test(c));
 const access=app.test(s)&&remote.test(s),blackmail=threat.test(s);
 const suspect=scheme.test(s)||(task.test(s)&&improper.test(s)&&(financial.test(s)||/\b(?:earn|like videos|paga|gana|kazan\w*|salaire|verdienen|ucret\w*)\b/.test(s)))||/\b(?:pay|transfer|move).{0,34}\b(?:safe|secure) account\b|\b(?:gift cards?|bitcoin|usdt)\b.{0,26}\b(?:send|buy|pay)\b|\b(?:buy|send|pay)\b.{0,25}\b(?:gift cards?|bitcoin|usdt)\b/.test(s);
 const redirect=web&&(action.test(s)||urgent||prize||brand||financial.test(s)||secrets.test(s));
 const hidden=/xn--|(?:^|\s)https?:\/\/[^/\s]+@|\b(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|lnkd\.in)\//.test(s)||/\b(?:https?:\/\/)?(?:\d{1,3}\.){3}\d{1,3}(?:\/|:)/.test(s);
 const repeat=/\b(?:within minutes|no risk|guarantee\w*|her gun|her ay|her hafta|iki kat\w*|kar payi|aylik|gunde|kazanc|garanti\w*)\b/.test(s)&&/\b(?:invest|yatir\w*|kazan\w*|getiri\w*|verece\w*|odeye\w*)\b/.test(s)&&/(?:%\s*\d{1,3}|\d+ ?%|[2-9] kat)/.test(s);
 const specific=pay&&(known||urgent||prize||/\b(?:customs|tolls?|redelivery|release|tarifa|entrega|livraison|douane|zoll|zustellung|gonderi|teslimat|gumruk|iban|guvenli hesap|gift card|kripto|crypto|telegram)\b/.test(s));
 const extraPay=/\b(?:unpaid tolls?|past due payment|your package cannot be delivered|hesabinizdan .{0,35} cekil\w+|guvenli hesaba|tutarindaki islemi)\b/.test(s)&&(web||/\b(?:call|text|reply|pay|arayin|iptal\w*|ara\w*)\b/.test(s));
 const custody=/\b(?:polis\w*|savci\w*|jandarma\w*|operasyon|teror\w*|emniyet\w*)\b/.test(s)&&/\b(?:altin\w*|doviz\w*|paran\w*|ziynet\w*|nakit\w*)\b/.test(s)&&/\b(?:teslim (?:et|edin|ediniz)|birak\w*|gonder\w*|aktar\w*|posete koy\w*)\b/.test(s);
 const disputed=/\b(?:kart\w*|hesab\w*|kredi|odeme|islem\w*|harcama\w*|purchase|transaction|charged|payment)\b/.test(s)&&/\b(?:size ait degilse|siz yapmadi\w*|bilginiz disinda|iptal icin|itiraz icin|degilseniz|wasn?t you|not you|didn?t (?:make|authorize)|don?t recognize|unauthori[sz]ed)\b/.test(s)&&
 (web||/\b(?:0\s*8[05]0|0\s*5\d{2}|(?:call|text|reply|ara\w*)\b.{0,25}\d{3}|(?:hemen|derhal|acil\w*|immediately) (?:arayin\w*|call))\b/.test(s));
 const hit=(flag,key)=>{if(flag)tags.add(key)};
 hit(custody||disputed,'identity');hit(custody,'money');hit(disputed,'redirect');
 hit(web,'link');hit(hidden,'disguise');hit(urgent,'pressure');hit(pay,'money');hit(prize,'prize');
 hit(personal,'sensitive');hit(access,'access');hit(suspect||repeat,'scheme');hit(blackmail,'threat');
 hit(redirect||extraPay,'redirect');hit((brand||known)&&(personal||pay||web||urgent||extraPay),'identity');
 high ||= custody||disputed||personal||access||blackmail||suspect||repeat||specific||extraPay||redirect&&(brand||urgent||prize||hidden||financial.test(s)||secrets.test(s))||web&&hidden&&urgent;
 const local=[...domesticSignals(s,web),...contextAlerts(raw).flatMap(x=>x.codes)];
 if(local.length){high=true;local.forEach(x=>tags.add(x))}
 const spam=mlScore(raw,weights);
 if(spam!==null&&spam>=.85&&active.length&&!warning.test(text)){
   hit(true,'stat');if((web&&action.test(s))||pay&&prize)high=true;
 }
 // Urgency alone, with no stated loss, no request to get in touch and no other sign, is part of everyday messages.
 if(!high&&tags.size===1&&tags.has('pressure')&&(core.level==='unclear'||!core.codes.includes('pressure'))&&!pressure.test(s.replace(softUrgency,' '))&&!reachOut.test(s))tags.clear();
 // A shared or mentioned link with no other sign is a neutral notice. "Tıkla", "click here" keep the caution.
 const only=tags.size===1&&tags.has('link')&&!clickCall.test(s);
 return {level:high?'high':only?'notice':tags.size?'caution':'unclear',codes:[...tags]};
}
