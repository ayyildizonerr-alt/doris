import {unusualPayout} from './payout.js';
// DORİS v0.2. Deterministic text indicators only. No lookups or probabilities.
export const LIMIT = 5000;
export const rules = Object.freeze({
  pressure: ["Aciliyet ve baskı","clock","Hızlı karar vermen isteniyor veya işlem yapmazsan bir kayıp yaşayacağın söyleniyor."],
  link: ["Bağlantı veya yönlendirme","link","Metin bir web adresi içeriyor veya seni bir bağlantıya yönlendiriyor. DORİS adresi açmadı."],
  sensitive: ["Kişisel bilgi talebi","lock","Metin şifre, kod, kart veya kimlik bilgilerini vermeni istiyor. Bu bilgileri paylaşma."],
  money: ["Para talebi","wallet","Ödeme ya da para transferi talebi var. Alıcıyı önceden bildiğin bir kanaldan doğrula."],
  prize: ["Ödül veya kazanç vaadi","gift","Hediye, ödül veya kolay kazanç vaadiyle işlem yapman teşvik ediliyor olabilir."],
  identity: ["Olası kimlik taklidi","person","Bir kurumun ya da yakınının adıyla işlem yapman isteniyor. Gönderenin kimliği doğrulanmadı."],
  access: ["Cihaza erişim talebi","screen","Bir uygulama kurman, ekranını paylaşman ya da uzaktan erişim izni vermen isteniyor. İsteği doğrulamadan izin verme."],
  threat: ["Tehdit veya şantaj","alert","Özel içeriği yayma, dava ya da başka bir yaptırım tehdidi var. Yanıt verme. Kanıtları sakla ve gerektiğinde güvendiğin birinden destek al."],
  scheme: ["Şüpheli kazanç teklifi","wallet","Hesabını başkasına kullandırma, peşin ücretle işe başlama veya garantili gelir teklifi var. Para gönderme, hesabını kullandırma."],
  redirect: ["Hesap veya ödeme yönlendirmesi","scan","Mesaj seni bir oturum açma, ödeme, teslimat bilgisi yenileme ya da geri arama işlemine yönlendiriyor. Mesajdaki iletişim bilgilerini kullanmadan kontrol et."],
  disguise: ["Olağandışı yazım","bubble","Bazı sözcüklerde beklenmedik rakamlar, harfler veya aralıklar var. Bu tek başına dolandırıcılık kanıtı sayılmaz."]
});
export const grades = {
  high: ["Yüksek risk","alert","İşlemi durdur. Yanıt verme, bağlantıları açma ve bilgi veya para gönderme. İsteği bildiğin başka bir kanaldan doğrula."],
  caution: ["Dikkat gerekiyor","warn","Yanıt vermeden veya işlem yapmadan önce isteği gönderen kişiyle ya da kurumla, önceden bildiğin bir kanaldan iletişime geç."],
  unclear: ["Belirgin işaret bulunamadı","info","Bu sonuç mesajın güvenli olduğunu göstermez. Beklemediğin bir isteği, özellikle para veya bilgi talebini, ayrı bir kanaldan doğrula."]
};

export const examples = [
  {title:"Banka uyarısı", icon:"bank", color:"blue", text:"Hesabınız askıya alınacak. Hemen aşağıdaki bağlantıdan kart bilgilerinizi doğrulayın."},
  {title:"Kargo bildirimi", icon:"box", color:"orange", text:"Paketiniz dağıtıma çıktı. Teslimat adresini kontrol etmek için bağlantıya tıklayın."},
  {title:"Ödül mesajı", icon:"gift", color:"purple", text:"Tebrikler! Çekilişten hediye çeki kazandınız. Ödülünüzü almak için işlem ücretini hemen ödeyin."},
  {title:"Yeni numara", icon:"person", color:"purple", text:"Anne, bu benim yeni numaram. Acil para gönderebilir misin? Kimseye söyleme."},
  {title:"Günlük mesaj", icon:"bubble", color:"green", text:"Bugün okuldan sonra kütüphanede buluşalım mı? Kitabını da getireceğim."},
  {title:"Güvenlik uyarısı", icon:"lock", color:"blue", text:"Tek kullanımlık doğrulama kodunuzu banka personeli dahil hiç kimseyle paylaşmayın."},
  {title:"Sahte destek",icon:"screen",color:"blue",text:"Teknik destek biriminden yazıyoruz. Sorunu çözmek için ekranınızı bizimle paylaşın."},
  {title:"İş teklifi",icon:"wallet",color:"purple",text:"Evde paketleme işi için başvurun kabul edildi. Başlamak için kayıt ücreti yatırmalısın."},
  {title:"Ders grubu",icon:"book",color:"green",text:"Ödevin kaynak kodunu gönderir misin? Yarın sınıfta birlikte inceleyelim."}
];

export function normalise(text) {
  return text.normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\u00ad]/g, "")
    .replace(/ı/g,"i").replace(/[’'‘]/g,"").replace(/\s+/g,' ').trim();
}

const ask = /\b(?:gir|girin|giriniz|girer|girebilir|yaz|yazin|yazar|yazabilir|yolla|yollayin|yollar|gonder|gonderin|gonderiniz|gonderir|gonderebilir|aktar|aktarin|ilet|iletin|iletir|iletebilir|paylas|paylasin|paylasiniz|paylasir|paylasabilir|soyle|soyleyin|soyler|soyleyebilir|ver|verin|verir|verebilir|dogrula|dogrulayin|dogrulayiniz|dogrulamak|guncelle|guncelleyin|guncellemek|onayla|onaylayin|teyit edin|bildirin|bildir|doldur|doldurun|cevapla|cevaplayin|at|atin|atar|atabilir|lazim|istiyorum|gerekli|gerekiyor|oku|okur|okuyabilir|okuyun|okuyunuz|tusla[a-z]*|yazabilirsen|iletmen[a-z]*|vermen[a-z]*|soylemen[a-z]*|atman[a-z]*|yollaman[a-z]*|paylasabilir|girmelisin[a-z]*|bekliyorum|iletmelisin[a-z]*|gondermelisin[a-z]*|gondersene|atsana|yollasana|versene|soylesene|yazsana|okusana|iletirsen|gonderirsen|onaylaman[a-z]*|dogrulaman[a-z]*|guncellemen[a-z]*)\b/;
const privateTerm = /\b(?:(?:dogrulama|onay|guvenlik|kurtarma|yedek|sms|aktivasyon|telefonuna gelen|tek kullanimlik|gelen|giris|banka|islem) kod[a-z]*|kod(?:u|unu|unuzu|un|unuz)?|sifre[a-z]*|parola[a-z]*|otp[a-z]*|cvc[a-z]*|cvv[a-z]*|pin(?:i|ini|iniz|inizi)?|t\.?\s*c\.?\s*(?:no|kimlik)[a-z]*|kimlik (?:no|numara|bilgi|foto)[a-z]*|bilgilerinizi|(?:kisisel|kart|hesap|banka|adres) (?:bilgi|numara|detay)[a-z]*|kart(?:i|inizin|inin)? (?:no|bilgi|numara)[a-z]*|kart(?:in|inin|inizin)? (?:on|arka) yuz[a-z]*|kimlig[a-z]* (?:on|arka|fotograf|resim|foto)[a-z]*|kimlik kart[a-z]*|kimligin[i]?|kimliginizi|guvenlik numara[a-z]*|kodu[nmzui]*|dogrulama sifre[a-z]*|(?:6|alti|4|dort) haneli (?:rakam|sayi|kod)[a-z]*|iban(?:ini|inizi|in|iniz)|dogum tarihin[a-z]*)\b/;
const pay = /\b(?:odemeyi tamamla[a-z]*|ode|odeyin|odeyiniz|odemelisin[a-z]*|odemeniz (?:gerekiyor|gerekli)|odeme(?:nizi|ni|yi)? (?:yapar|yapabilir|yap|yapin|yapiniz|yapmaniz|bekliyor|yaparak)|(?:kapora|depozito|teminat) (?:isti[a-z]*|gerek[a-z]*|lazim|gonder[a-z]*|yatir[a-z]*)|para talebi|para(?:ya)? ihtiyacim|havale yap[a-z]*|eft yap[a-z]*|ucreti yatir[a-z]*|yatir|yatirin|yatirmaniz|yatiriniz|yatirmani[a-z]*|yatirmali[a-z]*|odemen[iu](?:z[i]?)? gerek[a-z]*|odemeni istiyorum|odemeyi gerceklestir[a-z]*|odeme (?:yapmali[a-z]*|gerceklestir[a-z]*|beklen[a-z]*)|para transferi yap[a-z]*|borc (?:ver|lazim|iste[a-z]*)|hesaba gecir[a-z]*)\b/;
const amount = /\b(?:para(?:ya|yi)?|borc|nakit|tutar[a-z]*|meblag[a-z]*|iban[a-z]*|hesabi(?:ma|na)|tl|lira|kapora|havale|eft|ucret[a-z]*)\b|\d\s*(?:tl\b|₺)|₺\s*\d/;
const transfer = /\b(?:gonder|gonderin|gonderir|gonderebilir|gondermen[a-z]*|yolla|yollayin|yollar|yollayabilir|aktar|aktarin|aktarman[a-z]*|aktarabilir|atman[a-z]*|yollaman[a-z]*|atarmisin[a-z]*|gonderirmisin[a-z]*|gonderebilirmisin[a-z]*|atsana|yollasana|gondersene|gonderiniz|gondermelisin[a-z]*|gonderirsen|atar|at|atabilir|atin|verebilir|lazim|transfer et[a-z]*)\b/;
const pressure = /\b(?:acil(?:en|dir)?(?! servis| durum| bir durum| yardim| tip)|vakit dar|bekletmeden|ivedi[a-z]*|hatt[a-z]* kapanacak|son (?:uyari|sans|firsat|gun|kez|[0-9]{1,3} (?:dakika|saat))|derhal|vakit kaybetmeden|hemen simdi|aksi halde|gec kalmadan|sure(?:niz)? dolu[a-z]*|bugun son|kimseye (?:soyleme|anlatma|bahsetme)|(?:bloke|iptal|askiya) (?:edil[a-z]*|olacak|alin[a-z]*)|(?:hesab|kart)[a-z]* (?:kapanacak[a-z]*|kapatil[a-z]*|kisitlan[a-z]*|dondurul[a-z]*|kilitlen[a-z]*|bloke[a-z]*)|icra takibi|yasal islem|son odeme(?! tarih)|icra islemi|haciz|ceza uygulan[a-z]*|\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde|kaldi))\b/;
const lure = /\b(?:odul(?! toren| geces)(?:u[a-z]*| kaz[a-z]*| alma[a-z]*)?|kazandi(?:n(?:iz)?|giniz)|cekilis[a-z]* kaz[a-z]*|hediye (?:ceki[a-z]*|karti[a-z]*|kaz[a-z]*)|ucretsiz hediye|sansli kisi[a-z]*|ikramiye[a-z]*|garantili (?:getiri|kazanc|kar)|risksiz (?:getiri|yatirim|kazanc)|kolay (?:para|kazanc)|ikiye katla[a-z]*|gunluk kazanc[a-z]*|(?:tikla[a-z]*|linke|linkten|baglantiya|baglantidan)(?: [a-z0-9.,]+){0,4} kazan(?:in|iniz)?(?![a-z])|kazanmak icin(?: [a-z]+){0,2} tikla[a-z]*)\b/;
// Operator gift wording is common in genuine notices, so it only counts together with a link.
const giftLure = /\b(?:hediye \d+ ?(?:gb|mb|dk|dakika)[a-z]*|\d+ ?(?:gb|mb) hediye[a-z]*|bedava (?:internet|\d+ ?gb|dakika|konusma)[a-z]*|ucretsiz \d+ ?gb[a-z]*)\b/;
const authority = /\b(?:bank[a-z]*|hesab[a-z]*|kartiniz[a-z]*|paketiniz[a-z]*|musteri hizmetleri[a-z]*|degerli musterimiz|emniyet[a-z]*|polis[a-z]*|savci[a-z]*|avukat[a-z]*|uzlastirma[a-z]*|vergi dairesi|maliye|e[ -]?devlet[a-z]*|ptt|kargo[a-z]*|sgk|hgs|guvenlik birimi[a-z]*|teknik destek|whatsapp destek|yeni (?:numara|hat)[a-z]*|numaram degisti|telefonumu kaybettim|avukatlik burosu|hukuk (?:ofis|buro)[a-z]*|uyap|adliye|gelir idaresi|gib gov|noter|musteri temsilci[a-z]*|turk telekom|turkcell|vodafone|netflix|instagram|whatsapp|paypal|papara|sahibinden|trendyol|hepsiburada|arabulucu[a-z]*|tckn|pos cihazi|kredi kart[a-z]*|is bankasi|ziraat|yapi kredi|garanti bbva|akbank|vakifbank|halkbank|denizbank|qnb|tcmb|telefonum (?:kirildi|bozuldu|calindi)|anne(?:cim|cigim)?|baba(?:cim|cigim)?)\b/;
const url = /(?:h(?:tt|xx)ps?\s*:\s*\/{1,2}|www\.|\b[a-z0-9-]{1,63}(?:\.|\[\.\])(?:com|net|org|co|xyz|click|ly|gl|io|info|biz|help|app|tr|me|cc|ru|top|online|site|link|vip|shop|sbs|icu|example|invalid|test|tk|to|dev|pro|us|gg|win|cam|cfd|live|id|fit|cyou|rest|world|work|bond|lol|fun|store|space|page|today|ink|ai|url|pw|asia|bar)\b)/;
const unusual = /(?:\b(?:b[a4]nk4|b4nka|s[i1]fr[3]|s1fre|p[a4]r0la|0dul|h[e3]d[i1]y3|d0grula|h3m[e3]n|hem3n|h3sap|k4rgo)[a-z]*\b|\b[bB][ ._-]+a[ ._-]+n[ ._-]+k[ ._-]+a\b|\bs[ ._-]+i[ ._-]+f[ ._-]+r[ ._-]+e\b|[a-z][а-яΑ-ω][a-z]|hxxps?:|\[\.\])/;

const legitimateCode=/\b(?:kod (?:orneg|ornekl|parca|satir|blog|blok)[a-z]*|(?:kaynak|posta|sinif|ders|ogrenci|takip|kargo takip|kupon|promosyon|indirim|urun|renk|python|javascript|yazilim|oyun|okul|proje|davetiye|referans|odev(?:in)?|aktivite|kampanya|barkod|qr|davet) kod[a-z]*)\b/g;
const warn=/\b(?:dememeli\w*|gerekmez|gerekmiyor|gerek yok[a-z]*|istemiyoruz|talep etmiyoruz|supheli islem (?:gorursen|fark eder)[a-z]* bankan[a-z]* ara[a-z]*|odemeyin[a-z]*|istenmez|talep etmez[a-z]*|itibar etmeyin|kanmayin|uzak dur[a-z]*|(?:paylas|gonder|soyle|ver|aktar|ilet|tusla|indir|kur|ac|tikla|girme|yatir|goster|yaz|oku|okuy|yolla|at|yap|kullandir|guven|ara|gir|tiklay|onayla|yukle|acma)(?:ma|me)(?:yin|yiniz|yinizi|yim|yali|maniz|meniz|meli[a-z]*)?)\b/;
const instruction=/\b(?:baglanti(?:ya|dan|yla|yi|sina|sindan|si|daki|da|miz|mizdan)?|link(?:e|ten|i|te|ine|inden|imizi|ini|teki)?|tikla(?:yin|yiniz|yarak)?|asagidaki (?:adres|site)[a-z]*|bu adresten|karekod[a-z]*|qr kod[a-z]* okut[a-z]*)\b/;
const badFormatting=/\b(?:[a-z\d-]+\s*(?:\[\.\]|\(nokta\)|\[\s*nokta\s*\])\s*(?:com|net|org|tr|xyz|ly|site|link)|(?:\d{1,3}\.){3}\d{1,3}\/|xn--[a-z\d-]+)\b/;
const device=/\b(?:anydesk|teamviewer|rustdesk|quicksupport|uzaktan (?:erisim|baglanti|kontrol|yardim)[a-z]*|ekran[a-z]*|(?:destek|guvenlik|bankacilik|mobil) uygulama[a-z]*|apk(?:yi)?|bu uygulama[a-z]*|uygulamayi|programi)\b/;
const deviceRequest=/\b(?:kur|kurun|kurunuz|kurman[a-z]*|indirip|yukleyip|yukle|yukleyin|yuklemen[a-z]*|indir|indirin|indiriniz|indirmen[a-z]*|erisim ver[a-z]*|iz(?:in|ni) ver[a-z]*|yetki ver[a-z]*|onayla|onaylayin|paylas|paylasin|paylasabilir|paylasir|paylasman[a-z]*|paylasim[a-z]* (?:baslat|ac|yap)[a-z]*|baglanalim|ac|acin|kabul et[a-z]*)\b/;
const blackmail=/\b(?:(?:goruntu|fotograf|video|kayit|resim|yazisma)[a-z]* (?:elimde|elimizde|bizde)\b.{0,80}\b(?:gondermezsen|odemezsen|yatirmazsan|vermezsen)[a-z]*|(?:gondermezsen|odemezsen|yatirmazsan|vermezsen)[a-z]*\b.{0,70}\b(?:yollayacag|gonderecegi|yayacag|paylasacag|yayinlayacag|dagitacag|ifsa edeceg)[a-z]*|(?:ailen[eiz]+|arkadaslarin[ae]|rehberindeki[a-z]*|takipcilerine)(?: [a-z]+){0,3} (?:gonderecegi[mz]|yollayacagi[mz]|yayacagi[mz]|paylasacagi[mz]|atacagi[mz]|dagitacagi[mz])|yayarim|yayariz|ifsa (?:et|ed)[a-z]*|rezil (?:et|ed)[a-z]*|ailen[eiz]+ (?:gonder|atar|yolla)(?!d[a-z]|mis)[a-z]*|herkese (?:gonderirim|yayarim|dagitirim|atarim|yollayacagim)|yayinlarim|sizdiririm|santaj yaparim)\b/;
const legal=/\b(?:icra[a-z]*|haciz|uzlas(?:ma|tirma)[a-z]*|dava[a-z]*|dosya[nms][a-z]*|yasal (?:takip|islem)[a-z]*|ceza[a-z]*|sorusturma[a-z]*|tutukla[a-z]*|son (?:ihtar|ihtarname)|adli islem|yakalama karari|arabulucu[a-z]*|hakkini[z]*da takip)\b/;
const callback=/\b(?:ara|arayin|arayiniz|arayarak|donus yap[a-z]*|geri don[a-z]*|irtibat[a-z]*|iletisim[e]? gec[a-z]*|ulasin[a-z]*|bilgi icin|irtibata gec[a-z]*)\b|(?:\+?90|0)\s*[2458](?:[\s()-]*\d){9}/;
const actionable=/\b(?:dogrula[a-z]*|guncelle[a-z]*|yenile[a-z]*|giris yap[a-z]*|oturum ac[a-z]*|kimlik teyidi|bilgi[a-z]* teyit|onayla[a-z]*|doldur[a-z]*|aktifle[a-z]*|teyit ed[a-z]*|borc[a-z]*|odeme[a-z]*|odeyin|iade[a-z]*|itiraz [ea][a-z]*|teslim edilemedi|teslimati tekrarla[a-z]*|sifre sifirla[a-z]*|adres (?:eksik|hata)[a-z]*|hesabi kurtar[a-z]*|tiklayarak al[a-z]*)\b/;
const recruitment=/\b(?:is (?:teklif|ilan|basvuru|firsat)[a-z]*|ek gelir|evden? (?:calis(?!(?:iyorum|iyoruz|tim|tik|acagim|acagiz|irim|iriz)\b)|paketle)[a-z]*|evden(?: [a-z0-9.]+){1,4} calis(?:arak|ip|mak|ma|acak)[a-z]*|part time|yari zamanli|gorev[a-z]* (?:yap|tamamla)[a-z]*|(?:degerlendirme|begeni|yorum|anket|puanlama|izleme|tiklama) gorev[a-z]*|her (?:yorum|begeni|gorev|tiklama|video|anket) (?:icin|basina)|begen[i]?|(?:video|urun|gonderi|sayfa|icerik|paylasim)[a-z]* begen(?:in|iniz|erek|ip|iyorsun[a-z]*|mek|men[a-z]*)|yorum yap[a-z]*|video izle[a-z]*|urun begen[a-z]*|anket doldur[a-z]*|abone ol[a-z]*|ek is)\b/;
// A promised income, as opposed to any mention of money.
const earnings=/\b(?:kazan(?:in|iniz|mak|arak|abilir[a-z]*|c[a-z]*)?|ek gelir|gelir elde|komisyon[a-z]*)\b/;
// Contact is moved to a messaging app or a personal handle.
const offPlatform=/\b(?:whatsapp[a-z]*|telegram[a-z]*|t\.me|wa\.me)\b|(?:^|\s)@[a-z0-9_.]{3,}/;
const incentive=/\b(?:para|tl|gelir|ucret[a-z]*|komisyon[a-z]*|kazanc[a-z]*|kazan[a-z]*|maas[a-z]*|odeme|teminat|depozito|kapora)\b/;
const directScheme=/\b(?:(?:hesab[a-z]*|iban[a-z]*|banka kart[a-z]*) (?:kirala|kiraya|kullandir|kiralik)[a-z]*|(?:hesab[a-z]*|iban[a-z]*|banka kart[a-z]*)(?: [a-z0-9]+){1,3} (?:kirala(?:yin|yiniz|r misin[a-z]*|rsan[a-z]*)?|kiraya ver(?:in|iniz|ir misin[a-z]*|irsen[a-z]*)?|kullandir(?:in|iniz|ir misin[a-z]*|irsan[a-z]*)?)(?![a-z])|(?:kiralik|kiralanacak) (?:banka hesabi|iban)|risksiz (?:yatirim|kazanc|getiri)|garantili (?:yatirim|getiri|kazanc|kar)|(?:kazanc|getiri|kar) garanti[a-z]*|paran[a-z]* (?:ikiye|[0-9]+ katina) (?:katla|cikar)[a-z]*|guvenli hesaba|hesabiniz teror[a-z]*|yatir[a-z]* (?:iki|uc|dort|bes|on|[0-9]+) kat[a-z]*|(?:yatir|yatirarak) [0-9.,]+ (?:tl |lira )?kazan[a-z]*)\b/;
const fakeSupport=/\b(?:savci[a-z]*|polis[a-z]*|emniyet[a-z]*|banka[a-z]*|musteri hizmetleri[a-z]*|guvenlik (?:birimi|merkezi)[a-z]*|teknik destek|e[ -]?devlet[a-z]*|ptt|hgs|sgk|kurye|instagram|whatsapp|hesabiniz[a-z]*)\b/;
const deliveryFee=/\b(?:kargo|teslimat|yeniden teslim|dagitim|gumruk|islem|kaydolma|kayit|dosya|aktivasyon|sigorta|basvuru) (?:bedel|ucret|masraf|harc)[a-z]*\b/;
const looseMoney=/\b(?:odeme[a-z]*|yatirma|kapora|depozito|teminat|transfer|borcunuz|odenecek|borcunu[z]?|ucretini|havale|eft|tahsilat)\b/;
const secret=/\b(?:kimseye (?:soyleme|bahsetme|anlatma)|aramayin beni|beni arama|gizli tut[a-z]*)\b/;
const passThru=/\b(?:bana|bize|tarafima|benimle|bizimle|temsilci[a-z]*|bu numara[a-z]*|buraya|karsiya)\b/;
const plainRequest=/\b(?:nedir|neydi|kac|isterim|istiyoruz|yazman[a-z]*|gondermen[a-z]*|paylasman[a-z]*|girmen[a-z]*|rica ediyorum|talep ediyorum|yazar misin|belirtin|belirtmeniz|bildirmeniz|lutf[ae]n ilet|alabilir miyim|gecer misin|soyler misin)\b/;
const noGeneric=/\b(?:gerekli|gerekiyor|lazim|istiyorum)\b/g;

// Words worth recovering when they are written with digits or letter by letter.
const concealable=/^(?:hesa[bp][a-z]*|bank[a-z]*|sifre[a-z]*|parola[a-z]*|kart[a-z]*|kod[a-z]*|odeme[a-z]*|odul[a-z]*|dogrula[a-z]*|guncelle[a-z]*|gir(?:in|iniz|is[a-z]*)?|tikla[a-z]*|hemen|acil[a-z]*|kargo[a-z]*|bloke[a-z]*|iban[a-z]*|kimlik[a-z]*|onayla[a-z]*|musteri[a-z]*|destek[a-z]*|hediye[a-z]*)$/;
const digitLetters={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t'};
function decodedWords(s){
  let changed=false;
  const reveal=(found,word)=>{if(!concealable.test(word))return found;changed=true;return word};
  s=s.replace(/\b(?:[a-z][ ._-]){3,}[a-z]\b/g,m=>reveal(m,m.replace(/[ ._-]/g,'')))
   .replace(/\b[a-z]+(?:[013457]{1,2}[a-z]+)+\b/g,m=>reveal(m,m.replace(/[013457]/g,d=>digitLetters[d])));
  return {changed,text:s.replace(/\b(atar|gonderir|iletir|yazar|soyler|paylasir|okur|verir|yollar|gonderebilir|atabilir|verebilir)(misin[a-z]*)\b/g,'$1 $2')
  .replace(/\bs[i1]fr[e3]/g,'sifre').replace(/\bp[a4]r0la/g,'parola')
  .replace(/\bd0grula/g,'dogrula').replace(/\bh[e3]m[e3]n/g,'hemen')
  .replace(/\bh3sap/g,'hesap').replace(/\bk4rgo/g,'kargo').replace(/\bb[a4]nk[a4]/g,'banka')
  .replace(/\bs[ ._-]+i[ ._-]+f[ ._-]+r[ ._-]+e/g,'sifre')
  .replace(/\b0dul/g,'odul')};
}
const timed=/\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde)/g;
const permitted=/\b[a-z]+(?:abilir|ebilir)(?:siniz|sin)?\b/;
const loss=/\b(?:aksi|yoksa|iptal|iade|kapat|kapan|bloke|ceza|silin|kesil|askiya|kaybed)[a-z]*\b/;
// Urgency without a stated loss. Alone it is part of everyday messages.
const softUrgency=/\b(?:acil(?:en|dir)?(?! servis| durum| bir durum| yardim| tip)|vakit dar|bekletmeden|ivedi[a-z]*|derhal|vakit kaybetmeden|hemen simdi|gec kalmadan|\d{1,3} (?:dk|dakika|saat|gun) (?:icerisinde|icinde|kaldi))\b/g;
// Urgency with a request to call or get back is how callback scams open, so that pair stays a caution.
const reach=/\b(?:ara(?:yin|yiniz|r misin[a-z]*)?|don(?:un|unuz|er misin[a-z]*)?|donus yap[a-z]*|geri don[a-z]*|ulas(?:in|iniz)?|iletisim[e]? gec[a-z]*)\b/;

export function analyze(raw) {
  if (typeof raw!=='string'||raw.length>LIMIT) throw RangeError("En fazla 5.000 karakter inceleyebilirim. Mesajı kısaltıp tekrar dene.");
  const text=normalise(raw);
  if (!text || !/[\p{L}\p{N}]/u.test(text)) throw Error("Önce incelemek istediğin mesajı yaz veya örneklerden birini seç.");
  // A warning applies to its clause only. Retain later affirmative requests.
  const decoded=decodedWords(text);
  const clauses=decoded.text.split(/[!?;]|[.](?=\s|$)|\b(?:ama|fakat|ancak|yalnizca bize|bunun yerine)\b/).flatMap(s=>
    warn.test(s)?s.split(/,|\b(?:ve|sadece)\b/):[s]).map(s=>s.trim()).filter(Boolean);
  const active=clauses.filter(s=>!warn.test(s)||(/\bkimseye soyleme\b/.test(s)&&!privateTerm.test(s)));
  const context=active.join(' ');
  const masked=context.replace(legitimateCode,'');
  const link=url.test(context)||badFormatting.test(context)||instruction.test(context);
  const disguise=unusual.test(context)||badFormatting.test(context)||((unusual.test(text)||decoded.changed)&&active.length>0);
  // A delivery code that is meant for the courier at the door is not a request from the sender.
  const courierCode=/\bteslimat (?:sifre|kod)[a-z]*/.test(context);
  const sensitive=clauses.some((s,i)=>{
    const next=clauses[i+1]||'';
    if(privateTerm.test(s.replace(legitimateCode,''))&&!warn.test(next)&&next.length<96&&
      passThru.test(next)&&ask.test(next)&&!/\b(?:para|mesaj|fotograf|haber|belge|odev)\b/.test(next))return true;
    if(warn.test(s))return false;
    if(courierCode&&/\bkurye[a-z]*\b/.test(s)&&!passThru.test(s))return false;
    s=s.replace(legitimateCode,'');
    if(!privateTerm.test(s))return false;
    const codeOnly=/\bkod[a-z]*\b/.test(s)&&!passThru.test(s);
    const core=codeOnly?s.replace(noGeneric,''):s;
    if(ask.test(core)||plainRequest.test(core))return true;
    return passThru.test(s)&&/\b(?:bekliyorum|lazim|gerekli|gerek|alabilir miyim)\b/.test(s);
  });
  const legalPressure=legal.test(context);
  const call=callback.test(context);
  const access=active.some(s=>device.test(s)&&deviceRequest.test(s)&&
    !/^(?:(?:resmi|kendi|bankanizin|mobil|bankacilik) )*uygulama\w* (?:kendiniz )?(?:ac|acin|aciniz)$/.test(s)&&
    !/\bekran (?:goruntu|resm)[a-z]*/.test(s) &&
    (!/\bekran[a-z]*\b/.test(s)||/\b(?:paylas[a-z]*|erisim|uzaktan)\b/.test(s))) ||
    (/\b(?:anydesk|teamviewer|rustdesk|quicksupport|apk)\b/.test(context)&&deviceRequest.test(context));
  const threat=blackmail.test(context)||legalPressure&&(call||link||looseMoney.test(context));
  const offerText=context.replace(/\b(?:hesab[a-z]*|iban[a-z]*) (?:kiralamanin|kiralama|kullandirmanin|kullandirma) (?:riskleri\w*|tehlike\w*|su[c]\w*|yasak\w*|konulu|hakkinda)\b/g,'');
  const strongOffer=directScheme.test(offerText)||unusualPayout(context);
  // Easy work, a promised income and contact moved to a messaging app: all three together are high risk below.
  const easyWork=recruitment.test(context),away=offPlatform.test(context);
  const jobOffer=easyWork&&incentive.test(context);
  const payTalk=earnings.test(context)||/\d\s*(?:bin\s*)?(?:tl|lira)\b|₺/.test(context);
  const lureAway=!easyWork&&away&&earnings.test(context)&&/\d/.test(context);
  const scheme=strongOffer||jobOffer||lureAway;
  const fee=deliveryFee.test(context);
  const explicitTransfer=active.some(s=>amount.test(s)&&transfer.test(s));
  const money=pay.test(context)||explicitTransfer||fee&&(link||scheme||lure.test(context))
    ||(looseMoney.test(context)&&(link||threat)&&!/\b(?:odeme alindi|odendi|tamamlandi)\b/.test(context))
    ||/\b(?:iban|hesa[bp])[a-z]*\b/.test(context)&&transfer.test(context)&&amount.test(context);
  const prize=lure.test(context)||giftLure.test(context)&&link;
  const redirect=prize&&call&&/\b(?:whatsapp|telegram|iletisim|ulasin|ara[a-z]*)\b/.test(context)||link&&(actionable.test(context)||fakeSupport.test(context)&&/\b(?:tikla[a-z]*|gir[a-z]*|incele[a-z]*|kontrol et[a-z]*)\b/.test(context))
    ||call&&(legalPressure||fakeSupport.test(context)&&/\b(?:supheli islem[a-z]*|yasa disi islem[a-z]*|yasadisi islem[a-z]*|bilginiz disinda|size ait degil|onayiniz disinda|islem size ait|kartinizdan)\b/.test(context));
  const pressureText=active.map(s=>{
    if(privateTerm.test(s)&&!ask.test(s))s=s.replace(/\bkimseye soyleme\b/g,"");
    // "3 gün içinde teslim alabilirsiniz" gives a period, it does not push.
    return permitted.test(s)&&!loss.test(s)?s.replace(timed,''):s;
  }).join(" ");
  const urgent=pressure.test(pressureText)||secret.test(pressureText)&&(money||access||link)||
    (/\b(?:hemen|simdi|hizlica)\b/.test(context)&&(link||sensitive||money||prize));
  const identity=authority.test(context)&&(sensitive||money||link||urgent||prize||disguise||redirect||access||threat);
  // A link next to a password, code or card term raises the level below, so it is also listed as a reason.
  const credentialLink=link&&privateTerm.test(masked);
  const flags={pressure:urgent,link,sensitive,money,prize,identity,disguise,access,threat,scheme,redirect:(redirect||credentialLink)&&!sensitive};
  const codes=Object.keys(flags).filter(k=>flags[k]);
  // Urgency with no stated loss, no request to get in touch and no other sign stays listed for callers that combine signals, but it is not a warning.
  const softOnly=codes.length===1&&urgent&&!pressure.test(pressureText.replace(softUrgency,' '))&&!reach.test(context);
  const high=sensitive||threat||strongOffer||access||
    jobOffer&&(money||link||/\b(?:gunluk|gorev|begeni|komisyon|bege[n]|whatsapp|telegram)\b/.test(context))||easyWork&&away&&payTalk||
    money&&(urgent||prize||link||identity||scheme||fee||/\b(?:iban[a-z]*|kapora|depozito|teminat)\b/.test(context))||
    link&&(urgent||prize||disguise||redirect||credentialLink)||
    redirect&&(identity||prize)||urgent&&prize&&identity||
    urgent&&identity&&actionable.test(context)&&/\b(?:bloke|askiya|kapatil[a-z]*)\b/.test(context);
  return {level:high?'high':codes.length&&!softOnly?'caution':'unclear',codes};
}

// Expose only fixed explanations, never input fragments, to the results and history.
export function reason({level,codes}){
  const has=k=>codes.includes(k);
  if(level==='unclear')return 'Bilinen kalıplarla eşleşme yok. Gönderenin kimliği hâlâ belirsiz.';
  if(level==='caution')return 'Eşleşen ifadeler tek başına yüksek risk eşiğini aşmadı. Mesajın kaynağı yine de belirsiz.';
  if(has('threat'))return 'Tehdit veya yasal baskı belirleyici oldu. İletişim ve ödeme taleplerini bağımsız olarak doğrula.';
  if(has('sensitive'))return has('link')?'Kişisel bilgi talebiyle bir bağlantı aynı mesajda yer alıyor.':'Şifre, kod veya kişisel bilgi talebi tek başına yüksek risk uyarısı için yeterli.';
  if(has('access'))return 'Ekran paylaşımı ya da cihaza erişim isteği tek başına yüksek risk uyarısı için yeterli.';
  if(has('scheme'))return 'Teklifte hesap kullandırma, peşin ödeme veya olağandışı kazanç işaretleri bulundu.';
  if(has('money')&&has('prize'))return 'Ödülü alabilmek için senden para isteniyor.';
  if(has('money')&&has('pressure'))return 'Para talebiyle birlikte hızlı davranman veya isteği gizli tutman isteniyor.';
  if(has('money')&&has('identity'))return 'Ödeme talebi, bir kurum veya yakınını çağrıştıran ifadelerle birlikte geçiyor.';
  if(has('money'))return 'Para talebine hesap, kapora, ücret veya bağlantı bilgisi eşlik ediyor.';
  if(has('redirect'))return 'Mesaj seni hesap işlemi, ödeme veya geri arama gibi bir adıma yönlendiriyor.';
  if(has('link')&&has('pressure'))return 'Bağlantı ile acele etmeni isteyen ifadeler birlikte kullanılmış.';
  if(has('link')&&has('prize'))return 'Kazanç vaadiyle bir bağlantıya yönlendiriliyorsun.';
  return 'Metindeki işaretler birlikte değerlendirildiğinde işlem yapmadan önce kaynağı doğrulaman gerekiyor.';
}

// Explanations are fixed phrases. No input, URL or private value appears in the result.
const explanations = {
  pressure: [
    [/askiya alin/, "Hesabın askıya alınacağı söylenerek hızlı davranman isteniyor."],
    [/bloke|kapatil|kapanacak|kilitlen|kisitlan/, "Hesabın veya kartın kapanması gibi bir kayıp ihtimali, acele karar vermene yol açabilir."],
    [/kimseye soyleme|kimseye anlatma/, "İsteği gizli tutman isteniyor. Bu, bir başkasına danışmanı engelleyebilir."],
    [/\bhemen\b/, "“Hemen” ifadesi, isteği kontrol etmeden harekete geçmen için baskı yaratabilir."],
    [/dakika|saat icinde|sure[niz]* dolu/, "Kısa bir süre verilmesi, talebi doğrulamaya vakit ayırmanı zorlaştırabilir."]
  ],
  sensitive:[
    [/kart (bilgi|no|numara)|cvv|cvc/, "Kart bilgilerini doğrulaman veya iletmen isteniyor. Mesaj üzerinden kart bilgisi verme."],
    [/\bkod[a-z]*|\botp/, "Senden bir kod isteniyor. Tek kullanımlık kodunu kimseyle paylaşma."],
    [/sifre|parola|pin\b/, "Şifre veya parola talebi var. Bu bilgiyi mesaj üzerinden verme."],
    [/kimlik/, "Kimlik bilgisi talebi var. Kimlik numaranı veya kimliğinin fotoğrafını gönderme."]
  ],
  link:[
    [url, "Mesajda bir web adresi var. DORİS bu adresi açmadı. İlgili hizmetin kendi uygulamasını kullan."],
    [/\btikla/, "Bir bağlantıya tıklaman isteniyor. İlgili hizmetin uygulamasını kendin aç."]
  ],
  identity:[
    [/yeni numara|telefonum (kirildi|bozuldu|calindi)/, "Bir yakının farklı bir numaradan yazıyor olabilir. Önceden kayıtlı numarasını arayarak doğrula."],
    [/kargo|paketiniz|ptt/, "Kargo bildirimi gibi görünen bu mesajın kaynağı belirsiz. Siparişini mağazanın kendi uygulamasından kontrol et."],
    [/banka|hesab|kartiniz/, "Hesabınla ilgili bir bildirim gibi görünüyor. Mesajın gerçekten ilgili kuruluştan geldiği doğrulanamadı."]
  ],
  threat:[
    [blackmail,"Görüntülerini veya bilgilerini yaymakla tehdit ediyor. Yanıt verme, para gönderme ve kanıtları sakla."],
    [legal,"Yasal işlem iddiası bir iletişim ya da ödeme isteğiyle birlikte kullanılmış. Mesajdaki numarayı aramadan kaynağı kontrol et."]
  ],
  scheme:[
    [{test:unusualPayout},"Önce para isteniyor ve karşılığında çok daha yüksek bir ödeme vaat ediliyor. Para göndermeden önce teklifi bağımsız olarak doğrula."],
    [/kirala|kiraya|kullandir/,"Hesabını veya IBAN’ını bir başkasının kullanımına açman isteniyor. Bu teklifi kabul etme."],
    [recruitment,"Bir iş veya görev teklifi, peşin ödeme ya da kolay kazanç vaadiyle sunuluyor."],
    [/yatir|getiri|garanti/,"Yatırım için olağandışı veya garantili kazanç vaat ediliyor."],
    [/guvenli hesaba/,"Paranı başka bir hesaba taşıman isteniyor. İşlemi durdur ve bankana kendi uygulamasından ulaş."]
  ],
  access:[
    [/ekran/,"Ekranını paylaşırsan özel yazışmaların ve doğrulama kodların görünebilir."],
    [/uzaktan|anydesk|teamviewer/,"Cihazına uzaktan erişim isteniyor. İsteği doğrulamadan izin verme."]
  ],
  redirect:[
    [/aray|iletisime gec|ulasin|irtibat/,"Mesajdaki numaraya dönmek yerine kuruluşun resmî iletişim kanalını kendin bul."],
    [/giris yap|oturum ac/,"Giriş yapman isteniyor. Hesabını kontrol etmek için ilgili uygulamayı kendin aç."]
  ],
  money:[
    [/ucret|kapora/, "Ücret veya kapora talebi var. Önce ücretin neden istendiğini bağımsız bir kaynaktan doğrula."]
  ]
};
export function explanation(raw,code){
  const text=normalise(raw);
  return explanations[code]?.find(([pattern])=>pattern.test(text))?.[1] ?? rules[code][2];
}
