// KPSS çalışma içeriği: özgün notlar ve doğrulanmış kaynak referansları.
const osym = 'https://www.osym.gov.tr/'
export const guide = osym + '2026kpss-lisans-kilavuz-ve-basvuru-bilgileri'
export const archive = [
 [2026,10,'2026-kpss-lisansgenel-yetenek-genel-kultur-temel-soru-kitapcigi-ve-cevap-anahtari-10'],
 [2025,10,'2025kpss-a-grubu-sinavi-genel-yetenekgenel-kultur-temel-soru-kitapcigi-ve-cevap-anahtari-10'],
 [2024,10,'2024kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2023,10,'2023kpss-a-grubu-ve-ogretmenlik-sinavigenel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2022,10,'2022kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10','18 Eylül tekrar sınavı; iptal edilen 31 Temmuz oturumu hariç'],
 [2021,10,'2021kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2020,10,'2020kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2019,10,'2019kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2018,10,'2018kpss-lisans-genel-yetenekgenel-kultur-ve-egitim-bilimleri-temel-soru-kitapciklari-ve-cevap-anahtarlari-10'],
 [2017,20,'2017kpss-a-grubu-ve-ogretmenlik-genel-yetenekgenel-kultur-egitim-bilimleri-temel-soru-kitapciklarinin-ve-cevap-anahtarinin-yayimlanmasi'],
].map(([year,percent,path,note]) => ({year,percent,url:osym+path,note:note||'',status:[2023,2024,2025].includes(year)?'Seçilmiş sorular incelendi':year===2026?'Duyuru doğrulandı; PDF bu incelemede açılamadı':'Resmî kaynak sayfası doğrulandı'}))
const pdf2024='https://dokuman.osym.gov.tr/pdfdokuman/2024/KPSS/LISANS/GYGK14072024.pdf'
const evidence=(test,number,page,topic)=>({year:2024,test,number,page,topic,url:pdf2024+'#page='+page})
export const observed=[
 evidence('GY',12,5,'Paragrafın anlatım özellikleri'),
 evidence('GY',41,14,'Fonksiyon işlemleri'),
 evidence('GK',10,22,'Osmanlı maliyesi'),
 evidence('GK',28,26,'Türkiye’nin uç noktaları'),
 evidence('GK',42,28,'İklim ve orman yangını riski'),
 evidence('GK',49,29,'İdare hukukunda hiyerarşi'),
 evidence('GK',56,30,'Kültürel ve tarihî mekân bilgisi'),
]
const studyIds=[["turkce","anlatim"],["matematik","fonksiyon"],["tarih","toprak"],["cografya","uc"],["cografya","iklim"],["vatandaslik","vesayet"],["guncel","miras"]]
observed.forEach((o,i)=>{[o.subject,o.studyId]=studyIds[i]})
observed.push(...[[2025,"GY",2,3,"Deyimlerin bağlamsal anlamı","turkce","sozcuk"],[2025,"GY",14,6,"Paragraf sıralama","turkce","yapi"],[2025,"GY",16,6,"Paragrafta çıkarım","turkce","cikarim"],[2025,"GY",45,15,"Basamak değeri ve denklem","matematik","basamak"],[2025,"GK",9,22,"XVII. yüzyıl Osmanlı ıslahatları","tarih","yenilik"],[2025,"GK",30,27,"Platoların coğrafi dağılışı","cografya","plato"],[2025,"GK",43,30,"Kültürel turizm ve şehir eşleştirmesi","cografya","turizm"],[2025,"GK",51,31,"Mahallî idare organları","vatandaslik","merkez"]].map(([year,test,number,page,topic,subject,studyId])=>({year,test,number,page,topic,subject,studyId,url:'https://dokuman.osym.gov.tr/pdfdokuman/2025/KPSS/GY-GK/gygk_07092025lsy.pdf#page='+page})))
export const subjects=[
 {id:'turkce',title:'Türkçe',group:'Genel Yetenek',target:30,topics:[
 {id:'anlatim',title:'Paragraf • anlatım özellikleri',note:'Tanımlama bir kavramın ne olduğunu açıklar; örnekleme düşünceyi somutlaştırır; karşılaştırma benzerlik veya fark kurar. Tahmin kesin olmayan bir öngörüdür.',evidence:[12],question:'“Bazı kuşlar uzun göç yollarını izler; örneğin leylekler ilkbaharda kuzeye döner.” İkinci bölümde hangi yöntem kullanılmıştır?',options:['Tanımlama','Örnekleme','Tanık gösterme','Sayısal veri','Benzetme'],answer:1,reason:'Leylekler, genel yargıyı somutlaştıran örnektir.'},
 {id:'fiilimsi',title:'Fiilimsiler',note:'İsim-fiil: -ma/-me, -mak/-mek, -ış/-iş/-uş/-üş. Sıfat-fiil: -an, -ası, -mez, -ar, -dik, -ecek, -miş (ses uyumlu biçimleriyle). Zarf-fiil örnekleri: -ken, -ince, -erek, -ip, -meden, -dikçe. Ek tek başına yeterli değildir; sözcüğün cümledeki görevini kontrol et.',question:'“Gülerek gelen çocuk, okumayı sever.” cümlesinde isim-fiil hangisidir?',options:['Gülerek','Gelen','Çocuk','Okumayı','Sever'],answer:3,reason:'Okumayı sözcüğü oku-ma-y-ı biçimindedir; isim-fiil belirtme hâli almıştır.'},
 {id:'ogeler',title:'Cümlenin ögeleri',note:'Önce yüklemi bul. Kim/ne özneyi; kimi/neyi belirtili nesneyi; nereye/nerede/nereden yer tamlayıcısını; nasıl/ne zaman/niçin zarf tümlecini bulmaya yardım eder. Soruları yükleme yönelt.',question:'“Ece dün okulda kitabını okudu.” cümlesinin zarf tümleci hangisidir?',options:['Ece','Dün','Okulda','Kitabını','Okudu'],answer:1,reason:'Dün, yüklemin gerçekleşme zamanını belirtir.'},
 ]},
 {id:'matematik',title:'Matematik',group:'Genel Yetenek',target:30,topics:[
 {id:'fonksiyon',title:'Fonksiyonlar • bileşke',note:'f(g(x)) ifadesinde önce g(x), sonra f hesaplanır. f(x+a) verilmişse t=x+a dönüşümüyle f(t) elde edilir. Bileşke ile çarpımı karıştırma.',evidence:[41],question:'f(x)=2x−1 ve g(x)=x+4 ise g(f(3)) kaçtır?',options:['5','7','8','9','11'],answer:3,reason:'f(3)=5, ardından g(5)=9.'},
 {id:'yuzde',title:'Yüzde • ardışık değişim',note:'Artış ve azalışı çarpanla ifade et: %p artış için 1+p/100, azalış için 1−p/100. Ardışık yüzdeler genellikle toplanmaz.',question:'200 TL önce %20 artıyor, sonra yeni değer %10 azalıyor. Son değer?',options:['200','210','216','220','240'],answer:2,reason:'200 × 1,20 × 0,90 = 216.'},
 {id:'is',title:'İşçi ve havuz problemleri',note:'Bir işi a günde bitiren kişinin günlük hızı 1/a. Eş zamanlı bağımsız işlerde hızlar toplanır; boşaltma gibi ters etkiler çıkarılır.',question:'Bir işi tek başına 6 saatte ve 3 saatte bitiren iki kişi birlikte kaç saatte bitirir?',options:['1','2','3','4','4,5'],answer:1,reason:'1/6+1/3=1/2 iş/saat; süre 2 saattir.'},
 ]},
 {id:'tarih',title:'Tarih',group:'Genel Kültür',target:27,topics:[
 {id:'maliye',title:'Osmanlı • toprak ve vergi',note:'Mîrî arazide mülkiyet devlete aittir. Öşür tarımsal ürünle, çift resmi arazi işletimiyle ilişkilidir. Cizye ise belirli gayrimüslim erkeklerden alınan şahıs vergisidir; toprak vergisi değildir.',evidence:[10],question:'Osmanlı’da mîrî arazinin mülkiyeti kime aittir?',options:['Köylüye','Vakıflara','Devlete','Sipahiye','Tüccara'],answer:2,reason:'Mîrî toprak devlet mülkiyetindedir; kullanım ve gelir hakları farklı olabilir.'},
 {id:'kronoloji',title:'Millî Mücadele • kronoloji',note:'19 Mayıs 1919 Samsun → 22 Haziran Amasya Genelgesi → 23 Temmuz Erzurum Kongresi → 4 Eylül Sivas Kongresi → 23 Nisan 1920 TBMM açılışı. Kongrelerin başlangıç tarihleri verilmiştir.',question:'Amasya Genelgesi ile Sivas Kongresi arasında hangi kongre düzenlenmiştir?',options:['Balıkesir dışındaki tüm kongreler','Erzurum','Lozan','Alaşehir dışında hiçbiri','Paris'],answer:1,reason:'Erzurum Kongresi 23 Temmuz 1919’da başladı.'},
 ]},
 {id:'cografya',title:'Coğrafya',group:'Genel Kültür',target:18,topics:[
 {id:'uc',title:'Türkiye’nin uç noktaları',note:'Kuzeyde Sinop İnceburun; batıda Gökçeada İnceburun; doğuda Iğdır Dilucu; güneyde Hatay Yayladağı çevresi. Ada dâhil ülke sınırları ile Anadolu anakarasının uç noktalarını karıştırma.',evidence:[28]},
 {id:'iklim',title:'İklim • yangın riski',note:'Yaz kuraklığı, yüksek sıcaklık ve düşük nem yangın riskini artırabilir. Akdeniz ve Ege kıyılarında yaz kuraklığı belirgindir. Rüzgâr, yakıt ve insan etkisi de önemlidir.',evidence:[42],question:'Akdeniz ikliminde orman yangını riski genellikle hangi mevsimde yükselir?',options:['Kış','Yaz','Her mevsim eşit','İlkbahar başı','Sonbahar sonu'],answer:1,reason:'Sıcak ve kurak yaz koşulları yanıcı malzemenin kurumasını kolaylaştırır.'},
 ]},
 {id:'vatandaslik',title:'Vatandaşlık',group:'Genel Kültür',target:9,topics:[
 {id:'idare',title:'İdare • hiyerarşi ve vesayet',note:'Hiyerarşi aynı idari örgüt içindeki ast–üst ilişkisidir. İdari vesayet ise kanunla öngörülen sınırlar içinde farklı kamu tüzel kişileri arasında görülen denetimdir.',evidence:[49],question:'Bir kurumda müdürün kendisine bağlı personeli denetlemesi hangi kavramla ilişkilidir?',options:['İdari vesayet','Hiyerarşi','Yargı denetimi','Yetki genişliği','Yerinden yönetim'],answer:1,reason:'Aynı örgüt içindeki üst–ast ilişkisi hiyerarşidir.'},
 ]},
 {id:'guncel',title:'Genel ve güncel bilgiler',group:'Genel Kültür',target:6,topics:[
 {id:'kultur',title:'Kültürel miras • mekân eşleştirmesi',note:'Kültürel yapıların bulundukları şehir ve tarihî çevreyi birlikte öğren. Örneğin Kubbetü’s-Sahra Kudüs’teki Harem-i Şerif alanındadır. Güncel görevler ve ödüller için tarihli resmî kaynak gerekir.',evidence:[56],question:'Göbeklitepe hangi ilimizdedir?',options:['Mardin','Şanlıurfa','Gaziantep','Adıyaman','Diyarbakır'],answer:1,reason:'Göbeklitepe, Şanlıurfa il sınırları içindedir.'},
 ]},
]
export const mapPoints=[
 {id:1,name:'Gökçeada • İnceburun',lon:25.67,lat:40.12,topic:'uc',note:'Adalar dâhil Türkiye’nin batı ucu.'},
 {id:2,name:'Sinop • İnceburun',lon:34.95,lat:42.10,topic:'uc',note:'Kuzey uç noktası.'},
 {id:3,name:'Iğdır • Dilucu',lon:44.82,lat:39.65,topic:'uc',note:'Doğu uç noktası.'},
 {id:4,name:'Hatay • Yayladağı',lon:36.17,lat:35.81,topic:'uc',note:'Güney uç noktası çevresi.'},
 {id:5,name:'Nur Dağları',lon:36.35,lat:36.85,topic:'iklim',note:'Doğu Akdeniz; yaz kuraklığı ve sıcaklık yangın riskini artırabilir.'},
]

// Approximate map markers for study, not survey coordinates.
mapPoints.push(...[["dag","Ağrı Dağı",44.3,39.7,"Volkanik dağ; Türkiye’nin en yüksek zirvesi."],["dag","Erciyes",35.45,38.53,"İç Anadolu’da volkanik dağ."],["dag","Kaçkar",41.16,40.84,"Doğu Karadeniz dağ kuşağı; buzul şekilleri."],["dag","Aladağlar",35.12,37.78,"Toros kuşağı; karstik ve yüksek dağlık alan."],["dag","Bozdağlar",28.08,38.34,"Ege horst sistemi."],["dag","Hasan Dağı",34.17,38.13,"Aksaray–Niğde çevresindeki volkanik dağ."],["plato","Teke",30,36.85,"Güneybatı Anadolu karstik platosu."],["plato","Taşeli",33.15,36.65,"Orta Toroslar’da karstik plato."],["plato","Obruk",33,38,"İç Anadolu; karstik çanakların görüldüğü plato."],["plato","Erzurum–Kars",41.85,40.15,"Yüksek volkanik plato."],["plato","Şanlıurfa",38.8,37.38,"Güneydoğu Anadolu platosu."],["plato","Çatalca–Kocaeli",29.4,41.05,"Marmara’da aşınım yüzeyleri ve plato."],["su","Bafra deltası",35.95,41.62,"Kızılırmak'ın Karadeniz’e ulaştığı delta."],["su","Çarşamba deltası",36.75,41.3,"Yeşilırmak’ın oluşturduğu delta."],["su","Van Gölü",42.85,38.63,"Tektonik çanak ve volkanik set etkisi; sodalı göl."],["su","Tuz Gölü",33.3,38.78,"Kapalı havzada tuzlu göl."],["su","Atatürk Barajı",38.32,37.48,"Fırat üzerinde; sulama ve enerji."],["su","Yusufeli Barajı",41.66,40.82,"Çoruh üzerinde hidroelektrik tesisi."],["maden","Zonguldak",31.8,41.45,"Taşkömürü havzası."],["maden","Kırka",30.53,39.27,"Eskişehir bor mineralleri."],["maden","Emet",29.27,39.34,"Kütahya bor yatakları."],["maden","Divriği",38.12,39.37,"Sivas demir cevheri."],["maden","Murgul",41.57,41.28,"Artvin bakır."],["maden","Mazıdağı",40.48,37.47,"Mardin fosfat sahası."],["maden","Seydişehir",31.85,37.42,"Boksit sahası ve alüminyum endüstrisi."],["enerji","Soma",27.6,39.18,"Linyit ve termik enerji."],["enerji","Afşin–Elbistan",36.97,38.25,"Linyit havzası ve termik santraller."],["enerji","Kızıldere",28.8,37.95,"Denizli jeotermal enerji sahası."],["enerji","Karapınar",33.53,37.7,"Güneş enerjisi sahası."],["enerji","Akkuyu",33.55,36.15,"Nükleer santral proje sahası; işletme aşaması için güncel kaynak gerekir."],["tarim","Rize",40.52,41.02,"Çay."],["tarim","Ordu",37.88,40.98,"Fındık."],["tarim","Aydın",27.85,37.85,"İncir ve zeytin."],["tarim","Konya",32.5,37.88,"Tahıl ve şeker pancarı."],["tarim","Harran",39.03,36.86,"Sulamalı pamuk tarımı."],["tarim","Malatya",38.36,38.36,"Kayısı."],["tarim","Anamur",32.83,36.08,"Muz."]].map(([topic,name,lon,lat,note],i)=>({id:i+6,topic,name,lon,lat,note})))

// 2023 official booklet; PDF page indices checked against rendered pages on 2026-12-07.
observed.push(...[["GY",13,6,"Paragrafın bölüm ve düşünce akışı","turkce","yapi"],["GY",41,14,"Fonksiyon eşitliği ve bileşke","matematik","fonksiyon"],["GY",57,20,"İkizkenar üçgen ve açı ilişkisi","matematik","aci"],["GK",4,21,"Osmanlı kuruluş dönemi ve Niğbolu","tarih","kurulus"],["GK",19,24,"Mudanya Ateşkesi ve dış politika","tarih","cephe"],["GK",33,27,"Yer şekillerinin harita üzerinden eşleştirilmesi","cografya","volkan-tipleri"],["GK",35,27,"Nüfus yoğunluğu değişimleri","cografya","yogunluk"]].map(([test,number,page,topic,subject,studyId])=>({year:2023,test,number,page,topic,subject,studyId,url:'https://dokuman.osym.gov.tr/pdfdokuman/2023/KPSS/LISANS/gygk_23072023nfy.pdf#page='+page})))
