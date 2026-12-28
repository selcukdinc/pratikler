import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  donem: "vize",
  baslik: "ADALINE ve MADALINE",
  ozet: "Uyarlanabilir doğrusal eleman, en küçük kareler ve delta kuralı, −1/1 çıktılı epok hesabı, birden çok ADALINE'ın birleşmesi.",
  bolumler: [
    {
      baslik: "ADALINE nedir?",
      metin: md(`
**Neden önemli?** ADALINE yapıca perceptrona çok benzer; onu önemli yapan **delta kuralıdır**. Çok katmanlı ağların öğrenmesi bu kuralın genelleştirilmişidir.

**ADALINE** (ADAptive LINear Element, uyarlanabilir doğrusal eleman) 1959'da Widrow ve Hoff tarafından geliştirildi. En küçük **kareler** (least mean square, **LMS**) yöntemini kullanır: amaç, beklenen ve gerçek çıktı farkının karesini en aza indirmektir.

$$NET = \\sum_i w_ix_i + b$$

Derste çıktı ±1'dir: $NET \\ge 0$ ise $\\text{Ç} = 1$, $NET < 0$ ise $\\text{Ç} = -1$.

| | Perceptron | ADALINE (dersteki) |
|---|---|---|
| Çıktı | 0 ya da 1 | −1 ya da 1 |
| Hata $B - \\text{Ç}$ | −1, 0, 1 | −2, 0, 2 |
| Dayanak | yanlışsa düzelt | kare hatayı en aza indir |

[[G-H5-02]]

> **Dikkat:** Birçok kaynakta ADALINE'ın eğitim hatası eşiklenmemiş NET'ten hesaplanır: $E = B - NET$. Dersin örneklerinde ise hata **çıktıdan** alınır: $E = B - \\text{Ç}$; 2020 vizesi de burada dersin yöntemiyle çözüldü. Soruda ne yazıyorsa onu kullan.
`),
      dene: ["ys-u5-fark"],
    },
    {
      baslik: "Delta kuralı",
      metin: md(`
**Neden önemli?** Formül tek satırdır; puan işaretlerde kaybedilir.

$$W_{yeni} = W_{eski} + \\alpha (B - \\text{Ç}) X \\qquad b_{yeni} = b_{eski} + \\alpha (B - \\text{Ç})$$

$\\alpha$ öğrenme katsayısı, $B$ beklenen, $\\text{Ç}$ gerçekleşen çıktıdır.

> **Örnek: $w = (0.2, 0.6)$, $b = -0.1$, $\\alpha = 0.1$, $x = (1, -1)$, $B = 1$.** $NET = 0.2 - 0.6 - 0.1 = -0.5$, çıktı $-1$, $E = 1 - (-1) = 2$. $w_1 = 0.2 + 0.1 \\cdot 2 \\cdot 1 = 0.4$, $w_2 = 0.6 + 0.1 \\cdot 2 \\cdot (-1) = 0.4$, $b = -0.1 + 0.2 = 0.1$.

Sonucu denetle: yeni NET $0.4 - 0.4 + 0.1 = 0.1$; çıktı artık 1.

> **Sık hata:** $x_i = -1$ olduğunda işareti unutmak. Değişim $\\alpha E x_i$'dir; $E$ pozitif, girdi negatifse ağırlık **azalır**.
`),
      dene: ["ys-u5-adim", "ys-u5-isaret"],
    },
    {
      baslik: "Epok hesabı",
      metin: md(`
**Neden önemli?** 2020 vizesinin 5. sorusu (30 puan) buydu: −1/1 hedefli bir tablo, iki epok.

Sıra perceptrondakiyle aynıdır; değişen eşik kuralı, hatanın ±2 olması ve öğrenme katsayısının adıdır.

> **Örnek (sunumdaki sayılar): $w = (0.3, 0.2)$, $b = 0.1$, $\\alpha = 0.5$, $NET \\ge 0$ ise 1.** Örnekler: $(1,0) \\to -1$ ve $(0,1) \\to 1$.
>
> | Epok | $x_1, x_2$ | B | NET | Ç | E | Yeni $w_1, w_2, b$ |
> |---|---|---|---|---|---|---|
> | 1 | 1, 0 | −1 | 0.4 | 1 | −2 | −0.7, 0.2, −0.9 |
> | 1 | 0, 1 | 1 | −0.7 | −1 | 2 | −0.7, 1.2, 0.1 |
> | 2 | 1, 0 | −1 | −0.6 | −1 | 0 | −0.7, 1.2, 0.1 |
> | 2 | 0, 1 | 1 | 1.3 | 1 | 0 | −0.7, 1.2, 0.1 |
>
> İkinci epok hatasız: $w = (-0.7, 1.2)$, $b = 0.1$.

> **İpucu:** Tabloda NET, çıktı, hata ve yeni ağırlık için ayrı sütun aç. Sınavda sonuç yanlış çıksa bile doğru sütunlar puan getirir.
`),
      dene: ["ys-v20-5"],
    },
    {
      baslik: "MADALINE",
      metin: md(`
**Neden önemli?** Tek ADALINE tek doğru çizer. **MADALINE** (çok sayıda ADALINE) birkaç doğruyu birleştirerek doğrusal ayrılamayan problemlere kapı açar.

Birkaç ADALINE aynı girdileri alır; ±1 olan çıktıları son elemanda **AND ya da OR** ile birleştirilir.

[[G-H5-01]]

> **Örnek: XOR.** Birinci hücre $NET_1 = x_1 - x_2 - 0.5$, ikinci hücre $NET_2 = -x_1 + x_2 - 0.5$, birleştirici OR.
>
> | $x_1, x_2$ | $NET_1$ | $NET_2$ | Çıktılar | OR |
> |---|---|---|---|---|
> | 0, 0 | −0.5 | −0.5 | −1, −1 | −1 |
> | 0, 1 | −1.5 | 0.5 | −1, 1 | 1 |
> | 1, 0 | 0.5 | −1.5 | 1, −1 | 1 |
> | 1, 1 | −0.5 | −0.5 | −1, −1 | −1 |

Her hücre bir köşeyi ayırır, OR ikisini toplar.

> **Sık hata:** MADALINE'ı tek bir ADALINE'ın çok girdili hali sanmak. Girdi sayısı değil, **ADALINE sayısı** birden fazladır.
`),
      dene: ["ys-u5-madaline"],
    },
  ],
  test: ["ys-u5-acilim", "ys-u5-lms", "ys-u5-formul", "ys-u5-hata-degerleri", "ys-u5-dogrusal", "ys-u5-epok", "ys-u5-sira", "ys-u5-madaline-birlestir", "ys-u5-madaline-xor"],
};
