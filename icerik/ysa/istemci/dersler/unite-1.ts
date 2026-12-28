import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  donem: "vize",
  baslik: "Yapay Zekâ ve YSA'ya Giriş",
  ozet: "Yapay zekâ, uzman sistem ve makine öğrenmesinin farkı; YSA'nın tanımı, 1940'lardan 1986'ya tarihi, güçlü yanları ve dezavantajları.",
  bolumler: [
    {
      baslik: "Yapay zekâ teknolojileri",
      metin: md(`
**Neden önemli?** 2020 vizesinin ilk sorusu "Yapay zekâ nedir, yapay sinir ağı nedir?" idi. İki kavramın sınırını bilmek için önce yapay zekânın öteki kollarını görmek gerekir.

**Yapay zekâ**, canlı bir organizmadan yararlanmadan, tamamen yapay araçlarla insan gibi davranan makineler geliştirme teknolojisidir. Tek bir yöntem değil, bir çatı addır.

**Uzman sistem**, bir uzmanın bilgisini kurallara döküp problemi onun gibi çözen programdır. Dört temel elemanı vardır:

1. Bilginin temin edilmesi
2. Bilgi tabanı
3. Çıkarım mekanizması
4. Kullanıcı arabirimi

**Makine öğrenmesi** ise kuralı insana yazdırmaz; örneklerden bir model çıkarır. Model, özellik değerlerini girdi alır ve örneğin sınıfını tahmin eder. Hedef eğitim kayıtlarını ezberlemek değil, **daha önce görülmemiş kayıtları** doğru tahmin etmektir. YSA makine öğrenmesinin bir koludur.

[[G-H1-01]]

> **Sık hata:** Uzman sistemi "öğrenen program" sanmak. Uzman sistemde kural insandan gelir; makine öğrenmesinde veriden çıkarılır.
`),
      dene: ["ys-u1-uzman-fark"],
    },
    {
      baslik: "YSA nedir, nerede kullanılır?",
      metin: md(`
**Neden önemli?** Sınavda tanım istendiğinde iki şey aranır: **biyolojik esin** ve **örneklerden öğrenme**.

**Yapay sinir ağı (YSA)**, insan beyninin öğrenme yoluyla yeni bilgi türetme yeteneğini bilgisayara kazandırmak için geliştirilen, birbirine ağırlıklı bağlarla bağlı basit **işlem elemanlarından** oluşan bilgisayar sistemidir. Ağ, çözüm adımları yazılarak değil, örnekler gösterilerek kurulur.

YSA'nın başarıyla yaptığı işler: öğrenme, ilişkilendirme, sınıflandırma, genelleme, özellik belirleme ve optimizasyon.

Uygulama alanlarından bazıları: optik karakter okuma, görüntü tanıma, tıp, bankacılık ve finans, haberleşme, otomasyon ve kontrol, robotik, güvenlik ve savunma, veri madenciliği.

> **İpucu:** Tanım sorusunda bir cümle yapay zekâya (çatı ad), bir cümle YSA'ya (beyinden esin), bir cümle de öğrenmenin nasıl olduğuna (ağırlıkların değişmesi) ayır.
`),
      dene: ["ys-d1-23"],
    },
    {
      baslik: "YSA'nın tarihi",
      metin: md(`
**Neden önemli?** Tarih soruları hep aynı eşleştirmeyi ister: yıl, kişi, katkı. Ayrıca derste görülecek ağların sırası da budur.

| Yıl | Kim | Katkı |
|---|---|---|
| 1940'lar | McCulloch ve Pitts | Biyolojik nöronun temel işlevi basit bir eşik cihazıyla modellenebilir |
| 1949 | Hebb | Hücre düzeyinde öğrenme: birlikte çalışan hücrelerin bağı güçlenir |
| 1958 | Rosenblatt | Tek katmanlı ilk model: perceptron |
| 1960'lar | Widrow ve Hoff | ADALINE modeli ve beklenen/gerçek çıkış farkını kullanan **delta** kuralı |
| 1969 | Minsky ve Papert | Basit perceptron XOR'u çözemez; çalışmalar yıllarca yavaşlar |
| 1982 | Hopfield | Geri beslemeli model; **çağdaş YSA dönemi** başlar |
| 1986 | Rumelhart ve arkadaşları | Hatanın geriye yayılması; çok katmanlı ağlar XOR'u çözer |

[[G-H1-02]]

> **Sık hata:** 1969'daki sonucu "sinir ağları XOR'u çözemez" diye genellemek. Kanıt yalnızca **tek katmanlı** ağ içindir; ara katman eklenince problem çözülür ([7. ünite](/ysa/ders/7)).
`),
      dene: ["ys-u1-sira", "ys-u1-delta-kim"],
    },
    {
      baslik: "Genel özellikler",
      metin: md(`
**Neden önemli?** "Hangisi YSA'nın özelliği değildir?" sorusunda yanlış şık çoğunlukla bir özelliğin tersidir: "eksik bilgiyle çalışamaz" gibi.

- **Öğrenme biçimi:** makine öğrenmesi yapar; bilinen programlama yöntemlerine benzemez, çözüm adımları yazılmaz.
- **Bilgi:** bağlantılarda saklanır; bellek bütün ağa **dağıtıktır**.
- **Genelleme:** görmediği örnekler hakkında bilgi üretir.
- **Örüntü işleri:** ilişkilendirme, sınıflandırma ve eksik bir örüntüyü **tamamlama**.
- **Eksik ve belirsiz bilgi:** eğitimden sonra eksik ya da tam olmayan girdiyle de sonuç üretir.
- **Hata toleransı:** birkaç bağlantı bozulsa da ağ çalışır.
- **Dereceli bozulma:** başarım birden sıfırlanmaz, yavaş yavaş düşer.
- **Kendini düzenleme:** danışmansız ağlar örnekleri kendi gruplar.
- **Sayısal çalışma:** yalnızca sayısal bilgiyle çalışır.

Kullanmadan önce ağın **eğitilmesi ve test edilmesi** gerekir.

> **Örnek:** Bir harf görüntüsünün köşesi silinmiş olsun. Klasik bir "piksel piksel karşılaştır" programı eşleşme bulamaz; harflerle eğitilmiş ağ eldeki piksellere bakıp en yakın harfi söyler. Bu, örüntü tamamlama ve eksik bilgiyle çalışmadır.
`),
      dene: ["ys-u1-dereceli", "ys-d1-9"],
    },
    {
      baslik: "Dezavantajlar",
      metin: md(`
**Neden önemli?** Dezavantajların ortak noktası şudur: YSA'da pek çok karar için **kesin kural yoktur**.

- **Ağ yapısı:** kaç ara katman, kaç eleman? Deneme yanılmayla bulunur.
- **Parametreler:** öğrenme ve momentum katsayısı için de standart yoktur.
- **Gösterim:** problem **sayıya** çevrilmelidir ve bu çevirme başarımı doğrudan etkiler. "Kırmızı, mavi, yeşil" bilgisi ağa örneğin $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ olarak verilir.
- **Eğitimin bitişi:** hatanın belirli bir değerin altına inmesi yeterli sayılır; en iyi durma anını veren bir yöntem yoktur.
- **Açıklanamama:** ağ bir sonuca neden ve nasıl vardığını söylemez. Sunuma göre **en önemli sorun** budur; ağa olan güveni azaltır.

> **Dikkat:** "Belirsiz bilgiyi işleyebilir" bir **avantaj**, "davranışı açıklanamaz" bir **dezavantajdır**. İkisi de belirsizlikle ilgili göründüğü için karıştırılır.
`),
      dene: ["ys-u1-aciklanamaz"],
    },
  ],
  test: ["ys-u1-uzman-eleman", "ys-u1-mo-hedef", "ys-u1-mcculloch", "ys-u1-duraklama", "ys-d2-41", "ys-d1-16", "ys-u1-tamamlama", "ys-u1-topoloji", "ys-u1-sayisal"],
};
