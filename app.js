const questions = [
  {
    question: "6331 sayili Is Sagligi ve Guvenligi Kanunu'nun temel amaci asagidakilerden hangisidir?",
    options: [
      "Sadece is kazasi olduktan sonra tazminat miktarini belirlemek",
      "Isyerlerinde is sagligi ve guvenligini saglamak ve mevcut sartlari iyilestirmek",
      "Yalnizca buyuk sanayi isletmelerini denetlemek",
      "Calisanlarin ucret ve izin haklarini duzenlemek",
    ],
    answer: 1,
    hint: "Kanunun ruhu olaydan sonra degil, olay olmadan once onlem almaktir.",
    explanation: "6331'in amaci isyerlerinde saglik ve guvenligi saglamak, mevcut sartlari iyilestirmek ve taraflarin gorevlerini duzenlemektir.",
  },
  {
    question: "6331 sayili Kanun genel olarak hangi isyerlerini kapsar?",
    options: [
      "Sadece kamu kurumlarini",
      "Sadece 50'den fazla calisani olan isyerlerini",
      "Kamu ve ozel sektore ait islerin/isyerlerinin buyuk cogunlugunu",
      "Sadece cok tehlikeli siniftaki isyerlerini",
    ],
    answer: 2,
    hint: "Kanun kamu-ozel ayrimi yapmadan genis bir kapsama sahiptir.",
    explanation: "Kanun kamu ve ozel sektore ait islerin buyuk cogunlugunda uygulanir; kapsamdaki istisnalar sinirlidir.",
  },
  {
    question: "Asagidakilerden hangisi 6331'e gore isverenin devredilemeyen temel sorumluluklarindan biridir?",
    options: [
      "Risk degerlendirmesi yapmak veya yaptirmak",
      "Calisanin evindeki tehlikeleri raporlamak",
      "Calisanin tum ozel saglik giderlerini karsilamak",
      "Sadece is kazasi olduktan sonra egitim vermek",
    ],
    answer: 0,
    hint: "Risk degerlendirmesi isverenin merkezdeki yukumluluklerinden biridir.",
    explanation: "Isveren risk degerlendirmesi yapmak/yaptirmak, onlem almak, egitim ve bilgilendirme saglamakla yukumludur.",
  },
  {
    question: "Isveren, is sagligi ve guvenligi hizmetlerini disaridan almasi durumunda sorumlulugu ne olur?",
    options: [
      "Tamamen ortadan kalkar",
      "Sadece calisanlara gecer",
      "Devam eder",
      "Sadece is guvenligi uzmanina gecer",
    ],
    answer: 2,
    hint: "Hizmet alinabilir ama asil sorumluluk isverende kalir.",
    explanation: "Dis hizmet almak isverenin ISG sorumluluklarini ortadan kaldirmaz.",
  },
  {
    question: "Tehlike kavrami icin en dogru ifade hangisidir?",
    options: [
      "Zarar verme potansiyeli bulunan kaynak, durum veya davranis",
      "Zararin gerceklesme olasiligi ile siddetinin bilesimi",
      "Yalnizca olmus kazalarin toplam sayisi",
      "Sadece kimyasal maddelerin zararli etkisi",
    ],
    answer: 0,
    hint: "Tehlike henuz sonucun kendisi degil, zarar verebilecek potansiyeldir.",
    explanation: "Tehlike; yaralanma, hastalik veya zarara yol acabilecek kaynak, durum ya da davranistir.",
  },
  {
    question: "Risk kavrami icin en dogru ifade hangisidir?",
    options: [
      "Sadece yaralanmanin siddeti",
      "Tehlikeden kaynaklanacak zarar ihtimali ve sonucun siddeti",
      "Sadece makinelerin sayisi",
      "Isyerinin NACE kodu",
    ],
    answer: 1,
    hint: "Riskte genellikle olasilik ve siddet birlikte dusunulur.",
    explanation: "Risk; tehlikenin zarara donusme olasiligi ile bu zararin siddetinin birlikte degerlendirilmesidir.",
  },
  {
    question: "Tehlike ile risk arasindaki farki en iyi anlatan ornek hangisidir?",
    options: [
      "Kaygan zemin tehlikedir; dusup yaralanma olasiligi risktir",
      "Kaygan zemin risktir; paspas tehlikedir",
      "Baret tehlikedir; iskele risk degildir",
      "Tehlike ve risk her durumda ayni anlama gelir",
    ],
    answer: 0,
    hint: "Tehlike kaynak, risk ise o kaynaktan zarar gorme ihtimalidir.",
    explanation: "Kaygan zemin zarar verebilecek durumdur; bu zeminde dusme ve yaralanma ihtimali risk olarak degerlendirilir.",
  },
  {
    question: "Risk degerlendirmesinin temel amaci asagidakilerden hangisidir?",
    options: [
      "Sadece ceza tutarini hesaplamak",
      "Tehlikeleri belirleyip riskleri analiz etmek ve kontrol tedbirlerini kararlastirmak",
      "Calisanlari daha hizli calistirmak",
      "Yalnizca is kazasi tutanagi hazirlamak",
    ],
    answer: 1,
    hint: "Risk degerlendirmesi tani koyar ve tedbir secimini destekler.",
    explanation: "Risk degerlendirmesi tehlikeleri belirleme, riskleri analiz edip derecelendirme ve kontrol onlemlerine karar verme calismasidir.",
  },
  {
    question: "Risk degerlendirmesinde genel sira asagidakilerden hangisine daha yakindir?",
    options: [
      "Onlem al, tehlike ara, kaza bekle, raporla",
      "Tehlikeleri belirle, riskleri analiz et, tedbirleri kararlastir, uygula ve izle",
      "Kaza olunca tehlikeyi belirle, sonra egitim ver",
      "Sadece evrak hazirla ve dosyada sakla",
    ],
    answer: 1,
    hint: "Once neyin zarar verebilecegi bulunur, sonra risk ve tedbir gelir.",
    explanation: "Risk degerlendirmesi sistematik bir surectir: tehlike belirleme, risk analizi, tedbir, uygulama ve izleme.",
  },
  {
    question: "Risk kontrol hiyerarsisinde en etkili ve ilk tercih edilmesi gereken yaklasim hangisidir?",
    options: [
      "Kisisel koruyucu donanim kullandirmak",
      "Tehlikeyi kaynaginda yok etmek",
      "Uyari levhasi asmak",
      "Calisana yazili talimat imzalatmak",
    ],
    answer: 1,
    hint: "Kaynak ortadan kalkarsa risk de kokten azalir.",
    explanation: "Eliminasyon, yani tehlikeyi kaynaginda yok etmek, kontrol hiyerarsisinde en ust basamaktir.",
  },
  {
    question: "Risk kontrol hiyerarsisinde son care olarak degerlendirilen yontem hangisidir?",
    options: [
      "Eliminasyon",
      "Ikame",
      "Muhendislik kontrolleri",
      "Kisisel koruyucu donanim kullanimi",
    ],
    answer: 3,
    hint: "KKD kisiyi korur ama tehlikeyi ortadan kaldirmaz.",
    explanation: "KKD, tehlike tamamen kaldirilamadiginda veya diger tedbirlere destek olarak kullanilan son basamaktir.",
  },
  {
    question: "Ikame kavrami asagidakilerden hangisini ifade eder?",
    options: [
      "Tehlikeli olani daha az tehlikeli olanla degistirmek",
      "Calisana para cezasi vermek",
      "Kaza olduktan sonra raporu arsivlemek",
      "Sadece levha kullanmak",
    ],
    answer: 0,
    hint: "Ikame, yerine daha guvenlisini koyma fikridir.",
    explanation: "Ikame; tehlikeli madde, ekipman veya yontemi daha az tehlikeli bir alternatifle degistirmektir.",
  },
  {
    question: "Toplu koruma onlemleri ile ilgili dogru ifade hangisidir?",
    options: [
      "KKD'den sonra dusunulmelidir",
      "Birden fazla calisani ayni anda koruyabildigi icin onceliklidir",
      "Sadece ofislerde uygulanir",
      "Yasal olarak hicbir onemi yoktur",
    ],
    answer: 1,
    hint: "Korkuluk, muhafaza ve havalandirma gibi cozumler kisiden once ortami guvenli hale getirir.",
    explanation: "Toplu koruma onlemleri genel olarak KKD'den once tercih edilir; cunku calisma ortamindaki riski azaltir.",
  },
  {
    question: "Asagidakilerden hangisi muhendislik kontrolune ornektir?",
    options: [
      "Makine koruyucu muhafazasi takmak",
      "Calisana sozlu uyari yapmak",
      "Sadece kask takmak",
      "Kaza sonrasi tutanak yazmak",
    ],
    answer: 0,
    hint: "Muhendislik kontrolu, teknik duzenleme ile riski azaltir.",
    explanation: "Makine muhafazasi, lokal havalandirma ve otomatik durdurma gibi teknik cozumler muhendislik kontroludur.",
  },
  {
    question: "Asagidakilerden hangisi idari/organizasyonel kontrole ornektir?",
    options: [
      "Vardiya surelerini duzenlemek ve talimat olusturmak",
      "Tehlikeli kimyasali tamamen kaldirmak",
      "Makineye fiziksel muhafaza takmak",
      "Gozluk takmak",
    ],
    answer: 0,
    hint: "Idari kontrol is yapma bicimini, sureci veya organizasyonu degistirir.",
    explanation: "Calisma suresi, talimat, izin proseduru ve egitim gibi uygulamalar idari kontrole girer.",
  },
  {
    question: "Isyerlerinin tehlike siniflari hangi ana basliklarla ifade edilir?",
    options: [
      "Kucuk, orta, buyuk",
      "Az tehlikeli, tehlikeli, cok tehlikeli",
      "Resmi, ozel, karma",
      "Birinci, ikinci, ucuncu bolge",
    ],
    answer: 1,
    hint: "Tehlike sinifi uc seviyeli bir ayrimdir.",
    explanation: "Isyerleri ISG acisindan az tehlikeli, tehlikeli ve cok tehlikeli olarak siniflandirilir.",
  },
  {
    question: "Isyeri tehlike sinifi genel olarak neye gore belirlenir?",
    options: [
      "Isverenin yasina",
      "Calisanlarin mezuniyetine",
      "Yapilan asil isin niteligine ve ilgili tebligdeki siniflandirmaya",
      "Binanin rengine",
    ],
    answer: 2,
    hint: "NACE/faaliyet kodu ve asil faaliyet burada kilit rol oynar.",
    explanation: "Tehlike sinifi, isyerinde yapilan asil is ve Isyeri Tehlike Siniflari Tebligi'ndeki siniflandirma esas alinarak belirlenir.",
  },
  {
    question: "Ayni isyerinde birden fazla faaliyet varsa tehlike sinifi belirlenirken genel yaklasim hangisidir?",
    options: [
      "En az riskli faaliyet secilir",
      "Asil is esas alinir",
      "Calisanin tercih ettigi sinif yazilir",
      "Her ay rastgele degistirilir",
    ],
    answer: 1,
    hint: "Siniflandirma, isyerinin asil faaliyet karakterine baglanir.",
    explanation: "Tehlike sinifi belirlenirken esas olarak isyerinde yurutulen asil is dikkate alinir.",
  },
  {
    question: "Risk degerlendirmesi yenileme periyotlari icin dogru eslestirme hangisidir?",
    options: [
      "Az tehlikeli 2 yil, tehlikeli 4 yil, cok tehlikeli 6 yil",
      "Az tehlikeli 6 yil, tehlikeli 4 yil, cok tehlikeli 2 yil",
      "Tum isyerleri icin 10 yil",
      "Sadece kaza olursa yenilenir",
    ],
    answer: 1,
    hint: "Tehlike arttikca yenileme araligi kisalir.",
    explanation: "Risk degerlendirmesi az tehlikeli isyerlerinde en gec 6, tehlikeli isyerlerinde 4, cok tehlikeli isyerlerinde 2 yilda yenilenir.",
  },
  {
    question: "Asagidakilerden hangisi risk degerlendirmesinin tamamen veya kismen yenilenmesini gerektirebilecek durumlardandir?",
    options: [
      "Isyerinin duvar renginin degismesi",
      "Yeni teknoloji, yeni ekipman veya ciddi kaza gibi riskleri etkileyen degisiklikler",
      "Calisanin kahve markasini degistirmesi",
      "Hafta sonu tatili yapilmasi",
    ],
    answer: 1,
    hint: "Risk tablosunu etkileyen buyuk degisikliklerde degerlendirme guncellenir.",
    explanation: "Yeni ekipman, yeni teknoloji, is kazasi, meslek hastaligi veya mevzuat/sinir deger degisikligi risk degerlendirmesini yenilemeyi gerektirebilir.",
  },
  {
    question: "Risk degerlendirmesi ekibinde asagidakilerden hangisinin bulunmasi beklenir?",
    options: [
      "Isveren veya isveren vekili",
      "Yalnizca muhasebe yetkilisi",
      "Komsi isyerinin sahibi",
      "Sadece musteriler",
    ],
    answer: 0,
    hint: "Risk degerlendirmesi isyeri icinden bilgi ve yetki gerektirir.",
    explanation: "Risk degerlendirmesi ekibinde isveren/isveren vekili, ISG profesyonelleri, calisan temsilcileri ve destek elemanlari gibi kisiler yer alabilir.",
  },
  {
    question: "Calisan temsilcisinin temel rolu asagidakilerden hangisine daha yakindir?",
    options: [
      "Calisanlarin ISG konularindaki gorus ve katilimini temsil etmek",
      "Isveren adina maas odemek",
      "Tum riskleri tek basina ortadan kaldirmak",
      "Kaza raporlarini gizlemek",
    ],
    answer: 0,
    hint: "Temsilci, calisan katiliminin resmi kanallarindan biridir.",
    explanation: "Calisan temsilcisi, calisanlarin ISG sureclerine katilimini ve goruslerinin iletilmesini destekler.",
  },
  {
    question: "Calisanlarin ISG acisindan temel yukumlulugu hangisidir?",
    options: [
      "Talimatlara uymak ve kendisinin/arkadaslarinin guvenligini tehlikeye atmamak",
      "KKD kullanmayi tamamen kendi istegine birakmak",
      "Tehlikeli durumlari saklamak",
      "Egitimlere katilmamak",
    ],
    answer: 0,
    hint: "ISG sadece isverenin degil, calisanin da davranis sorumlulugunu icerir.",
    explanation: "Calisanlar aldiklari egitim ve talimatlara uygun davranmali, guvenlik donanimlarini dogru kullanmali ve tehlikeleri bildirmelidir.",
  },
  {
    question: "Calisan, ciddi ve yakin tehlike ile karsi karsiya kaldiginda hangi hak gundeme gelir?",
    options: [
      "Calismaktan kacinma hakki",
      "Isyerini satma hakki",
      "Isverene para cezasi kesme hakki",
      "Risk degerlendirmesini iptal etme hakki",
    ],
    answer: 0,
    hint: "Tehlike acil ve ciddi ise calisan korunma talep edebilir.",
    explanation: "Ciddi ve yakin tehlike durumunda calisan, gerekli usule uygun olarak calismaktan kacinma hakkini kullanabilir.",
  },
  {
    question: "ISG egitimi icin dogru ifade hangisidir?",
    options: [
      "Sadece kaza geciren calisana verilir",
      "Ise baslamadan once ve gerektiginde yenilenerek verilmelidir",
      "Yalnizca isveren isterse verilir",
      "Egitim yerine sadece imza yeterlidir",
    ],
    answer: 1,
    hint: "Egitim onleyici faaliyetin parcasidir.",
    explanation: "Calisanlara ise baslamadan once, is/ekipman degisikliginde ve gerektiginde ISG egitimi verilmelidir.",
  },
  {
    question: "Kisisel Koruyucu Donanim (KKD) icin dogru ifade hangisidir?",
    options: [
      "Tehlikeyi kaynaginda yok eder",
      "Diger tedbirlerin yerine her zaman tek basina yeterlidir",
      "Kisiyi kalan riske karsi korumaya yardim eder",
      "Sadece gorsel bir aksesuardir",
    ],
    answer: 2,
    hint: "KKD kalan riske karsi bir bariyer gibidir.",
    explanation: "KKD, risk tamamen ortadan kaldirilamadiginda calisani kalan riske karsi korumaya yardim eder; tek basina ilk tercih degildir.",
  },
  {
    question: "KKD seciminde asagidakilerden hangisi onemlidir?",
    options: [
      "Riskin turune uygunluk ve calisana uygun beden/uyum",
      "Sadece en ucuz urun olmasi",
      "Renginin isyeri logosuyla ayni olmasi",
      "Calisanin hic egitim almadan kullanmasi",
    ],
    answer: 0,
    hint: "Yanlis KKD, kullaniliyor gorunse bile gercek koruma saglamayabilir.",
    explanation: "KKD riskin niteligine uygun, standartlara uyumlu, calisana uygun ve dogru kullanimi ogretilmis olmalidir.",
  },
  {
    question: "Ramak kala olay icin en uygun tanim hangisidir?",
    options: [
      "Zarar olusmadan atlatilan, kaza potansiyeli tasiyan olay",
      "Mutlaka olumle sonuclanan olay",
      "Sadece maddi hasarli olay",
      "Mevzuatta hic onemi olmayan olay",
    ],
    answer: 0,
    hint: "Ramak kala, 'az kalsin kaza oluyordu' dedirten olaydir.",
    explanation: "Ramak kala olaylar zarar dogurmadan atlatilir ama ayni tehlikenin ileride kazaya yol acabilecegini gosterir.",
  },
  {
    question: "Is kazasi kavrami acisindan en dogru yaklasim hangisidir?",
    options: [
      "Yalnizca isyeri disinda olan olaydir",
      "Isle ilgili yurutum sirasinda meydana gelen ve calisani bedenen/ruhen etkileyen olay olabilir",
      "Sadece kasten yapilan hareketlerdir",
      "Sadece maddi zarar varsa is kazasidir",
    ],
    answer: 1,
    hint: "Is kazasinda olay ile is arasindaki bag onemlidir.",
    explanation: "Is kazasi; isin yurutumuyle baglantili olarak meydana gelen ve calisani etkileyen olaylari ifade eder.",
  },
  {
    question: "Meslek hastaligi icin en uygun ifade hangisidir?",
    options: [
      "Bir anda olan dusme olayi",
      "Isin niteliginden veya calisma sartlarindan kaynaklanan hastalik",
      "Sadece grip ve nezle",
      "Is disi hobilerden kaynaklanan rahatsizlik",
    ],
    answer: 1,
    hint: "Meslek hastaligi genellikle maruziyet ve zaman iliskisiyle dusunulur.",
    explanation: "Meslek hastaligi, calisanin yaptigi is veya calisma kosullari nedeniyle ortaya cikan hastaliktir.",
  },
  {
    question: "Tehlikelerin belirlenmesinde asagidakilerden hangisi kaynak olarak kullanilabilir?",
    options: [
      "Kaza kayitlari, ramak kala bildirimleri, saha gozlemleri ve calisan gorusleri",
      "Sadece sosyal medya yorumlari",
      "Yalnizca binanin dis gorunusu",
      "Calisanlarin burclari",
    ],
    answer: 0,
    hint: "Iyi risk degerlendirmesi hem kayitlara hem sahaya bakar.",
    explanation: "Tehlike belirleme surecinde kaza/ramak kala kayitlari, calisan gorusleri, saha gozlemleri, kimyasal formlari ve ekipman bilgileri kullanilabilir.",
  },
  {
    question: "Risk skorlamasinda sik kullanilan iki temel unsur hangisidir?",
    options: [
      "Olasilik ve siddet",
      "Yas ve kilo",
      "Masa sayisi ve sandalye rengi",
      "Hafta ici ve hafta sonu",
    ],
    answer: 0,
    hint: "Bir olay ne kadar olasi ve olursa ne kadar agir?",
    explanation: "Cok kullanilan yontemlerde risk skoru olasilik ve siddet gibi unsurlarin degerlendirilmesiyle bulunur.",
  },
  {
    question: "5x5 matris yonteminde 5 olasilik ve 5 siddet icin risk skoru nasil hesaplanir?",
    options: [
      "Olasilik + siddet",
      "Olasilik x siddet",
      "Siddet - olasilik",
      "Sadece olasilik",
    ],
    answer: 1,
    hint: "Matrislerde genelde iki eksen carpilir.",
    explanation: "5x5 matris yaklasiminda risk skoru genellikle olasilik ile siddetin carpimi olarak hesaplanir.",
  },
  {
    question: "Yuksek risk icin dogru yaklasim hangisidir?",
    options: [
      "Gormezden gelmek",
      "Oncelik verip kontrol tedbirlerini planlamak ve uygulamak",
      "Sadece dosyaya yazip kapatmak",
      "Calisanlar arasinda saklamak",
    ],
    answer: 1,
    hint: "Risk buyudukce aksiyon onceligi artar.",
    explanation: "Yuksek riskler once ele alinmali, kontrol tedbirleri planlanmali, sorumlu ve sure belirlenerek uygulanmalidir.",
  },
  {
    question: "Artik risk ne demektir?",
    options: [
      "Tum onlemlerden sonra geriye kalan risk",
      "Hicbir zaman hesaplanmayan risk",
      "Sadece masa basi risk",
      "Yasal olarak yok sayilan risk",
    ],
    answer: 0,
    hint: "Tedbirlerden sonra bile sifir olmayan risk kalabilir.",
    explanation: "Artik risk, kontrol onlemleri uygulandiktan sonra kalan risktir; kabul edilebilir seviyede olup olmadigi izlenmelidir.",
  },
  {
    question: "Kabul edilebilir risk icin en dogru ifade hangisidir?",
    options: [
      "Hic onlem gerektirmeyen, tamamen sifir risk",
      "Yasal gerekler ve isyeri politikasi acisindan tolere edilebilir seviyeye indirilmis risk",
      "Mutlaka en yuksek risk",
      "Sadece yoneticilerin bildigi risk",
    ],
    answer: 1,
    hint: "Kabul edilebilir risk, 'hic risk yok' anlamina gelmez.",
    explanation: "Kabul edilebilir risk, mevcut kosullarda yasal ve kurumsal kriterlere gore tolere edilebilir seviyeye indirilmis risktir.",
  },
  {
    question: "Guvenlik kulturu icin en dogru ifade hangisidir?",
    options: [
      "Sadece duvara afis asmak",
      "Isyerinde guvenli davranisin herkes tarafindan benimsenmesi ve desteklenmesi",
      "Sadece cezalandirma sistemi",
      "Yalnizca is guvenligi uzmaninin sorumlulugu",
    ],
    answer: 1,
    hint: "Kultur, sadece evrak degil ortak davranis bicimidir.",
    explanation: "Guvenlik kulturu, isvereninden calisanina herkesin guvenli calismayi deger olarak benimsemesidir.",
  },
  {
    question: "Uyari levhalari risk kontrolunde nasil degerlendirilmelidir?",
    options: [
      "Tek basina her riski yok eder",
      "Bilgilendirici/idari destek onlemidir, kaynaktaki tedbirlerin yerine gecmez",
      "Yasal olarak yasaktir",
      "Sadece dekorasyon amaclidir",
    ],
    answer: 1,
    hint: "Levha gormeyi saglar ama tehlikeyi fiziksel olarak kaldirmaz.",
    explanation: "Uyari levhalari faydalidir fakat eliminasyon, ikame veya muhendislik kontrollerinin yerini tutmaz.",
  },
  {
    question: "Kimyasal maddeyle calismada ilk bakilmasi gereken belgelerden biri hangisidir?",
    options: [
      "Guvenlik Bilgi Formu (SDS/GBF)",
      "Personel izin formu",
      "Servis listesi",
      "Yemekhane menusu",
    ],
    answer: 0,
    hint: "Kimyasalin tehlikesi, depolama ve ilk yardim bilgileri bu belgede bulunur.",
    explanation: "Guvenlik Bilgi Formu kimyasalin tehlikeleri, korunma yollari, depolama ve acil durum bilgilerini icerir.",
  },
  {
    question: "Ergonomik risklere asagidakilerden hangisi ornektir?",
    options: [
      "Uygunsuz durus, tekrarlayan hareket ve elle tasima",
      "Sadece elektrik carpmasi",
      "Sadece yangin",
      "Sadece gurultu patlamasi",
    ],
    answer: 0,
    hint: "Ergonomi, isin insan bedenine uygunluguyla ilgilidir.",
    explanation: "Uygunsuz durus, tekrarlayan hareket, uzun sure ayni pozisyon ve agir yuk tasima ergonomik risklere ornektir.",
  },
  {
    question: "Fiziksel risk etmenlerine asagidakilerden hangisi ornektir?",
    options: [
      "Gurultu, titresim, sicaklik ve aydinlatma",
      "Calisma talimati",
      "Maas bordrosu",
      "Personel kimlik karti",
    ],
    answer: 0,
    hint: "Ortam kosullarini dusun: ses, isi, isik, titresim.",
    explanation: "Gurultu, titresim, termal konfor, basinc ve aydinlatma fiziksel risk etmenlerindendir.",
  },
  {
    question: "Biyolojik risk etmenlerine asagidakilerden hangisi ornektir?",
    options: [
      "Bakteri, virus, mantar gibi mikroorganizmalar",
      "Kirik merdiven basamagi",
      "Acikta donen kayis-kasnak",
      "Eksik topraklama",
    ],
    answer: 0,
    hint: "Biyolojik risklerde canli mikroorganizmalar ve enfeksiyon riski vardir.",
    explanation: "Bakteri, virus, parazit ve mantarlar biyolojik risk etmenleri arasindadir.",
  },
  {
    question: "Psikososyal risk etmenlerine asagidakilerden hangisi ornektir?",
    options: [
      "Asiri is yuku, mobbing ve vardiya duzeninden kaynaklanan stres",
      "Sadece koruyucu gozluk",
      "Yalnizca yangin tupu",
      "Makine muhafazasi",
    ],
    answer: 0,
    hint: "Isin zihinsel ve sosyal baski tarafini dusun.",
    explanation: "Asiri is yuku, belirsiz rol, siddet, taciz, mobbing ve vardiyali calisma psikososyal risklere ornek olabilir.",
  },
  {
    question: "Elektrik carpmasi riskini azaltmak icin asagidakilerden hangisi uygundur?",
    options: [
      "Topraklama, kacak akim rolesi ve yetkisiz mudahalenin onlenmesi",
      "Islak elle panoya dokunmak",
      "Kablo izolasyonlarini sokmek",
      "Sigortayi surekli daha buyuk amperle degistirmek",
    ],
    answer: 0,
    hint: "Elektrikte teknik koruma ve yetkili personel esastir.",
    explanation: "Topraklama, kacak akim rolesi, izolasyon, periyodik kontrol ve yetkili personel elektrik risklerini azaltir.",
  },
  {
    question: "Yangin riskinde onleme yaklasimi icin dogru ifade hangisidir?",
    options: [
      "Yanici madde, oksijen ve tutusturma kaynaginin kontrolu onemlidir",
      "Yangin tupu varsa baska hicbir onlem gerekmez",
      "Acil cikislar kilitli tutulmalidir",
      "Tatbikat yapmak gereksizdir",
    ],
    answer: 0,
    hint: "Yangin ucgenini hatirla.",
    explanation: "Yangin onlemede yanici madde, oksijen ve isi/tutusturma kaynagi kontrol edilir; acil durum hazirligi da gerekir.",
  },
  {
    question: "Acil durum planlariyla ilgili dogru ifade hangisidir?",
    options: [
      "Sadece kaza olduktan sonra hazirlanir",
      "Isyerinin risklerine gore hazirlanir, ekipler ve tahliye duzeni belirlenir",
      "Calisanlara duyurulmasina gerek yoktur",
      "Sadece muhasebe birimini ilgilendirir",
    ],
    answer: 1,
    hint: "Plan, acil durumda kimin ne yapacagini onceden belirler.",
    explanation: "Acil durum planlari onleme, koruma, tahliye, yanginla mucadele ve ilk yardim gibi konulari kapsayacak sekilde hazirlanir.",
  },
  {
    question: "ISG Kurulu kurulmasi gereken isyerleri icin genel kosul hangisidir?",
    options: [
      "50 ve daha fazla calisani olan ve 6 aydan uzun sureli surekli islerin yapildigi isyerleri",
      "Sadece 3 calisanli ofisler",
      "Yalnizca hafta sonu calisan isyerleri",
      "Tum evlerde",
    ],
    answer: 0,
    hint: "Kurul konusu genelde 50 calisan ve 6 ay kosuluyla sorulur.",
    explanation: "ISG Kurulu, mevzuattaki kosullari saglayan isyerlerinde is sagligi ve guvenligi calismalarini koordine eder.",
  },
  {
    question: "Asagidakilerden hangisi onleyici ISG anlayisina en uygundur?",
    options: [
      "Kaza olduktan sonra suclu aramak",
      "Tehlikeleri onceden belirleyip kazayi olmadan engellemeye calismak",
      "Sadece evrak tamamlamak",
      "Riskleri calisanlardan saklamak",
    ],
    answer: 1,
    hint: "Modern ISG'nin merkezinde proaktif yaklasim vardir.",
    explanation: "Onleyici yaklasim, kaza veya hastalik olusmadan once tehlikeleri belirleyip kontrol etmeyi hedefler.",
  },
  {
    question: "Bir makinede koruyucu muhafazanin calismayi yavaslattigi gerekcesiyle sokulmesi hangi sonucu dogurur?",
    options: [
      "Risk azalir",
      "Mekanik tehlikeye maruziyet artar",
      "Tehlike sinifi otomatik azalir",
      "Risk degerlendirmesine gerek kalmaz",
    ],
    answer: 1,
    hint: "Koruyucu sokulurse donen/kesen/parcalayan kisimlara temas ihtimali artar.",
    explanation: "Makine muhafazasinin kaldirilmasi, ezilme, kesilme veya kapilma gibi mekanik riskleri artirir.",
  },
  {
    question: "Kapali alan calismalarinda asagidakilerden hangisi kritik risklerden biridir?",
    options: [
      "Oksijen yetersizligi veya zehirli gaz birikimi",
      "Duvar renginin solmasi",
      "Bilgisayar ekran parlakligi",
      "Ofis sandalyesi kumasi",
    ],
    answer: 0,
    hint: "Kapali alanda atmosfer kontrolu hayati olabilir.",
    explanation: "Kapali alanlarda oksijen yetersizligi, patlayici/zehirli gaz birikimi ve kurtarma zorlugu ciddi risklerdir.",
  },
];

const letters = ["A", "B", "C", "D"];
const state = {
  current: 0,
  answers: Array(questions.length).fill(null),
  hintOpen: false,
};

const progressStrip = document.querySelector("#progressStrip");
const questionCounter = document.querySelector("#questionCounter");
const wrongScore = document.querySelector("#wrongScore");
const correctScore = document.querySelector("#correctScore");
const questionNumber = document.querySelector("#questionNumber");
const questionText = document.querySelector("#questionText");
const answers = document.querySelector("#answers");
const hintButton = document.querySelector("#hintButton");
const hintText = document.querySelector("#hintText");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const resetBtn = document.querySelector("#resetBtn");
const shareBtn = document.querySelector("#shareBtn");
const examStage = document.querySelector("#examStage");
const resultStage = document.querySelector("#resultStage");
const resultTitle = document.querySelector("#resultTitle");
const resultSummary = document.querySelector("#resultSummary");
const resultMeter = document.querySelector("#resultMeter");
const restartBtn = document.querySelector("#restartBtn");
const reviewBtn = document.querySelector("#reviewBtn");
const reviewList = document.querySelector("#reviewList");

function initProgress() {
  progressStrip.innerHTML = questions
    .map((_, index) => `<span class="progress-segment" data-index="${index}"></span>`)
    .join("");
}

function getScore() {
  return state.answers.reduce(
    (score, answer, index) => {
      if (answer === null) return score;
      if (answer === questions[index].answer) score.correct += 1;
      else score.wrong += 1;
      return score;
    },
    { correct: 0, wrong: 0 },
  );
}

function renderProgress() {
  const score = getScore();
  correctScore.textContent = `✓ ${score.correct}`;
  wrongScore.textContent = `× ${score.wrong}`;
  questionCounter.textContent = `${state.current + 1}/${questions.length}`;

  document.querySelectorAll(".progress-segment").forEach((segment, index) => {
    segment.className = "progress-segment";
    const answer = state.answers[index];
    if (index === state.current) segment.classList.add("current");
    if (answer !== null) {
      segment.classList.add("answered");
      segment.classList.add(answer === questions[index].answer ? "correct" : "wrong");
    }
  });
}

function renderQuestion() {
  const item = questions[state.current];
  const selected = state.answers[state.current];

  questionNumber.textContent = `${state.current + 1}.`;
  questionText.textContent = item.question;
  hintText.textContent = item.hint;
  hintText.hidden = !state.hintOpen;
  hintButton.setAttribute("aria-expanded", String(state.hintOpen));
  hintButton.querySelector("span").textContent = state.hintOpen ? "İpucunu gizle" : "İpucu göster";

  answers.innerHTML = item.options
    .map((option, index) => {
      let className = "answer-button";
      if (selected !== null && index === item.answer) className += " correct";
      if (selected === index && selected !== item.answer) className += " wrong";

      return `
        <button class="${className}" type="button" data-answer="${index}" ${selected !== null ? "disabled" : ""}>
          <span class="answer-letter">${letters[index]}.</span>
          <span class="answer-text">${option}</span>
        </button>
      `;
    })
    .join("");

  prevBtn.disabled = state.current === 0;
  nextBtn.textContent = state.current === questions.length - 1 ? "Bitir" : "Sonraki";
  renderProgress();
}

function selectAnswer(index) {
  if (state.answers[state.current] !== null) return;
  state.answers[state.current] = index;
  renderQuestion();
}

function showResults() {
  const score = getScore();
  const percent = Math.round((score.correct / questions.length) * 100);
  examStage.hidden = true;
  resultStage.hidden = false;
  reviewList.hidden = true;
  reviewBtn.textContent = "Cevapları incele";
  document.querySelector(".exam-footer").hidden = true;
  resultTitle.textContent = `${score.correct}/${questions.length} doğru`;
  resultSummary.textContent =
    percent >= 80
      ? `Harika gidiyorsun. Başarı oranın %${percent}; özellikle yanlış yaptığın maddelerin açıklamalarına bakarsan sınav hissi iyice oturur.`
      : percent >= 60
        ? `Fena değil. Başarı oranın %${percent}; risk-tehlike farkı, kontrol hiyerarşisi ve tehlike sınıfları periyotlarını tekrar etmek iyi olur.`
        : `Başarı oranın %${percent}. Bu deneme tam çalışma modu için güzel: yanlış cevapları inceleyip aynı sınavı bir tur daha çözmek en hızlı toparlatır.`;
  resultMeter.style.width = `${percent}%`;
  renderReview(false);
}

function renderReview(forceOpen = true) {
  reviewList.innerHTML = questions
    .map((item, index) => {
      const userAnswer = state.answers[index];
      const userText = userAnswer === null ? "Boş" : `${letters[userAnswer]}) ${item.options[userAnswer]}`;
      const correctText = `${letters[item.answer]}) ${item.options[item.answer]}`;
      const status = userAnswer === item.answer ? "Doğru" : "Yanlış";

      return `
        <article class="review-item">
          <strong>${index + 1}. ${status}: ${item.question}</strong>
          <span>Senin cevabın: ${userText}</span>
          <span>Doğru cevap: ${correctText}</span>
          <span>Not: ${item.explanation}</span>
        </article>
      `;
    })
    .join("");

  if (forceOpen) {
    reviewList.hidden = !reviewList.hidden;
    reviewBtn.textContent = reviewList.hidden ? "Cevapları incele" : "Cevapları gizle";
  }
}

function restart() {
  state.current = 0;
  state.answers = Array(questions.length).fill(null);
  state.hintOpen = false;
  examStage.hidden = false;
  resultStage.hidden = true;
  reviewList.hidden = true;
  reviewBtn.textContent = "Cevapları incele";
  document.querySelector(".exam-footer").hidden = false;
  renderQuestion();
}

answers.addEventListener("click", (event) => {
  const button = event.target.closest("[data-answer]");
  if (!button) return;
  selectAnswer(Number(button.dataset.answer));
});

hintButton.addEventListener("click", () => {
  state.hintOpen = !state.hintOpen;
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  state.current = Math.max(0, state.current - 1);
  state.hintOpen = false;
  renderQuestion();
});

nextBtn.addEventListener("click", () => {
  if (state.current === questions.length - 1) {
    showResults();
    return;
  }

  state.current += 1;
  state.hintOpen = false;
  renderQuestion();
});

resetBtn.addEventListener("click", restart);
restartBtn.addEventListener("click", restart);
reviewBtn.addEventListener("click", () => renderReview(true));

shareBtn.addEventListener("click", async () => {
  const text = "İSG Deneme Sınavı: 6331, tehlike sınıfları ve risk analizi.";
  if (navigator.share) {
    await navigator.share({ title: document.title, text });
    return;
  }

  await navigator.clipboard.writeText(text);
  shareBtn.title = "Metin kopyalandı";
});

initProgress();
renderQuestion();
