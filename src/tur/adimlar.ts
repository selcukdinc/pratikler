// Turların metinleri. Hedefler bileşenlerdeki data-tur adlarıdır; ekranda olmayan ya da
// gizli duran hedefin adımı atlanır, sayaç kalanları sayar. Böylece rolün, pratiğin ve
// ekran genişliğinin göstermediği şeyler anlatılmaz. Bir ada birden çok hedef yazılırsa
// görünen ilki alınır. Küçük hedef seçilir: ekranı kaplayan hedefe balon bağlanamaz.
import type { Route } from "../lib/router";

export interface Adim {
  hedef: string | string[];
  baslik: string;
  metin: string;
}
interface Ekran {
  ad: string;
  // Ekranın ne işe yaradığı; başlığa bağlanan ilk adım olur
  ozet: string;
  adimlar: Adim[];
}

const a = (hedef: Adim["hedef"], baslik: string, metin: string): Adim => ({ hedef, baslik, metin });

const YARDIM = a("yardim", "Yardım hep burada", "Bir ekranda ne yapacağını bilemezsen soru işaretine bas; o ekranın turu açılır.");

// Çatının ders arama ekranı; ilk ziyarette de bu tur açılır
export const KATALOG: Adim[] = [
  a("ders-ara", "Dersini bul", "Dersin ya da konunun adını yaz, sonuçlar yazdıkça gelir."),
  a("ders-suzgec", "Alana göre bak", "Ne aradığını bilmiyorsan bir alan seç, o alanın dersleri kalsın."),
  a("hesap", "Hesap zorunlu değil", "Hemen çözmeye başlayabilirsin. Giriş yaparsan ilerlemen her cihazda seninle gelir."),
  YARDIM,
];

// Bir pratiği ilk kez açana sitenin özeti
export const ILK_TUR: Adim[] = [
  a(["menu", "menu-dugmesi"], "Her şey menüde", "Konu anlatımları, soru havuzu, karma test ve tekrar buradan açılır."),
  a("gorunum", "Görünümü ayarla", "Yazı boyutunu ve temayı buradan değiştir."),
  a("hesap", "Hesap zorunlu değil", "Hemen soru çözebilirsin. Giriş yaparsan ilerlemen her cihazda seninle gelir."),
  YARDIM,
];

const MENU = a(["menu", "menu-dugmesi"], "Öbür ekranlar", "Dersler, sorular, tekrar ve ilerleme sayfalarına buradan geçersin.");
const MARKA = a("marka", "Derslere dön", "Pratikler'e basınca bütün derslerin listesi açılır.");

const EKRANLAR: Record<Route["page"], Ekran> = {
  pratik: {
    ad: "Karma test",
    ozet: "Seçtiğin ünitelerden karışık sorular çözersin. Sıra ve şıklar her testte değişir.",
    adimlar: [
      a("karma-unite", "Üniteleri seç", "Yalnızca bazı ünitelerden çözmek istersen işaretle; işaretlemezsen hepsinden sorulur."),
      a("karma-kaynak", "Testi değiştir", "Kaynağı, soru sayısını ve soruların sırasını buradan seçersin."),
      a("karma-basla", "Testi başlat", "Tek basışla karışık sorular gelir."),
      a("karma-durum", "Testin durumu", "Her soru bir çizgidir: doğru tam boy, yanlış yarım boy olur. Testi buradan erken bitirebilirsin."),
      a("karma-gezinti", "Sorular arasında geç", "Önceki soruya dön ya da bu soruyu boş geç."),
      a("karma-sonuc", "Test sonucu", "Kaç doğru yaptığını, en zayıf üniteni ve yanlışlarını burada görürsün."),
    ],
  },
  sorular: {
    ad: "Soru havuzu",
    ozet: "Pratiğin bütün açık soruları burada. Doğru çözdüklerin listeden kalkar.",
    adimlar: [
      a("konu-secici", "Ünite ve konu", "Yalnızca bir ünitenin ya da konunun sorularını göster."),
      a("soru-durum", "Çözme durumu", "Çözmediklerin, yanlışların ve doğruların arasında geçiş yap."),
      a("soru-suzgec", "Süz ve ara", "Soru türü ve zorluk seç ya da soru metninde ara."),
      a("soru-ust", "Sorunun bilgileri", "Kaynağı, ünitesi ve zorluğu burada yazar. Cevabını verince açıklaması altta açılır."),
    ],
  },
  ders: {
    ad: "Konu anlatımları",
    ozet: "Her ünite kısa bölümlerle anlatılır ve kısa bir testle biter.",
    adimlar: [
      a("seviye", "Nereden başlayacağını bul", "Kısa seviye testini çöz, sana uygun başlangıç ünitesini önersin."),
      a("ders-devam", "Kaldığın yer", "Son okuduğun bölümden devam et."),
      a("ders-satiri", "Bir ünite aç", "Üniteye basınca anlatımı açılır. Bitirdiğin bölümler satırında görünür."),
      a("ders-icindekiler", "Ünitenin bölümleri", "İstediğin bölüme buradan atla."),
      a("bolum-sonu", "Bölümü bitir", "Okuduğun bölümü işaretle, ilerlemen ders listesinde görünsün."),
      a("ders-gezinti", "Öbür üniteler", "Önceki ya da sonraki üniteye geç."),
    ],
  },
  final: {
    ad: "Final çalışma",
    ozet: "Finalde önce hangi konuya bakacağını sırayla gösterir.",
    adimlar: [a("final-konu", "Çalışma sırası", "En üstten başla: önce konuyu oku, sonra o konunun final sorularını çöz.")],
  },
  "bilgi-notu": {
    ad: "Bilgi notu",
    ozet: "Dersin en önemli ayrıntıları tek bir A4'ün önünde ve arkasında.",
    adimlar: [a("not-yazdir", "Yazdır ya da indir", "Çift taraflı yazdır. PDF istersen yazdırma penceresinde hedefi PDF seç.")],
  },
  lab: {
    ad: "Sanal Lab",
    ozet: "Konuları değerleri değiştirip sonucu izleyerek denersin.",
    adimlar: [
      a("lab-deney", "Bir deney aç", "Satıra basınca deney açılır, kurulum gerekmez."),
      a("lab-gezinti", "Öbür deneyler", "Önceki ya da sonraki deneye geç."),
    ],
  },
  matstudio: {
    ad: "MatStudio",
    ozet: "Betik yazıp tarayıcıda çalıştırdığın ortam.",
    adimlar: [
      a("matstudio-araclar", "Çalıştır", "Betiğini çalıştır, dosyalarını ve panel düzenini buradan yönet."),
      a("panel-editor", "Editör", "Betiğini buraya yaz. Paneli başlığından tutup taşıyabilirsin."),
      a("panel-command", "Komut penceresi", "Çıktılar burada görünür; tek satırlık komutları da buraya yazarsın."),
      a("panel-figure", "Şekiller", "Çizdirdiğin grafikler burada açılır."),
      a("panel-workspace", "Değişkenler", "Betiğin oluşturduğu değişkenleri ve değerlerini gösterir."),
    ],
  },
  simulasyon: {
    ad: "Simülasyon alanı",
    ozet: "VHDL yazar, benzetimini tarayıcıda çalıştırırsın.",
    adimlar: [
      a("sim-araclar", "Kontrol et ve çalıştır", "Önce sözdizimini kontrol et, sonra simülasyonu çalıştır."),
      a("panel-sources", "Dosyalar", "Tasarım ve testbench dosyaların burada durur."),
      a("panel-editor", "Editör", "Seçtiğin dosyayı burada düzenle. Paneli başlığından tutup taşıyabilirsin."),
      a("panel-waves", "Dalga ekranı", "Simülasyon bitince sinyaller burada çizilir."),
      a("panel-bottom", "Mesajlar", "Hatalar ve simülatörün çıktısı burada görünür."),
    ],
  },
  sandbox: {
    ad: "Git sandbox",
    ozet: "Komutlar tarayıcındaki sanal bir depoda çalışır, bilgisayarındaki dosyalara dokunmaz.",
    adimlar: [
      a("sandbox-kip", "Serbest alan ya da görev", "İstediğini dene ya da hedefi belli bir görev seç."),
      a("panel-terminal", "Terminal", "Git komutlarını buraya yaz."),
      a("panel-grafik", "Commit grafiği", "Her komuttan sonra dalların ve commit'lerin son hâlini gösterir."),
      a("panel-alanlar", "Üç alan", "Dosyalarının çalışma dizininde, hazırlık alanında ve depoda nasıl durduğunu gösterir."),
    ],
  },
  mesajlasma: {
    ad: "Mesajlaşma simülatörü",
    ozet: "Kendi mesajlaşma uygulamanı tasarlar, kimin neyi görebildiğini izlersin.",
    adimlar: [
      a("ms-sekmeler", "Bölümler", "Tasarım, sohbet ve saldırgan ekranları arasında geç."),
      a("ms-tasarim", "Tasarım", "Şifreleme ve yedekleme ayarlarını seç ya da hazır bir ayarla başla."),
      a("ms-sohbet", "Sohbet", "Mesaj gönder, seçtiğin ayarlarla nasıl iletildiğini gör."),
      a("ms-saldirgan", "Saldırgan gözü", "Bir saldırgan seç ve mesajlarından neleri okuyabildiğine bak."),
    ],
  },
  sprint: {
    ad: "Sprint simülatörü",
    ozet: "Bir Scrum takımını Sprint Sprint yönetir, kararlarının sonucunu görürsün.",
    adimlar: [
      a("sprint-gorevler", "Oyun seç", "Bir görev seç ya da serbest oyunla başla."),
      a("sprint-asama", "Neredesin", "Sprint'i ve aşamayı gösterir. Oyunu buradan yeniden başlatabilirsin."),
    ],
  },
  atolye: {
    ad: "Backlog Atölyesi",
    ozet: "Bir müşteri isteğini Sprint'e hazır bir backlog'a çevirirsin.",
    adimlar: [
      a("atolye-gorevler", "Görev seç", "Sırayla ilerle ya da serbest çalış."),
      a("atolye-backlog", "Backlog", "Epic, feature ve story'lerin burada durur. Düzenlemek için birine bas."),
      a("atolye-takim", "Takımla tahmin et", "Seçtiğin story'yi takım burada puanlar."),
    ],
  },
  cikmis: {
    ad: "Çıkmış sorular",
    ozet: "Geçmiş sınavları deneme gibi ya da soru soru çözersin.",
    adimlar: [
      a("cikmis-sinav", "Bir sınav aç", "Sınava basınca soruları açılır."),
      a("cikmis-duzen", "Nasıl çözeceğini seç", "Denemede sonuç en sonda çıkar, soru soru düzeninde hemen görürsün."),
      a("cikmis-bitir", "Sınavı bitir", "Bitirince cevapların kontrol edilir ve sonucun çıkar."),
    ],
  },
  ilerleme: {
    ad: "İlerlemem",
    ozet: "Ne kadar çalıştığını ve hangi konuda zayıf olduğunu gösterir.",
    adimlar: [
      a("il-bugun", "Bugünkü hedefin", "Günlük soru hedefine ne kadar kaldığını gösterir."),
      a("il-ozet", "Özet", "Çözdüğün sorular, isabetin ve günlük serin."),
      a("il-unite", "Ünite ünite durum", "Bir konunun adına basınca soruları açılır."),
    ],
  },
  tekrar: {
    ad: "Tekrar",
    ozet: "Yanlış yaptığın sorular ertesi gün buraya düşer, doğru bildikçe daha seyrek gelir.",
    adimlar: [
      a("tekrar-gunluk", "Günlük sayı", "Bir günde kaç soru tekrar edeceğini seç."),
      a("tekrar-kutular", "Kutular", "Doğru bildiğin soru sonraki kutuya geçer, yanlış bilirsen ilk kutuya döner."),
      a("tekrar-takvim", "Önündeki günler", "Hangi gün kaç sorunun geleceğini gösterir."),
    ],
  },
  hakkinda: { ad: "Hakkında", ozet: "Pratiğin kaynakları, sürümleri ve hazırlayanı burada yazar.", adimlar: [] },
  tanitim: { ad: "Nasıl kullanılır", ozet: "Sitenin bölümlerini ve önerilen çalışma sırasını anlatır.", adimlar: [] },
  sss: {
    ad: "Sık sorulan sorular",
    ozet: "En çok sorulanların kısa cevapları.",
    adimlar: [a("sss-soru", "Cevabı aç", "Soruya basınca cevabı altında açılır.")],
  },
  yenilikler: {
    ad: "Yenilikler",
    ozet: "Sitede ne değiştiğini en yeniden eskiye listeler.",
    adimlar: [a("yenilik", "En son değişiklik", "Tarihi ve neyin değiştiği her kayıtta yazar.")],
  },
  terimler: {
    ad: "Terimler",
    ozet: "Dersin kavramları, İngilizceleri ve kısa anlamları.",
    adimlar: [a("terim-ara", "Terim ara", "Türkçesini ya da İngilizcesini yaz.")],
  },
  gizlilik: { ad: "Gizlilik", ozet: "Hangi bilgilerin neden saklandığını ve nasıl sildireceğini anlatır.", adimlar: [] },
  giris: {
    ad: "Giriş",
    ozet: "Hesabınla girersen ilerlemen her cihazda aynı olur.",
    adimlar: [a("form-gonder", "Bilgilerini gönder", "Alanları doldurduktan sonra bu düğmeye bas.")],
  },
  kayit: {
    ad: "Kayıt",
    ozet: "Tek hesap bütün derslerde geçerlidir. Misafirken çözdüklerin de hesabına geçer.",
    adimlar: [a("form-gonder", "Kaydını tamamla", "Alanları doldurduktan sonra bu düğmeye bas.")],
  },
  "sifre-sifirla": {
    ad: "Parola sıfırlama",
    ozet: "Parolanı unuttuysan e-posta adresinle yenisini belirlersin.",
    adimlar: [a("form-gonder", "Devam et", "Alanları doldurduktan sonra bu düğmeye bas.")],
  },
  profil: {
    ad: "Profil",
    ozet: "Bir kullanıcının bu dersteki çalışmasını gösterir.",
    adimlar: [
      a("profil-ust", "Kim olduğu", "Avatarı, adı ve çözdüğü soruların özeti."),
      a("profil-konular", "Konular", "Her konuda ne kadar ilerlendiğini gösterir."),
    ],
  },
  ayarlar: {
    ad: "Ayarlar",
    ozet: "Profilini, hesabını ve bildirimlerini buradan yönetirsin.",
    adimlar: [a("ayar-sekmeleri", "Ayar bölümleri", "Profil, hesap, bildirim ve hesap silme ayarları ayrı sekmelerdedir.")],
  },
  oner: {
    ad: "Soru öner",
    ozet: "Kendi sorunu yazıp gönderirsin. Onaylanırsa adınla birlikte havuza girer.",
    adimlar: [
      a("oner-gorunum", "Form ve önizleme", "Yazarken önizlemeye geçip sorunun nasıl göründüğüne bak."),
      a("oner-onizleme", "Önizleme", "Sorun öğrenciye böyle görünecek."),
      a("oner-gonder", "Gönder", "Eksik alan kalmayınca düğme açılır."),
      a("onerilerim", "Önerilerim", "Gönderdiğin soruların durumunu buradan izle."),
    ],
  },
  mesajlar: {
    ad: "Mesajlar",
    ozet: "Sitenin yöneticisine buradan yazarsın.",
    adimlar: [
      a("mesaj-yaz", "Yeni mesaj", "Hata bildirimi, ders isteği ya da sorun için yaz."),
      a("mesaj-liste", "Yazışmaların", "Cevaplar burada görünür."),
    ],
  },
  yonetim: {
    ad: "Yönetim",
    ozet: "Yöneticilerin siteyi yönettiği bölüm.",
    adimlar: [
      a("yonetim-sekmeler", "Bölümler", "Bekleyen işi olan bölümün yanında sayısı yazar."),
      a("yonetim-ozet", "Genel durum", "Bütün pratiklerin sayıları bir arada."),
      a("yonetim-ayarlar", "Pratik ayarları", "Açık üniteleri ve duyuruyu buradan değiştirirsin."),
      a("ajan-durumu", "Yerel ajan", "Claude işlerini yapan ajanın çalışıp çalışmadığını gösterir."),
      a("claude-istek", "Claude'a iş ver", "Ne istediğini yaz, iş sıraya girer."),
      a("claude-isler", "İşler", "Süren ve biten işler; birine basınca günlüğü açılır."),
    ],
  },
  sinavlar: {
    ad: "Sınav hazırla",
    ozet: "Öğretim üyeleri sitedeki sorulardan sınav kağıdı hazırlar.",
    adimlar: [
      a("sinav-yeni", "Yeni sınav", "Boş bir kağıtla başla. Değişiklikler kendiliğinden kaydedilir."),
      a("sinav-satiri", "Sınavların", "Açmak için adına bas; kopyalayıp yeni bir sınava da çevirebilirsin."),
      a("sinav-sekmeler", "Kağıdı kur", "Soruları seç, kağıt ayarlarını yap, grupları ve soru havuzunu oluştur."),
      a("sinav-onizleme", "Önizleme", "Gruplar ve cevap anahtarı arasında geç."),
      a("sinav-indir", "Kağıdı al", "PDF olarak indir ya da doğrudan yazdır."),
    ],
  },
  havuz: {
    ad: "Hocanın soru havuzu",
    ozet: "Hocanın senin için seçtiği sorular.",
    adimlar: [a("havuz-basla", "Çalışmaya başla", "Havuza girince sorular, karma test ve tekrar yalnızca bu sorularla çalışır.")],
  },
  kademe: {
    ad: "Sınıfın dersleri",
    ozet: "Bu sınıfın bütün dersleri bir arada.",
    adimlar: [a("kademe-ders", "Bir ders aç", "Derse basınca konu anlatımları ve soruları açılır.")],
  },
  bulunamadi: { ad: "Sayfa bulunamadı", ozet: "Bu adreste bir sayfa yok.", adimlar: [] },
};

// Çatının kendi ekranları; öbür adreslerde ders arama ekranı görünür (App.tsx, CatiApp)
const CATI_EKRANLARI: Route["page"][] = ["giris", "kayit", "sifre-sifirla", "gizlilik", "ayarlar", "mesajlar", "yonetim", "kademe"];
export const katalogMu = (page: Route["page"]) => !CATI_EKRANLARI.includes(page);

// O an ekranda hedefi olan adımlar
export function ekranTuru(page: Route["page"], cati: boolean, gorunur: (hedef: Adim["hedef"]) => boolean): Adim[] {
  const suz = (liste: Adim[]) => liste.filter((x) => gorunur(x.hedef));
  if (cati && katalogMu(page)) return suz(KATALOG);
  const e = EKRANLAR[page];
  const kendi = suz(e.adimlar);
  // Anlatacak başka bir şey yoksa tur gezinmeyi gösterir
  return [...suz([a("baslik", e.ad, e.ozet)]), ...(kendi.length ? kendi : suz([MENU, MARKA]))];
}

export const TUM_EKRANLAR = Object.keys(EKRANLAR) as Route["page"][];
export const TUM_ADIMLAR: Adim[] = [...KATALOG, ...ILK_TUR, MENU, MARKA, ...Object.values(EKRANLAR).flatMap((e) => e.adimlar)];
