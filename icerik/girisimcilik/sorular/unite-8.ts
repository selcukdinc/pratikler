// 8. ünite: Pazarlama İlkeleri ve Yönetimi
// 1, 4 ve 9. kitap soruları önce çıkmış soru olarak eklenmişti; ilerleme kaybolmasın diye
// eski kimlikleri (u8-c23, u5-c24, u8-c25) korunur.

import { kitap, turet, type Soru } from "./yardimci.ts";

const U = 8;
const K = "u8";

export const unite8: Soru[] = [
  ...kitap(U, K, [
    {
      id: "u8-c23", no: 1, cikmis: 23, kavram: "u8-kavramlar", sabit: true,
      soru: "Bir ürünü kullanan veya tüketen kişi ......, satın alma kararını veren kişi ......, satın alma gücü ile desteklediği isteği ise ...... olarak ifade edilir. Boşluklara sırasıyla hangi kavramlar gelmelidir?",
      secenekler: ["Tüketici - Girişimci - İhtiyaç", "Tüketici - Müşteri - Talep", "Müşteri - Tüketici - Talep", "Tüketici - Girişimci - Tatmin", "Müşteri - Tüketici - İhtiyaç"],
      dogru: 1,
      aciklama: "Kullanan/tüketen **tüketici**, satın alma kararını veren **müşteri**, satın alma gücüyle desteklenen istek **talep**tir.",
    },
    {
      id: "u8-k02", no: 2, kavram: "u8-yonetim",
      soru: "Aşağıdakilerden hangisi pazarlama yönetimi sürecinin aşamalarından biri değildir?",
      secenekler: ["Analiz", "Uygulama", "Planlama", "Kontrol", "Tasarım"],
      dogru: 4,
      aciklama: "Pazarlama yönetimi de her yönetim faaliyeti gibi **analiz, planlama, uygulama ve kontrol** aşamalarından geçer. Tasarım bu sürecin bir aşaması değildir.",
    },
    {
      id: "u8-k03", no: 3, kavram: "u8-yonetim",
      soru: "Aşağıdakilerden hangisi işletmeyi etkileyen dış çevre faktörlerinden biri değildir?",
      secenekler: ["Ürün faktörü", "Ekonomik faktörler", "Teknolojik faktörler", "Sosyal faktörler", "Politik faktörler"],
      dogru: 0,
      aciklama: "Dış çevre PEST analiziyle incelenir: **politik, ekonomik, sosyal ve teknolojik** faktörler. Ürün, işletmenin kendi belirlediği bir pazarlama karması bileşenidir.",
    },
    {
      id: "u5-c24", no: 4, cikmis: 24, kavram: "u8-yonetim",
      soru: "Döviz kurları, faiz, kredi, enflasyon oranları, büyüme verileri gibi makroekonomik göstergeler hangi çevre faktörünün kapsamına girmektedir?",
      secenekler: ["Politik faktörler", "Ürün faktörü", "Ekonomik faktörler", "Teknolojik faktörler", "Sosyal faktörler"],
      dogru: 2,
      aciklama: "Büyüme hızı, faiz, döviz kuru, işsizlik ve enflasyon **ekonomik faktörler**dir; kitapta ekonomik koşulların temel göstergeleri olarak geçer.",
    },
    {
      id: "u8-k05", no: 5, kavram: "u8-yonetim",
      soru: "Sektörde deneyim ve uzmanlığı olan kişilerin fikirlerinden yararlanılarak yapılan tahminleme yöntemi aşağıdakilerden hangisidir?",
      secenekler: ["Yargısal tahmin yöntemi", "Faktör yönetimi yöntemi", "Trend analizi yöntemi", "Tüketici anketi yöntemi", "Pazar testi yöntemi"],
      dogru: 0,
      aciklama: "Uzman görüşüne dayanan yöntem **yargısal tahmin**dir. En eski ve en hızlı yöntemdir; elde veri olmadığında, yani yeni kurulan işletmelerde kullanışlıdır.",
    },
    {
      id: "u8-k06", no: 6, kavram: "u8-hedef",
      soru: "Tüketicilerin sosyal sınıf, yaşam tarzı veya kişilik yapılarına göre gruplandırıldığı pazar bölümlendirmesi aşağıdakilerden hangisidir?",
      secenekler: ["Davranışsal bölümlendirme", "Durumsal bölümlendirme", "Demografik bölümlendirme", "Psikografik bölümlendirme", "Coğrafik bölümlendirme"],
      dogru: 3,
      aciklama: "Sosyal sınıf, yaşam tarzı ve kişilik **psikografik** ölçütlerdir. Yaş, cinsiyet ve gelir gibi özellikler demografik bölümlendirmeye girer.",
    },
    {
      id: "u8-k07", no: 7, kavram: "u8-hedef", zorluk: 2,
      soru: "İşletmenin sadece pazarın bir bölümüne yönelerek orada üstünlüğü ele geçirmeye yönelmesi hangi hedef pazar stratejisini ifade etmektedir?",
      secenekler: ["Farklılaştırılmış pazarlama", "Mikro pazarlama", "Yoğunlaştırılmış pazarlama", "Makro pazarlama", "Farklılaştırılmamış pazarlama"],
      dogru: 2,
      aciklama: "Tek bir pazar bölümüne odaklanmak **yoğunlaştırılmış (niş) pazarlama**dır; kaynakları sınırlı küçük işletmeler çoğunlukla bunu seçer. Farklılaştırılmış pazarlamada birden fazla bölüme ayrı seçenekler sunulur.",
    },
    {
      id: "u8-k08", no: 8, kavram: "u8-hedef",
      soru: "Hedef kitlede yer alan tüketicilerin zihinlerinde rakiplerden farklı ve potansiyel müşteri için anlamlı bir yer edinmeye yönelik faaliyetler aşağıdakilerden hangisini ifade etmektedir?",
      secenekler: ["Pazar bölümleme", "Konumlama", "Hedef pazar seçimi", "Talep tahminleme", "Fırsatların değerlendirilmesi"],
      dogru: 1,
      aciklama: "Tüketicinin zihninde rakiplerden farklı bir yer edinme çabası **konumlama**dır. Örneğin Mercedes denince akla prestijli otomobilin gelmesi bir konumlama sonucudur.",
    },
    {
      id: "u8-c25", no: 9, cikmis: 25, kavram: "u8-karma",
      soru: "Aşağıdakilerden hangisi pazarlama karması bileşenlerinden biri değildir?",
      secenekler: ["Tutundurma", "Fiyat", "Ürün", "Dağıtım", "Ambalaj"],
      dogru: 4,
      aciklama: "Pazarlama karması **ürün, fiyat, dağıtım ve tutundurma**dır (4P). Ambalaj ürünün bir parçasıdır, ayrı bir bileşen değildir.",
    },
    {
      id: "u8-k10", no: 10, kavram: "u8-karma", zorluk: 2,
      soru: "Aşağıdakilerden hangisi satış geliştirmenin avantajlarından biri değildir?",
      secenekler: ["Rakip markaların müşterilerini ikna etme", "Mevsimlik satış dengesizliklerini giderme", "Tekrarlı satış yaparak marka bağlılığı yaratma", "Stokları arttırma", "Müşteri tatminini artırma"],
      dogru: 3,
      aciklama: "Satış geliştirme (promosyon) kısa sürede satışı artırmayı hedefler, yani işletmenin **stoklarını azaltır**. Kitaptaki tek stok artışı dağıtım kanalı üyelerininkidir; bu da satışın artması demektir.",
    },
  ]),

  ...turet(U, K, "u8-kavramlar", [
    {
      id: "u8-t-tuketici", tip: "mcq", zorluk: 1,
      soru: "Pazarlamada bir ürünü kullanan veya tüketen kişi ya da örgütsel birime ne ad verilir?",
      secenekler: ["Tüketici", "Müşteri", "Tedarikçi", "Paydaş"],
      dogru: 0,
      aciklama: "**Tüketici** ürünü kullanan veya tüketendir; bireyleri ve işletme gibi tüzel kişileri kapsar.",
    },
    {
      id: "u8-t-apple", tip: "mcq", zorluk: 2,
      soru: "Kitaptaki örnekte cep telefonu kullanan kişi tüketicidir. Apple marka telefon satın alan kişi ise Apple için nedir?",
      secenekler: ["Müşteri", "Tedarikçi", "Rakip", "Bayi"],
      dogru: 0,
      aciklama: "Satın alma kararını fiilen veren kişi o markanın **müşterisi**dir.",
    },
    {
      id: "u8-t-istek-talep", tip: "fill", zorluk: 2,
      soru: "Tüketicinin satın alma gücüyle desteklediği isteğe ____ denir.",
      bosluklar: [["talep"]],
      aciklama: "Satın alma gücüyle desteklenen istek **talep**tir.",
    },
    {
      id: "u8-t-ihtiyac-tanim", tip: "mcq", zorluk: 2,
      soru: "Kitapta ihtiyaç en özet biçimde nasıl tanımlanır?",
      secenekler: ["Tatmin edilmemiş dürtüler", "Lüks ürünlere duyulan arzu", "Satın alma gücüyle desteklenen istek", "Reklamla yaratılan beklenti"],
      dogru: 0,
      aciklama: "İhtiyaç **tatmin edilmemiş dürtüler**dir. İhtiyaçları zorunlu, istekleri lüks diye ayırmak hatalıdır.",
    },
    {
      id: "u8-t-istek-sinirsiz", tip: "tf", zorluk: 2,
      soru: "Kitaba göre ihtiyaçlar belirli gruplarda toplanabilecek kadar sınırlıyken istekler sınırsız sayıda olabilir.",
      dogru: true,
      aciklama: "Doğru. İstekler, ihtiyaçların kültür, kişilik ve çevreyle aldığı şekildir; bu yüzden sayısızdır.",
    },
    {
      id: "u8-t-maslow-alt", tip: "mcq", zorluk: 1,
      soru: "Maslow'un ihtiyaçlar hiyerarşisinin en altında hangi ihtiyaçlar yer alır?",
      secenekler: ["Fizyolojik ihtiyaçlar", "Kendini gerçekleştirme", "Saygı görme", "Ait olma ve sevilme"],
      dogru: 0,
      aciklama: "En altta yaşamak için gereken **fizyolojik ihtiyaçlar**, sonra güvenlik, ait olma, saygı ve kendini gerçekleştirme gelir.",
    },
  ]),

  ...turet(U, K, "u8-karma", [
    {
      id: "u8-t-4p", tip: "mcq", zorluk: 1,
      soru: "Pazarlama karmasının bileşenleri hangi seçenekte doğru verilmiştir?",
      secenekler: ["Ürün, fiyat, dağıtım, tutundurma", "Ürün, ambalaj, reklam, satış", "Fiyat, kalite, hizmet, marka", "Üretim, finans, insan, bilgi"],
      dogru: 0,
      aciklama: "Pazarlama karması (4P): **ürün, fiyat, dağıtım, tutundurma**.",
    },
    {
      id: "u8-t-deger-uclusu", tip: "mcq", zorluk: 2,
      soru: "Kitaba göre müşteri değer üçlüsü hangi unsurların birleşiminden oluşur?",
      secenekler: ["Kalite, hizmet ve fiyat", "Ürün, fiyat ve dağıtım", "Marka, ambalaj ve reklam", "Müşteri, tüketici ve talep"],
      dogru: 0,
      aciklama: "Müşteri için yaratılan değer **kalite, hizmet ve fiyatın** birleşimidir.",
    },
    {
      id: "u8-t-tatmin", tip: "mcq", zorluk: 2,
      soru: "Ürünün performansı müşterinin beklentisinin altında kalırsa ne olur?",
      secenekler: ["Müşteri tatmin olmaz", "Müşteri her durumda tatmin olur", "Talep kendiliğinden artar", "Müşteri tüketiciye dönüşür"],
      dogru: 0,
      aciklama: "Performans beklentinin altında kalırsa **tatmin olmaz**; karşılarsa tatmin olur.",
    },
    {
      id: "u8-t-pazarlama-kapsam", tip: "tf", zorluk: 1,
      soru: "Kitaba göre pazarlama yalnızca ürünün tanıtımı ve satışından ibarettir.",
      dogru: false,
      aciklama: "Yanlış. Pazarlama ürün geliştirme, fiyatlama, dağıtım ve tutundurmayı da içine alan faaliyetler bütünüdür.",
    },
  ]),
];
