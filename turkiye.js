// Turkish scenarios adapted from public guidance. Only match actionable requests.
export function domesticSignals(s,web){
 const out=new Set(),tag=(...items)=>items.forEach(x=>out.add(x));
 const asksMoney=/\b(?:yolla(?:yin|r)?|gonder(?:in|iniz|ir|meniz)?|havale yap\w*|aktar(?:in|maniz)?|yatir(?:in|maniz|iniz|malisiniz)?|ode(?:yin|me yap\w*|meniz|men|melisiniz)?|eft yap\w*|para transferi yap\w*)\b/.test(s);
 const call=/\b(?:ara(?:yin|yiniz|maniz|malisiniz)|donus yap\w*|iletisim[e]? gec\w*|irtibat kur\w*|bizimle iletisime|ulasin\w*)\b/.test(s);
 const payWord=/\b(?:ucret\w*|odem[eiy]\w*|bor[cdf]\w*|ihlal\w*|hiz ihlali|ceza\w*|bedel\w*|harc\w*|plaka\w*)\b/.test(s);
 const road=/\b(?:hgs|otoyol\w*|kgm|(?:elektronik |ihlalli )?gecis (?:ucret\w*|ihlal\w*|ceza\w*)|(?:hiz|trafik(?: kontrol)?) ihlal\w*)\b/.test(s);
 if(road&&payWord&&(web||asksMoney||call&&/\b(?:icra|haciz|son gun|acil)\b/.test(s)))tag('identity','redirect');
 const job=/\b(?:evde (?:ek is|paketleme)|is basvuru\w*|ise alim\w*|is ilani\w*|burs\w*|kyk|kredi ve yurtlar)\b/.test(s);
 const proof=/\b(?:kimli[kg]\w*|nufus cuzdan\w*|pasaport\w*)\b/.test(s)&&/\b(?:iki yuz\w*|her iki taraf\w*|onlu arkali|on arka|fotograf\w*|gorsel\w*|resm\w*|kopya\w*)\b/.test(s);
 if(proof&&/\b(?:gonder(?:in|iniz|men\w*)?|yolla(?:yin|r)?|at(?:in|ar)?|yukle(?:yin)?|ilet(?:in)?|paylas(?:in)?)\b/.test(s))tag('sensitive');
 if(job&&asksMoney&&/\b(?:dogrula\w*|teyi[td]\w*|sigorta\w*|iban\w*|kapora\w*|depozito\w*|kayit (?:ucreti|bedeli)|(?:1|bir) (?:tl|lira))\b/.test(s))tag('money','scheme');
 const marketplace=/\b(?:param\s*guvende|sahibinden(?:\.com)? (?:calisan\w*|musteri hizmetleri|destek))\b/.test(s);
 if(marketplace&&(web||/\b(?:link\w*|baglanti\w*)\b.{0,60}\b(?:dogrula\w*|tikla\w*|gir\w*)\b/.test(s)||asksMoney&&/\b(?:havale|eft|iban\w*|banka\w*|hesab\w*)\b/.test(s)))tag('redirect',asksMoney?'money':'identity');
 if(/\bmasak\b/.test(s)&&/\b(?:dosya\w*|takip\w*|inceleme\w*|sorusturma\w*|bloke\w*)\b/.test(s)&&(call||web||asksMoney))tag('identity','redirect');
 if(/\b(?:sorusturma\w*|dosya\w*|yasa ?disi madde|icra|uzlas\w*|gumruk\w*)\b/.test(s)&&asksMoney&&/\b(?:kapat\w*|iptal\w*|uzlasma bedel\w*|serbest birak\w*|ceza almamak|islem baslat\w*)\b/.test(s))tag('money','threat');
 if(web&&/\b(?:cimer|e[ -]?devlet|kart\w*|aidat\w*)\b/.test(s)&&/\b(?:aidat\w*|islem ucret\w*)\b/.test(s)&&/\b(?:iade\w*|geri al\w*)\b/.test(s))tag('identity','redirect');
 if(/\b(?:yatirim\w*|halka arz|forex|kripto\w*|borsa\w*)\b/.test(s)&&/\b(?:telegram|whatsapp)\b/.test(s)&&
  /\b(?:devlet destekli|bakan\w*|garanti\w*|kazanc\w*|ozel kontenjan|gunluk getiri\w*)\b/.test(s)&&
  (web||asksMoney||/\b(?:katil(?:in|mak|iniz)?|iletisime gec\w*|kaydol\w*|ulasin\w*)\b/.test(s)))tag('scheme','redirect');
 return [...out]
}
export const turkiyeSources=[
 [
  "KGM · Geçiş ve trafik ihlali mesajları",
  "https://www.kgm.gov.tr/Sayfalar/KGM/SiteTr/Root/GormeEngelliDetay.aspx?d=1318"
 ],
 [
  "PTT · Kargo ve HGS",
  "https://www.ptt.gov.tr/haberler/ptt-as-dolandiricilik-faaliyetlerine-karsi-vatandaslari-uyariyor-d20119c1273f42ac856e02f814b8d959"
 ],
 [
  "Ticaret Bakanlığı · Gümrük ödemeleri",
  "https://ticaret.gov.tr/haberler/izli-kargo-ya-da-posta-yoluyla-gonderilen-esya-konu-edilerek-yapilan-dolandiriciliga-dikkat"
 ],
 [
  "KVKK · İş ilanlarında kimlik talepleri",
  "https://www.kvkk.gov.tr/Icerik/7095/IS-VAADI-KONULU-TCK-KAPSAMINDAKI-KISISEL-VERI-IHLALLERINE-ILISKIN-KAMUOYU-DUYURUSU"
 ],
 [
  "sahibinden.com · S-Param Güvende",
  "https://yardim.sahibinden.com/hc/tr/articles/8402707984924-S-Param-G%C3%BCvende-ile-G%C3%BCvenli-Al%C4%B1%C5%9Fveri%C5%9F-%C4%B0pu%C3%A7lar%C4%B1"
 ],
 [
  "MASAK · Hukuk bürosu ve dosya iddiaları",
  "https://masak.hmb.gov.tr/duyuru/mali-suclari-arastirma-kurulu-baskanligi-masak-basin-duyurusu-2"
 ],
 [
  "Sivas Valiliği · İcra ve ceza mesajları",
  "https://www.sivas.gov.tr/dolandiricilara-dikkat-567"
 ],
 [
  "UYAP · SMS bilgi sistemi",
  "https://sms.uyap.gov.tr/amp/vatandaslar-nasil-faydalanabilir"
 ],
 [
  "İletişim Başkanlığı · CİMER ve aidat iadesi",
  "https://www.iletisim.gov.tr/turkce/haberler/detay/cimer-adi-kullanilarak-yapilan-dolandiricilik-girisimleri-hakkinda-aciklama"
 ],
 [
  "e-Devlet · Hesap güvenliği",
  "https://www.turkiye.gov.tr/bilgilendirme?konu=guvenlik"
 ],
 [
  "Ticaret Bakanlığı · Yapay zekâ ile yatırım dolandırıcılığı",
  "https://ticaret.gov.tr/haberler/ticaret-bakanligimiz-yapay-zeka-dolandiriciligina-karsi-tuketicilerimizi-uyariyor"
 ],
 [
  "Kredi ve Yurtlar Genel Müdürlüğü · Hesap kullanımı",
  "https://kygm.gsb.gov.tr/Duyuru/303217/banka-hesaplarinin-kullanimina-dikkat.aspx"
 ],
 [
  "Garanti BBVA · Sahte banka bildirimleri",
  "https://www.garantibbva.com.tr/dijital-bankacilik/olasi-tehlikeler"
 ],
 [
  "İş Bankası · Telefonla dolandırıcılık",
  "https://www.isbank.com.tr/dolandiricilik-yontemleri"
 ],
 [
  "Türkiye Bankalar Birliği · Dolandırıcılık rehberi",
  "https://www.tbb.org.tr/sites/default/files/kitaplar/tbb-dolandiricilik-bilgilendirme-hakla-acik-edergi_0.pdf"
 ],
 ["Hatay İl Emniyet Müdürlüğü · İletişim yoluyla dolandırıcılık","https://hatay.meb.gov.tr/meb_iys_dosyalar/2021_03/05100010_YletiYim_Yoluyla_DolandYrYcYlYk.pdf"]
];
export function adviceTR(raw){
 const s=raw.toLocaleLowerCase('tr');
 if(/f[. -]*e[. -]*t[. -]*[oö]|terör örgüt|teror orgut|\bpdy\b/.test(s))return [turkiyeSources.length-1,"Görüşmeyi sonlandır. Para veya kişisel bilgi paylaşma. İddiayı resmî kanaldan doğrula."];
 if(/hgs|geçiş ücret|gecis ucret|geçiş ihlal|gecis ihlal|hız ihlali|hiz ihlali|otoyol/.test(s))return [0,'Geçiş borcunu mesajdaki bağlantıdan ödeme. İşletmecinin resmî sitesini kendin açıp plakana ait bilgileri kontrol et.'];
 if(/param\s*güvende|param\s*guvende|sahibinden/.test(s))return [4,'Siparişi alışveriş uygulamasından kontrol et. Mesajla gelen ödeme bağlantısına kart bilgilerini girme.'];
 if(/masak/.test(s))return [5,'MASAK adına dosya açıldığı iddiasıyla verilen numarayı arama. İddiayı kurumun resmî iletişim kanalından doğrula.'];
 if(/gümrük|gumruk|kargo|gönderiniz|gonderiniz/.test(s))return [2,'Kargo şirketinin resmî takip sayfasını kendin aç. Gönderi bilgilerini kontrol etmeden ücret ödeme.'];
 if(/evde paketleme|işe alım|ise alim|evde ek iş|is basvuru|iş başvuru/.test(s))return [3,'İş başvurusu için kimlik fotoğrafı veya hesap teyidi ödemesi talep edilmiş olabilir. İşverene bağımsız bir kanaldan ulaş.'];
 if(/uzlaş|uzlas|icra|hukuk büro|dosya|haciz/.test(s))return [6,'Dosya iddiasını e-Devlet veya UYAP üzerinden kendin kontrol et. Mesajda verilen numara ya da hesap üzerinden işlem yapma.'];
 if(/aidat|cimer/.test(s))return [8,'Aidat iadesi iddiasını bankanın kendi uygulamasından kontrol et. Mesajdaki sayfaya şifre girme.'];
 if(/yatırım|yatirim|halka arz|kripto/.test(s))return [10,'Tanınmış bir kişinin göründüğü video bile yatırım teklifini doğrulamaz. Mesajdan yönlendirildiğin gruba para gönderme.'];
 if(/\bkyk\b|kredi ve yurtlar/.test(s))return [11,'Burs ve kredi durumunu e-Devlet üzerinden kontrol et. Banka hesabını başkasına kullandırma.'];
 if(/banka|hesap|kart|doğrulama|dogrulama/.test(s))return [12,'Bankanın uygulamasını kendin aç veya kartının arkasındaki numarayı ara. Tek kullanımlık kodları kimseye iletme.'];
}
