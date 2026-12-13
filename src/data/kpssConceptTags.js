// General conceptual labels; independent of individual publications or question locators.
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
export const topicPatterns = {
  "matematik/aci": [
    "geometry"
  ],
  "matematik/alan": [
    "geometry"
  ],
  "matematik/analitik": [
    "geometry",
    "representation"
  ],
  "matematik/ardisik": [
    "constraint",
    "count",
    "invariant",
    "model",
    "representation"
  ],
  "matematik/asal-bolen": [
    "constraint",
    "count",
    "equivalence",
    "invariant",
    "model"
  ],
  "matematik/basamak": [
    "constraint",
    "count",
    "equivalence",
    "optimization",
    "representation"
  ],
  "matematik/basit-esit": [
    "constraint",
    "count",
    "optimization",
    "representation"
  ],
  "matematik/bolunme": [
    "constraint",
    "count",
    "invariant",
    "model",
    "representation"
  ],
  "matematik/carpan": [
    "equivalence",
    "representation"
  ],
  "matematik/daire": [
    "geometry"
  ],
  "matematik/deger-optimizasyonu": [
    "constraint",
    "count",
    "equivalence",
    "optimization",
    "representation"
  ],
  "matematik/denklem": [
    "constraint",
    "equivalence",
    "model",
    "representation"
  ],
  "matematik/dizi": [
    "invariant",
    "representation"
  ],
  "matematik/ebob": [
    "constraint",
    "count",
    "invariant",
    "model",
    "optimization"
  ],
  "matematik/faiz": [
    "model",
    "rate"
  ],
  "matematik/faktoriyel": [
    "constraint",
    "equivalence",
    "invariant"
  ],
  "matematik/fonksiyon": [
    "model",
    "representation"
  ],
  "matematik/grafik": [
    "rate",
    "representation"
  ],
  "matematik/hareket": [
    "model",
    "rate"
  ],
  "matematik/havuz-ileri": [
    "model",
    "rate"
  ],
  "matematik/is": [
    "model",
    "rate"
  ],
  "matematik/karisim": [
    "model",
    "rate"
  ],
  "matematik/kati-cisim": [
    "geometry",
    "model"
  ],
  "matematik/kesir": [
    "equivalence",
    "model",
    "representation"
  ],
  "matematik/kumeler": [
    "constraint",
    "count",
    "representation"
  ],
  "matematik/mantik": [
    "constraint",
    "count"
  ],
  "matematik/mod": [
    "invariant",
    "representation"
  ],
  "matematik/mutlak-deger": [
    "constraint",
    "equivalence",
    "model",
    "representation"
  ],
  "matematik/olasilik": [
    "constraint",
    "count"
  ],
  "matematik/oran": [
    "model",
    "rate",
    "representation"
  ],
  "matematik/ozel-ucgen": [
    "geometry",
    "invariant"
  ],
  "matematik/sayi": [
    "constraint",
    "equivalence",
    "invariant"
  ],
  "matematik/sayma-yontemleri": [
    "constraint",
    "count"
  ],
  "matematik/sistem": [
    "constraint",
    "equivalence",
    "invariant",
    "model"
  ],
  "matematik/tanimli-islem": [
    "equivalence",
    "model",
    "representation"
  ],
  "matematik/tek-cift": [
    "constraint",
    "invariant"
  ],
  "matematik/ucgen-alan": [
    "geometry",
    "invariant",
    "model"
  ],
  "matematik/ucgen-kenar": [
    "constraint",
    "geometry"
  ],
  "matematik/ucgen-merkez": [
    "geometry",
    "invariant"
  ],
  "matematik/us": [
    "comparison",
    "equivalence",
    "invariant",
    "representation"
  ],
  "matematik/yas": [
    "constraint",
    "invariant",
    "model"
  ],
  "matematik/yuzde": [
    "model",
    "rate"
  ],
  "tarih/anadolu": [
    "causality",
    "chronology",
    "entity"
  ],
  "tarih/antlasma": [
    "causality",
    "chronology",
    "entity",
    "evidence",
    "institution",
    "negative",
    "treaty"
  ],
  "tarih/asya": [
    "comparison",
    "entity",
    "evidence"
  ],
  "tarih/cemiyet": [
    "causality",
    "chronology",
    "entity",
    "evidence",
    "institution",
    "treaty"
  ],
  "tarih/cephe": [
    "causality",
    "chronology",
    "treaty"
  ],
  "tarih/dis": [
    "causality",
    "chronology",
    "treaty"
  ],
  "tarih/dunya": [
    "causality",
    "chronology",
    "comparison",
    "institution"
  ],
  "tarih/ekonomi": [
    "causality",
    "chronology",
    "comparison",
    "institution"
  ],
  "tarih/eserler": [
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/fikirler": [
    "chronology",
    "institution",
    "treaty"
  ],
  "tarih/gumru": [
    "causality",
    "chronology",
    "comparison",
    "treaty"
  ],
  "tarih/hazirlik": [
    "causality",
    "chronology",
    "entity",
    "evidence",
    "institution",
    "treaty"
  ],
  "tarih/ilkeler": [
    "comparison",
    "evidence"
  ],
  "tarih/inkilap": [
    "causality",
    "chronology",
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/islam": [
    "causality",
    "comparison",
    "entity"
  ],
  "tarih/kadin": [
    "causality",
    "comparison",
    "institution"
  ],
  "tarih/karlofca": [
    "causality",
    "chronology",
    "entity",
    "negative",
    "treaty"
  ],
  "tarih/kars": [
    "causality",
    "chronology",
    "comparison",
    "treaty"
  ],
  "tarih/klasik": [
    "causality",
    "chronology",
    "treaty"
  ],
  "tarih/kucuk-kaynarca": [
    "causality",
    "comparison",
    "entity",
    "evidence",
    "treaty"
  ],
  "tarih/kultur-turk": [
    "comparison",
    "entity",
    "evidence",
    "negative"
  ],
  "tarih/kurulus": [
    "causality",
    "chronology",
    "evidence"
  ],
  "tarih/lozan": [
    "causality",
    "chronology",
    "treaty"
  ],
  "tarih/mesrutiyet": [
    "causality",
    "chronology",
    "institution",
    "treaty"
  ],
  "tarih/misak": [
    "causality",
    "chronology",
    "evidence",
    "institution"
  ],
  "tarih/moskova": [
    "causality",
    "chronology",
    "comparison",
    "treaty"
  ],
  "tarih/mudanya": [
    "causality",
    "chronology",
    "treaty"
  ],
  "tarih/ordu": [
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/pasarofca": [
    "causality",
    "chronology",
    "comparison",
    "treaty"
  ],
  "tarih/prut": [
    "causality",
    "comparison",
    "treaty"
  ],
  "tarih/selcuklu-kurum": [
    "causality",
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/siyaset": [
    "causality",
    "chronology",
    "entity"
  ],
  "tarih/soguk": [
    "chronology",
    "comparison",
    "institution"
  ],
  "tarih/son": [
    "causality",
    "chronology",
    "institution",
    "treaty"
  ],
  "tarih/tanzimat": [
    "causality",
    "chronology",
    "institution",
    "treaty"
  ],
  "tarih/toprak": [
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/turkiye-1945": [
    "chronology",
    "comparison",
    "institution"
  ],
  "tarih/yenilik": [
    "causality",
    "chronology",
    "comparison",
    "negative",
    "treaty"
  ],
  "tarih/yonetim": [
    "comparison",
    "entity",
    "institution"
  ],
  "tarih/zitvatorok": [
    "causality",
    "chronology",
    "comparison",
    "negative",
    "treaty"
  ]
}
