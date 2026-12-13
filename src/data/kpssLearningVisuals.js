// Optional, authored learning aids. No quizzes, scores or completion state.
export const learningVisuals = {
  "cografya": {
    "mutlak": [
      {
        "type": "model",
        "title": "Boylam ile yerel saat arasındaki ilişki",
        "kind": "longitude",
        "caption": "Her 1° boylam farkı, yerel güneş saatinde 4 dakikaya karşılık gelir. Ortak ülke saati değişmez."
      }
    ],
    "harita": [
      {
        "type": "model",
        "title": "Ölçeğin uzaklığa etkisi",
        "kind": "scale",
        "caption": "Payda büyüdükçe aynı uzunluk daha geniş bir gerçek alanı temsil eder."
      },
      {
        "type": "diagram",
        "title": "İzohipsler nasıl okunur?",
        "kind": "contour",
        "caption": "Eş yükselti aralığı sabitken çizgilerin yatayda yakınlaşması daha dik eğim demektir."
      }
    ],
    "tektonik": [
      {
        "type": "compare",
        "title": "Hareket yönü, yapı biçimi",
        "items": [
          [
            "Sıkışma",
            "Tabakalar birbirine yaklaşır; kıvrım veya ters fay gelişebilir."
          ],
          [
            "Gerilme",
            "Kabuk genişler; normal faylarla bloklar farklı seviyelere taşınabilir."
          ],
          [
            "Yanal hareket",
            "Bloklar fay boyunca yatay yönde birbirine göre yer değiştirir."
          ]
        ],
        "caption": "Bu üç mekanizma yalnızca dağların yüksekliğiyle ayırt edilemez."
      }
    ],
    "kivrim": [
      {
        "type": "diagram",
        "title": "Kıvrımlanan tabakalar",
        "kind": "fold",
        "caption": "Antiklinal ve senklinal tabakaların yapısal geometrisini belirtir; güncel topoğrafya aşınmayla değişebilir."
      }
    ],
    "kirik": [
      {
        "type": "diagram",
        "title": "Horst ve graben kesiti",
        "kind": "fault",
        "caption": "Göreceli yüksek bloklar ile aradaki çöken blok aynı normal fay sisteminin parçalarıdır."
      },
      {
        "type": "flow",
        "title": "Bir tektonik yapıdan coğrafi sonuçlara",
        "items": [
          [
            "Gerilme",
            "Normal faylar"
          ],
          [
            "Çöküntü",
            "Uzun vadi koridorları"
          ],
          [
            "Akarsu ve ulaşım",
            "Alüvyon, tarım ve geçiş yolları"
          ]
        ],
        "caption": "Faylar ayrıca sıcak akışkanların dolaşımını kolaylaştırabilir; jeotermal kaynak için uygun ısı ve su da gerekir."
      }
    ],
    "volkan": [
      {
        "type": "compare",
        "title": "Lavın davranışı",
        "items": [
          [
            "Akışkan lav",
            "Daha geniş yüzeylere yayılan, görece yayvan relief."
          ],
          [
            "Viskoz magma ve piroklastik birikim",
            "Daha dik yamaçlı bileşik yapılar gelişebilir."
          ]
        ],
        "caption": "Biçim, magmanın bileşimi ve püskürme geçmişiyle ilişkilidir."
      }
    ],
    "ovalar": [
      {
        "type": "compare",
        "title": "Ova oluşumunun farklı yolları",
        "items": [
          [
            "Çökme",
            "Tektonik çanak"
          ],
          [
            "Çözünme",
            "Karstik depresyon"
          ],
          [
            "Birikme",
            "Akarsu alüvyonu"
          ]
        ],
        "caption": "Bu süreçler aynı alanda birlikte çalışabilir: bir tektonik çanak daha sonra alüvyonla dolabilir."
      }
    ],
    "akarsu-sekil": [
      {
        "type": "diagram",
        "title": "Mendereste aşınma ve birikme",
        "kind": "meander",
        "caption": "Dış kıyıda akışın aşındırıcı etkisi, iç kıyıda ise birikim belirginleşir."
      }
    ],
    "karst": [
      {
        "type": "flow",
        "title": "Kireç taşının çözünmesi ve yeniden çökelmesi",
        "items": [
          [
            "Su + CO₂",
            "Zayıf asidik su"
          ],
          [
            "Çözünme",
            "Lapya, dolin, mağara"
          ],
          [
            "Yeniden çökelme",
            "Traverten, sarkıt ve dikit"
          ]
        ],
        "caption": "Aynı mineralin çözünmesi aşınım, yeniden birikmesi ise farklı bir şekil grubunu üretir."
      }
    ],
    "buzul": [
      {
        "type": "compare",
        "title": "Vadi kesitlerini karşılaştır",
        "items": [
          [
            "Akarsu",
            "Çentik vadide dar taban ve V biçimi tipiktir."
          ],
          [
            "Buzul",
            "Tekne vadide geniş taban ve U biçimi tipiktir."
          ]
        ],
        "caption": "Vadi biçimi geçmişteki aşındırıcı süreç hakkında ipucu taşır."
      }
    ],
    "delta": [
      {
        "type": "flow",
        "title": "Delta için sediment dengesi",
        "items": [
          [
            "Havza",
            "Akarsu sediment taşır"
          ],
          [
            "Kıyı",
            "Akış yavaşlar; sediment çöker"
          ],
          [
            "Dalga ve akıntı",
            "Sedimenti yeniden dağıtır"
          ]
        ],
        "caption": "Birikim uzaklaştırmadan fazlaysa delta ilerleyebilir."
      }
    ],
    "havza": [
      {
        "type": "diagram",
        "title": "Açık ve kapalı havza",
        "kind": "basin",
        "caption": "Sınıflandırma, suyun nihai drenaj yönüne dayanır; bir gölün bulunması tek başına kapalı havza anlamına gelmez."
      }
    ],
    "goller": [
      {
        "type": "callout",
        "title": "Bir gölü iki ayrı eksende düşün",
        "text": "Çanağın kökeni (tektonik, karstik, volkanik) ile suyun kimyası (tatlı, tuzlu, sodalı) bağımsız sınıflandırmalardır. Bunlar su bütçesi ve jeoloji üzerinden ilişkilendirilebilir.",
        "tone": "context"
      }
    ],
    "gol-ozellik": [
      {
        "type": "flow",
        "title": "Kapalı gölde çözünmüş madde dengesi",
        "items": [
          [
            "Beslenme",
            "Su ve mineraller girer"
          ],
          [
            "Buharlaşma",
            "Su uzaklaşır"
          ],
          [
            "Birikim",
            "Çözünmüş tuzlar yoğunlaşabilir"
          ]
        ],
        "caption": "Dışa akış ve kayaç kimyası bu dengeyi değiştirir."
      }
    ],
    "iklim-etken": [
      {
        "type": "compare",
        "title": "Aynı enlem, farklı iklim",
        "items": [
          [
            "Yükselti",
            "Sıcaklık ve kar örtüsü koşulları değişir."
          ],
          [
            "Denizellik",
            "Sıcaklık salınımı ve nem etkilenir."
          ],
          [
            "Dağ uzanışı",
            "Nemli havanın içeri erişimi değişir."
          ]
        ],
        "caption": "Enlem sabitken görülen farklar diğer iklim etkenleriyle açıklanabilir."
      }
    ],
    "iklim": [
      {
        "type": "diagram",
        "title": "Akdeniz ikliminin mevsimsel örüntüsü",
        "kind": "climate",
        "caption": "Temsili eğriler: kış yağışlı, yaz sıcak ve kurak. Ölçüm verisi değildir."
      }
    ],
    "yagis": [
      {
        "type": "diagram",
        "title": "Yamaç yağışının mekanizması",
        "kind": "rain",
        "caption": "Nemli hava yükselirken soğur; yoğunlaşma için yeterli koşullar oluştuğunda yağış meydana gelir."
      },
      {
        "type": "compare",
        "title": "Havayı yükselten etken",
        "items": [
          [
            "Orografik",
            "Dağ yamacı"
          ],
          [
            "Konveksiyonel",
            "Yüzeyin ısınması"
          ],
          [
            "Cephe",
            "Farklı hava kütlelerinin karşılaşması"
          ]
        ],
        "caption": "Ortak süreç yükselme ve soğumadır; fark yükselmeyi başlatan mekanizmadır."
      }
    ],
    "endemik": [
      {
        "type": "compare",
        "title": "İki farklı biyocoğrafi ölçüt",
        "items": [
          [
            "Endemik",
            "Doğal yayılışı belirli bir alanla sınırlı."
          ],
          [
            "Relikt",
            "Geçmişte daha geniş yayılmış, günümüzde kalıntı alanlarda bulunan."
          ]
        ],
        "caption": "Bir tür aynı anda her iki özelliği taşıyabilir."
      }
    ],
    "tarim-etken": [
      {
        "type": "model",
        "title": "Alan ile üretim miktarı",
        "kind": "crop",
        "caption": "Toplam üretim = ekilen alan × birim alan verimi. Alan veya verim tek başına toplamı belirlemez."
      }
    ],
    "rafineri": [
      {
        "type": "compare",
        "title": "Petrol zincirinde iki yer seçimi",
        "items": [
          [
            "Yatak ve çıkarım",
            "Kaynak kaya, rezervuar, örtü kaya ve ekonomik kazanılabilirlik."
          ],
          [
            "Rafineri ve dağıtım",
            "Ham petrol lojistiği, enerji, su, liman, pazar ve şebeke."
          ]
        ],
        "caption": "Bir rafineri şehri petrol yatağına sahip olmak zorunda değildir."
      }
    ],
    "hes": [
      {
        "type": "model",
        "title": "Hidroelektrikte debi ve düşü",
        "kind": "hydro",
        "caption": "P ≈ ρgQHη. Bu örnekte su yoğunluğu 1000 kg/m³ ve verim %90 kabul edilmiştir; gerçek tesis kayıpları farklıdır."
      }
    ],
    "enerji-donusum": [
      {
        "type": "model",
        "title": "Kurulu güç ve üretilen enerji",
        "kind": "energy",
        "caption": "Tam kapasitede, sabit güçle çalıştığı varsayılan bir tesisin enerjisi güç × süredir."
      }
    ],
    "yogunluk": [
      {
        "type": "model",
        "title": "Aynı nüfustan üç yoğunluk",
        "kind": "density",
        "caption": "Nüfus 100.000, tarımsal nüfus 20.000 ve toplam yüzölçümü 1.000 km² olarak sabit tutulur; yalnız tarım alanı değişir."
      }
    ],
    "nufus-piramidi": [
      {
        "type": "diagram",
        "title": "Nüfus piramidinin biçimi",
        "kind": "population",
        "caption": "Temsili yaş dağılımları; gerçek ülke verisi değil. Göç ve kuşak büyüklükleri biçimi değiştirebilir."
      }
    ],
    "sanayi-yersecim": [
      {
        "type": "flow",
        "title": "Üretim zincirinde yer seçimi",
        "items": [
          [
            "Hammadde",
            "Taşıma ve bozulma maliyeti"
          ],
          [
            "Üretim",
            "Enerji, su, iş gücü"
          ],
          [
            "Dağıtım",
            "Pazar ve lojistik"
          ]
        ],
        "caption": "Hangi aşamanın maliyeti baskınsa tesis konumu ona göre değişebilir."
      }
    ],
    "afet": [
      {
        "type": "compare",
        "title": "Tehlikeden afet riskine",
        "items": [
          [
            "Tehlike",
            "Olayın olasılığı ve şiddeti"
          ],
          [
            "Maruziyet",
            "Etkilenebilecek insan ve yapı"
          ],
          [
            "Kırılganlık",
            "Zarar görme eğilimi"
          ]
        ],
        "caption": "Tehlike aynı kalsa bile maruziyet ve kırılganlık azaltıldığında risk değişir."
      }
    ],
    "morfoloji": [
      {
        "type": "callout",
        "title": "Yüksek bir yüzey mutlaka dik değildir",
        "text": "Erzurum–Kars Platosu'nun yüksekliği kış koşullarını etkiler. Buna karşılık mekanizasyonu belirleyen doğrudan değişken tarlanın eğimidir. Yükselti ve eğimi aynı harita değişkeni olarak ele almak yanlış sonuç üretir.",
        "tone": "insight"
      }
    ],
    "kiyi": [
      {
        "type": "callout",
        "title": "Kıyıdan içeriye uzanan koridor",
        "text": "Ege'nin doğu-batı doğrultulu vadileri denizel havanın ve ulaşım hatlarının içeriye erişmesine yardımcı olur. Aynı enlemde ve denizden eşit uzaklıktaki iki yerde dağların uzanışı farklıysa denizellik de farklı olabilir.",
        "tone": "insight"
      }
    ],
    "rejim": [
      {
        "type": "callout",
        "title": "Akımın gecikmesi",
        "text": "Kar yağışı suyu havzada geçici olarak depolar. Hava ısındığında erime başlar; akımın zirvesi yağışın gerçekleştiği aydan sonraya kayabilir. Bu yüzden yağış ve debi grafikleri aynı şeyi ölçmez.",
        "tone": "context"
      }
    ],
    "vejetasyon": [
      {
        "type": "callout",
        "title": "Sıcaklık yeterli, su yetersiz olabilir",
        "text": "Akdeniz kıyılarında sıcaklık uzun bir büyüme dönemine izin verse de yazın su açığı bitki gelişimini sınırlandırabilir. Sulama, sıcaklığın değil su dengesinin getirdiği sınırı değiştirir.",
        "tone": "insight"
      }
    ],
    "nadas": [
      {
        "type": "callout",
        "title": "Toprak yönetiminde iki hedef",
        "text": "Nadas su biriktirmeye, baklagilli münavebe ise azot döngüsü ve hastalık baskısının yönetilmesine katkı sağlayabilir. Arazinin çıplak bırakılması su ve rüzgâr erozyonuna karşı korumayı azaltabilir.",
        "tone": "context"
      }
    ],
    "tekstil": [
      {
        "type": "callout",
        "title": "Hammadde taşınabilir, yetiştirme koşulu taşınamaz",
        "text": "Pamuk tarımı iklim ve suya bağlıdır. Pamuklu dokuma ise satın alınan lifle çalışabilir. Kayseri'deki tekstil ile Çukurova'daki pamuk tarımı üretim zincirinin farklı aşamalarını gösterir.",
        "tone": "insight"
      }
    ],
    "goc": [
      {
        "type": "callout",
        "title": "Net göç hareketliliğin tamamını göstermez",
        "text": "Bir kent aynı yıl 20.000 kişi alıp 20.000 kişi verebilir. Net göç sıfırdır; buna rağmen 40.000 kişilik giriş-çıkış hareketi vardır. Yaş ve meslek bileşimi de değişebilir.",
        "tone": "insight"
      }
    ]
  },
  "turkce": {
    "sozcuk": [
      {
        "type": "compare",
        "title": "Bağlam anlamı belirler",
        "items": [
          [
            "Keskin bıçak",
            "Fiziksel kesme niteliği"
          ],
          [
            "Keskin söz",
            "Etkisinin gücü; mecaz"
          ]
        ],
        "caption": "Sözcüğün bağlamı hangi anlamın geçerli olduğunu belirler."
      }
    ],
    "cumle": [
      {
        "type": "compare",
        "title": "«İçin» iki ayrı ilişki kurabilir",
        "items": [
          [
            "Yağmur yağdığı için döndü.",
            "Gerçekleşmiş gerekçe → sonuç"
          ],
          [
            "Seni görmek için geldi.",
            "Hedef → eylem; hedef gerçekleşmiş olmayabilir."
          ]
        ],
        "caption": "Ortak bağlayıcı aynı mantıksal ilişkiyi garanti etmez."
      }
    ],
    "ana": [
      {
        "type": "flow",
        "title": "Paragrafın bilgi örgüsü",
        "items": [
          [
            "Konu",
            "Ne hakkında?"
          ],
          [
            "Ana düşünce",
            "Hangi yargı ileri sürülüyor?"
          ],
          [
            "Destek",
            "Hangi örnek ve gerekçeler kullanılıyor?"
          ]
        ],
        "caption": "Bir örnek bütün metnin temel iddiası değildir."
      }
    ],
    "yapi": [
      {
        "type": "callout",
        "title": "Bağlayıcıların görünür kıldığı ilişkiler",
        "text": "«Ancak» bir karşıtlık; «bu nedenle» bir gerekçe-sonuç bağı; «bu yöntem» önce açıklanmış bir gönderge gerektirir. Paragraf sırasını sözcüklerin ihtiyaç duyduğu bağlam üzerinden kur.",
        "tone": "context"
      }
    ],
    "cikarim": [
      {
        "type": "compare",
        "title": "Çıkarımın sınırı",
        "items": [
          [
            "Verilen",
            "Bu yıl da birinci oldu."
          ],
          [
            "Zorunlu çıkarım",
            "Daha önce de birincilik yaşandı."
          ],
          [
            "Belirlenemeyen",
            "Önceki birinciliğin yılı veya sayısı."
          ]
        ],
        "caption": "İfade ile sonuç arasındaki zorunluluk, yorumun sınırını belirler."
      }
    ],
    "tur": [
      {
        "type": "compare",
        "title": "Sözcük türünü görev belirler",
        "items": [
          [
            "Güzel ev",
            "Güzel → isim niteler → sıfat."
          ],
          [
            "Güzel konuştu",
            "Güzel → eylem niteler → zarf."
          ]
        ],
        "caption": "Sözcük aynı kalır; cümle içindeki ilişki değişir."
      }
    ],
    "fiilimsi": [
      {
        "type": "compare",
        "title": "Fiilden üç farklı görev",
        "items": [
          [
            "Yüzmek sağlıklıdır.",
            "Eylem isimleşir."
          ],
          [
            "Yüzen çocuk güldü.",
            "Eylem ismi niteler."
          ],
          [
            "Yüzerek ilerledi.",
            "Eylem başka bir eylemi niteler."
          ]
        ],
        "caption": "Belirleyici olan ekin görünüşüyle birlikte cümledeki görevdir."
      }
    ],
    "cati": [
      {
        "type": "flow",
        "title": "Özne ve nesnenin değişen rolleri",
        "items": [
          [
            "Çocuk",
            "Eylemi yapan"
          ],
          [
            "Kapıyı açtı",
            "Nesne etkilenir"
          ],
          [
            "Kapı açıldı",
            "Etkilenen unsur özne olur"
          ]
        ],
        "caption": "Edilgen biçimde eylemi yapan açıkça belirtilmeyebilir."
      }
    ],
    "yazim": [
      {
        "type": "compare",
        "title": "İki farklı de",
        "items": [
          [
            "Evde kaldı.",
            "Bulunma hâli eki; sözcüğe bağlı."
          ],
          [
            "Ece de kaldı.",
            "Katılma anlamlı bağlaç; ayrı yazılır."
          ]
        ],
        "caption": "Yazım farkı, dil bilgisel görevin yazıda gösterilmesidir."
      }
    ],
    "kok": [
      {
        "type": "callout",
        "title": "Biçim benzerliği kök birliği değildir",
        "text": "Yüzmek ve yüz (surat) sözcüklerinde ortak ses dizisi bulunur ancak anlam ilişkileri farklıdır. Kök çözümlemesi, biçim ortaklığının yanında anlam bağını da gerektirir.",
        "tone": "insight"
      }
    ],
    "ses": [
      {
        "type": "callout",
        "title": "Değişim hangi tarafta gerçekleşti?",
        "text": "Kitap → kitabı örneğinde kökün son ünsüzü yumuşar. Kitap + da → kitapta örneğinde ekin ünsüzü sertleşir. Sonuçta iki farklı ses değişimini belirleyen, değişen sesin kökte mi ekte mi olduğudur.",
        "tone": "insight"
      }
    ]
  },
  "matematik": {
    "oran": [
      {
        "type": "model",
        "title": "Doğru ve ters orantı",
        "kind": "ratio",
        "caption": "Doğru orantıda y/x sabit; ters orantıda x·y sabittir. İki modeli aynı x değeriyle incele."
      }
    ],
    "yuzde": [
      {
        "type": "model",
        "title": "Ardışık yüzdelerin etkisi",
        "kind": "percent",
        "caption": "İkinci yüzde, ilk değişimden sonraki tutara uygulanır."
      }
    ],
    "is": [
      {
        "type": "model",
        "title": "Birlikte çalışma hızları",
        "kind": "work",
        "caption": "Her işçinin üretim hızı 1/süre olarak toplanır; iki işçinin aynı anda bağımsız çalıştığı varsayılır."
      }
    ],
    "hareket": [
      {
        "type": "model",
        "title": "Eşit mesafede ortalama hız",
        "kind": "speed",
        "caption": "Gidiş ve dönüş mesafeleri eşittir. Ortalama hız toplam yol / toplam süre olduğundan hızların aritmetik ortalaması genellikle değildir."
      }
    ],
    "karisim": [
      {
        "type": "model",
        "title": "Karışımın ağırlıklı ortalaması",
        "kind": "mixture",
        "caption": "%20 ve %40 yoğunluklu çözeltiler karıştırılıyor; toplam kütle 400 g, madde kaybı yok."
      }
    ],
    "fonksiyon": [
      {
        "type": "flow",
        "title": "Bileşke bir dönüşüm zinciridir",
        "items": [
          [
            "x = 3",
            "Girdi"
          ],
          [
            "g(x)=x+1",
            "4"
          ],
          [
            "f(x)=2x",
            "8"
          ]
        ],
        "caption": "f∘g ile g∘f aynı işlem sırası değildir."
      }
    ],
    "basit-esit": [
      {
        "type": "diagram",
        "title": "Bir eşitsizliğin çözüm aralığı",
        "kind": "interval",
        "caption": "1 < x ≤ 3: 1 dahil değildir, 3 dahildir. Açık ve dolu uçlar eşitlik koşulunu gösterir."
      }
    ],
    "dizi": [
      {
        "type": "diagram",
        "title": "Sabit fark ile sabit çarpan",
        "kind": "sequence",
        "caption": "Temsili diziler: 2,4,6,8 ve 2,4,8,16. Çizgiler yalnız örüntüyü görünür kılar."
      }
    ],
    "ucgen-alan": [
      {
        "type": "model",
        "title": "Benzer üçgenlerde alan ölçeği",
        "kind": "area",
        "caption": "Kenarlar k katına çıkarsa alan k² katına çıkar."
      }
    ],
    "daire": [
      {
        "type": "model",
        "title": "Yarıçap, çevre ve alan",
        "kind": "circle",
        "caption": "Çevre yarıçapla doğrusal, alan yarıçapın karesiyle değişir."
      }
    ],
    "analitik": [
      {
        "type": "diagram",
        "title": "Doğrunun eğimi",
        "kind": "slope",
        "caption": "Eğim düşey değişimin yatay değişime oranıdır. Düşey doğruda yatay değişim sıfırdır."
      }
    ],
    "ozel-ucgen": [
      {
        "type": "diagram",
        "title": "Özel dik üçgenlerin geometrisi",
        "kind": "triangle",
        "caption": "30–60–90 oranı 1:√3:2, 45–45–90 oranı 1:1:√2'dir."
      }
    ],
    "ebob": [
      {
        "type": "callout",
        "title": "Aynı sayılar, farklı problem yapısı",
        "text": "12 ve 18 birimlik malzemeyi eşit ve en büyük parçalara ayırmak EBOB=6 gerektirir. 12 ve 18 birimde bir tekrar eden iki olayın ilk pozitif ortak tekrarı EKOK=36'dır. Ölçüt, bölmek mi eşzamanlı tekrar bulmak mı istediğindir.",
        "tone": "insight"
      }
    ],
    "us": [
      {
        "type": "callout",
        "title": "Karekökün işareti",
        "text": "√(x²) her gerçek x için |x| değeridir. Örneğin x=−3 ise √9=3. Kare almak işaret bilgisini kaybettirdiğinden karekök işlemi her zaman başlangıçtaki işareti geri getirmez.",
        "tone": "context"
      }
    ],
    "denklem": [
      {
        "type": "callout",
        "title": "Çözümü koruyan dönüşüm",
        "text": "x=−2 denkleminde iki tarafın karesini almak x²=4 verir. Yeni denklem x=2'yi de kabul eder. Bu yüzden kare alma sonrasında aday çözümler ilk denklemde kontrol edilir.",
        "tone": "insight"
      }
    ],
    "grafik": [
      {
        "type": "callout",
        "title": "Yüzde ile yüzde puanı",
        "text": "%20'den %30'a yükselmek 10 yüzde puanıdır. Başlangıç değerine göre artış (30−20)/20=%50 olur. Aynı değişim farklı referans birimleriyle ifade edilmektedir.",
        "tone": "insight"
      }
    ]
  },
  "tarih": {
    "antlasma": [
      {
        "type": "timeline",
        "title": "Diplomatik dengenin değişimi",
        "items": [
          [
            "1606",
            "Zitvatorok",
            "Osmanlı–Avusturya protokolü"
          ],
          [
            "1699",
            "Karlofça",
            "Önemli toprak kayıpları"
          ],
          [
            "1774",
            "Küçük Kaynarca",
            "Kırım'ın statüsü ve Rus nüfuzu"
          ],
          [
            "1856",
            "Paris",
            "Kırım Savaşı sonrası düzen"
          ],
          [
            "1878",
            "Berlin",
            "Balkan siyasi düzeni"
          ]
        ],
        "caption": "Seçilmiş antlaşmaların değiştirdiği siyasi ilişkiler."
      }
    ],
    "tanzimat": [
      {
        "type": "timeline",
        "title": "Reformların değiştirdiği kurumlar",
        "items": [
          [
            "1808",
            "Sened-i İttifak",
            "Merkez–ayan ilişkisi"
          ],
          [
            "1826",
            "Yeniçeri Ocağının kaldırılması",
            "Askerî örgütlenme"
          ],
          [
            "1839",
            "Tanzimat Fermanı",
            "Hukuk ve idare"
          ],
          [
            "1856",
            "Islahat Fermanı",
            "Haklar ve statü"
          ],
          [
            "1876",
            "Kanun-ı Esasi",
            "Anayasal temsil"
          ]
        ],
        "caption": "Ferman, siyasi mutabakat ve anayasa aynı hukukî biçim değildir."
      }
    ],
    "mesrutiyet": [
      {
        "type": "timeline",
        "title": "Anayasal temsilin kesintileri",
        "items": [
          [
            "1876",
            "I. Meşrutiyet",
            "Anayasa ve meclis"
          ],
          [
            "1878",
            "Meclisin tatili",
            "Temsilde kesinti"
          ],
          [
            "1908",
            "II. Meşrutiyet",
            "Meclisin yeniden açılması"
          ],
          [
            "1909",
            "31 Mart Olayı",
            "Siyasi kriz ve taht değişimi"
          ],
          [
            "1913",
            "Babıâli Baskını",
            "Hükümet değişikliği"
          ]
        ],
        "caption": "Kronoloji, olayların hangi kurum üzerinde etkili olduğunu gösterir."
      }
    ],
    "hazirlik": [
      {
        "type": "timeline",
        "title": "Yerel direnişten ulusal temsile",
        "items": [
          [
            "19 Mayıs 1919",
            "Samsun",
            "Örgütlenme süreci"
          ],
          [
            "22 Haziran 1919",
            "Amasya",
            "Millet iradesi ve bağımsızlık"
          ],
          [
            "23 Temmuz 1919",
            "Erzurum",
            "Bölgesel katılım, ulusal kararlar"
          ],
          [
            "4 Eylül 1919",
            "Sivas",
            "Örgütlenmenin birleştirilmesi"
          ],
          [
            "23 Nisan 1920",
            "TBMM",
            "Ulusal karar merkezi"
          ]
        ],
        "caption": "Kongre tarihleri başlangıç tarihidir."
      }
    ],
    "cephe": [
      {
        "type": "compare",
        "title": "Cephelerin siyasi sonuçları",
        "items": [
          [
            "Doğu",
            "Gümrü: Ermenistan'la antlaşma."
          ],
          [
            "Güney",
            "Ankara: Fransa'yla antlaşma."
          ],
          [
            "Batı",
            "Mudanya: ateşkes; Lozan: sonraki barış düzeni."
          ]
        ],
        "caption": "Askerî ve diplomatik sonuçlar birlikte değerlendirilir."
      }
    ],
    "lozan": [
      {
        "type": "timeline",
        "title": "Egemenlik ve kurumların dönüşümü",
        "items": [
          [
            "1 Kasım 1922",
            "Saltanatın kaldırılması",
            "Hanedan yönetimi"
          ],
          [
            "24 Temmuz 1923",
            "Lozan",
            "Uluslararası barış düzeni"
          ],
          [
            "29 Ekim 1923",
            "Cumhuriyet",
            "Devlet biçimi"
          ],
          [
            "3 Mart 1924",
            "Halifeliğin kaldırılması",
            "Dinî-siyasi kurum"
          ]
        ],
        "caption": "Her olay farklı bir yetki ve statü ilişkisini değiştirdi."
      }
    ],
    "ekonomi": [
      {
        "type": "flow",
        "title": "Kalkınmanın kurumsal bileşenleri",
        "items": [
          [
            "İş Bankası · 1924",
            "Finansman"
          ],
          [
            "Sümerbank · 1933",
            "Sanayi yatırımları"
          ],
          [
            "MTA · 1935",
            "Kaynak araştırması"
          ],
          [
            "Etibank · 1935",
            "Madencilik ve enerji"
          ]
        ],
        "caption": "Bu kurumlar ekonomik sistemin farklı ihtiyaçlarına cevap verir; oklar kuruluş sırasını gösterir, hiyerarşi değildir."
      }
    ],
    "kadin": [
      {
        "type": "timeline",
        "title": "Siyasi temsilin genişlemesi",
        "items": [
          [
            "1930",
            "Belediye",
            "Yerel seçim"
          ],
          [
            "1933",
            "Köy yönetimi",
            "Muhtarlık ve ihtiyar heyeti"
          ],
          [
            "1934",
            "TBMM",
            "Milletvekili seçme ve seçilme"
          ]
        ],
        "caption": "Medeni hukuk reformları ile siyasi hakların tanınması ayrı süreçlerdir."
      }
    ],
    "dis": [
      {
        "type": "timeline",
        "title": "Uluslararası statü ve işbirliği",
        "items": [
          [
            "1926",
            "Ankara Antlaşması",
            "Musul"
          ],
          [
            "1932",
            "Milletler Cemiyeti",
            "Uluslararası katılım"
          ],
          [
            "1934",
            "Balkan Antantı",
            "Bölgesel işbirliği"
          ],
          [
            "1936",
            "Montrö",
            "Boğazların statüsü"
          ],
          [
            "1937",
            "Sadabat Paktı",
            "Bölgesel işbirliği"
          ],
          [
            "1939",
            "Hatay'ın katılması",
            "Toprak ve egemenlik"
          ]
        ],
        "caption": "Dönemin gelişmeleri çözülen uyuşmazlık ve kurulan ilişki üzerinden okunur."
      }
    ],
    "toprak": [
      {
        "type": "callout",
        "title": "Mülkiyet, tasarruf ve gelir aynı hak değildir",
        "text": "Mîrî arazinin mülkiyeti devlete aitken üretici araziyi kullanabilir, sipahi ise hizmet karşılığında vergi gelirinden yararlanabilir. Aynı arazi üzerinde farklı hukukî ve ekonomik ilişkiler kurulmuştur.",
        "tone": "insight"
      }
    ],
    "ilkeler": [
      {
        "type": "callout",
        "title": "Reformlar birden fazla ilkeyle ilişkilendirilebilir",
        "text": "Tevhid-i Tedrisat eğitim kurumlarını birleştirir; millî birlik ve laik eğitim düzeni açısından farklı işlevleri vardır. İlke ilişkisini kurarken reformun hangi sonucunun vurgulandığı önemlidir.",
        "tone": "context"
      }
    ],
    "ankara-savasi": [
      {
        "type": "timeline",
        "title": "Anadolu'daki siyasi dönüşüm: iki ayrı tarihsel kriz",
        "items": [
          [
            "1243",
            "Kösedağ",
            "Anadolu Selçuklularının Moğollar karşısındaki yenilgisi"
          ],
          [
            "1256",
            "İlhanlılar",
            "İran merkezli yeni Moğol hanedanı"
          ],
          [
            "1335",
            "İlhanlı otoritesinin parçalanması",
            "Yerel siyasi güçlerin hareket alanı genişler"
          ],
          [
            "1370",
            "Timur",
            "Mâverâünnehir'de yeni iktidar"
          ],
          [
            "1398",
            "Sivas ve Tokat",
            "Bayezid'in doğudaki hâkimiyet alanı genişler"
          ],
          [
            "1402",
            "Ankara Savaşı",
            "Osmanlı merkezî otoritesinde kriz"
          ],
          [
            "1413",
            "Fetret'in sonu",
            "I. Mehmed merkezî hükümdarlığı yeniden kurar"
          ]
        ],
        "caption": "Tıklayarak tarihsel evreleri incele. Kösedağ ile Ankara aynı savaş veya aynı istila süreci değildir; kronoloji tek başına doğrudan nedensellik göstermez."
      },
      {
        "type": "compare",
        "title": "Aynı bölge, iki farklı siyasi kırılma",
        "items": [
          [
            "1243 · Kösedağ",
            "Anadolu Selçukluları – Moğollar. Sultanlık bir süre daha varlığını korur; dışa bağımlılık artar."
          ],
          [
            "1402 · Ankara",
            "Osmanlı – Timur. Bazı beylikler yeniden güçlenir; hanedan içi mücadele başlar."
          ]
        ],
        "caption": "Karşılaştırma ölçütleri: taraf, dönemin yönetim yapısı ve yenilginin siyasi sonucu."
      }
    ],
    "fetret": [
      {
        "type": "compare",
        "title": "Fetret Devri'nde siyasi merkezler",
        "items": [
          [
            "Süleyman Çelebi",
            "Rumeli ve Edirne"
          ],
          [
            "İsa Çelebi",
            "Bursa çevresi"
          ],
          [
            "Mehmed Çelebi",
            "Amasya ve çevresi"
          ],
          [
            "Musa Çelebi",
            "Daha sonraki evrede Rumeli"
          ]
        ],
        "caption": "Bunlar aynı anda değişmez sınırlarla yönetilen dört devlet değildir; iktidar alanları süreç içinde değişmiştir."
      }
    ]
  },
  "vatandaslik": {
    "kisilik": [
      {
        "type": "compare",
        "title": "Hakka sahip olmak ve kullanmak",
        "items": [
          [
            "Hak ehliyeti",
            "Hak ve borç sahibi olabilmek."
          ],
          [
            "Fiil ehliyeti",
            "Kendi işlemiyle hukukî sonuç doğurabilmek."
          ]
        ],
        "caption": "Bir çocuk mirasçı olabilir; kendi başına işlem yapma yeteneği ayrıca değerlendirilir."
      }
    ],
    "tuzel": [
      {
        "type": "compare",
        "title": "Tüzel kişiliğin kurucu unsuru",
        "items": [
          [
            "Dernek",
            "Ortak amaç etrafında kişi topluluğu."
          ],
          [
            "Vakıf",
            "Belirli ve sürekli amaca tahsis edilen mal ve haklar."
          ]
        ],
        "caption": "Her ikisi de kurucularından ayrı hak ve borç sahibi olabilir."
      }
    ],
    "kaynak": [
      {
        "type": "callout",
        "title": "Norm ilişkisi yalnız bir piramit değildir",
        "text": "Anayasa m.90, temel haklara ilişkin milletlerarası antlaşmalarla kanun arasındaki belirli çatışmalara özel çözüm getirir. m.104 ise kanun ve olağan CBK ilişkisini düzenler. Önce yetki ve özel çatışma kuralı belirlenir.",
        "tone": "context"
      }
    ],
    "hak-sinir": [
      {
        "type": "flow",
        "title": "Ölçülülük değerlendirmesi",
        "items": [
          [
            "Elverişlilik",
            "Araç amaca katkı sağlar mı?"
          ],
          [
            "Gereklilik",
            "Daha hafif yeterli araç var mı?"
          ],
          [
            "Orantılılık",
            "Hak üzerindeki yük amaçla dengeli mi?"
          ]
        ],
        "caption": "Anayasa m.13 kapsamındaki diğer koşullar da ayrıca aranır."
      }
    ],
    "yargi": [
      {
        "type": "compare",
        "title": "Uyuşmazlık türüne göre yargı",
        "items": [
          [
            "Adli yargı",
            "Özel hukuk ve ceza; yüksek mahkeme Yargıtay."
          ],
          [
            "İdari yargı",
            "İdari işlem ve eylemler; yüksek mahkeme Danıştay."
          ],
          [
            "Anayasal yargı",
            "Norm denetimi ve bireysel başvuru; Anayasa Mahkemesi."
          ]
        ],
        "caption": "Mahkeme görevini uyuşmazlığın hukukî niteliği belirler."
      }
    ],
    "anayasa-tarih": [
      {
        "type": "timeline",
        "title": "Anayasal kurumların değişimi",
        "items": [
          [
            "1876",
            "Kanun-ı Esasi",
            "Anayasal monarşi"
          ],
          [
            "1921",
            "Teşkilat-ı Esasiye",
            "Millî egemenlik ve meclis hükümeti"
          ],
          [
            "1924",
            "Anayasa",
            "Cumhuriyet kurumları"
          ],
          [
            "1961",
            "Anayasa",
            "AYM ve iki meclis"
          ],
          [
            "1982",
            "Anayasa",
            "Tek meclisli yapı ve sonraki değişiklikler"
          ]
        ],
        "caption": "Tarihsel ilk metin ile güncel değiştirilmiş metin ayrı okunmalıdır."
      }
    ],
    "vesayet": [
      {
        "type": "diagram",
        "title": "İdari denetimde tüzel kişilik",
        "kind": "authority",
        "caption": "Hiyerarşi aynı tüzel kişilik içindeki ilişki; idari vesayet ayrı kamu tüzel kişilikleri arasında kanunla sınırlı denetimdir."
      }
    ],
    "islem": [
      {
        "type": "flow",
        "title": "İdari işlemin unsurları",
        "items": [
          [
            "Yetki",
            "Kim?"
          ],
          [
            "Şekil",
            "Nasıl?"
          ],
          [
            "Sebep",
            "Hangi dayanak?"
          ],
          [
            "Konu",
            "Hangi hukukî sonuç?"
          ],
          [
            "Maksat",
            "Hangi kamu yararı?"
          ]
        ],
        "caption": "Hukuka uygunluk, işlemdeki bu unsurlar üzerinden değerlendirilir."
      }
    ],
    "dallar": [
      {
        "type": "callout",
        "title": "Kamu kurumu her işleminde kamu gücü kullanmaz",
        "text": "Bir belediyenin özel hukuk hükümlerine tabi sözleşmesi ile idari yaptırım kararı farklı hukukî ilişkiler doğurabilir. Tarafın adı değil, yetkinin niteliği ve ilişkinin hukukî rejimi belirleyicidir.",
        "tone": "insight"
      }
    ],
    "aym": [
      {
        "type": "callout",
        "title": "İki başvuru, iki farklı inceleme nesnesi",
        "text": "Norm denetiminde hukuk kuralının Anayasa'ya uygunluğu incelenir. Bireysel başvuruda ise kamu gücünün bir temel hakkı ihlal edip etmediği değerlendirilir. Bireysel başvuru genel bir temyiz yolu değildir.",
        "tone": "context"
      }
    ]
  },
  "guncel": {
    "nato": [
      {
        "type": "compare",
        "title": "Uluslararası örgütlerin işlevleri",
        "items": [
          [
            "NATO",
            "Kolektif savunma"
          ],
          [
            "Avrupa Konseyi",
            "İnsan hakları, demokrasi, hukuk devleti"
          ],
          [
            "Avrupa Birliği",
            "Ekonomik ve siyasi bütünleşme"
          ]
        ],
        "caption": "Coğrafi ad benzerliği kurumsal yetkinin aynı olduğu anlamına gelmez."
      }
    ],
    "miras-2": [
      {
        "type": "compare",
        "title": "Mirasın korunmasında iki farklı nesne",
        "items": [
          [
            "Dünya Mirası",
            "Fiziksel kültürel veya doğal alan: Hattuşa."
          ],
          [
            "Somut olmayan miras",
            "Yaşayan kültürel uygulama: Türk kahvesi geleneği."
          ]
        ],
        "caption": "Bir gelenek belirli yerlerde uygulanabilir; koruma konusu uygulamanın aktarımıdır."
      }
    ]
  }
}
