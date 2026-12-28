// Programlama Pratik (/programlama): Selçuk Üniversitesi Teknoloji Fakültesi
// Elektrik-Elektronik Mühendisliği Programlama dersi (C). 2024-2026 arasındaki altı
// sınavın (vize, final, bütünleme) soruları ve aynı kalıpta türetilmiş sorular.
// Kod çıktıları gerçek C derleyicisinde çalıştırılarak denetlendi.
import type { PratikMeta } from "../tipler.ts";

export const programlama: PratikMeta = {
  id: "programlama",
  alt: "programlama",
  yol: "programlama",
  ad: "Programlama (C)",
  digerAdlar: ["C dili", "C programlama", "Programming"],
  renk: "#3b5ba9",
  alan: "Yazılım",
  aciklama:
    "C ile programlama dersi: algoritma, değişkenler, operatörler, koşullar, döngüler, diziler, fonksiyonlar ve işaretçiler üzerine çıkmış ve türetilmiş sorular.",
  kaynakAdi: "Programlama dersinin 2024-2026 arasındaki sınavları",
  kaynakAciklamasi:
    "İki tür soru var ve her soru etiketlidir:\n" +
    "- **Çıkmış**: 2024-2025 ve 2025-2026 vize, final ve bütünleme sınavlarında sorulmuş sorular. Uzun sorular parçalara ayrıldı.\n" +
    "- **Türetilmiş**: aynı konulardan, sınavdaki kalıplarla kendi cümlelerimizle yazılan yeni sorular.\n\n" +
    "Sınavların cevap anahtarı yayımlanmadığı için cevaplar ve örnek çözümler bize aittir; program çıktıları bir C derleyicisinde çalıştırılarak denetlendi. Kod yazma sorularında kendi cevabını yazar, örnek çözümle karşılaştırıp kendini değerlendirirsin.",
  tanitim: {
    baslik: "C programlama sorularını sınavdaki gibi çöz",
    giris:
      "Programlama Pratik, C dersine hazırlanmak için ücretsiz ve açık kaynaklı bir soru çalışma sitesi. Çıktı bulma, hata ayıklama, boşluk doldurma ve kod yazma soruları geçmiş sınavlardaki kalıplarla tek yerde.",
    kitleler: [
      { baslik: "Programlama dersini alan öğrenciler", metin: "Vize ve finalden önce altı geçmiş sınavın sorularını çöz. Yanlış yaptıkların aralıklı tekrarla yeniden karşına çıkar." },
      { baslik: "C'ye yeni başlayanlar", metin: "Kısa kod parçalarını elle izleyerek döngülerin, işaretçilerin ve fonksiyonların nasıl çalıştığını gör; açıklamalar değişkenleri adım adım takip eder." },
      { baslik: "Kısa sürede çok soru görmek isteyenler", metin: "Karma testte 10, 20, 30 ya da 50 soruluk bir test kur; konular karışık gelir." },
    ],
  },
  bagimsizlikNotu: "Bu site dersi veren öğretim elemanları ya da üniversite tarafından hazırlanmamıştır; çözümler bağımsız olarak yazılmıştır.",
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: false,
  logo: "/logolar/programlama.svg",
  etiketler: [
    { id: "cikmis", ad: "Çıkmış", renk: "cikmis", gercek: true, aciklama: "2024-2026 arasındaki sınavlarda sorulmuş soru" },
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Sınavdaki kalıplarla yazılmış yeni soru" },
  ],
  uniteler: [
    { no: 1, baslik: "Algoritma ve Akış Diyagramı" },
    { no: 2, baslik: "Değişkenler, Veri Tipleri ve Giriş-Çıkış" },
    { no: 3, baslik: "Operatörler ve İfadeler" },
    { no: 4, baslik: "Karar Yapıları" },
    { no: 5, baslik: "Döngüler" },
    { no: 6, baslik: "Diziler ve String'ler" },
    { no: 7, baslik: "Fonksiyonlar" },
    { no: 8, baslik: "İşaretçiler, Bellek ve Dosyalar" },
  ],
  kavramlar: {
    "u1-algoritma": { ad: "Algoritma ve sözde kod" },
    "u1-akis": { ad: "Akış diyagramı sembolleri" },
    "u1-derleme": { ad: "Derleme, sözdizimi hatası ve mantık hatası" },
    "u2-isim": { ad: "Geçerli değişken isimleri" },
    "u2-tip": { ad: "Veri tipleri ve boyutları" },
    "u2-giris-cikis": { ad: "printf ve scanf" },
    "u2-hata": { ad: "Koddaki hatayı bulma" },
    "u3-aritmetik": { ad: "Aritmetik ve işlem önceliği" },
    "u3-tamsayi": { ad: "Tam sayı bölmesi ve mod" },
    "u3-artirma": { ad: "Artırma ve atama operatörleri" },
    "u3-mantiksal": { ad: "Karşılaştırma ve mantıksal operatörler" },
    "u4-if": { ad: "if, else if, else" },
    "u4-uclu": { ad: "Üçlü (koşul) operatörü" },
    "u4-switch": { ad: "switch ve break" },
    "u5-izleme": { ad: "Döngü izleme" },
    "u5-tur": { ad: "for, while ve do-while" },
    "u5-kontrol": { ad: "break, continue ve sonsuz döngü" },
    "u5-yazma": { ad: "Döngüyle program yazma" },
    "u6-dizi": { ad: "Diziler ve indeksleme" },
    "u6-string": { ad: "String ve string.h fonksiyonları" },
    "u6-sirala": { ad: "Sıralama ve arama" },
    "u7-parca": { ad: "Prototip, tanım ve çağrı" },
    "u7-deger": { ad: "Parametre, dönüş değeri ve kapsam" },
    "u7-yazma": { ad: "Programı fonksiyonlarla yazma" },
    "u7-rastgele": { ad: "Rastgele sayı ve math.h" },
    "u8-isaretci": { ad: "İşaretçi, adres ve değer" },
    "u8-aritmetik": { ad: "İşaretçi aritmetiği ve diziler" },
    "u8-bellek": { ad: "Dinamik bellek, struct ve union" },
    "u8-dosya": { ad: "Dosya işlemleri" },
  },
  terimler: [
    { tr: "sözde kod", en: "pseudocode", aciklama: "Algoritmanın bir programlama dilinin kurallarına bağlı kalmadan, adım adım yazılmış hali" },
    { tr: "akış diyagramı", en: "flowchart", aciklama: "Algoritmanın standart şekillerle çizilmiş hali" },
    { tr: "derleyici", en: "compiler", aciklama: "Kaynak kodu makine koduna çeviren program" },
    { tr: "sözdizimi hatası", en: "syntax error", aciklama: "Dilin yazım kurallarına uymayan kod; derleyici yakalar" },
    { tr: "mantık hatası", en: "logic error", aciklama: "Derlenen ama yanlış sonuç veren kod" },
    { tr: "değişken", en: "variable", aciklama: "Bellekte adı ve tipi olan yer" },
    { tr: "biçim belirteci", en: "format specifier", aciklama: "printf ve scanf'te değerin tipini söyleyen %d, %f, %c, %s gibi ifade" },
    { tr: "tip dönüşümü", en: "type casting", aciklama: "Bir değeri başka bir tipe çevirme: (float) x" },
    { tr: "kısa devre değerlendirme", en: "short-circuit evaluation", aciklama: "&& ve || işlemlerinde sonuç belli olunca sağ tarafın hiç hesaplanmaması" },
    { tr: "sonsuz döngü", en: "infinite loop", aciklama: "Koşulu hiç yanlış olmadığı için bitmeyen döngü" },
    { tr: "dizi", en: "array", aciklama: "Aynı tipten elemanların bellekte ardışık durduğu yapı; ilk indeks 0'dır" },
    { tr: "prototip", en: "function prototype", aciklama: "Fonksiyonun dönüş tipini, adını ve parametrelerini derleyiciye önceden bildiren satır" },
    { tr: "parametre", en: "parameter", aciklama: "Fonksiyonun dışarıdan aldığı değer" },
    { tr: "dönüş değeri", en: "return value", aciklama: "Fonksiyonun return ile çağırana verdiği değer" },
    { tr: "işaretçi", en: "pointer", aciklama: "Bir değişkenin bellek adresini tutan değişken" },
    { tr: "dinamik bellek", en: "dynamic memory", aciklama: "Program çalışırken malloc ile ayrılan, free ile geri verilen bellek" },
  ],
  benzerler: [],
};
