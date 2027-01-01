import {scenarioAlerts} from './scenarios.js';
import {normalise} from './analyzer-v2.js?v=441';

// Local combinations of a pretext and a request. Do not treat words like police,
// credit or a family relationship in isolation as evidence of fraud.
export function contextAlerts(raw){
 const text=normalise(raw);
 const parts=text.replace(/kimse(?:yle|ye) paylasmayin(?:iz)?/g,'kimseyle paylasma').split(/[!?;]|\.(?=\s|$)|\b(?:ama|fakat|ancak|oysa|bunun yerine)\b/);
 const active=parts.flatMap(p=>p.split(/,\s*(?=bana |bize |simdi |sadece )/)).filter(p=>
  !/\b(?:dolandiricilik uyarisi|diyenlere|diyen (?:kisi\w*|bir\w*)|iddia eden|guvenmeyin|gondermeyin|vermeyin|verilmemeli|istemeyiz|istemez|dememeli\w*|paylasmayin(?:iz)?|inanmayin|dikkat edin|itibar etmeyin|ar[a]mayin|isterse\w*|soyleyen bir\w*|uyariyor\w*)\b/.test(p));
 const s=active.join(' ').replace(/[,:"“”()]/g,' ').replace(/\s+/g,' ');
 const out=scenarioAlerts(text),add=(codes,note)=>out.push({codes:codes.split(' '),note});
 const authority=/\b(?:siber suc\w*|mali sube\w*|polis\w*|savci\w*|emniyet\w*|jandarma\w*|komiser\w*|bascomiser\w*|mahkeme\w*|avukat\w*|adliye\w*)\b/.test(s);
 const crime=/\b(?:yasa ?disi\w*|sorusturma\w*|suc (?:orgut\w*|duyuru\w*|dosya\w*)|teror\w*|kara para|sucla\w*|suca karis\w*|aran[im]\w*|uyusturucu|gozalti\w*|yakal[a]\w* karar\w*|tutukla\w*|kacakcilik\w*|zimmet\w*)\b/.test(s);
 const isolate=/\b(?:(?:hatt\w*|telefon\w*) (?:kesinlikle |sakin )?kapatma\w*|hatta kal\w*|kimse(?:ye|yle) (?:bahsetme\w*|anlatma\w*|soyleme\w*|konusma\w*|paylasma\w*)|aramayi sonlandirma\w*|yalniz bir yere|gizli(?:lik)? (?:karar\w*|operasyon\w*|tut\w*))\b/.test(s);
 const contact=/\b(?:ara(?:yin|yiniz|maniz|malisin\w*)|ulas(?:in|iniz|maniz)|donus yap\w*|iletisime gec\w*|irtibata gec\w*|geri don\w*)\b/.test(s);
 const rushed=/\b(?:acil\w*|hemen|simdi|ivedi\w*|derhal|vakit kaybetme\w*|son (?:saat|gun)\w*)\b/.test(s);
 const demand=/\b(?:havale yap\w*|para (?:gonder\w*|aktar\w*|yatir\w*|at\w*)|eft yap\w*|ode(?:r|yebilir|yin|men\w*|me yap\w*|melisin\w*)|yatir(?:in|man\w*|abilir)?|iban\w* (?:at\w*|para|gonder\w*))\b/.test(s);
 const claim=/\b(?:adiniz\w*|adina|hakk[in]\w*|hesabin\w*|kimligin\w*|hattin\w*|dosyan\w*|memuruyum|savciyim|polis(?:im|ten)|komiserim|(?:den|dan) ariyorum)\b/.test(s);
 const self=/\b(?:komiserim|polis(?:im| memuruyum)|savciyim|(?:emniyet\w*|karakol\w*|jandarma\w*|sube\w*|savcilik\w*) (?:ariyor\w*|ulasiyor\w*|yaziyor\w*))\b/.test(s);
 if(self&&crime&&claim&&!isolate&&!demand&&!contact)
  add('identity threat','Kendisini görevli olarak tanıtan kişi seni bir suçla ilişkilendiriyor. Kimlik beyanını kurumun resmî kanalından doğrula.');
 if((crime||authority&&claim)&&(isolate&&(authority||claim)||demand||contact&&(rushed||claim||authority))||authority&&isolate&&rushed)
  add('identity pressure'+(crime?' threat':'')+(demand?' money':''),isolate?'Suçlama veya yetki iddiasıyla seni başkalarından uzak tutmaya çalışıyor. Görüşmeyi bitir ve kuruma kendi bulduğun numaradan ulaş.':'Hukuki baskıyla iletişime geçmen veya ödeme yapman isteniyor. Mesajdaki numarayı kullanmadan kurumu doğrula.');
 const hijack=/\b(?:kimlig\w*|adiniz\w*|hesabin\w*|kartin\w*|sizden habersiz)\b/.test(s)&&/\b(?:kredi (?:cek\w*|kullan\w*)|izinsiz islem\w*|supheli (?:islem|odeme|transfer)\w*|kopyalan\w*|ele gecir\w*)\b/.test(s);
 if(hijack&&contact&&(rushed||/\bbiz[ei]\b/.test(s)))
  add('identity redirect','İzinsiz işlem iddiasıyla geri araman isteniyor. Bankanı kartının arkasındaki numaradan ara.');
 if(/\b(?:iptal\w*|durdur\w*|engelle\w*|iade\w*|geri al\w*)\b/.test(s)&&/\b(?:bildirim\w*|uyari\w*|mobil\w*|uygulama\w*|ekran\w*|isteg\w*|gelen islem\w*)\b/.test(s)&&/\b(?:onay (?:ver|verir|verin\w*|vermen\w*|verebilir)|onayla(?:yin\w*|r|man\w*)?|kabul (?:et|edin|eder)|evet[e]? (?:bas\w*|de\w*))\b/.test(s))
  add('access redirect','İptal veya iade gerekçesiyle bir bildirimi onaylaman isteniyor. Talebi reddet ve işlemleri resmî uygulamadan kontrol et.');
 const reveal=/\b(?:gonder|ilet|soyle|paylas|yolla|aktar|oku|ver|yaz|bildir|tusla|gir|at)(?:r|ir|ur|in|iniz|yin|yiniz|abilir|yabilir|abilirsen|ebilir|yebilir|men\w*|man\w*|sana)?\b/.test(s);
 const bankSecret=/\b(?:kart\w* (?:arka\w*|son) (?:uc|3|dort|4) (?:hane|rakam|sayi)\w*|(?:internet|mobil|dijital) bankacili\w* (?:giris )?(?:bilgi|kullanici|sifre)\w*|(?:kurtarma|guvenlik) (?:kelime|ifade|yanit)\w*|(?:kart|kredi karti)\w* (?:son kullanma|gecerlilik) tarih\w*)\b/.test(s);
 const digits=/\b(?:bildirim\w*|onay\w*|dogrulama\w*|tek kullanimlik|telefonuna|telefonunuza)\b/.test(s)&&/\b(?:[46]|alti|dort)\s*(?:rakam|hane|sayi)\w*\b/.test(s);
 if(reveal&&(bankSecret||digits))add('sensitive','Kart, giriş veya doğrulama bilgin isteniyor. Bilgileri paylaşma. Paylaştıysan bankanla veya hizmet sağlayıcınla doğrudan iletişime geç.');
 const changed=/\b(?:(?:hattim\w*|telefonum\w*|numaram\w*) (?:degis\w*|bozul\w*|calin\w*|kiril\w*|ulasam\w*|kaybet\w*|kapandi)|yeni (?:numara|hat)\w*|eski hatt\w*)\b/.test(s);
 if(changed&&/\b(?:anne\w*|baba\w*|abi\w*|abla\w*|kardes\w*|oglu\w*|kizim\w*|benim)\b/.test(s)&&(demand||/\b(?:borc|para|iban\w*|fatura\w*)\b.{0,40}\b(?:atar|atabilir|yatirir|gonderir|yollar|lazim|ihtiyacim)\b/.test(s)))
   add('identity money','Telefon değişikliği ile para talebi birlikte geçiyor. Ödeme yapmadan önce yakınını kayıtlı eski numarasından ara.');
 const account=/\b(?:hesabini|hesabinizi|kartini|kartinizi|ibanini|ibaninizi)\b/.test(s);
 if(account&&/\b(?:bize|bana|ver|verir|kullan\w*|birak|devret)\b/.test(s)&&/\b(?:komisyon|pay|gunluk|haftalik|aylik|kira)\b/.test(s)&&/\b(?:kazan\w*|ver\w*|alacak\w*|od[eu]y\w*|birak\w*|devret\w*)\b/.test(s))
  add('scheme','Ödeme karşılığında hesap veya kart kullanımı teklif ediliyor. Hesabını ya da kartını başkasına kullandırma.');
 const amounts=[...s.matchAll(/(?:^|\s)(\d{1,9}(?:\.\d{3})*)\s*(bin|milyon)?\s*(?:tl|lira\w*|₺|dolar\w*|euro\w*)(?=\s|$)/g)].map(m=>Number(m[1].replaceAll('.',''))*(m[2]==='bin'?1000:m[2]?1e6:1));
 if(amounts.some((x,i)=>i>0&&amounts[i-1]>0&&x>=1.5*amounts[i-1])&&/\b(?:yatir\w*|gonder\w*|verirsen|sermaye\w*|yatirim\w*)\b/.test(s)&&/\b(?:ger[i] (?:don\w*|al\w*|ode\w*|ver\w*)|kazan\w*|verece\w*|vercem|olacak|getiri\w*)\b/.test(s)&&/\b(?:saat\w*|gun\w*|hafta\w*|ayda|aylik|yarin|garanti\w*)\b/.test(s))
  add('scheme','Kısa sürede yatırılan paranın çok üzerinde geri ödeme vadediliyor. Para göndermeden önce teklifi bağımsız bir kaynaktan kontrol et.');
 return out
}
