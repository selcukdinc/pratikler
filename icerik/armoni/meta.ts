// Tonal Armoni Pratik (/armoni): Batı müziği nazariyatı (armoni) dersi. Kostka &
// Payne (Almén), Tonal Harmony kitabının diyatonik akorlar (4. bölüm) ve ses yürütme
// ilkeleri (5. bölüm) konularını izler. Kitabın nota örnekleri kopyalanmaz: bütün
// örnekler kısa yazımla yeniden yazılır ve sitede çizilir (src/armoni), sorular
// kendi cümlelerimizle türetilir. Dört sesli yazım kurallarını src/armoni/denetim.ts
// denetler; Sanal Lab'daki senaryolar ve soruların cevapları aynı denetimden geçer.
import type { PratikMeta } from "../tipler.ts";

export const armoni: PratikMeta = {
  id: "armoni",
  alt: "armoni",
  yol: "armoni",
  ad: "Tonal Armoni",
  digerAdlar: ["Müzik teorisi", "Müzik nazariyatı", "Tonal harmony"],
  renk: "#2f7f7a",
  alan: "Sanat ve müzik",
  aciklama:
    "Batı müziği nazariyatı: roman rakamıyla analiz, melodi yazma, dört sesli yazımda ses aralıkları, yakın ve açık yapı, paralel 5'li ve 8'liler. Nota yazdığın, yazdığını dinlediğin ve kuralları anında denetleyen senaryolar.",
  kaynakAdi: "Kostka & Payne, Tonal Harmony (4-5. bölümler)",
  kaynakAciklamasi:
    "Konular Stefan Kostka, Dorothy Payne ve Byron Almén'in **Tonal Harmony** kitabının sırasını izler: diyatonik akorlar ve roman rakamları (4. bölüm), melodik çizgi ve dört sesli yazımda ses yürütme ilkeleri (5. bölüm).\n\n" +
    "Kitabın nota örnekleri ve alıştırmaları siteye kopyalanmadı. Her soru ve her senaryo kendi yazdığımız eşdeğer pasajlarla hazırlandı; ilgili olduğu yerde kitaptaki bölüm ya da örnek numarası (\"Örnek 5-15\" gibi) yalnızca kaynak olarak anılır. Sorular **türetilmiş**tir; kitabın kendi sorusu ya da çıkmış sınav sorusu değildir.\n\n" +
    "Dört sesli yazımı denetleyen kurallar (ses aralıkları, geçişme, örtüşme, paralel ve gizli 5'li/8'li, katlama) kitapta anlatıldığı biçimiyle yazıldı. Dersi veren hocanın bu kurallardan farklı bir tercihi olabilir; sınavda hocanın notlarını esas al.",
  tanitim: {
    baslik: "Armoni kurallarını nota yazarak öğren",
    giris:
      "Tonal Armoni Pratik, Batı müziği nazariyatı dersi için ücretsiz ve açık kaynaklı bir çalışma sitesi. Konu anlatımlarının yanında, porteye kendin nota yazdığın senaryolar var: alto ve tenoru doldur, akor dizisine melodi yaz, koraldeki paralel 5'lileri bul. Yazdığını dinleyebilir, kural ihlallerini anında görebilirsin.",
    kitleler: [
      { baslik: "Armoni dersini alanlar", metin: "Sınavda gelen alıştırma türlerini (doldurma, analiz, hata bulma) sınırsız yeni örnekle çalış." },
      { baslik: "Kulağıyla çalışanlar", metin: "Her pasajı tarayıcıda dinle; paralel 5'linin kulakta nasıl boş durduğunu duy." },
      { baslik: "Kendi kendine öğrenenler", metin: "Roman rakamından başlayıp dört sesli yazıma kadar her kuralı kısa anlatım ve etkileşimli şekillerle gör." },
    ],
    adimlar: [
      { baslik: "Konuyu oku", metin: "Her ünite kuralı kısaca anlatır, şekillerde dinleyip denersin.", sayfa: "ders", bagMetni: "Dersler" },
      { baslik: "Senaryoları çöz", metin: "Sanal Lab'da porteye nota yaz; yazdığın anında denetlenir, yanlışın açıklanır.", sayfa: "lab", bagMetni: "Sanal Lab" },
      { baslik: "Soru havuzu", metin: "Notalı sorularla tanıma ve hata bulma alıştırması yap.", sayfa: "sorular", bagMetni: "Soru havuzu" },
      { baslik: "Tekrar et", metin: "Yanlışların birkaç gün arayla yeniden karşına çıkar.", sayfa: "tekrar", bagMetni: "Tekrar" },
    ],
  },
  bagimsizlikNotu: "Bu site kitabın yazarları, yayınevi ya da dersi veren öğretim üyesi tarafından hazırlanmamıştır; örnekler ve açıklamalar bağımsız olarak yazılmıştır.",
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: false,
  anaSayfa: "ders",
  logo: "/logolar/armoni.svg",
  etiketler: [
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Kitabın konusundan yazılmış yeni soru" },
    { id: "notali", ad: "Notalı", renk: "ders", aciklama: "Porte üzerinde verilen bir pasajı okumayı gerektirir" },
  ],
  uniteler: [
    { no: 1, baslik: "Diyatonik Akorlar ve Roman Rakamları" },
    { no: 2, baslik: "Melodik Çizgi" },
    { no: 3, baslik: "Ses Aralıkları, Geçişme ve Örtüşme" },
    { no: 4, baslik: "Yakın ve Açık Yapı" },
    { no: 5, baslik: "Hareket Türleri ve Paralel 5'li/8'liler" },
  ],
  kavramlar: {
    "u1-roma": { ad: "Roman rakamıyla akor adlandırma (büyük, küçük, eksik, artık)" },
    "u1-minor": { ad: "Minör tonda akorlar: yeden, V ve vii°" },
    "u1-cevrim": { ad: "Çevrim rakamları (6, 64, 7, 65, 43, 42)" },
    "u1-analiz": { ad: "Dört sesli bir pasajı roman rakamıyla analiz etme" },
    "u2-adim": { ad: "Adım ve sıçrama dengesi" },
    "u2-artik": { ad: "Melodide artık aralıklar" },
    "u2-tepe": { ad: "Tepe noktası ve kapanış" },
    "u2-akor": { ad: "Melodinin akor dizisine uyması" },
    "u3-aralik": { ad: "Dört sesin ses aralıkları" },
    "u3-gecisme": { ad: "Seslerin geçişmesi" },
    "u3-ortusme": { ad: "Seslerin örtüşmesi" },
    "u4-yapi": { ad: "Yakın yapı ve açık yapı" },
    "u4-mesafe": { ad: "Komşu sesler arası mesafe" },
    "u4-doldurma": { ad: "Soprano ve bas verilince alto ve tenoru doldurma" },
    "u5-hareket": { ad: "Beş hareket türü" },
    "u5-paralel": { ad: "Paralel 5'li ve 8'liler" },
    "u5-zit-gizli": { ad: "Zıt hareketle ardışık ve gizli 5'li/8'liler" },
    "u5-kabul": { ad: "Kusur sayılmayan durumlar" },
  },
  terimler: [
    { tr: "roman rakamı", en: "Roman numeral", aciklama: "Akorun tondaki basamağını ve türünü gösteren rakam: I, ii, V, vii°" },
    { tr: "yeden", en: "leading tone", aciklama: "Toniğin yarım ses altındaki 7. basamak; minörde yükseltilerek elde edilir" },
    { tr: "çevrim", en: "inversion", aciklama: "Basta kökten başka bir akor üyesinin bulunması" },
    { tr: "yakın yapı", en: "close structure", satirIci: true, aciklama: "Soprano ile tenor arasının bir oktavdan az olduğu diziliş" },
    { tr: "açık yapı", en: "open structure", satirIci: true, aciklama: "Soprano ile tenor arasının bir oktav ya da daha fazla olduğu diziliş" },
    { tr: "geçişme", en: "voice crossing", aciklama: "Alttaki bir sesin aynı akorda üstteki sesin üstüne çıkması" },
    { tr: "örtüşme", en: "voice overlap", aciklama: "Bir sesin, komşu sesin bir önceki notasını aşması" },
    { tr: "paralel 5'li", en: "parallel fifths", aciklama: "İki sesin aynı yönde giderek tam 5'liden tam 5'liye geçmesi" },
    { tr: "gizli 5'li", en: "hidden (direct) fifth", aciklama: "Dış seslerin aynı yönde giderek tam 5'liye varması; soprano sıçrarsa zayıf sayılır" },
    { tr: "eğik hareket", en: "oblique motion", aciklama: "Seslerden biri yerinde kalırken ötekinin hareket etmesi" },
    { tr: "zıt hareket", en: "contrary motion", aciklama: "İki sesin ters yönlere hareket etmesi" },
    { tr: "benzer hareket", en: "similar motion", aciklama: "İki sesin aynı yönde, farklı aralıklarla hareket etmesi" },
    { tr: "katlama", en: "doubling", aciklama: "Dört seste üç notalı akorun bir üyesinin iki kez yazılması" },
    { tr: "tepe noktası", en: "climax", aciklama: "Melodinin en yüksek notası; iyi bir melodide bir kez gelir" },
  ],
  benzerler: [],
};
