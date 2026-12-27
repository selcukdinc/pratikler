import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_8: Ders = {
  hafta: 8,
  donem: "final",
  baslik: "SOM ve LVQ",
  ozet: "Kohonen'in öz düzenlemeli haritası, kazananın bulunması, komşuluk ve ağırlık güncelleme; LVQ'nun üç katmanı, yaklaştırma ve uzaklaştırma, LVQ2, cezalı LVQ ve LVQ-X.",
  bolumler: [
    {
      baslik: "SOM'un yapısı",
      metin: md(`
**Neden önemli?** Buraya kadarki ağlara doğru cevap söyleniyordu. SOM'a hiçbir şey söylenmez; örnekleri **kendisi gruplar**.

**Öz düzenlemeli harita (SOM)**, Kohonen'in beyindeki duyusal haritalardan esinlenerek geliştirdiği **danışmansız** ağdır. Sunuma göre 1972'de geliştirildi. İki katmanı vardır:

1. **Girdi katmanı**
2. İki boyutlu **Kohonen (çıktı) katmanı**

Her girdi, Kohonen katmanındaki bütün elemanlara bağlıdır. Elemanlar yarışır; kazananın çıktısı 1, ötekilerin 0 olur. Bu stratejiye **kazanan hepsini alır** (winner takes all) denir.

[[G-H8-01]]

> **Sık hata:** Kazanan dışındakilere −1 vermek. Bu stratejide ötekilerin çıktısı **0**'dır.
`),
      dene: ["ys-u8-wta"],
    },
    {
      baslik: "Kazananı bulma",
      metin: md(`
**Neden önemli?** SOM ve LVQ hesabının ilk yarısı budur. İki yöntemde "en iyi" ters yöndedir.

| Yöntem | Hesap | Kazanan |
|---|---|---|
| Ağırlıklı toplam | $y_i = \\sum_j w_{ij}x_j$ | **en büyük** $y$ |
| Öklid uzaklığı | $d_i = \\sqrt{\\sum_j (A_{ij} - x_j)^2}$ | **en küçük** $d$ |

Girdi ve ağırlık vektörleri normalize edilmiş olmalıdır. Hepsinin uzunluğu 1 ise iki yöntem aynı elemanı seçer.

> **Örnek: $X = (0.3, 0.7)$, $W_1 = (0.1, 0.9)$, $W_2 = (0.8, 0.2)$, $W_3 = (0.4, 0.5)$.**
>
> $d_1 = \\sqrt{0.04 + 0.04} \\approx 0.283$
>
> $d_2 = \\sqrt{0.25 + 0.25} \\approx 0.707$
>
> $d_3 = \\sqrt{0.01 + 0.04} \\approx 0.224$. Kazanan **3. eleman**.

> **İpucu:** Yalnızca kazananı bulacaksan karekök almadan kareler toplamını karşılaştır; sıralama değişmez. Soru uzaklığı istiyorsa kökü al.
`),
      dene: ["ys-u8-uzaklik"],
    },
    {
      baslik: "Kohonen kuralı ve komşuluk",
      metin: md(`
**Neden önemli?** Hesabın ikinci yarısı: kazanan girdiye doğru çekilir.

$$W_{yeni} = W_{eski} + \\alpha (X - W_{eski})$$

$\\alpha = 0$ ise ağırlık yerinde kalır, $\\alpha = 1$ ise girdinin üstüne gelir.

> **Örnek (yukarıdaki kazanan), $\\alpha = 0.5$:** $0.4 + 0.5(0.3 - 0.4) = 0.35$ ve $0.5 + 0.5(0.7 - 0.5) = 0.6$. Yeni $W_3 = (0.35, 0.6)$.

**Kohonen** öğrenmede yalnızca kazanan değil, **komşuları** da güncellenir. Yakın elemanlar destekleyici (excitatory), uzak elemanlar engelleyicidir (inhibitory). Böylece haritada yan yana duran elemanlar benzer girdilere cevap verir.

Eğitim ilerledikçe **öğrenme katsayısı düşürülür** ve **komşuluk alanı daraltılır**: önce kaba düzen, sonra ince ayar.

Sunumdaki altı elemanlı örneği adım adım ilerlet:

[[G-H8-02]]

> **Sık hata:** Farkı ters almak. $W + \\alpha(W - X)$ yazarsan vektör girdiden **uzaklaşır**. Yeni ağırlık her zaman eski ağırlık ile girdinin **arasında** kalmalıdır.
`),
      dene: ["ys-u8-guncelle", "ys-d1-29"],
    },
    {
      baslik: "LVQ'nun yapısı",
      metin: md(`
**Neden önemli?** LVQ, SOM'un yarışmasını **sınıf bilgisiyle** birleştirir; ikisinin farkı sık sorulur.

**LVQ (Learning Vector Quantization)** da Kohonen'indir (sunuma göre 1984). Üç katmanı vardır:

[[G-H8-03]]

1. **Girdi katmanı:** Kohonen katmanına tam bağlı.
2. **Kohonen katmanı:** her eleman bir **referans** vektörü taşır; bu vektör, girdiden gelen ağırlıklarıdır. Eğitimde **yalnızca bunlar** değişir.
3. **Çıktı katmanı:** her Kohonen elemanı tek bir çıktıya (sınıfa) bağlıdır; bu bağların ağırlığı **sabit 1**'dir.

| | SOM | LVQ |
|---|---|---|
| Katman | 2 | 3 |
| Ağa söylenen | hiçbir şey | üretilen sınıf doğru mu, yanlış mı |
| Güncellenen | kazanan ve komşuları | kazanan (standart LVQ'da) |
| Yön | hep yaklaştır | doğruysa yaklaştır, yanlışsa uzaklaştır |

> **Dikkat:** LVQ'ya beklenen çıktının değeri verilmez, yalnızca sonucun doğruluğu söylenir. Bu yüzden destekleyici öğrenmeye yakındır.
`),
      dene: ["ys-u8-lvq-sabit", "ys-u8-referans"],
    },
    {
      baslik: "LVQ öğrenme kuralı",
      metin: md(`
**Neden önemli?** SOM hesabına tek bir karar eklenir: kazananın sınıfı doğru mu?

- Doğruysa **yaklaştır**: $A_{yeni} = A_{eski} + \\lambda (X - A_{eski})$
- Yanlışsa **uzaklaştır**: $A_{yeni} = A_{eski} - \\lambda (X - A_{eski})$

> **Örnek: $X = (0.4, 0.7)$, $\\lambda = 0.2$; referanslar $R_1 = (0.2, 0.8)$ A, $R_2 = (0.5, 0.4)$ B, $R_3 = (0.9, 0.6)$ B.**
>
> Uzaklıklar $0.224$, $0.316$, $0.510$; kazanan $R_1$ (A).
>
> Girdinin sınıfı **A** ise: $R_1 = (0.24, 0.78)$, girdiye yaklaştı.
>
> Girdinin sınıfı **B** ise: $R_1 = (0.16, 0.82)$, girdiden uzaklaştı.

Çalışma sırası: örnekleri ve topolojiyi belirle, öğrenme katsayısını ve başlangıç ağırlıklarını ver; örnek göster, kazananı bul, ağırlığını değiştir; bütün örnekler doğru sınıflanana kadar sürdür.

**Standart LVQ'nun dezavantajları:** öğrenme katsayısı zamanında 0'a inmezse ağ doğru değerlerden uzaklaşır; bazı problemlerde hep **aynı vektör** kazanır; **sınıra çok yakın** girdilerin sınıfı belirsiz kalır.

> **Sık hata:** Yanlış sınıfta, doğru sınıfın vektörünü yaklaştırmak. Standart LVQ yalnızca **kazananı** değiştirir; iki vektörü birden değiştirenler LVQ2 ve LVQ-X'tir.
`),
      dene: ["ys-u8-lvq-yanlis", "ys-u8-lvq-dogru"],
    },
    {
      baslik: "LVQ2, cezalı LVQ, LVQ-X",
      metin: md(`
**Neden önemli?** Üç türev, standart LVQ'nun üç eksiğine cevaptır. Hangisi neyi düzeltir?

| Model | Düzelttiği sorun | Kural |
|---|---|---|
| LVQ2 (Kohonen) | sınırdaki yanlış sınıflandırma | iki vektör birden değişir |
| Cezalı LVQ (DeSieno, 1988) | hep aynı vektörün kazanması | kazandıkça uzaklığına ceza eklenir |
| LVQ-X (Öztemel) | öğrenme hızı ve genelleme | mutlak ve yerel kazanan güncellenir |

**LVQ2'nin iki koşulu:**

1. En yakın vektör **yanlış**, ikinci en yakın vektör **doğru** sınıftadır.
2. Girdi, ikisinin arasında merkezi olarak belirlenmiş aralıkta kalır.

İkisi de sağlanırsa yanlış olan uzaklaştırılır, doğru olan yaklaştırılır. LVQ2, standart LVQ'dan **sonra** çözümü iyileştirmek için kullanılır.

**LVQ-X'te iki kazanan:**

- **Mutlak kazanan:** girdiye en yakın vektör. Sınıfı yanlışsa uzaklaştırılır.
- **Yerel kazanan:** **doğru sınıfın içindeki** en yakın vektör. Yaklaştırılır.
- İkisi aynıysa tek vektör değişir ve yaklaştırılır.

> **Örnek (yukarıdaki referanslar), girdi B sınıfında:** mutlak kazanan $R_1$ (A, yanlış) uzaklaşır. Yerel kazanan, B içindeki en yakın vektör $R_2$'dir ve yaklaşır: $(0.5, 0.4) \\to (0.48, 0.46)$.

> **Dikkat:** LVQ2 iki koşula bağlıdır, LVQ-X'te **aralık koşulu yoktur**.
`),
      dene: ["ys-u8-lvq2", "ys-u8-lvqx"],
    },
  ],
  test: ["ys-d1-12", "ys-u8-katman", "ys-u8-ic-carpim", "ys-u8-iki-yontem", "ys-u8-komsu", "ys-u8-azalma", "ys-u8-lvq-bilgi", "ys-u8-lvq-eksik", "ys-u8-ceza", "ys-u8-lvqx-kazanan"],
};
