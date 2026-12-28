// Elektrik Enerjisi Dağıtımı Pratik (/enerjidagitimi): Selçuk Üniversitesi Teknoloji
// Fakültesi Elektrik-Elektronik Mühendisliği dersi. Üç geçmiş sınavın (21.06.2017,
// 15.01.2018, 11.02.2021) soruları ve aynı kalıpta türetilmiş sorular. Sınavlarda cevap
// anahtarı yoktu; sayısal sonuçlar betikle hesaplanıp denetlendi (sorular.test.ts).
import type { PratikMeta } from "../tipler.ts";

export const enerjiDagitimi: PratikMeta = {
  id: "enerji-dagitimi",
  alt: "enerjidagitimi",
  yol: "enerjidagitimi",
  ad: "Elektrik Enerjisi Dağıtımı",
  digerAdlar: ["Enerji dağıtımı", "Power distribution"],
  renk: "#a8562e",
  alan: "Mühendislik",
  aciklama:
    "Dağıtım şebekeleri, iletken ve direkler, kompanzasyon, gerilim düşümü, kesit seçimi, iki taraftan beslenen hatlar ve güç kaybı üzerine çıkmış ve türetilmiş sorular.",
  kaynakAdi: "Elektrik Enerji Dağıtımı dersinin geçmiş sınavları",
  kaynakAciklamasi:
    "İki tür soru var ve her soru etiketlidir:\n" +
    "- **Çıkmış**: 2017 bütünleme, 2018 final ve 2021 bütünleme sınavlarında sorulmuş sorular. Şekillerdeki uzunluk ve yükler soru metnine yazıldı.\n" +
    "- **Türetilmiş**: sınavlardaki konulardan, başka sayılarla ve kısa kavram sorularıyla yazılan yeni sorular.\n\n" +
    "Sınavların cevap anahtarı elimizde olmadığı için çözümler bize aittir; sayısal sonuçlar bir betikle hesaplanarak denetlendi. Bakırın özgül iletkenliği sınavlardaki gibi 56 m/Ω·mm² alınır, $f(\\varphi) = 1$ kabulünde hat reaktansı hesaba katılmaz.",
  tanitim: {
    baslik: "Dağıtım hattı hesaplarını sınavdaki gibi çöz",
    giris:
      "Elektrik Enerjisi Dağıtımı Pratik, derse hazırlanmak için ücretsiz ve açık kaynaklı bir soru çalışma sitesi. Gerilim düşümü, kesit seçimi, kompanzasyon ve güç kaybı hesapları geçmiş sınavlardaki kalıplarla, adım adım çözümleriyle tek yerde.",
    kitleler: [
      { baslik: "Enerji Dağıtımı dersini alan öğrenciler", metin: "Final ve bütünlemeden önce üç geçmiş sınavın sorularını çöz; hesap kalıplarının değişen sayılarla nasıl tekrarlandığını gör." },
      { baslik: "Hesapta hata yapanlar", metin: "Her sayısal sorunun çözümü ara değerleriyle yazılıdır; nerede ayrıldığını hemen bulursun." },
      { baslik: "Kısa sürede çok soru görmek isteyenler", metin: "Karma testte 10, 20, 30 ya da 50 soruluk bir test kur; kavram ve hesap soruları karışık gelir." },
    ],
  },
  bagimsizlikNotu: "Bu site dersi veren öğretim üyesi ya da üniversite tarafından hazırlanmamıştır; çözümler bağımsız olarak yazılmıştır.",
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: true,
  logo: "/logolar/enerji-dagitimi.svg",
  etiketler: [
    { id: "cikmis", ad: "Çıkmış", renk: "cikmis", gercek: true, aciklama: "2017, 2018 ya da 2021 sınavında sorulmuş soru" },
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Sınavlardaki konulardan yazılmış yeni soru" },
  ],
  uniteler: [
    { no: 1, baslik: "Şebeke Yapıları" },
    { no: 2, baslik: "İletkenler, Kablolar ve Direkler" },
    { no: 3, baslik: "Kompanzasyon" },
    { no: 4, baslik: "Gerilim Düşümü ve Kesit Seçimi" },
    { no: 5, baslik: "İki Taraftan Beslenen Hatlar" },
    { no: 6, baslik: "Güç Kaybı ve Yayılı Yük" },
  ],
  kavramlar: {
    "u1-radyal": { ad: "Radyal ve dal-budak şebeke" },
    "u1-ring": { ad: "Ring ve gözlü şebeke" },
    "u2-malzeme": { ad: "Bakır ve alüminyum iletken" },
    "u2-yapi": { ad: "Masif ve örgülü iletken" },
    "u2-direk": { ad: "Direk türleri" },
    "u2-kablo": { ad: "Yer altı kablosu" },
    "u3-reaktif": { ad: "Güç faktörü ve reaktif güç" },
    "u3-kondansator": { ad: "Kondansatör hesabı ve bağlantısı" },
    "u4-dusum": { ad: "Tek taraftan beslenen hatta gerilim düşümü" },
    "u4-kesit": { ad: "Gerilim düşümüne göre kesit seçimi" },
    "u4-dalli": { ad: "Dallı hatta gerilim düşümü" },
    "u5-esit": { ad: "Eşit gerilimle iki taraftan besleme" },
    "u5-farkli": { ad: "Farklı gerilimle iki taraftan besleme" },
    "u6-kayip": { ad: "Hatta güç kaybı" },
    "u6-yayili": { ad: "Eşit yayılı yük" },
  },
  terimler: [
    { tr: "dağıtım şebekesi", en: "distribution network", aciklama: "Elektriği trafodan tüketicilere ulaştıran hatların tümü" },
    { tr: "radyal şebeke", en: "radial network", aciklama: "Her tüketicinin tek yoldan, tek kaynaktan beslendiği şebeke" },
    { tr: "ring şebeke", en: "ring network", aciklama: "Hattın kapalı bir halka oluşturduğu, tüketicinin iki yönden beslenebildiği şebeke" },
    { tr: "gözlü şebeke", en: "meshed network", aciklama: "Hatların birçok düğümde birbirine bağlandığı, birden çok noktadan beslenen şebeke" },
    { tr: "masif iletken", en: "solid conductor", aciklama: "Tek telden oluşan iletken" },
    { tr: "örgülü iletken", en: "stranded conductor", aciklama: "Birçok ince telin birbirine sarılmasıyla yapılan iletken" },
    { tr: "nihayet direği", en: "dead-end pole", aciklama: "Hattın başında ve sonunda, tek taraflı çekme kuvvetini taşıyan direk" },
    { tr: "durdurucu direk", en: "section (anchor) pole", aciklama: "Uzun hattın arasına konan, iletkenleri sabitleyip hattı bölümlere ayıran direk" },
    { tr: "güç faktörü", en: "power factor", aciklama: "Aktif gücün görünür güce oranı, cos φ" },
    { tr: "kompanzasyon", en: "power factor correction", aciklama: "Reaktif gücü yükün yanında kondansatörle karşılayıp güç faktörünü yükseltme" },
    { tr: "gerilim düşümü", en: "voltage drop", aciklama: "Hattın başı ile sonu arasındaki gerilim farkı" },
    { tr: "özgül iletkenlik", en: "conductivity", aciklama: "κ; bakır için 56, alüminyum için yaklaşık 35 m/Ω·mm²" },
    { tr: "eşit yayılı yük", en: "uniformly distributed load", aciklama: "Hat boyunca metre başına aynı akımı çeken yük; J (A/m) ile verilir" },
  ],
  benzerler: [],
};
