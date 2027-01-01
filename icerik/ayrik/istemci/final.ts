// Final sayfasının konu listesi: içerik tekrarlanmaz, derslere ve sorulara yönlendirir.
// hafta: ünite, bolum: dersteki bölümün sırası (0'dan)
import type { FinalCalisma } from "../../../src/lib/icerik";

export const FINAL: FinalCalisma = {
  giris:
    "Kapsam, Kombinatorik ders kitabının ilk 8 bölümü (5. bölümden yalnız güvercin yuvası) ve vize konularıdır. Bu bilgi sınava hazırlanan bir öğrenciden geldi; kesin kapsamı hocanızdan doğrulayın. Önce kitabın sırasıyla sayma konuları, sonra vize tekrarı gelir. Sıra, sınavda ne çıkacağını göstermez.",
  konular: [
    { baslik: "Toplama, çarpma ve tümleyen", neden: "Sonraki bütün konular \"önce … sonra\" ile \"ya … ya da\" ayrımına dayanır.", hafta: 13, bolum: 1, kavramlar: ["u13-kural", "u13-tumleyen", "u13-dizi"] },
    { baslik: "Kısıtlı basamaklı sayılar", neden: "Sıfırın hem çift olması hem başa gelememesi durumlara ayırmayı gerektirir.", hafta: 13, bolum: 2, kavramlar: ["u13-basamak"] },
    { baslik: "Fonksiyon, alt küme ve bölen sayısı", neden: "Üçü de \"her eleman için kaç seçenek var?\" sorusudur.", hafta: 13, bolum: 3, kavramlar: ["u13-fonksiyon", "u13-bolen"] },
    { baslik: "Permütasyon, blok ve boşluk, yuvarlak masa", neden: "Yan yana olma ile olmama ayrı yöntemle çözülür; karıştırmak en sık hatadır.", hafta: 14, bolum: 1, kavramlar: ["u14-perm", "u14-yanyana", "u14-daire"] },
    { baslik: "Kombinasyon ve koşullu seçim", neden: "\"En az bir\" sorusunda önce birini ayırmak aynı grubu defalarca sayar.", hafta: 14, bolum: 4, kavramlar: ["u14-komb", "u14-secim"] },
    { baslik: "Tekrarlı permütasyon ve kafes yolları", neden: "Kafes yolu da özdeş harfleri dizmektir; tek formül ikisine de yeter.", hafta: 15, bolum: 0, kavramlar: ["u15-ozdes", "u15-kafes"] },
    { baslik: "Yıldız ve çubuk, tam sayı çözümleri", neden: "Sıfıra izin verilip verilmediği cevabı değiştirir.", hafta: 15, bolum: 3, kavramlar: ["u15-yildiz", "u15-denklem"] },
    { baslik: "Dağıtım ve gruplara ayırma", neden: "Grupların adı yoksa aynı boydakilerin yer değişimine bölünür.", hafta: 16, bolum: 1, kavramlar: ["u16-dagitim", "u16-parcalanis"] },
    { baslik: "Güvercin yuvası", neden: "İspatın tamamı doğru yuvayı seçmektir; garanti sorularında en kötü durum aranır.", hafta: 17, bolum: 1, kavramlar: ["u17-ilke", "u17-garanti", "u17-uygulama"] },
    { baslik: "Binom ve multinom açılımı", neden: "Genel terimi yazıp üssü eşitlemek bütün katsayı sorularını çözer.", hafta: 18, bolum: 0, kavramlar: ["u18-binom", "u18-multinom"] },
    { baslik: "Binom özdeşlikleri ve iki yolla sayma", neden: "Uzun toplamlar Pascal, hokey sopası ya da Vandermonde ile tek katsayıya iner.", hafta: 18, bolum: 1, kavramlar: ["u18-ozdeslik"] },
    { baslik: "İçerme–dışlama: bölünebilme, üst sınır ve φ", neden: "Kesişimde çarpımı değil, en küçük ortak katı almak gerekir.", hafta: 19, bolum: 0, kavramlar: ["u19-iki-uc", "u19-uygulama"] },
    { baslik: "Örten fonksiyon ve düzensizlik", neden: "\"Herkese en az bir\" ile \"kimse kendininkini almasın\" iki hazır kalıptır.", hafta: 19, bolum: 2, kavramlar: ["u19-orten", "u19-duzensiz"] },
    { baslik: "İndirgeme bağıntısı kurma ve çözme", neden: "Son adıma bakıp durumlara ayırmak merdivenden dizgiye kadar aynı yöntemdir.", hafta: 20, bolum: 0, kavramlar: ["u20-kurma", "u20-cozme", "u20-dizgi"] },
    { baslik: "Doğrular, çemberler ve Hanoi", neden: "Her yeni doğrunun ya da diskin neyi değiştirdiği bağıntıyı doğrudan verir.", hafta: 20, bolum: 3, kavramlar: ["u20-geometri"] },
    { baslik: "Vize: şartlı ifade, karşıt, ters ve zıt-pozitif", neden: "Dört biçimden yalnız zıt-pozitif asıl ifadeye denktir.", hafta: 1, bolum: 1, kavramlar: ["u1-sartli", "u1-karsit", "u1-onerme", "u1-baglac"] },
    { baslik: "Vize: doğruluk tablosu ve bit işlemleri", neden: "Yanlış satırları saymak bütün tabloyu doldurmaktan kısadır.", hafta: 1, bolum: 2, kavramlar: ["u1-tablo", "u1-bit"] },
    { baslik: "Vize: çeviri, bulmaca ve mantık devreleri", neden: "Cümleyi sembole çevirmek sonraki bütün mantık konularının ilk adımıdır.", hafta: 2, bolum: 0, kavramlar: ["u2-ceviri", "u2-sistem", "u2-arama", "u2-bulmaca", "u2-devre"] },
    { baslik: "Vize: denklikler ve De Morgan", neden: "Aynı kurallar niceleyicilerde ve kümelerde yeniden karşına çıkar.", hafta: 3, bolum: 2, kavramlar: ["u3-totoloji", "u3-sat", "u3-demorgan", "u3-denklik"] },
    { baslik: "Vize: yüklemler ve niceleyiciler", neden: "∀ ile →, ∃ ile ∧ kullanılır; değil alınınca niceleyici değişir.", hafta: 4, bolum: 1, kavramlar: ["u4-yuklem", "u4-niceleyici", "u4-degil", "u4-ceviri"] },
    { baslik: "Vize: iç içe niceleyiciler", neden: "∀∃ ile ∃∀ farklı şeyler söyler.", hafta: 5, bolum: 0, kavramlar: ["u5-sira", "u5-ceviri", "u5-degil"] },
    { baslik: "Vize: çıkarım kuralları ve yanıltmacalar", neden: "Geçerli iki kalıp ile onlara benzeyen iki geçersiz kalıp ayırt edilmelidir.", hafta: 6, bolum: 0, kavramlar: ["u6-gecerli", "u6-kural", "u6-yanilgi", "u6-nicel"] },
    { baslik: "Vize: ispat yöntemleri", neden: "Doğrudan ispat tıkanınca zıt-pozitif, çelişki ya da durumlara ayırma denenir.", hafta: 7, bolum: 1, kavramlar: ["u7-terim", "u7-dogrudan", "u7-zitpozitif", "u7-celiski", "u7-cift", "u8-durum", "u8-varlik", "u8-teklik", "u8-karsi"] },
    { baslik: "Vize: kümeler ve küme işlemleri", neden: "∈ ile ⊆ ve ∅ ile {∅} farkı küçük görünür ama cevabı değiştirir.", hafta: 9, bolum: 0, kavramlar: ["u9-gosterim", "u9-altkume", "u9-nicelik", "u9-kuvvet", "u9-kartezyen", "u10-islem", "u10-ozdeslik", "u10-genel", "u10-bit"] },
    { baslik: "Vize: fonksiyonlar", neden: "Bire-bir ve örten olma, formüle değil tanım ve değer kümesine bağlıdır.", hafta: 11, bolum: 1, kavramlar: ["u11-tanim", "u11-birebir", "u11-orten", "u11-eslesme", "u11-ters", "u11-bileske", "u11-taban"] },
  ],
};
