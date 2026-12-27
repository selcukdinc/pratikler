import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_7: Ders = {
  hafta: 7,
  donem: "final",
  baslik: "ÇKA Çözümlü Örnekler ve Uygulama",
  ozet: "Bias'lı ve momentumlu XOR örneği, 2020 finalindeki 2-2-2 ağının çözüm kalıbı, performans, ezberleme ve ağ kurarken verilen kararlar.",
  bolumler: [
    {
      baslik: "Bias'lı XOR ağı",
      metin: md(`
**Neden önemli?** Sunumdaki ikinci örnek. Bias ve momentumun hesaba nasıl girdiğini gösterir.

[[G-H7-01]]

$\\lambda = 0.5$, $\\alpha = 0.8$. İlk örnek $(0, 0)$, beklenen 0. Girdiler 0 olduğu için ara elemanların NET'i yalnızca bias'tan gelir.

| Bağ | Ağırlık |
|---|---|
| bias → 1. ara | 0.3412 |
| bias → 2. ara | −0.1152 |
| 1. ara → çıktı | 0.1647 |
| 2. ara → çıktı | 0.7526 |
| bias → çıktı | −0.9934 |

> **Örnek: birinci örneğin adımı.**
>
> Ara çıktılar: $\\sigma(0.3412) \\approx 0.5845$, $\\sigma(-0.1152) \\approx 0.4712$.
>
> Çıktı: $NET \\approx -0.5425$, $\\text{Ç} \\approx 0.3676$, $E = -0.3676$, $\\delta \\approx -0.0855$.
>
> Ara δ'lar: $-0.0034$ ve $-0.0160$.
>
> Yeni ağırlıklar: 1. ara → çıktı $0.1398$, 2. ara → çıktı $0.7325$, bias → çıktı $-1.0362$, bias → 1. ara $0.3395$, bias → 2. ara $-0.1232$. Girdilerden gelen ağırlıklar değişmez.

**Sonraki örnekte momentum:** ikinci örnekte 1. ara → çıktı bağının değişimi, yeni delta kısmına önceki değişimin ($-0.0250$) $0.8$ katı eklenerek bulunur.

> **Sık hata:** Girdi 0 diye bias ağırlığını da değiştirmemek. Bias'ın girişi 1'dir, δ sıfır değilse **her zaman** değişir.
`),
      dene: ["ys-u7-xor-ileri", "ys-u7-xor-momentum"],
    },
    {
      baslik: "Final kalıbı: 2-2-2 ağı",
      metin: md(`
**Neden önemli?** 2020 finalinin 4. ve 5. sorusu (toplam 40 puan): verilen ağda **toplam hatayı** bul, sonra **bütün ağırlıkları** güncelle. Aynı sıra her sayıyla işler.

1. Şekli çiz, her okun üstüne ağırlığını yaz.
2. Ara NET ve çıktıları bul.
3. Çıktı NET ve çıktılarını bul.
4. $E_m = B_m - \\text{Ç}_m$ ve $TH = \\frac{1}{2}\\sum E_m^2$.
5. $\\delta_m = \\text{Ç}_m(1 - \\text{Ç}_m)E_m$.
6. $\\delta_j = \\text{Ç}_j(1 - \\text{Ç}_j)\\sum_m\\delta_m W_{jm}$ (eski $W$ ile).
7. Dört $W$ ve dört $A$ ağırlığını güncelle.

> **Örnek: $x = (2, 1)$, $B = (1, 0)$, $\\lambda = 0.5$, bias yok.** $A_{11} = 0.2$, $A_{12} = 0.4$, $A_{21} = 0.3$, $A_{22} = -0.1$; $W_{11} = 0.6$, $W_{12} = 0.1$, $W_{21} = -0.2$, $W_{22} = 0.5$.
>
> **Ara:** $NET_1 = 0.2 \\cdot 2 + 0.3 \\cdot 1 = 0.7$, $NET_2 = 0.4 \\cdot 2 - 0.1 \\cdot 1 = 0.7$; ikisinin de çıktısı $0.6682$.
>
> **Çıktı:** $NET_1 = 0.4 \\cdot 0.6682 \\approx 0.2673$, $\\text{Ç}_1 \\approx 0.5664$; $NET_2 = 0.6 \\cdot 0.6682 \\approx 0.4009$, $\\text{Ç}_2 \\approx 0.5989$.
>
> **Hata:** $E = (0.4336, -0.5989)$, $TH = \\frac{1}{2}(0.1880 + 0.3587) \\approx 0.2733$.
>
> **Çıktı δ:** $0.1065$ ve $-0.1439$. **Ara δ:** $0.0110$ ve $-0.0207$.
>
> **Yeni W:** $W_{11} = 0.6356$, $W_{12} = 0.0519$, $W_{21} = -0.1644$, $W_{22} = 0.4519$.
>
> **Yeni A:** $A_{11} = 0.2110$, $A_{12} = 0.3793$, $A_{21} = 0.3055$, $A_{22} = -0.1103$.

**Hızlı denetim:** beklenen 1 olan çıktıya giden ağırlıklar artmalı, beklenen 0 olana gidenler azalmalıdır (ara çıktılar pozitif olduğu için). İşaret tutmuyorsa $E$'yi ters almışsındır.

> **Sık hata:** Aynı ara elemana giden iki ağırlığı aynı miktarda değiştirmek. $\\Delta A_{kj} = \\lambda\\delta_j x_k$; girdiler farklıysa değişimler de farklıdır.
`),
      dene: ["ys-f20-4", "ys-f20-5"],
    },
    {
      baslik: "Performans ve ezberleme",
      metin: md(`
**Neden önemli?** Eğitim hatasının küçük olması ağın iyi olduğunu göstermez; başarım **görülmemiş** örneklerle ölçülür.

$$P = \\frac{D}{T} \\times 100$$

$D$ test setinde doğru cevaplanan, $T$ test setindeki toplam örnek sayısıdır. Örneğin 80 test örneğinin 60'ı doğruysa $P = 75$.

Ağ eğitim setinde %100, test setinde %10-20 başarılıysa öğrenmemiş, **ezberlemiştir**.

[[G-H7-03]]

Eğitim uzadıkça eğitim hatası düşmeyi sürdürür, test hatası bir noktadan sonra yeniden artar. Ezberleme o noktada başlar.

> **Sık hata:** Performansı eğitim setiyle hesaplamak. $D$ ve $T$'nin ikisi de **test setinden** sayılır.
`),
      dene: ["ys-u7-p"],
    },
    {
      baslik: "Örnekler, sayısal gösterim, ölçekleme",
      metin: md(`
**Neden önemli?** Ağ yalnızca kendisine gösterileni öğrenir. Kötü seçilmiş ya da ölçeklenmemiş veri, iyi bir ağı da başarısız kılar.

- **Örnek seçimi:** örnekler problem uzayının **her bölgesinden** gelmeli ve onu temsil etmelidir.
- **Sayısal gösterim:** sayısal olmayan özellikler sayıya çevrilir. Çıktı sayısal değilse beklenenle farkı, yani hata hesaplanamaz.
- **Ölçekleme:** girdi ve çıktılar benzer aralıklara getirilir. Büyük girdiler sigmoidi doyurur, büyük sayılı bir özellik ötekileri bastırır.

En sık kullanılan ölçekleme min-max'tır: $x' = \\frac{x - x_{min}}{x_{max} - x_{min}}$. Türetilişi ve z-skor, Biyomedikal dersindedir: [Biyomedikal, 5. ünite](/biyomedikal/ders/5).

> **Dikkat:** Sigmoid çıktı 0 ile 1 arasındadır. Beklenen değer 250 ise ağ ona hiç ulaşamaz; **çıktıyı da** ölçekle, sonucu geri çevir.
`),
      dene: ["ys-u7-olcek"],
    },
    {
      baslik: "Başlangıç değerleri ve katsayılar",
      metin: md(`
**Neden önemli?** Aynı ağ, aynı veri, farklı başlangıç: farklı sonuç. Nedeni hata eğrisinin biçimidir.

[[G-H7-02]]

Eğrinin birçok çukuru (yerel çözüm) vardır. Başlangıç ağırlıkları hangi çukura inileceğini belirler. Kabul edilebilir hatanın altında kalan bir çukur yeterli olabilir; mutlaka en dipteki gerekmez.

| Katsayı | Çok küçük | Çok büyük |
|---|---|---|
| Öğrenme ($\\lambda$) | öğrenme süresi uzar | ağ yerel çözümler arasında dolaşır |
| Momentum ($\\alpha$) | yerel çözümden kurtulmak zorlaşır | tek bir çözüme yerleşmek zorlaşır |

> **Sık hata:** İki satırı karıştırmak. Öğrenme katsayısı **adımın boyunu**, momentum **önceki adımın etkisini** ayarlar.
`),
      dene: ["ys-u7-lambda-buyuk", "ys-u7-baslangic"],
    },
    {
      baslik: "Örnek sunumu, güncelleme ve durdurma",
      metin: md(`
**Neden önemli?** Epok, iterasyon ve güncelleme sayısı kısa hesap sorularının konusudur.

**Örneklerin sunulması:** sıralı (hep aynı sırayla) ya da rastgele.

**Ağırlıkların değiştirilme zamanı:**

| Yöntem | Ne zaman | 100 örnek, 4 epok |
|---|---|---|
| Pattern based | her örnekten sonra | 400 güncelleme |
| Batch based (20'lik) | belirli sayıda örnekten sonra | 20 güncelleme |
| Epoch based | bütün set bitince | 4 güncelleme |

**Durdurma:**

1. Hata belirlenen değerin altına düşünce
2. Belirlenen iterasyon sayısı tamamlanınca

> **İpucu:** İki kriter birlikte kullanılır: birincisi hedefe ulaşınca durdurur, ikincisi hedefe hiç ulaşılamazsa eğitimin sonsuza kadar sürmesini önler.
`),
      dene: ["ys-u7-guncelleme-sayisi"],
    },
    {
      baslik: "Ara katmanın boyutu: büyütme ve budama",
      metin: md(`
**Neden önemli?** Kaç ara eleman gerektiğini veren formül yoktur, ama aramanın iki düzenli yolu vardır.

- **Büyütme:** küçük bir ağdan başla, eğitim sırasında eleman **ekle**.
- **Budama** (ağın budanması): büyük bir ağdan başla, eğitim sırasında elemanları tek tek **çıkar**.

Az eleman problemi öğrenemez, fazla eleman ezberlemeye yatkındır. Karar tasarımcının tecrübesine ve denemelere dayanır.

ÇKA'nın yaygın kullanıldığı işler: sınıflandırma, tahmin, tanıma, yorumlama ve teşhis.

> **Örnek:** 10 ara elemanla başlayıp her seferinde bir eleman çıkarıyorsun. Test başarımı 6 elemana kadar aynı kalıyor, 5'te düşüyor. Uygun boyut 6'dır: aynı işi yapan **en küçük** ağ.
`),
      dene: ["ys-u7-budama"],
    },
  ],
  test: ["ys-u7-b-ileri", "ys-u7-b-th", "ys-u7-b-cikti-agirlik", "ys-u7-b-ara-agirlik", "ys-u7-eski-agirlik", "ys-u7-xor-bias", "ys-u7-ezber", "ys-u7-momentum-kucuk", "ys-u7-durdurma", "ys-u7-ara-katman"],
};
