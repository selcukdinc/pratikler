// Kalite ve Güvence Sistemleri Pratik (/kalite): dersin 8-12. haftalarını kapsayan
// 75 final çalışma sorusu (50 test, 25 açık uçlu). Hafta numaraları dersinkiyle aynıdır.
import type { PratikMeta } from "../tipler.ts";

export const kalite: PratikMeta = {
  id: "kalite",
  alt: "kalite",
  yol: "kalite",
  ad: "Kalite ve Güvence Sistemleri",
  digerAdlar: ["KGS", "Kalite güvence", "Toplam Kalite Yönetimi", "TKY", "ISO 9000", "Quality assurance"],
  renk: "#96690f",
  alan: "Mühendislik",
  aciklama:
    "Final için 75 çalışma sorusu ve çözümü: kalite araçları ve PUKÖ, kaliteye yön verenler, Toplam Kalite Yönetimi, Kaizen ve ISO 9000 standartları.",
  kaynakAdi: "final çalışma soruları (8-12. haftalar)",
  kaynakAciklamasi:
    "Bütün sorular dersin 8-12. haftaları için hazırlanmış **75 final çalışma sorusudur**; metinleri ve şıkları olduğu gibi alındı.\n" +
    "- **50 test sorusu**: doğru cevaplar çözümlü çalışma kâğıdındandır. Cevabın nedenini anlatan açıklamaları biz yazdık.\n" +
    "- **25 açık uçlu soru**: örnek cevaplar çözümlü çalışma kâğıdından alındı. Kendi cevabını yazar, örnekle karşılaştırırsın.\n\n" +
    "Dersin ilk yedi haftası bu kaynakta yoktur.",
  tanitim: {
    baslik: "Kalite ve Güvence Sistemleri finaline 75 soruyla hazırlan",
    giris:
      "Kalite ve Güvence Sistemleri Pratik, final öncesi tekrar için ücretsiz ve açık kaynaklı bir soru çalışma sitesi. Dersin 8-12. haftalarından 50 test sorusu ve 25 açık uçlu soru, çözümleriyle birlikte.",
    kitleler: [
      { baslik: "Finale çalışanlar", metin: "75 sorunun hepsini tek testte çöz; yanlışların birkaç gün sonra yeniden karşına çıksın." },
      { baslik: "Kavramları karıştıranlar", metin: "Muayene, kalite kontrol, kalite güvencesi ve TKY arasındaki farkı açıklamalarla ayırt et." },
      { baslik: "Açık uçluya hazırlananlar", metin: "Cevabını kendi cümlelerinle yaz, sonra örnek cevapla karşılaştır." },
    ],
  },
  bagimsizlikNotu: "Bu site dersi veren öğretim üyesi ya da üniversite tarafından hazırlanmamıştır.",
  uniteAdi: "hafta",
  uniteKisa: "H",
  yayinda: true,
  latex: false,
  logo: "/logolar/kalite.svg",
  etiketler: [
    { id: "calisma", ad: "Final çalışması", renk: "kitap", gercek: true, hazirTest: true, aciklama: "Final için hazırlanmış 75 çalışma sorusu ve çözümleri" },
  ],
  uniteler: [
    { no: 8, baslik: "Kalite Araçları ve PUKÖ" },
    { no: 9, baslik: "Kaliteye Yön Verenler" },
    { no: 10, baslik: "Toplam Kalite Yönetimi" },
    { no: 11, baslik: "TKY'nin Sonuçları ve İyileştirme" },
    { no: 12, baslik: "Kalite Güvence Sistemleri ve ISO 9000" },
  ],
  kavramlar: {
    "u8-beyin": { ad: "Beyin fırtınası" },
    "u8-iliski": { ad: "İlişki ve ağaç diyagramları" },
    "u8-matriks": { ad: "Matriks ve matriks veri analiz diyagramları" },
    "u8-plan": { ad: "Ok diyagramı ve proses karar program tablosu" },
    "u8-puko": { ad: "PUKÖ döngüsü" },
    "u8-araclar": { ad: "Yeni ve klasik kalite araçları" },
    "u9-taylor-ford": { ad: "Taylor ve Ford" },
    "u9-deming": { ad: "Deming ve sistem kaynaklı hata" },
    "u9-juran": { ad: "Juran ve Feigenbaum" },
    "u9-ohno": { ad: "Ohno ve yalın üretim" },
    "u9-ishikawa": { ad: "Ishikawa ve yedi yöntem" },
    "u10-ilkeler": { ad: "TKY'nin tanımı ve ilkeleri" },
    "u10-gecis": { ad: "TKY'ye geçiş" },
    "u10-ilkdefa": { ad: "İlk defada doğru ve süreçler arası iş birliği" },
    "u11-sonuc": { ad: "TKY'nin sonuçları ve başarıyı etkileyenler" },
    "u11-deming": { ad: "Deming'in ilkeleri" },
    "u11-cember": { ad: "Kalite çemberleri" },
    "u11-kaizen": { ad: "Kaizen ve inovasyon" },
    "u11-juran": { ad: "Juran'ın iyileştirme süreci ve sınırsız iyileşme" },
    "u12-guvence": { ad: "Muayene, kalite kontrol ve kalite güvencesi" },
    "u12-iso": { ad: "ISO 9000 standartları" },
    "u12-belge": { ad: "Belgelendirme, yararlar ve güçlükler" },
  },
  terimler: [
    { tr: "PUKÖ", en: "PDCA (plan-do-check-act)", aciklama: "Planla, uygula, kontrol et, önlem al döngüsü" },
    { tr: "beyin fırtınası", en: "brainstorming", aciklama: "Eleştiri yapmadan çok sayıda fikir üretme" },
    { tr: "ilişki diyagramı", en: "interrelationship diagram", aciklama: "Birbirini etkileyen faktörlerin neden-sonuç bağlantılarını gösterir" },
    { tr: "ağaç diyagramı", en: "tree diagram", aciklama: "Bir sorunu nedenlerine ya da bir hedefi işlerine dallandırır" },
    { tr: "matriks diyagramı", en: "matrix diagram", aciklama: "İki grup arasındaki ilişkinin derecesini satır ve sütunlarla gösterir" },
    { tr: "ok diyagramı", en: "arrow diagram", aciklama: "İşlerin sırasını, süresini ve bağımlılığını gösterir" },
    { tr: "proses karar program tablosu", en: "process decision program chart (PDPC)", aciklama: "Plandaki olası aksaklıkları ve önlemlerini gösterir" },
    { tr: "balık kılçığı diyagramı", en: "fishbone (cause-and-effect) diagram", aciklama: "Bir sonucun olası nedenlerini gruplar; Ishikawa geliştirdi" },
    { tr: "Toplam Kalite Yönetimi", en: "total quality management (TQM)", aciklama: "Herkesin katılımıyla süreçleri sürekli iyileştiren, müşteri odaklı yönetim anlayışı" },
    { tr: "kalite çemberi", en: "quality circle", aciklama: "Kendi işlerindeki sorunlara çözüm arayan gönüllü çalışan grubu" },
    { tr: "Kaizen", en: "continuous improvement", aciklama: "Küçük adımlarla, herkesin katılımıyla sürekli iyileştirme" },
    { tr: "tam zamanında üretim", en: "just-in-time (JIT)", aciklama: "Gerekeni, gerektiği anda ve gerektiği kadar üretme" },
    { tr: "muayene", en: "inspection", aciklama: "Ürünün şartlara uyup uymadığını belirleyip hatalıyı ayırma" },
    { tr: "kalite kontrol", en: "quality control", aciklama: "Süreci ölçüp gerektiğinde düzeltme" },
    { tr: "kalite güvencesi", en: "quality assurance", aciklama: "Kalite gereklerinin karşılanacağına planlı faaliyetlerle güven verme" },
    { tr: "tetkik", en: "audit", aciklama: "Yönetim sisteminin şartlara uygunluğunun denetlenmesi" },
  ],
  benzerler: [],
};
