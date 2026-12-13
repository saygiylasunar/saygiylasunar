// Atlas records are approximate educational locations, not cadastral or historical boundaries.
import { mapPoints } from './kpss.js'
const oldLabels={uc:'Uç noktalar',iklim:'İklim ve doğal çevre',dag:'Dağlar',plato:'Platolar',su:'Su kaynakları',maden:'Madenler',enerji:'Enerji',tarim:'Tarım',ulasim:'Ulaşım',sanayi:'Sanayi'}
const legacyTopics={uc:'uc',iklim:'iklim',dag:'dag-zirve',plato:'plato',su:'havza',maden:'metalik',enerji:'enerji-donusum',tarim:'tarim-etken',ulasim:'ulasim',sanayi:'sanayi'}
const specific={ 'Ağrı Dağı':'volkan-dogu',Erciyes:'volkan-ic','Hasan Dağı':'volkan-ic','Kaçkar':'buzul','Bozdağlar':'kirik','Van Gölü':'gol-volkanik','Tuz Gölü':'gol-ozellik','Atatürk Barajı':'baraj','Yusufeli Barajı':'hes','Zonguldak':'komur','Kırka':'endustriyel','Emet':'endustriyel','Mazıdağı':'endustriyel','Seydişehir':'metalik','Kızıldere':'jes','Karapınar':'res-ges','Akkuyu':'nukleer','Rize':'cay','Ordu':'findik','Ordu–Giresun Havalimanı':'havaulasim','Rize–Artvin Havalimanı':'havaulasim','Kayseri':'tekstil','Aliağa':'rafineri'}
const legacy=Object.entries(oldLabels).map(([id,title])=>({id,title,scope:'turkey',kind:'geography',points:mapPoints.filter(p=>p.topic===id).map(p=>({...p,id:'geo-'+p.id,topics:['cografya/'+(specific[p.name]||legacyTopics[id])]}))}))
const make=(id,title,scope,kind,rows,description='',source=null)=>({id,title,scope,kind,description,source,points:rows.map(([name,lon,lat,note,topics,date],i)=>({id:id+'-'+(i+1),name,lon,lat,note,topics:topics.map(t=>kind==='history'?'tarih/'+t:'cografya/'+t),date:date||''}))})
export const vectorLayers=[
 ...legacy,
 make('volkan','Volkanik dağlar','turkey','geography',[
 ['Ağrı',44.30,39.70,'Doğu Anadolu volkanik kütlesi.',['volkan-dogu','volkan-katalog']],
 ['Tendürek',43.87,39.36,'Ağrı–Van çevresindeki volkan.',['volkan-dogu']],
 ['Süphan',42.83,38.92,'Van Gölü kuzeyindeki volkanik dağ.',['volkan-dogu']],
 ['Nemrut (Bitlis)',42.22,38.65,'Van Gölü batısındaki kaldera; Adıyaman Nemrut Dağı ile karıştırılmaz.',['volkan-dogu','gol-volkanik']],
 ['Erciyes',35.45,38.53,'Kayseri güneyindeki volkan.',['volkan-ic']],
 ['Hasan Dağı',34.17,38.13,'Aksaray–Niğde çevresi.',['volkan-ic']],
 ['Melendiz',34.38,38.18,'Niğde–Aksaray çevresi.',['volkan-ic']],
 ['Karadağ (Karaman)',33.14,37.42,'İç Anadolu volkanik sahası.',['volkan-ic']],
 ['Karacadağ (Güneydoğu)',39.82,37.67,'Diyarbakır–Şanlıurfa çevresindeki geniş bazaltik saha.',['volkan-karacadag']],
 ['Kula',28.65,38.55,'Manisa; tek zirve değil, volkanik koniler ve lav alanları.',['volkan-kula']]
 ],'Seçili başlıca volkanik oluşumlar; konumlar yaklaşık.',['MEB OGM · Doğal sistemler','https://ogmmateryal.eba.gov.tr/panel/upload/pdf/q4vipvpgifl.pdf#page=67']),
 make('dogaltas','Mermer ve doğal taş','turkey','geography',[
 ['Afyonkarahisar',30.54,38.76,'Afyon Şeker; ticari taş adı.',['dogaltas-katalog','mermer']],
 ['Bilecik',29.98,40.14,'Bilecik Bej.',['dogaltas-katalog']],
 ['Manyas',27.97,40.05,'Manyas Beyaz.',['dogaltas-katalog']],
 ['Milas',27.78,37.31,'Milas Leylak.',['dogaltas-katalog']],
 ['Akşehir',31.42,38.36,'Akşehir Siyah.',['dogaltas-katalog']],
 ['Elazığ',39.22,38.68,'Elazığ Vişne.',['dogaltas-katalog']],
 ['Denizli',29.09,37.78,'Denizli Traverten; karbonat çökelimi.',['traverten-kaynak','mermer']],
 ['Gemlik',29.16,40.43,'Gemlik Diyabaz; magmatik köken.',['dogaltas-katalog','mermer']]
 ],'Ticari taş adıyla ilişkili il veya ilçe merkezi; ocak koordinatı ya da rezerv yoğunluğu değildir.',['ETKB · Doğal taşlar','https://enerji.gov.tr/bilgimerkezi-tabikaynaklar-dogaltaslar']),
 make('milli-mucadele','Millî Mücadele merkezleri','turkey','history',[
 ['Samsun',36.34,41.29,'Millî Mücadele hazırlık sürecinin önemli başlangıç noktası.',['hazirlik'],'19 Mayıs 1919'],
 ['Amasya',35.83,40.65,'Amasya Genelgesi.',['hazirlik'],'22 Haziran 1919'],
 ['Erzurum',41.27,39.90,'Erzurum Kongresi.',['hazirlik','cemiyet'],'23 Temmuz 1919'],
 ['Sivas',37.02,39.75,'Sivas Kongresi.',['hazirlik','cemiyet'],'4 Eylül 1919'],
 ['Ankara',32.86,39.93,'TBMM açılışı.',['misak','hazirlik'],'23 Nisan 1920'],
 ['Mudanya',28.88,40.38,'Mudanya Mütarekesi.',['mudanya','cephe'],'11 Ekim 1922']
 ],'Seçilmiş olay merkezleri; kongre tarihleri başlangıç tarihleridir.',['Atatürk Ansiklopedisi · Millî Mücadele döneminde kongreler','https://ataturkansiklopedisi.gov.tr/detay/330/Mill%C3%AE-M%C3%BCcadele-D%C3%B6neminde-Kongreler']),
 make('osmanli-erken','Erken Osmanlı ve Anadolu','turkey','history',[
 ['Bursa',29.06,40.19,'Erken Osmanlı yönetim merkezi; Fetret döneminde İsa Çelebi çevresindeki mücadele.',['kurulus','fetret']],
 ['Edirne',26.56,41.68,'Rumeli yönetim merkezi; Fetret döneminde Süleyman Çelebi.',['kurulus','fetret']],
 ['Ankara',32.86,39.93,'Ankara Savaşı çevresi; işaret şehir merkezidir.',['ankara-savasi'],'1402'],
 ['Sivas',37.02,39.75,'Kadı Burhâneddin sonrası Osmanlı hâkimiyetine girdi.',['eretna-kadi','bayezid-merkez'],'1398'],
 ['Amasya',35.83,40.65,'Mehmed Çelebi’nin siyasi dayanaklarından.',['fetret','mehmed-i']],
 ['Erzincan',39.49,39.75,'Mutahharten’in siyasi alanı.',['mutahharten','ankara-diplomasi']]
 ],'Şehirler ve tarihsel ilişkiler; dönem sınırlarını veya savaş sahası koordinatlarını göstermez.',['TDV · Ankara Savaşı','https://islamansiklopedisi.org.tr/ankara-savasi']),
 make('antlasmalar','Antlaşma ve diplomasi merkezleri','world','history',[
 ['Zitvatorok (Zsitva çevresi)',18.18,47.75,'Osmanlı–Habsburg barışı; yaklaşık tarihsel yöre.',['zitvatorok'],'1606'],
 ['Karlofça',19.93,45.20,'Osmanlı ile Avusturya, Lehistan ve Venedik arasındaki antlaşmalar.',['karlofca'],'1699'],
 ['Pasarofça',21.18,44.62,'Osmanlı, Avusturya ve Venedik.',['pasarofca'],'1718'],
 ['Küçük Kaynarca',27.50,43.95,'Osmanlı–Rus savaşı sonrası Kırım statüsü.',['kucuk-kaynarca'],'1774'],
 ['Gümrü',43.85,40.79,'TBMM Hükümeti ve Ermenistan; imza ile yürürlük ayrıdır.',['gumru'],'1920'],
 ['Moskova',37.62,55.75,'TBMM Hükümeti ve Sovyet Rusya.',['moskova'],'16 Mart 1921'],
 ['Kars',43.10,40.60,'Doğu sınırının düzenlenmesi.',['kars'],'13 Ekim 1921'],
 ['Mudanya',28.88,40.38,'Ateşkes; Doğu Trakya’nın devri.',['mudanya'],'11 Ekim 1922'],
 ['Lozan',6.63,46.52,'Barış antlaşması ve daha erken tarihli mübadele sözleşmesi.',['lozan','mubadele'],'1923'],
 ['Ankara',32.86,39.93,'Türkiye, İngiltere ve Irak; Musul sınırı.',['musul-1926'],'5 Haziran 1926'],
 ['Cenevre',6.14,46.20,'Milletler Cemiyeti merkezi; Türkiye’nin 1932 üyeliği.',['milletler-cemiyeti'],'1932'],
 ['Atina',23.73,37.98,'Balkan Antantı imza yeri.',['balkan-antanti'],'9 Şubat 1934'],
 ['Montrö',6.91,46.43,'Boğazlar Sözleşmesi.',['montro'],'20 Temmuz 1936'],
 ['Tahran',51.39,35.69,'Sadabat Paktı imza yeri.',['sadabat'],'8 Temmuz 1937']
 ],'İmza şehirleri ve yaklaşık tarihsel yöreler; modern ülke sınırları tarihsel egemenliği temsil etmez.'),
 make('balkan-1934','Balkan Antantı · 1934','world','history',[
 ['Ankara',32.86,39.93,'Türkiye; taraf devletin başkenti.',['balkan-antanti'],'1934'],
 ['Atina',23.73,37.98,'Yunanistan; antantın imza kenti.',['balkan-antanti'],'1934'],
 ['Bükreş',26.10,44.43,'Romanya; taraf devletin başkenti.',['balkan-antanti'],'1934'],
 ['Belgrad',20.46,44.82,'Dönemin Yugoslavya Krallığı başkenti; bugünkü Sırbistan sınırları tarihsel Yugoslavya değildir.',['balkan-antanti'],'1934']
 ],'Tarafların başkentleri. Yugoslavya’nın 1934 sınırları çizilmemiştir.',['Atatürk Ansiklopedisi · Balkan Antantı','https://ataturkansiklopedisi.gov.tr/detay/682/Balkan-Antant%C4%B1']),
 make('sadabat-1937','Sadabat Paktı · 1937','world','history',[
 ['Ankara',32.86,39.93,'Türkiye; taraf devletin başkenti.',['sadabat'],'1937'],
 ['Tahran',51.39,35.69,'İran; Sadabat Sarayı imza yeri.',['sadabat'],'1937'],
 ['Bağdat',44.37,33.32,'Irak; taraf devletin başkenti.',['sadabat'],'1937'],
 ['Kabil',69.17,34.53,'Afganistan; taraf devletin başkenti.',['sadabat'],'1937']
 ],'Tarafların başkentleri; saldırmazlık paktı.',['Atatürk Ansiklopedisi · Sadabat Paktı','https://ataturkansiklopedisi.gov.tr/detay/200'])
]
export const layerById=id=>vectorLayers.find(l=>l.id===id)
export function layersForTopic(subject,id){return vectorLayers.filter(l=>l.points.some(p=>p.topics.includes(subject+'/'+id)))}
