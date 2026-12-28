// Aydınlatma ve İç Tesisat Pratik (/aydinlatma): AYD dersinin 2025 finalinde çıkan
// yerlerin notu (tesisat tarifleri, dört anahtar bağlantısının şeması, kaçak akım rölesi,
// gerilim düşümü). Dersin aydınlatma hesabı bölümü kaynakta olmadığı için burada yok.
import type { PratikMeta } from "../tipler.ts";

export const aydinlatma: PratikMeta = {
  id: "aydinlatma",
  alt: "aydinlatma",
  yol: "aydinlatma",
  ad: "Aydınlatma ve İç Tesisat",
  digerAdlar: ["İç tesisat", "Elektrik tesisatı", "Lighting"],
  renk: "#7a5aa6",
  alan: "Mühendislik",
  aciklama:
    "İç tesisat tarifleri, anahtar bağlantı şemaları, kaçak akım rölesi ve gerilim düşümü üzerine 2025 finalinde çıkan yerler ve türetilmiş sorular.",
  kaynakAdi: "2025 finalinde çıkan yerlerin notu",
  kaynakAciklamasi:
    "İki tür soru var ve her soru etiketlidir:\n" +
    "- **Çıkmış**: 2025 finalinde sorulduğu ders notunda yazan konular. Sınavın kendi metni elimizde olmadığı için soru cümleleri bize aittir.\n" +
    "- **Türetilmiş**: aynı konulardan yazılan yeni sorular. Gerilim düşümü sorusunun sınavdaki sayıları bilinmediği için bu bölümdeki bütün hesaplar türetilmiştir.\n\n" +
    "Tarifler Elektrik İç Tesisleri Yönetmeliği'nin tanımlarına dayanır; şemalar yeniden çizildi. Sınavın yalnızca bu konuları kapsadığını varsayma: dersin aydınlatma hesabı gibi bölümleri bu kaynakta yoktu.",
  tanitim: {
    baslik: "İç tesisat şemalarını ve tariflerini sınavdan önce pekiştir",
    giris:
      "Aydınlatma ve İç Tesisat Pratik, final öncesi tekrar için ücretsiz ve açık kaynaklı bir soru çalışma sitesi. Kolon, linye, sorti gibi tarifler; basit, komütatör, vaviyen ve deviyatör bağlantıları; kaçak akım rölesi ve gerilim düşümü hesabı tek yerde.",
    kitleler: [
      { baslik: "Dersi alan öğrenciler", metin: "2025 finalinde çıkan yerleri çöz; çizim sorularında kendi şemanı örnek şemayla karşılaştır." },
      { baslik: "Tarifleri karıştıranlar", metin: "Ana kolon, kolon, linye ve sorti hatlarını enerjinin izlediği sırayla, kısa sorularla ayırt et." },
      { baslik: "Hesap çalışanlar", metin: "Tek ve üç fazlı hatlarda yüzde gerilim düşümünü ve kesit seçimini adım adım çöz." },
    ],
  },
  bagimsizlikNotu: "Bu site dersi veren öğretim üyesi ya da üniversite tarafından hazırlanmamıştır; çözümler bağımsız olarak yazılmıştır.",
  uniteAdi: "ünite",
  uniteKisa: "Ü",
  yayinda: true,
  latex: true,
  logo: "/logolar/aydinlatma.svg",
  etiketler: [
    { id: "cikmis", ad: "Çıkmış", renk: "cikmis", gercek: true, aciklama: "2025 finalinde sorulduğu notlarda yazan konu" },
    { id: "turetilmis", ad: "Türetilmiş", renk: "turetilmis", aciklama: "Aynı konulardan yazılmış yeni soru" },
  ],
  uniteler: [
    { no: 1, baslik: "Tesisat Tarifleri" },
    { no: 2, baslik: "Anahtar Bağlantıları" },
    { no: 3, baslik: "Kaçak Akım Rölesi" },
    { no: 4, baslik: "Gerilim Düşümü" },
  ],
  kavramlar: {
    "u1-tesis": { ad: "Kuvvetli ve zayıf akım tesisleri, şebeke, tüketici tesisi" },
    "u1-giris": { ad: "Yapı bağlantı hattı ve yapı giriş hattı" },
    "u1-kolon": { ad: "Ana kolon ve kolon hattı" },
    "u1-linye": { ad: "Linye ve sorti hattı" },
    "u2-basit": { ad: "Basit (tek kutuplu) anahtar" },
    "u2-komutator": { ad: "Komütatör anahtar" },
    "u2-vaviyen": { ad: "Vaviyen anahtar" },
    "u2-deviyator": { ad: "Deviyatör (ara vaviyen) bağlantısı" },
    "u2-sema": { ad: "Açık ve kapalı şema okuma" },
    "u3-ilke": { ad: "Kaçak akım rölesinin yapısı ve çalışması" },
    "u3-secim": { ad: "Anma kaçak akımı ve bağlantı" },
    "u3-sinir": { ad: "Kaçak akım rölesinin korumadığı durumlar" },
    "u4-hesap": { ad: "Yüzde gerilim düşümü hesabı" },
    "u4-kesit": { ad: "Sınır değerler ve kesit seçimi" },
  },
  terimler: [
    { tr: "linye hattı", en: "final circuit (branch line)", aciklama: "Dağıtım tablosundan son buata kadar olan hat" },
    { tr: "sorti hattı", en: "outlet line", aciklama: "Buattan lambaya ya da prize kadar olan hat" },
    { tr: "kolon hattı", en: "riser (feeder)", aciklama: "İlk dağıtım noktasından diğer dağıtım tablolarına giden hat" },
    { tr: "ana kolon hattı", en: "main riser", aciklama: "Besleme noktasından ilk dağıtım noktasına kadar olan hat" },
    { tr: "buat", en: "junction box", aciklama: "İletkenlerin eklenip ayrıldığı kutu" },
    { tr: "faz", en: "line (phase)", aciklama: "Gerilim altındaki iletken; anahtar ve sigorta bu iletkene konur" },
    { tr: "nötr", en: "neutral", aciklama: "Akımın geri döndüğü iletken; lambaya anahtardan geçmeden gider" },
    { tr: "vaviyen anahtar", en: "two-way switch", aciklama: "Bir lambayı iki ayrı yerden yakıp söndürmeye yarayan anahtar" },
    { tr: "ara vaviyen", en: "intermediate switch", aciklama: "İki vaviyen arasına konup üçüncü kumanda yeri sağlayan dört uçlu anahtar" },
    { tr: "komütatör anahtar", en: "two-circuit switch", aciklama: "İki lamba grubunu tek yerden ayrı ayrı ya da birlikte yakan anahtar" },
    { tr: "kaçak akım koruma rölesi", en: "residual current device (RCD)", aciklama: "Giden ve dönen akım arasındaki farkı algılayıp devreyi açan düzen" },
    { tr: "gerilim düşümü", en: "voltage drop", aciklama: "Hattın başı ile sonu arasındaki gerilim farkı" },
  ],
  benzerler: [],
};
