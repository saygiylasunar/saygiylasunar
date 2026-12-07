// Source locators and abstract learning relationships only; no copied questions or answer keys.
export const questionPatterns = [
  {
    "id": "constraint",
    "title": "Koşullu değer uzayı",
    "description": "Verilen sayı kümesi, farklılık, işaret, aralık ve uç noktaları belirle; aday değerlerin mümkün olduğunu kontrol et."
  },
  {
    "id": "invariant",
    "title": "Değişmez özellik",
    "description": "Bir ifade değişse bile korunan parite, kalan, oran veya geometrik bağıntıyı belirle."
  },
  {
    "id": "representation",
    "title": "Gösterim dönüşümü",
    "description": "Basamak, kesir, grafik, cebir veya geometrik şekli aynı niceliğin başka bir gösterimine dönüştür."
  },
  {
    "id": "optimization",
    "title": "En büyük / en küçük",
    "description": "Geçerli değer uzayında sınırı belirle ve erişilebilirliğini göster."
  },
  {
    "id": "count",
    "title": "Sayma ve kapsam",
    "description": "Olası durumların ayrık olup olmadığını, sıralamayı, tekrarı ve çift saymayı kontrol et."
  },
  {
    "id": "equivalence",
    "title": "Eşdeğer ifade",
    "description": "Ortak çarpan, özdeşlik ve geçerli cebirsel dönüşümle ifadeyi sadeleştir."
  },
  {
    "id": "rate",
    "title": "Değişim ve birim",
    "description": "Toplam, birim başına miktar, zaman ve referans büyüklüğünü ayır."
  },
  {
    "id": "model",
    "title": "Bağlamdan matematiksel model",
    "description": "Sözel ilişkileri değişken, denklem, oran veya uygun geometrik yapı ile göster."
  },
  {
    "id": "geometry",
    "title": "Geometrik bağıntı",
    "description": "Şeklin görünüşünden varsayım yapmadan verilen açı, uzunluk, paralellik ve benzerlik ilişkilerini kullan."
  },
  {
    "id": "entity",
    "title": "Kavram / kurum / kişi tanıma",
    "description": "Bir tanımı veya işlevi tarihsel bağlamdaki doğru varlıkla ilişkilendir."
  },
  {
    "id": "evidence",
    "title": "Kanıta dayalı çıkarım",
    "description": "Verilen metin veya olgudan zorunlu olarak desteklenen sonucu, mümkün ama kanıtlanmamış sonuçtan ayır."
  },
  {
    "id": "causality",
    "title": "Neden ve sonuç",
    "description": "Bir gelişmenin ön koşulunu, doğrudan etkisini ve daha sonraki sonucunu ayır."
  },
  {
    "id": "chronology",
    "title": "Kronolojik bağ",
    "description": "Olayları yalnız tarih sırasıyla değil, birbirini mümkün kılan veya değiştiren süreçlerle bağla."
  },
  {
    "id": "comparison",
    "title": "Karşılaştırma ve kapsam",
    "description": "Ortak özellikleri, farklı işlevleri ve geçerli olmayan genellemeleri ayır."
  },
  {
    "id": "treaty",
    "title": "Antlaşma ve hukukî sonuç",
    "description": "Taraf, savaş bağlamı, hüküm, sınır/statü ve yürürlük ilişkisini ayrı eksenlerde değerlendir."
  },
  {
    "id": "institution",
    "title": "Kurum ve işlev",
    "description": "Yetki, finansman, örgütlenme ve amaç arasındaki ilişkiyi tanı."
  },
  {
    "id": "negative",
    "title": "Dışlama / karşı örnek",
    "description": "İfadenin kapsamına girmeyen veya verilen iddiayı çürüten durumu belirle."
  }
]
export const questionSources = [
  {
    "id": "yi-math-2026",
    "subject": "matematik",
    "title": "Yediiklim 2026 Matematik Soru Bankası",
    "author": "Mehmet Bilge Yıldız",
    "kind": "private-book",
    "pdfPages": 296,
    "pageOffset": 6,
    "coverage": "İçindekiler ve seçilmiş soru sayfaları incelendi; tüm sorular tek tek etiketlenmedi."
  },
  {
    "id": "yi-history-2026",
    "subject": "tarih",
    "title": "Yediiklim 2026 KPSS/AGS Tarih Soru Bankası",
    "author": "Ahmet Uğur Karakuza",
    "kind": "private-book",
    "pdfPages": 247,
    "pageOffset": 3,
    "coverage": "İçindekiler ve seçilmiş soru sayfaları incelendi; tüm sorular tek tek etiketlenmedi."
  }
]
export const sourceSections = [
  {
    "source": "yi-math-2026",
    "start": 1,
    "end": 3,
    "title": "Değer verme",
    "topics": [
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "constraint",
      "optimization"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 4,
    "end": 5,
    "title": "En büyük / en küçük sayılar",
    "topics": [
      "matematik/deger-optimizasyonu",
      "matematik/basamak"
    ],
    "patterns": [
      "optimization",
      "constraint"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 6,
    "end": 11,
    "title": "Tek ve çift sayılar",
    "topics": [
      "matematik/tek-cift",
      "matematik/sayi"
    ],
    "patterns": [
      "invariant",
      "constraint"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 12,
    "end": 17,
    "title": "Sayı basamakları",
    "topics": [
      "matematik/basamak",
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "representation",
      "optimization"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 18,
    "end": 21,
    "title": "Asal sayılar ve asal çarpanlar",
    "topics": [
      "matematik/asal-bolen",
      "matematik/ebob"
    ],
    "patterns": [
      "invariant",
      "count"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 22,
    "end": 29,
    "title": "Faktöriyel",
    "topics": [
      "matematik/faktoriyel",
      "matematik/asal-bolen"
    ],
    "patterns": [
      "equivalence",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 30,
    "end": 32,
    "title": "Pozitif ve negatif sayılar",
    "topics": [
      "matematik/tek-cift",
      "matematik/sayi"
    ],
    "patterns": [
      "constraint",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 33,
    "end": 40,
    "title": "Ardışık sayılar ve toplam",
    "topics": [
      "matematik/ardisik",
      "matematik/dizi"
    ],
    "patterns": [
      "representation",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 41,
    "end": 46,
    "title": "Temel kavramlar tarama",
    "topics": [
      "matematik/sayi",
      "matematik/deger-optimizasyonu",
      "matematik/faktoriyel",
      "matematik/basamak"
    ],
    "patterns": [
      "constraint",
      "equivalence"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 47,
    "end": 53,
    "title": "Bölme ve bölünebilme",
    "topics": [
      "matematik/bolunme",
      "matematik/mod"
    ],
    "patterns": [
      "invariant",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 54,
    "end": 64,
    "title": "EBOB–EKOK ve tarama",
    "topics": [
      "matematik/ebob",
      "matematik/asal-bolen",
      "matematik/bolunme"
    ],
    "patterns": [
      "model",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 65,
    "end": 71,
    "title": "Rasyonel sayılar",
    "topics": [
      "matematik/kesir"
    ],
    "patterns": [
      "equivalence",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 72,
    "end": 81,
    "title": "Üslü sayılar",
    "topics": [
      "matematik/us"
    ],
    "patterns": [
      "equivalence",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 82,
    "end": 93,
    "title": "Köklü sayılar ve tarama",
    "topics": [
      "matematik/us",
      "matematik/carpan"
    ],
    "patterns": [
      "equivalence",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 94,
    "end": 102,
    "title": "Basit eşitsizlikler",
    "topics": [
      "matematik/basit-esit",
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "constraint",
      "optimization"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 103,
    "end": 107,
    "title": "Mutlak değer",
    "topics": [
      "matematik/mutlak-deger",
      "matematik/basit-esit"
    ],
    "patterns": [
      "constraint",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 108,
    "end": 114,
    "title": "Çarpanlara ayırma",
    "topics": [
      "matematik/carpan"
    ],
    "patterns": [
      "equivalence"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 115,
    "end": 122,
    "title": "Birinci dereceden denklemler ve tarama",
    "topics": [
      "matematik/denklem",
      "matematik/sistem",
      "matematik/mutlak-deger"
    ],
    "patterns": [
      "equivalence",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 123,
    "end": 131,
    "title": "Oran-orantı",
    "topics": [
      "matematik/oran"
    ],
    "patterns": [
      "rate",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 132,
    "end": 147,
    "title": "Sayı problemleri",
    "topics": [
      "matematik/yas",
      "matematik/denklem",
      "matematik/sistem"
    ],
    "patterns": [
      "model",
      "constraint"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 148,
    "end": 158,
    "title": "Kesir problemleri ve tarama",
    "topics": [
      "matematik/kesir",
      "matematik/oran",
      "matematik/denklem"
    ],
    "patterns": [
      "model",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 159,
    "end": 176,
    "title": "Sayısal mantık",
    "topics": [
      "matematik/mantik",
      "matematik/basamak",
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "constraint",
      "count"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 177,
    "end": 185,
    "title": "Grafik problemleri",
    "topics": [
      "matematik/grafik"
    ],
    "patterns": [
      "representation",
      "rate"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 186,
    "end": 190,
    "title": "Yaş problemleri",
    "topics": [
      "matematik/yas",
      "matematik/sistem"
    ],
    "patterns": [
      "model",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 191,
    "end": 207,
    "title": "Yüzde problemleri ve tarama",
    "topics": [
      "matematik/yuzde",
      "matematik/oran"
    ],
    "patterns": [
      "rate",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 208,
    "end": 209,
    "title": "Faiz problemleri",
    "topics": [
      "matematik/faiz",
      "matematik/yuzde"
    ],
    "patterns": [
      "rate",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 210,
    "end": 212,
    "title": "Karışım problemleri",
    "topics": [
      "matematik/karisim",
      "matematik/oran"
    ],
    "patterns": [
      "model",
      "rate"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 213,
    "end": 217,
    "title": "Hareket problemleri",
    "topics": [
      "matematik/hareket"
    ],
    "patterns": [
      "rate",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 218,
    "end": 219,
    "title": "İşçi-havuz",
    "topics": [
      "matematik/is",
      "matematik/havuz-ileri"
    ],
    "patterns": [
      "rate",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 220,
    "end": 226,
    "title": "İşlem",
    "topics": [
      "matematik/tanimli-islem"
    ],
    "patterns": [
      "equivalence",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 227,
    "end": 236,
    "title": "Fonksiyonlar ve tarama",
    "topics": [
      "matematik/fonksiyon",
      "matematik/tanimli-islem"
    ],
    "patterns": [
      "representation",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 237,
    "end": 238,
    "title": "Modüler aritmetik",
    "topics": [
      "matematik/mod"
    ],
    "patterns": [
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 239,
    "end": 244,
    "title": "Kümeler",
    "topics": [
      "matematik/kumeler"
    ],
    "patterns": [
      "count",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 245,
    "end": 258,
    "title": "Permütasyon, kombinasyon, olasılık ve tarama",
    "topics": [
      "matematik/sayma-yontemleri",
      "matematik/olasilik",
      "matematik/kumeler"
    ],
    "patterns": [
      "count",
      "constraint"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 259,
    "end": 260,
    "title": "Doğruda açılar",
    "topics": [
      "matematik/aci"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 261,
    "end": 262,
    "title": "Üçgende açılar",
    "topics": [
      "matematik/aci"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 263,
    "end": 264,
    "title": "Üçgende açı-kenar",
    "topics": [
      "matematik/ucgen-kenar"
    ],
    "patterns": [
      "geometry",
      "constraint"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 265,
    "end": 266,
    "title": "Üçgende açıortay-kenarortay",
    "topics": [
      "matematik/ucgen-merkez",
      "matematik/ozel-ucgen"
    ],
    "patterns": [
      "geometry",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 267,
    "end": 268,
    "title": "Üçgende alan",
    "topics": [
      "matematik/ucgen-alan"
    ],
    "patterns": [
      "geometry",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 269,
    "end": 270,
    "title": "Üçgende benzerlik",
    "topics": [
      "matematik/ucgen-alan"
    ],
    "patterns": [
      "geometry",
      "invariant"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 271,
    "end": 272,
    "title": "Dikdörtgen ve kare",
    "topics": [
      "matematik/alan"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 273,
    "end": 274,
    "title": "Paralelkenar ve eşkenar dörtgen",
    "topics": [
      "matematik/alan"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 275,
    "end": 276,
    "title": "Çokgen ve yamuk",
    "topics": [
      "matematik/alan"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 277,
    "end": 278,
    "title": "Çemberde açı",
    "topics": [
      "matematik/daire"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 279,
    "end": 280,
    "title": "Çemberde uzunluk",
    "topics": [
      "matematik/daire"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 281,
    "end": 282,
    "title": "Dairede alan",
    "topics": [
      "matematik/daire"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 283,
    "end": 286,
    "title": "Katı cisimler",
    "topics": [
      "matematik/kati-cisim"
    ],
    "patterns": [
      "geometry",
      "model"
    ],
    "status": "toc"
  },
  {
    "source": "yi-math-2026",
    "start": 287,
    "end": 290,
    "title": "Analitik geometri",
    "topics": [
      "matematik/analitik"
    ],
    "patterns": [
      "geometry",
      "representation"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 1,
    "end": 12,
    "title": "İlk Türk devletleri",
    "topics": [
      "tarih/asya",
      "tarih/kultur-turk"
    ],
    "patterns": [
      "entity",
      "evidence",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 13,
    "end": 18,
    "title": "Türk-İslam devletleri",
    "topics": [
      "tarih/islam",
      "tarih/selcuklu-kurum"
    ],
    "patterns": [
      "entity",
      "causality",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 19,
    "end": 24,
    "title": "Türkiye tarihi",
    "topics": [
      "tarih/anadolu"
    ],
    "patterns": [
      "chronology",
      "causality",
      "entity"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 25,
    "end": 35,
    "title": "Türk-İslam kültür ve medeniyeti",
    "topics": [
      "tarih/eserler",
      "tarih/selcuklu-kurum"
    ],
    "patterns": [
      "institution",
      "entity",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 36,
    "end": 41,
    "title": "Beylikten devlete geçiş",
    "topics": [
      "tarih/kurulus"
    ],
    "patterns": [
      "causality",
      "chronology",
      "evidence"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 42,
    "end": 47,
    "title": "Dünya gücü Osmanlı",
    "topics": [
      "tarih/klasik",
      "tarih/antlasma"
    ],
    "patterns": [
      "chronology",
      "causality",
      "treaty"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 48,
    "end": 66,
    "title": "Osmanlı kültür ve medeniyeti",
    "topics": [
      "tarih/yonetim",
      "tarih/toprak",
      "tarih/ordu"
    ],
    "patterns": [
      "institution",
      "entity",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 67,
    "end": 74,
    "title": "XVII. yüzyıl Osmanlı",
    "topics": [
      "tarih/yenilik",
      "tarih/zitvatorok",
      "tarih/karlofca"
    ],
    "patterns": [
      "treaty",
      "causality",
      "chronology"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 75,
    "end": 82,
    "title": "XVIII. yüzyıl Osmanlı",
    "topics": [
      "tarih/yenilik",
      "tarih/prut",
      "tarih/pasarofca",
      "tarih/kucuk-kaynarca"
    ],
    "patterns": [
      "treaty",
      "comparison",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 83,
    "end": 102,
    "title": "En uzun yüzyıl",
    "topics": [
      "tarih/tanzimat",
      "tarih/antlasma",
      "tarih/mesrutiyet",
      "tarih/fikirler"
    ],
    "patterns": [
      "treaty",
      "institution",
      "chronology"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 103,
    "end": 112,
    "title": "XX. yüzyıl başlarında Osmanlı",
    "topics": [
      "tarih/son",
      "tarih/mesrutiyet"
    ],
    "patterns": [
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 113,
    "end": 121,
    "title": "I. Dünya Savaşı",
    "topics": [
      "tarih/son"
    ],
    "patterns": [
      "causality",
      "chronology"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 122,
    "end": 132,
    "title": "Mondros, işgaller ve cemiyetler",
    "topics": [
      "tarih/son",
      "tarih/cemiyet",
      "tarih/hazirlik"
    ],
    "patterns": [
      "treaty",
      "causality",
      "institution"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 133,
    "end": 150,
    "title": "Millî Mücadele hazırlık",
    "topics": [
      "tarih/hazirlik",
      "tarih/cemiyet",
      "tarih/misak"
    ],
    "patterns": [
      "evidence",
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 151,
    "end": 155,
    "title": "Millî Mücadele'de basın-yayın",
    "topics": [
      "tarih/hazirlik",
      "tarih/cemiyet"
    ],
    "patterns": [
      "entity",
      "institution"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 156,
    "end": 164,
    "title": "TBMM dönemi",
    "topics": [
      "tarih/misak",
      "tarih/hazirlik"
    ],
    "patterns": [
      "institution",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 165,
    "end": 179,
    "title": "Kurtuluş Savaşı",
    "topics": [
      "tarih/cephe",
      "tarih/gumru",
      "tarih/moskova",
      "tarih/kars",
      "tarih/mudanya",
      "tarih/lozan"
    ],
    "patterns": [
      "treaty",
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 180,
    "end": 185,
    "title": "Cumhuriyet dönemi iç politika",
    "topics": [
      "tarih/siyaset",
      "tarih/ekonomi"
    ],
    "patterns": [
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 186,
    "end": 194,
    "title": "Atatürk dönemi inkılapları",
    "topics": [
      "tarih/inkilap",
      "tarih/kadin",
      "tarih/ekonomi"
    ],
    "patterns": [
      "institution",
      "causality",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 195,
    "end": 202,
    "title": "Atatürk ilkeleri",
    "topics": [
      "tarih/ilkeler"
    ],
    "patterns": [
      "comparison",
      "evidence"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 203,
    "end": 206,
    "title": "Mustafa Kemal ve Cumhuriyet şahsiyetleri",
    "topics": [
      "tarih/hazirlik",
      "tarih/siyaset",
      "tarih/inkilap"
    ],
    "patterns": [
      "entity",
      "chronology"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 207,
    "end": 211,
    "title": "Türk dış politikası",
    "topics": [
      "tarih/dis"
    ],
    "patterns": [
      "treaty",
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 212,
    "end": 216,
    "title": "XX. yüzyıl başında dünya",
    "topics": [
      "tarih/dunya"
    ],
    "patterns": [
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 217,
    "end": 222,
    "title": "II. Dünya Savaşı",
    "topics": [
      "tarih/dunya"
    ],
    "patterns": [
      "chronology",
      "causality"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 223,
    "end": 229,
    "title": "Soğuk Savaş",
    "topics": [
      "tarih/soguk",
      "tarih/turkiye-1945"
    ],
    "patterns": [
      "institution",
      "chronology"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 230,
    "end": 234,
    "title": "Yumuşama dönemi",
    "topics": [
      "tarih/soguk"
    ],
    "patterns": [
      "chronology",
      "comparison"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 235,
    "end": 239,
    "title": "Küreselleşen dünya",
    "topics": [
      "tarih/soguk",
      "tarih/dunya"
    ],
    "patterns": [
      "chronology",
      "institution"
    ],
    "status": "toc"
  },
  {
    "source": "yi-history-2026",
    "start": 240,
    "end": null,
    "title": "Çağdaş tarih tekrar testi",
    "topics": [
      "tarih/dunya",
      "tarih/soguk",
      "tarih/turkiye-1945"
    ],
    "patterns": [
      "comparison",
      "chronology"
    ],
    "status": "toc"
  }
]
export const questionReferences = [
  {
    "id": "yi-math-2026-p1-q1",
    "source": "yi-math-2026",
    "page": 1,
    "pdfPage": 7,
    "number": 1,
    "test": "Değer verme",
    "topics": [
      "matematik/deger-optimizasyonu",
      "matematik/basamak"
    ],
    "patterns": [
      "constraint",
      "count"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p1-q2",
    "source": "yi-math-2026",
    "page": 1,
    "pdfPage": 7,
    "number": 2,
    "test": "Değer verme",
    "topics": [
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "constraint",
      "optimization"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p1-q3",
    "source": "yi-math-2026",
    "page": 1,
    "pdfPage": 7,
    "number": 3,
    "test": "Değer verme",
    "topics": [
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "optimization"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p4-q1",
    "source": "yi-math-2026",
    "page": 4,
    "pdfPage": 10,
    "number": 1,
    "test": "En büyük / en küçük sayılar",
    "topics": [
      "matematik/basamak",
      "matematik/deger-optimizasyonu"
    ],
    "patterns": [
      "optimization",
      "constraint"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p6-q1",
    "source": "yi-math-2026",
    "page": 6,
    "pdfPage": 12,
    "number": 1,
    "test": "Tek-çift · test 1",
    "topics": [
      "matematik/tek-cift"
    ],
    "patterns": [
      "invariant"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p8-q12",
    "source": "yi-math-2026",
    "page": 8,
    "pdfPage": 14,
    "number": 12,
    "test": "Tek-çift · test 1",
    "topics": [
      "matematik/tek-cift"
    ],
    "patterns": [
      "invariant",
      "constraint"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p12-q1",
    "source": "yi-math-2026",
    "page": 12,
    "pdfPage": 18,
    "number": 1,
    "test": "Sayı basamakları · test 1",
    "topics": [
      "matematik/basamak"
    ],
    "patterns": [
      "representation"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p14-q1",
    "source": "yi-math-2026",
    "page": 14,
    "pdfPage": 20,
    "number": 1,
    "test": "Sayı basamakları · test 2",
    "topics": [
      "matematik/basamak",
      "matematik/denklem"
    ],
    "patterns": [
      "representation",
      "equivalence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p18-q7",
    "source": "yi-math-2026",
    "page": 18,
    "pdfPage": 24,
    "number": 7,
    "test": "Asal sayılar",
    "topics": [
      "matematik/asal-bolen",
      "matematik/ebob"
    ],
    "patterns": [
      "constraint",
      "count"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p21-q10",
    "source": "yi-math-2026",
    "page": 21,
    "pdfPage": 27,
    "number": 10,
    "test": "Asal çarpanlara ayırma",
    "topics": [
      "matematik/asal-bolen"
    ],
    "patterns": [
      "count"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p22-q1",
    "source": "yi-math-2026",
    "page": 22,
    "pdfPage": 28,
    "number": 1,
    "test": "Faktöriyel · test 1",
    "topics": [
      "matematik/faktoriyel"
    ],
    "patterns": [
      "equivalence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p23-q14",
    "source": "yi-math-2026",
    "page": 23,
    "pdfPage": 29,
    "number": 14,
    "test": "Faktöriyel · test 1",
    "topics": [
      "matematik/faktoriyel",
      "matematik/asal-bolen"
    ],
    "patterns": [
      "invariant"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p30-q1",
    "source": "yi-math-2026",
    "page": 30,
    "pdfPage": 36,
    "number": 1,
    "test": "Pozitif-negatif sayılar",
    "topics": [
      "matematik/tek-cift",
      "matematik/sayi"
    ],
    "patterns": [
      "constraint",
      "invariant"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p33-q4",
    "source": "yi-math-2026",
    "page": 33,
    "pdfPage": 39,
    "number": 4,
    "test": "Ardışık sayılar · test 1",
    "topics": [
      "matematik/ardisik",
      "matematik/denklem"
    ],
    "patterns": [
      "model"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p39-q1",
    "source": "yi-math-2026",
    "page": 39,
    "pdfPage": 45,
    "number": 1,
    "test": "Ardışık sayıların toplamı",
    "topics": [
      "matematik/ardisik",
      "matematik/bolunme"
    ],
    "patterns": [
      "count",
      "constraint"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p47-q4",
    "source": "yi-math-2026",
    "page": 47,
    "pdfPage": 53,
    "number": 4,
    "test": "Bölme · test 1",
    "topics": [
      "matematik/bolunme",
      "matematik/mod"
    ],
    "patterns": [
      "invariant"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p49-q4",
    "source": "yi-math-2026",
    "page": 49,
    "pdfPage": 55,
    "number": 4,
    "test": "Bölünebilme · test 2",
    "topics": [
      "matematik/bolunme",
      "matematik/basamak"
    ],
    "patterns": [
      "count",
      "constraint"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p54-q7",
    "source": "yi-math-2026",
    "page": 54,
    "pdfPage": 60,
    "number": 7,
    "test": "EBOB–EKOK · test 1",
    "topics": [
      "matematik/ebob"
    ],
    "patterns": [
      "model",
      "optimization"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p65-q1",
    "source": "yi-math-2026",
    "page": 65,
    "pdfPage": 71,
    "number": 1,
    "test": "Rasyonel sayılar · test 1",
    "topics": [
      "matematik/kesir"
    ],
    "patterns": [
      "equivalence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p72-q6",
    "source": "yi-math-2026",
    "page": 72,
    "pdfPage": 78,
    "number": 6,
    "test": "Üslü sayılar · test 1",
    "topics": [
      "matematik/us"
    ],
    "patterns": [
      "comparison",
      "invariant"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p82-q1",
    "source": "yi-math-2026",
    "page": 82,
    "pdfPage": 88,
    "number": 1,
    "test": "Köklü sayılar · test 1",
    "topics": [
      "matematik/us"
    ],
    "patterns": [
      "equivalence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p94-q1",
    "source": "yi-math-2026",
    "page": 94,
    "pdfPage": 100,
    "number": 1,
    "test": "Basit eşitsizlikler · test 1",
    "topics": [
      "matematik/basit-esit",
      "matematik/ardisik"
    ],
    "patterns": [
      "constraint",
      "count"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p245-q1",
    "source": "yi-math-2026",
    "page": 245,
    "pdfPage": 251,
    "number": 1,
    "test": "Permütasyon",
    "topics": [
      "matematik/sayma-yontemleri"
    ],
    "patterns": [
      "count"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p259-q1",
    "source": "yi-math-2026",
    "page": 259,
    "pdfPage": 265,
    "number": 1,
    "test": "Doğruda açılar",
    "topics": [
      "matematik/aci"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p265-q1",
    "source": "yi-math-2026",
    "page": 265,
    "pdfPage": 271,
    "number": 1,
    "test": "Üçgende açıortay-kenarortay",
    "topics": [
      "matematik/ucgen-merkez"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-math-2026-p277-q1",
    "source": "yi-math-2026",
    "page": 277,
    "pdfPage": 283,
    "number": 1,
    "test": "Çemberde açı",
    "topics": [
      "matematik/daire"
    ],
    "patterns": [
      "geometry"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p1-q1",
    "source": "yi-history-2026",
    "page": 1,
    "pdfPage": 4,
    "number": 1,
    "test": "İlk Türk devletleri · test 1",
    "topics": [
      "tarih/asya",
      "tarih/kultur-turk"
    ],
    "patterns": [
      "evidence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p1-q4",
    "source": "yi-history-2026",
    "page": 1,
    "pdfPage": 4,
    "number": 4,
    "test": "İlk Türk devletleri · test 1",
    "topics": [
      "tarih/asya",
      "tarih/kultur-turk"
    ],
    "patterns": [
      "evidence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p2-q8",
    "source": "yi-history-2026",
    "page": 2,
    "pdfPage": 5,
    "number": 8,
    "test": "İlk Türk devletleri · test 1",
    "topics": [
      "tarih/asya",
      "tarih/kultur-turk"
    ],
    "patterns": [
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p3-q18",
    "source": "yi-history-2026",
    "page": 3,
    "pdfPage": 6,
    "number": 18,
    "test": "İlk Türk devletleri · test 1",
    "topics": [
      "tarih/kultur-turk"
    ],
    "patterns": [
      "entity",
      "negative"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p4-q1",
    "source": "yi-history-2026",
    "page": 4,
    "pdfPage": 7,
    "number": 1,
    "test": "İlk Türk devletleri · test 2",
    "topics": [
      "tarih/kultur-turk"
    ],
    "patterns": [
      "evidence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p13-q4",
    "source": "yi-history-2026",
    "page": 13,
    "pdfPage": 16,
    "number": 4,
    "test": "Türk-İslam devletleri · test 1",
    "topics": [
      "tarih/islam"
    ],
    "patterns": [
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p13-q6",
    "source": "yi-history-2026",
    "page": 13,
    "pdfPage": 16,
    "number": 6,
    "test": "Türk-İslam devletleri · test 1",
    "topics": [
      "tarih/selcuklu-kurum"
    ],
    "patterns": [
      "institution",
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p20-q7",
    "source": "yi-history-2026",
    "page": 20,
    "pdfPage": 23,
    "number": 7,
    "test": "Türkiye tarihi · test 1",
    "topics": [
      "tarih/anadolu"
    ],
    "patterns": [
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p25-q5",
    "source": "yi-history-2026",
    "page": 25,
    "pdfPage": 28,
    "number": 5,
    "test": "Türk-İslam kültür · test 1",
    "topics": [
      "tarih/selcuklu-kurum",
      "tarih/kultur-turk"
    ],
    "patterns": [
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p26-q13",
    "source": "yi-history-2026",
    "page": 26,
    "pdfPage": 29,
    "number": 13,
    "test": "Türk-İslam kültür · test 1",
    "topics": [
      "tarih/eserler"
    ],
    "patterns": [
      "entity"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p36-q1",
    "source": "yi-history-2026",
    "page": 36,
    "pdfPage": 39,
    "number": 1,
    "test": "Beylikten devlete · test 1",
    "topics": [
      "tarih/kurulus"
    ],
    "patterns": [
      "evidence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p44-q20",
    "source": "yi-history-2026",
    "page": 44,
    "pdfPage": 47,
    "number": 20,
    "test": "Dünya gücü Osmanlı · test 1",
    "topics": [
      "tarih/antlasma",
      "tarih/zitvatorok"
    ],
    "patterns": [
      "treaty",
      "negative"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p48-q5",
    "source": "yi-history-2026",
    "page": 48,
    "pdfPage": 51,
    "number": 5,
    "test": "Osmanlı kültür · test 1",
    "topics": [
      "tarih/yonetim",
      "tarih/toprak"
    ],
    "patterns": [
      "institution"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p50-q15",
    "source": "yi-history-2026",
    "page": 50,
    "pdfPage": 53,
    "number": 15,
    "test": "Osmanlı kültür · test 1",
    "topics": [
      "tarih/toprak"
    ],
    "patterns": [
      "institution",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p67-q7",
    "source": "yi-history-2026",
    "page": 67,
    "pdfPage": 70,
    "number": 7,
    "test": "XVII. yüzyıl · test 1",
    "topics": [
      "tarih/karlofca",
      "tarih/yenilik"
    ],
    "patterns": [
      "treaty",
      "negative"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p69-q16",
    "source": "yi-history-2026",
    "page": 69,
    "pdfPage": 72,
    "number": 16,
    "test": "XVII. yüzyıl · test 1",
    "topics": [
      "tarih/karlofca"
    ],
    "patterns": [
      "treaty",
      "entity"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p69-q17",
    "source": "yi-history-2026",
    "page": 69,
    "pdfPage": 72,
    "number": 17,
    "test": "XVII. yüzyıl · test 1",
    "topics": [
      "tarih/zitvatorok"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p75-q5",
    "source": "yi-history-2026",
    "page": 75,
    "pdfPage": 78,
    "number": 5,
    "test": "XVIII. yüzyıl · test 1",
    "topics": [
      "tarih/pasarofca",
      "tarih/yenilik"
    ],
    "patterns": [
      "treaty",
      "chronology"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p76-q8",
    "source": "yi-history-2026",
    "page": 76,
    "pdfPage": 79,
    "number": 8,
    "test": "XVIII. yüzyıl · test 1",
    "topics": [
      "tarih/kucuk-kaynarca"
    ],
    "patterns": [
      "treaty",
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p76-q12",
    "source": "yi-history-2026",
    "page": 76,
    "pdfPage": 79,
    "number": 12,
    "test": "XVIII. yüzyıl · test 1",
    "topics": [
      "tarih/kucuk-kaynarca",
      "tarih/antlasma"
    ],
    "patterns": [
      "treaty",
      "entity"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p79-q12",
    "source": "yi-history-2026",
    "page": 79,
    "pdfPage": 82,
    "number": 12,
    "test": "XVIII. yüzyıl · test 2",
    "topics": [
      "tarih/antlasma",
      "tarih/kucuk-kaynarca"
    ],
    "patterns": [
      "treaty",
      "evidence"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p85-q2",
    "source": "yi-history-2026",
    "page": 85,
    "pdfPage": 88,
    "number": 2,
    "test": "En uzun yüzyıl · test 2",
    "topics": [
      "tarih/antlasma",
      "tarih/tanzimat"
    ],
    "patterns": [
      "treaty",
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p166-q9",
    "source": "yi-history-2026",
    "page": 166,
    "pdfPage": 169,
    "number": 9,
    "test": "Kurtuluş Savaşı · test 1",
    "topics": [
      "tarih/moskova"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p170-q8",
    "source": "yi-history-2026",
    "page": 170,
    "pdfPage": 173,
    "number": 8,
    "test": "Kurtuluş Savaşı · test 2",
    "topics": [
      "tarih/gumru",
      "tarih/moskova",
      "tarih/kars"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p170-q11",
    "source": "yi-history-2026",
    "page": 170,
    "pdfPage": 173,
    "number": 11,
    "test": "Kurtuluş Savaşı · test 2",
    "topics": [
      "tarih/cephe",
      "tarih/kars"
    ],
    "patterns": [
      "chronology",
      "causality"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p174-q1",
    "source": "yi-history-2026",
    "page": 174,
    "pdfPage": 177,
    "number": 1,
    "test": "Kurtuluş Savaşı · test 4",
    "topics": [
      "tarih/gumru"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p174-q5",
    "source": "yi-history-2026",
    "page": 174,
    "pdfPage": 177,
    "number": 5,
    "test": "Kurtuluş Savaşı · test 4",
    "topics": [
      "tarih/moskova"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  },
  {
    "id": "yi-history-2026-p175-q10",
    "source": "yi-history-2026",
    "page": 175,
    "pdfPage": 178,
    "number": 10,
    "test": "Kurtuluş Savaşı · test 4",
    "topics": [
      "tarih/kars"
    ],
    "patterns": [
      "treaty",
      "comparison"
    ],
    "status": "sampled"
  }
]
