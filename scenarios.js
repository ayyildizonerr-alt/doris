// Turkish reports and transcripts. Assess requests in context, never a name by itself.
export function scenarioAlerts(text){
 const parts=text.replace(/\bf[.\s-]*e[.\s-]*t[.\s-]*o\b/g,'feto')
   .split(/[!?;\n]|\.(?=\s|$)|\b(?:ama|ancak|fakat|oysa)\b|,\s*(?=bana|bize|sadece|simdi)/)
   .map(c=>c.replace(/[,:"“”()]/g,' ').replace(/\s+/g,' ').trim())
   .filter(c=>c&&!/\b(?:itibar etmeyin|guvenmeyin|dikkat edin|inanmayin|dolandiricilik uyarisi|uyarisi yap\w*|diyenler\w*|isteyenler\w*|iddia eden|istemeyiz|istemez|gerekmez|gerekmiyor|odeme yapmayin|(?:ara|bas|ilet|aktar|gir|ode|tikla|ver|paylas|yap|onayla|gonder|yatir|yolla|calistir|kur)(?:ma|me)yin\w*)\b/.test(c));
 const out=[],seen=new Set();
 const add=(codes,note)=>{if(!seen.has(note)){seen.add(note);out.push({codes:codes.split(' '),note})}};
 // Keep a request and its pretext close, even if separated by a sentence boundary.
 for(let i=0;i<parts.length;i++){
  const s=parts.slice(i,i+3).join(' ').slice(0,620);
  const phone=/\b(?:\d[\sx*-]*){3}[\dx*-][\dx* -]{3,14}[\dx*]\b|\b(?:bu numara\w*|bizi|beni|hattimiz\w*|birimimiz\w*|departmanimiz\w*)\b/.test(s);
  const call=/\b(?:ara(?:yin\w*|yarak|maniz\w*|malisin\w*)|geri donus yap\w*|donus yap\w*|irtibata gec\w*|iletisime gec\w*|ulasin\w*)\b/.test(s);
  const press=/\b(?:[0-9]e?|[0-9]a|bir[ei]?|ikiye|tus\w*) (?:tusuna |tusunu )?(?:basin\w*|tuslayin\w*)\b/.test(s);
  const pay=/\b(?:para\w*|altin\w*|nakit|bakiye\w*|iban\w*|havale|eft|ucret\w*|bedel\w*|tutar\w*)\b/.test(s)&&/\b(?:gonder(?:in|iniz|ir)?|yolla(?:yin|r)?|aktar(?:in|iniz)?|yatir(?:in|iniz)?|ode(?:yin|melisin\w*)?|havale (?:edin|yap\w*)|teslim (?:et|edin)|birakin)\b/.test(s);
  const coercion=/\b(?:gizli (?:kal\w*|tut\w*)|gizlilik\w*|kapatma\w*|kimseye (?:anlatma\w*|soyleme\w*|bahsetme\w*)|hatta kal\w*|gizli operasyon)\b/.test(s);
  const official=/\b(?:polis\w*|savci\w*|jandarma\w*|emniyet\w*|komiser\w*|subeden|baspolisim)\b/.test(s);
  const implicated=/\b(?:adin[ai]\w*|ismin\w*|hakkini\w*|hesabin\w*|hattin\w*|kimligin\w*|baglantili oldugun\w*|dosyan\w*|paran\w*)\b/.test(s);
  if(/\b(?:feto\w*|pdy|teror orgut\w*)\b/.test(s)&&implicated&&
     (call||coercion||pay||/\b(?:tikla\w*|kimlik bilgilerinizi (?:ilet|gonder)\w*)\b/.test(s)||official&&/\b(?:ariyorum|ariyoruz|polis[iu]m|savciyim|komiserim)\b/.test(s)))
   add('identity threat'+(pay?' money':'')+(coercion?' pressure':''),'Adını bir soruşturmayla ilişkilendirerek seni yönlendiriyor. Görüşmeyi bitir. Para veya bilgi göndermeden, kuruma kendi bulduğun resmî numaradan ulaş.');
  const refund=/\b(?:iptal\w*|durdur\w*|iade\w*|engelle\w*)\b/.test(s);
  if(refund&&/\b(?:telefon\w*|bank\w*|mobil|bildirim\w*)\b/.test(s)&&/\b(?:onay\w*|isteg\w*|bildirim\w*) (?:kabul (?:et|edin)|onayla(?:yin)?|olumlu yanitla\w*)\b/.test(s))
   add('access redirect','İptal veya iade için bir işlemi onaylaman isteniyor. Talebi reddet ve işlemi bankanın uygulamasından kontrol et.');
  const disputed=/\b(?:siparis\w*|satin alma\w*|kartiniz\w*|harcama\w*|hesabiniz\w*|islem\w*)\b/.test(s)&&/\b(?:siz yapmadi\w*|onaylamadi\w*|size ait degil\w*|supheli|kisitlan\w*|bloke\w*|guvence altina)\b/.test(s);
  const virus=/\b(?:virus\w*|kotu amacli|zararli yazilim|kotu niyetli yazilim)\b/.test(s)&&/\b(?:bilgisayari\w*|telefonu\w*|cihazi\w*|windows|teknik destek|ip adres\w*)\b/.test(s);
  const delivery=/\b(?:paket\w*|kargo\w*|teslimat\w*)\b/.test(s)&&/\b(?:teslim edileme\w*|teslim edeme\w*|adres (?:hata|sorun)\w*)\b/.test(s)&&/\b(?:geri gonder\w*|iade edil\w*|saat icinde|hemen)\b/.test(s);
  const sanction=/\b(?:sosyal guvenlik|sgk|juri gorev\w*|vergi (?:daire\w*|kacak\w*))\b/.test(s)&&/\b(?:tutukla\w*|askiya|dondur\w*|yasal islem\w*)\b/.test(s);
  const own=/\b(?:kart\w* arkasindaki|bildiginiz|kendiniz|resmi (?:numara|telefon|hat|uygulama)\w*)\b/.test(s);
  if((press||call&&phone&&!own)&&(sanction||delivery||virus||disputed))
   add('identity redirect'+(sanction?' threat':''),press?'Bir sorunu çözmek için tuşlama yapman isteniyor. Görüşmeyi bitir ve iddiayı kurumun kendi uygulamasından kontrol et.':'Mesajdaki numarayı araman isteniyor. İddiayı kurumun resmî kanallarından bağımsız olarak kontrol et.');
  if(/\b(?:hediye|alisveris|magaza) kart\w*\b/.test(s)&&/\b(?:kod\w*|numarasini|fotograf\w*)\b/.test(s)&&/\b(?:yolla|gonder|paylas|ilet|at)(?:yin|in|ir|ar)?\b/.test(s))
   add('sensitive money','Hediye kartının kodu harcama için kullanılabilir. Kodu paylaşma. Talebi, kişinin kayıtlı numarasından doğrula.');
  if(/\b(?:whatsapp|telegram)\b/.test(s)&&/\b(?:kapanma\w*|kapatil\w*|engel\w*|yasag\w*|askiya|ucretsiz kal\w*)\b/.test(s)&&/\b(?:mesaji|kisiye|arkadasina|gruba)\b/.test(s)&&/\b(?:ilet|gonder|paylas|yolla)(?:in|yin|men\w*|malisin\w*)?\b/.test(s))
   add('identity pressure','Hesabını açık tutmak için mesajı başkalarına iletmen isteniyor. Mesajı iletme, hesabını uygulamanın içinden kontrol et.');
  if(pay&&/\b(?:guveniyorsan|yuz yuze gorusme\w*|tanismadan|bulusmamiz icin|seni seviyorum)\b/.test(s)&&/\b(?:yol para\w*|bilet\w*|vize\w*|acil\w*|kimseye|hemen)\b/.test(s))
   add('money pressure','Güven veya yakınlık üzerinden para isteniyor. Kişiyi bağımsız olarak doğrulamadan ödeme yapma.');
  if(pay&&/\b(?:odul\w*|cekilis\w*|ikramiye\w*)\b/.test(s)&&/\b(?:kazandin\w*|teslim|almak|talep etmek)\b/.test(s))
   add('prize money','Ödül için önceden para isteniyor. Ödeme yapma, kampanyayı doğrudan düzenleyenden kontrol et.');
 }
 return out;
}
