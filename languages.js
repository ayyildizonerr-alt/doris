export const langs=['tr','en','de','fr','es'];
export const names=['Türkçe','English','Deutsch','Français','Español'];
// Each line has one translation in the order above.
const table={};
for(const row of `
archive|Test arşivi|Test library|Testarchiv|Collection de tests|Archivo de pruebas
blindInfo|Aynı konuda iki örnekten birini seç ve analiz et. Kaynak bilgisi sonuçla birlikte görünür.|Pick a sample from a pair and run the analysis. Source details appear with the result.|Wähle ein Beispiel pro Paar und starte die Analyse. Die Quelle erscheint mit dem Ergebnis.|Choisissez un exemple et lancez l’analyse. La source s’affiche avec le résultat.|Elige un ejemplo de cada par y analízalo. La fuente aparecerá con el resultado.
sameFile|Arşivdeki dosyayla birebir eşleşti|Exact file match|Identische Archivdatei|Fichier identique|Archivo idéntico
closeFile|Arşivdeki benzer örnek|Visually similar example|Ähnliches Beispiel|Exemple visuellement proche|Ejemplo similar
sourceAI|Kaynağa göre yapay zekâ üretimi|Source label · AI-generated|Quelle · KI-generiert|Source · Généré par IA|Fuente · Generado con IA
sourceCamera|Kaynağa göre kamera çekimi|Source label · Camera capture|Quelle · Kameraaufnahme|Source · Prise de vue réelle|Fuente · Captura de cámara
sameNote|Bu dosya arşivdeki kopyayla aynı. Yukarıdaki model sonucu kaynak etiketi kullanılmadan hesaplandı.|This file matches the archived copy. The model result above was computed without its label.|Die Datei ist mit der Archivkopie identisch. Das Modellergebnis oben wurde unabhängig berechnet.|Ce fichier est identique à la copie archivée. Le modèle a calculé son résultat sans cette étiquette.|El archivo coincide con la copia del archivo de pruebas. El modelo calculó el resultado sin usar esta etiqueta.
closeNote|Etiket yalnızca benzer arşiv örneğine ait. Görsel benzerlik, yüklediğin dosyanın nasıl üretildiğini kanıtlamaz.|This label applies only to the similar example. Similarity cannot establish how your file was made.|Die Angabe gilt nur für das ähnliche Beispiel. Die Herkunft deiner Datei bleibt offen.|Cette étiquette concerne uniquement l’exemple similaire. La ressemblance ne prouve pas l’origine de votre fichier.|La etiqueta solo corresponde al ejemplo similar. El parecido no demuestra el origen de tu archivo.
credits09|Test arşivi · 30 dosyanın kaynakları ve lisansları|Test library · Sources and licenses for 30 files|Testarchiv · Quellen und Lizenzen für 30 Dateien|Collection · Sources et licences des 30 fichiers|Archivo · Fuentes y licencias de los 30 archivos
compareInfo|Analizden sonra cihazın, dosyayı 30 arşiv örneğiyle karşılaştırır. Birebir eşleşme dosya özetiyle, benzerlik ise renk dağılımıyla kontrol edilir. Bu bilgiler modelin sonucunu değiştirmez.|Your device checks 30 references using file hashes and color layouts. Source matches do not change the model result.|Dein Gerät vergleicht 30 Beispiele anhand von Dateiprüfsummen und Farbverteilung. Treffer ändern das Modellergebnis nicht.|Votre appareil compare 30 références à partir des empreintes de fichiers et des couleurs. Ces correspondances ne modifient pas le résultat du modèle.|El dispositivo compara 30 ejemplos mediante huellas de archivo y patrones de color. Las coincidencias no afectan al resultado del modelo.
nav|Analiz|Analyze|Analyse|Analyse|Análisis
hist|Geçmiş|History|Verlauf|Historique|Historial
guide|Güvenlik rehberi|Safety guide|Sicherheitsratgeber|Guide de sécurité|Guía de seguridad
theme|Temayı değiştir|Switch theme|Design wechseln|Changer de thème|Cambiar tema
lang|Dil|Language|Sprache|Langue|Idioma
message|Mesaj|Message|Nachricht|Message|Mensaje
photo|Fotoğraf|Photo|Foto|Photo|Foto
video|Video|Video|Video|Vidéo|Vídeo
mTitle|Bu mesaj ~güvenilir mi?|Can I ~trust this message?|Ist die Nachricht ~echt?|Un message ~fiable ?|¿Es un mensaje ~fiable?
pTitle|Yapay zekâ ~izi var mı?|Any signs ~of AI?|Gibt es ~KI-Spuren?|Des traces ~d’IA ?|¿Hay indicios ~de IA?
vTitle|Bu video ~gerçek mi?|Is this video ~real?|Ist das Video ~echt?|Cette vidéo est-elle ~réelle ?|¿Es real ~este vídeo?
mIntro|Şüpheli bir mesajı yapıştır. DORİS riskli ifadeleri bulsun ve nedenlerini açıklasın.|Paste a suspicious message. DORİS checks for signs of fraud and explains what to watch for.|Füge eine Nachricht ein. DORİS erkennt Warnzeichen für Betrug und erklärt die Risiken.|Collez un message suspect. DORİS repère les signes de fraude et explique les risques.|Pega un mensaje sospechoso. DORİS identifica señales de fraude y explica los riesgos.
msg|Mesaj metni|Message text|Nachrichtentext|Texte du message|Texto del mensaje
paste|Yapıştır|Paste|Einfügen|Coller|Pegar
clear|Temizle|Clear|Leeren|Effacer|Borrar
sample|Örneklerle dene|Try an example|Beispiele testen|Essayer un exemple|Prueba un ejemplo
more|Farklı örnekler|More examples|Weitere Beispiele|Autres exemples|Más ejemplos
hint|SMS, WhatsApp veya e-posta metnini buraya yapıştır…|Paste a text message, WhatsApp message or email here…|SMS, WhatsApp-Nachricht oder E-Mail hier einfügen…|Collez un SMS, un message WhatsApp ou un e-mail ici…|Pega un SMS, un mensaje de WhatsApp o un correo aquí…
private|İçeriğin cihazında kalır|Your content stays on your device|Deine Inhalte bleiben auf dem Gerät|Vos contenus restent sur votre appareil|Tu contenido se queda en tu dispositivo
redact|Önce şifre ve kişisel bilgileri sil.|Remove passwords and personal details first.|Passwörter und private Daten vorher entfernen.|Retirez les mots de passe et données personnelles.|Elimina antes las claves y los datos personales.
run|Mesajı analiz et|Analyze message|Nachricht prüfen|Analyser le message|Analizar mensaje
runFile|Analizi başlat|Start analysis|Analyse starten|Lancer l’analyse|Iniciar análisis
stop|İptal et|Cancel|Abbrechen|Annuler|Cancelar
new|Yeni analiz|New analysis|Neue Analyse|Nouvelle analyse|Nuevo análisis
result|Analiz sonucu|Analysis result|Ergebnis|Résultat|Resultado
why|Neler bulundu?|What we found|Gefundene Merkmale|Signaux détectés|Señales encontradas
advice|Ne yapmalısın?|What to do next|Nächste Schritte|Que faire ?|¿Qué hacer?
high|Yüksek risk|High risk|Hohes Risiko|Risque élevé|Riesgo alto
caution|Dikkat gerekiyor|Use caution|Vorsicht geboten|Restez vigilant|Ten cuidado
unclear|Belirgin işaret bulunamadı|No obvious signs detected|Keine klaren Hinweise|Aucun indice clair|Sin señales claras
highText|İşlemi durdur. Para veya bilgi gönderme. Kuruma kendi uygulamasından ya da bildiğin numaradan ulaş.|Stop. Do not send money or information. Use the official app or a number you already know.|Stopp. Sende kein Geld und keine Daten. Nutze die offizielle App oder eine bekannte Nummer.|Arrêtez. N’envoyez ni argent ni données. Utilisez l’application officielle ou un numéro connu.|Detente. No envíes dinero ni datos. Usa la aplicación oficial o un número conocido.
cautionText|Bağlantıyı açmadan veya yanıt vermeden önce isteği başka bir kanaldan doğrula.|Verify the request another way before replying or opening a link.|Prüfe die Anfrage auf einem anderen Weg, bevor du antwortest oder einen Link öffnest.|Vérifiez la demande par un autre moyen avant de répondre ou d’ouvrir un lien.|Verifica la petición por otra vía antes de responder o abrir enlaces.
notice|Bağlantı var, başka işaret yok|Link found, no other signs|Link gefunden, sonst keine Hinweise|Un lien, aucun autre indice|Un enlace, sin otras señales
noticeText|Bağlantı tek başına dolandırıcılık göstermez. Göndereni tanımıyorsan veya bağlantıyı beklemiyorsan açma.|A link alone is not a sign of fraud. Do not open it if you do not know the sender or were not expecting it.|Ein Link allein ist kein Betrugszeichen. Öffne ihn nicht, wenn du den Absender nicht kennst oder ihn nicht erwartet hast.|Un lien seul n’indique pas une fraude. Ne l’ouvrez pas si vous ne connaissez pas l’expéditeur ou si vous ne l’attendiez pas.|Un enlace por sí solo no indica fraude. No lo abras si no conoces al remitente o no lo esperabas.
cautionPlain|Yanıt vermeden veya işlem yapmadan önce isteği başka bir kanaldan doğrula.|Verify the request another way before replying or acting.|Prüfe die Anfrage auf einem anderen Weg, bevor du antwortest oder handelst.|Vérifiez la demande par un autre moyen avant de répondre ou d’agir.|Verifica la petición por otra vía antes de responder o actuar.
unclearText|Bu sonuç güvenlik garantisi vermez. Beklemediğin bir talep varsa göndereni başka bir kanaldan doğrula.|This does not guarantee safety. Verify unexpected requests through another channel.|Keine Garantie für Sicherheit. Prüfe unerwartete Anfragen über einen anderen Kanal.|Ce résultat ne garantit rien. Vérifiez les demandes inattendues par un autre canal.|Este resultado no garantiza seguridad. Verifica por otra vía las peticiones inesperadas.
pressure|Acele ettirme veya baskı|Pressure or urgency|Zeitdruck oder Drohungen|Pression ou urgence|Presión o urgencia
link|Bağlantı veya yönlendirme|Link or redirection|Link oder Weiterleitung|Lien ou redirection|Enlace o redirección
sensitive|Gizli bilgi veya kod talebi|Request for private data or a code|Abfrage von Daten oder Codes|Demande de données privées ou de code|Solicitud de datos privados o códigos
money|Ödeme veya para transferi talebi|Payment or transfer request|Zahlungsaufforderung|Demande de paiement|Solicitud de pago
prize|Ödül veya kazanç vaadi|Prize or profit offer|Gewinnversprechen|Promesse de gain|Promesa de premio o ganancia
identity|Kurum veya yakınını taklit etme ihtimali|Possible impersonation|Möglicher Identitätsbetrug|Usurpation d’identité possible|Posible suplantación
disguise|Gizlenmiş adres veya sıra dışı yazım|Obscured link or unusual spelling|Verschleierter Link oder Schreibweise|Lien masqué ou orthographe inhabituelle|Enlace oculto o escritura inusual
access|Cihaza veya ekrana erişim isteği|Request for device or screen access|Zugriff auf Gerät oder Bildschirm|Demande d’accès à l’appareil|Solicitud de acceso al dispositivo
threat|Tehdit veya şantaj|Threat or extortion|Drohung oder Erpressung|Menace ou chantage|Amenaza o extorsión
scheme|Şüpheli iş, yatırım veya kazanç teklifi|Suspicious job or investment offer|Verdächtiges Arbeits- oder Anlageangebot|Offre de travail ou placement suspect|Oferta sospechosa de empleo o inversión
redirect|Hesap veya ödeme yönlendirmesi|Account or payment instructions|Konto- oder Zahlungsanweisung|Instructions de compte ou de paiement|Instrucciones de cuenta o pago
stat|Model bilinen spam kalıplarına benzerlik buldu|The model found wording similar to spam|Das Modell erkennt Ähnlichkeit mit Spam|Le modèle repère un style proche du spam|El modelo detectó similitud con el spam
limit|DORİS göndereni doğrulamaz. Dil ve bağlam sonucu etkileyebilir.|DORİS cannot verify the sender. Language and context affect the result.|Der Absender wird nicht überprüft. Sprache und Kontext beeinflussen das Ergebnis.|L’expéditeur n’est pas vérifié. La langue et le contexte influencent le résultat.|No se verifica al remitente. El idioma y el contexto influyen en el resultado.
mark|İlgili ifadeler|Relevant phrases|Passende Ausdrücke|Expressions repérées|Frases relevantes
choose|Dosya seç|Choose a file|Datei wählen|Choisir un fichier|Elegir archivo
drop|veya buraya bırak|or drop it here|oder hier ablegen|ou déposez-le ici|o suéltalo aquí
size|İlk kullanımda indirilecek model ve çalışma dosyaları|First use downloads model and runtime files|Modell und Laufzeit beim ersten Start|Modèles et moteur au premier lancement|Modelos y motor en el primer uso
cam|Kamera fotoğrafı|Camera photo|Kamerafoto|Photo réelle|Foto de cámara
gen|Yapay zekâ görseli|AI image|KI-Bild|Image IA|Imagen IA
clip|Şelale · 8 sn|Waterfall · 8 s|Wasserfall · 8 s|Cascade · 8 s|Cascada · 8 s
vIntro|Videonu seç. DORİS önce bir ön değerlendirme sunar, ardından tüm kareleri tarar.|See an early assessment, then a full result after every frame is checked.|Erste Einschätzung vorab, Gesamtergebnis nach Prüfung aller Bilder.|Une première estimation, puis un résultat après analyse de toutes les images.|Primera valoración y resultado al terminar de revisar todos los fotogramas.
videoInfo|İlk bulgular sınırlı sayıda örneğe dayanır. Tam tarama bitene kadar sekmeyi açık tut.|An initial check uses samples from across the video. Keep this tab open until the full scan finishes.|Die erste Einschätzung nutzt Stichproben aus dem gesamten Video. Lass den Tab bis zum Ende der Prüfung geöffnet.|La première estimation repose sur des extraits répartis dans la vidéo. Garde cet onglet ouvert jusqu’à la fin de l’analyse.|La valoración inicial usa muestras de distintas partes del vídeo. Mantén la pestaña abierta hasta que termine el análisis.
assessing|Ön değerlendirme hazırlanıyor|Preparing initial assessment|Erste Einschätzung läuft|Première estimation en cours|Preparando valoración inicial
preliminary|Ön değerlendirme|Initial assessment|Erste Einschätzung|Première estimation|Valoración inicial
earlyNote|Videonun farklı bölümlerinden 8 örnek incelendi. Tam tarama sürüyor ve sonuç değişebilir.|Based on a sample only. The full scan is running and the result may change.|Nur eine Stichprobe. Die Prüfung läuft weiter und das Ergebnis kann sich ändern.|Estimation sur échantillon. L’analyse complète se poursuit et le résultat peut changer.|Solo se basa en una muestra. El análisis sigue y el resultado puede cambiar.
startNote|Yalnızca videonun başlangıcı incelendi. Tam tarama sürüyor ve sonuç değişebilir.|Based only on the beginning of the video. The full scan is running and the result may change.|Nur der Anfang des Videos wurde geprüft. Das Ergebnis kann sich bei der vollständigen Prüfung noch ändern.|Seul le début de la vidéo a été analysé. Le résultat peut changer après l’analyse complète.|Solo se ha analizado el principio del vídeo. El resultado puede cambiar tras el análisis completo.
videoLimits|Ana görüntü kanalındaki tüm kareler yeniden boyutlandırılarak incelenir. Ses ve dudak eşleşmesi kontrol edilmez.|All frames of the primary video track are resized and analyzed. Audio and lip sync are not checked.|Alle Bilder der Hauptvideospur werden skaliert und geprüft. Ton und Lippensynchronität bleiben unberücksichtigt.|Chaque image de la piste vidéo principale est redimensionnée et examinée. Le son et la synchronisation labiale ne sont pas vérifiés.|Se redimensiona y analiza cada fotograma de la pista principal. No se revisan el audio ni la sincronía labial.
cancelled|Analiz iptal edildi. Sonuç oluşturulmadı.|Analysis cancelled. No verdict was made.|Analyse abgebrochen. Kein Ergebnis.|Analyse annulée. Aucun résultat.|Análisis cancelado. Sin resultado.
reading|Video kareleri sayılıyor…|Counting video frames…|Videobilder werden gezählt…|Comptage des images…|Contando fotogramas…
scanning|İncelenen kareler|Frames analyzed|Geprüfte Bilder|Images analysées|Fotogramas analizados
remaining|Tahmini kalan süre|Estimated time left|Geschätzte Restzeit|Temps restant estimé|Tiempo restante estimado
complete|Tüm kareler incelendi|All frames checked|Alle Bilder geprüft|Toutes les images analysées|Todos los fotogramas analizados
dim|Ayrıntı yetersizliği nedeniyle genel değerlendirmeye katılmayan kare sayısı|Frames excluded from the verdict due to low detail|Wegen geringer Details nicht gewertete Bilder|Images écartées du résultat par manque de détails|Fotogramas excluidos del resultado por falta de detalle
previous|Eski sürümde yalnızca örnek kareler incelendi.|An older version checked only selected frames.|Die frühere Version prüfte nur Stichproben.|Seul un échantillon a été analysé avec l’ancienne version.|La versión anterior solo analizó una muestra.
incomplete|Tüm kareler doğrulanamadığı için genel sonuç oluşturulmadı. Videonun MP4 (H.264) kopyasını dene.|Some frames could not be verified. No verdict was made. Try an MP4 (H.264) copy.|Nicht alle Bilder konnten geprüft werden. Kein Ergebnis. Versuche MP4 (H.264).|Certaines images manquent. Aucun verdict. Essaie une copie MP4 (H.264).|No se pudieron verificar todos los fotogramas. No hay resultado. Prueba con MP4 (H.264).
codec|Tarayıcı bu videoyu kare kare açamıyor. Güncel Chrome veya Safari’de MP4 (H.264) dosyası dene.|Frame decoding unavailable. Try MP4 (H.264) in an updated Chrome or Safari browser.|Einzelbilder nicht lesbar. Versuche MP4 (H.264) im aktuellen Chrome oder Safari.|Décodage image par image indisponible. Essaie MP4 (H.264) avec Chrome ou Safari à jour.|No es posible decodificar los fotogramas. Prueba MP4 (H.264) en Chrome o Safari actualizado.
pIntro|Fotoğrafını seç. DORİS, yapay zekâ ile üretime işaret eden izleri cihazında incelesin.|Choose a photo to check for signs of AI generation on your device.|Wähle ein Foto, um es direkt auf deinem Gerät auf Hinweise auf KI-Erzeugung zu prüfen.|Choisis une photo pour rechercher des indices de génération par IA sur ton appareil.|Elige una foto para buscar indicios de generación por IA en tu dispositivo.
photoInfo|Fotoğrafın kenarları da taranır. Sıkıştırma ve düşük ayrıntı sonucu etkileyebilir.|The scan includes the edges. Compression and limited detail may affect results.|Die Ränder werden mitgeprüft. Kompression und geringe Bilddetails können das Ergebnis beeinflussen.|Les bords sont aussi analysés. La compression et le manque de détails peuvent modifier le résultat.|Se incluyen los bordes. La compresión y la falta de detalle pueden afectar al resultado.
regionCount|Yeterli ayrıntı içeren bölgeler|Regions with enough detail|Bereiche mit genügend Details|Zones suffisamment détaillées|Zonas con suficiente detalle
focusInfo|Sadece seçilen kare incelendi. Sonuç videonun tamamını kapsamaz.|Only the selected frame was checked. This result does not cover the entire video.|Nur das ausgewählte Bild wurde geprüft. Das Ergebnis gilt nicht für das ganze Video.|Seule l’image choisie a été analysée. Le résultat ne couvre pas la vidéo entière.|Solo se examinó el fotograma elegido. El resultado no cubre todo el vídeo.
loaded|Model hazırlanıyor…|Loading model…|Modell wird geladen…|Chargement du modèle…|Cargando modelo…
working|İnceleniyor|Analyzing|Analyse läuft|Analyse en cours|Analizando
strong|Güçlü yapay üretim izleri|Strong synthetic signals|Starke KI-Hinweise|Forts indices de synthèse|Indicios fuertes de generación artificial
weak|Yapay üretim izleri zayıf|Weak synthetic signals|Schwache KI-Hinweise|Faibles indices de synthèse|Indicios débiles de generación artificial
mixed|Bulgular tutarsız|Mixed evidence|Widersprüchliche Hinweise|Indices contradictoires|Indicios contradictorios
unsure|Sonuç belirsiz|Inconclusive|Unklarer Befund|Résultat incertain|Resultado incierto
limited|İnceleme için veri yetersiz|Insufficient detail|Zu wenig Details|Détails insuffisants|Detalles insuficientes
verify|Bu sonuç kanıt değildir. Orijinal kaynağı ve içeriğin bağlamını ayrıca kontrol et.|This is not proof. Check the original source and context separately.|Dies ist kein Beweis. Prüfe die Originalquelle und den Kontext.|Ce n’est pas une preuve. Vérifiez la source originale et le contexte.|No es una prueba. Comprueba la fuente original y el contexto.
time|Zaman|Time|Zeit|Temps|Tiempo
save|Özeti kaydet|Save summary|Übersicht speichern|Enregistrer le résumé|Guardar resumen
saved|Özet kaydedildi|Summary saved|Gespeichert|Résumé enregistré|Resumen guardado
edit|Düzenle|Edit|Bearbeiten|Modifier|Editar
copy|Sonucu kopyala|Copy result|Ergebnis kopieren|Copier le résultat|Copiar resultado
copied|Kopyalandı|Copied|Kopiert|Copié|Copiado
historyInfo|Yalnızca kaydettiğin son 30 özet bu cihazda saklanır. İçerik kaydedilmez.|Only your last 30 saved summaries stay here. Original content is never saved.|Nur die letzten 30 gespeicherten Ergebnisse bleiben auf diesem Gerät. Inhalte werden nicht gesichert.|Seuls les 30 derniers résumés enregistrés restent ici. Le contenu n’est pas conservé.|Solo se guardan aquí los últimos 30 resúmenes elegidos. No se guarda el contenido.
empty|Henüz kayıtlı analiz yok|No saved analyses yet|Noch keine Einträge|Aucune analyse enregistrée|Sin análisis guardados
delete|Sil|Delete|Löschen|Supprimer|Eliminar
erase|Tüm geçmişi sil|Clear history|Verlauf löschen|Effacer l’historique|Borrar historial
confirm|Bu işlem geri alınamaz.|This cannot be undone.|Dies ist endgültig.|Cette action est irréversible.|No se puede deshacer.
format|Dosya açılamadı. Biçimi ve boyutu kontrol et.|Could not open file. Check format and size.|Dateiformat und Größe prüfen.|Vérifiez le format et la taille du fichier.|Comprueba el tamaño y formato del archivo.
fail|İnceleme tamamlanamadı. Bağlantını kontrol edip daha küçük bir dosya dene. Sonuç üretilmedi.|Analysis incomplete. Check your connection and try a smaller file. No verdict was made.|Analyse fehlgeschlagen. Verbindung prüfen und kleinere Datei versuchen. Kein Ergebnis.|Analyse incomplète. Vérifiez la connexion et essayez un fichier plus petit. Aucun résultat.|Análisis incompleto. Comprueba la conexión y prueba un archivo más pequeño. Sin resultado.
bad|1–5.000 karakter arasında anlamlı bir metin gir.|Enter text with 1 to 5,000 characters.|Bitte 1 bis 5.000 Zeichen eingeben.|Saisissez de 1 à 5 000 caractères.|Escribe entre 1 y 5000 caracteres.
clipboard|Mesaj kutusuna uzun basıp yapıştırabilirsin.|Press and hold in the text box to paste.|Zum Einfügen das Textfeld gedrückt halten.|Appuyez longuement pour coller le texte.|Mantén pulsado el campo para pegar.
storage|Kaydetme başarısız. Tarayıcı izinlerini kontrol et.|Could not save. Check browser permissions.|Speichern fehlgeschlagen. Browserrechte prüfen.|Échec de l’enregistrement. Vérifiez les autorisations.|No se pudo guardar. Comprueba los permisos.
modelDown|Dil modeli açılamadı. Yalnızca kurallar uygulandı.|Text model unavailable. Only rules were used.|Textmodell nicht verfügbar. Nur Regeln aktiv.|Modèle indisponible. Seules les règles sont actives.|Modelo de texto no disponible. Solo se usaron reglas.
privacy|Gizlilik|Privacy|Datenschutz|Confidentialité|Privacidad
method|Nasıl çalışır?|How it works|Funktionsweise|Fonctionnement|Cómo funciona
sources|Kaynaklar ve lisanslar|Sources and licenses|Quellen und Lizenzen|Sources et licences|Fuentes y licencias
close|Kapat|Close|Schließen|Fermer|Cerrar
`.trim().split('\n')){
 const [k,...v]=row.split('|'); if(v.length!==5)throw Error(k);table[k]=v
}
export const words=table;
