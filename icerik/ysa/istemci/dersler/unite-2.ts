import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  donem: "vize",
  baslik: "Yapay Sinir Hücresi ve Aktivasyon Fonksiyonları",
  ozet: "Biyolojik hücreyle yapay hücrenin eşleşmesi, beş yapı elemanı, toplama fonksiyonları, sigmoid, tanjant hiperbolik, adım ve eşik değer fonksiyonları, sigmoidin türevi.",
  bolumler: [
    {
      baslik: "Biyolojik sinir hücresi",
      metin: md(`
**Neden önemli?** Yapay hücrenin her parçası biyolojik hücrenin bir parçasına karşılık gelir; sınav bu eşleştirmeyi iki yönden de sorar.

Sinir sistemi ikiye ayrılır: **merkezi sinir sistemi** (beyin ve omurilik) ve **çevresel sinir sistemi** (duyulardan gelen bilgiyi merkeze, merkezin emirlerini kaslara ve bezlere taşıyan ağ).

Bir sinir hücresinin parçaları:

- **Dentrit:** öteki hücrelerden gelen sinyalleri alır.
- **Soma (hücre gövdesi):** gelen sinyalleri toplar ve aksona aktarır.
- **Akson:** üretilen sinyali taşır.
- **Sinaps:** sinyali bir sonraki hücreye ileten bağlantı noktası.

[[G-H2-01]]

Hücre zarındaki potansiyelin nasıl oluştuğu Biyomedikal dersinde anlatılır: [Biyomedikal, 3. ünite](/biyomedikal/ders/3).
`),
      dene: ["ys-d2-20", "ys-d2-27"],
    },
    {
      baslik: "Yapay hücrenin beş elemanı",
      metin: md(`
**Neden önemli?** 2020 vizesinde "hücrenin yapısını çizin, bileşenlerini belirtin" 15 puandı. Aşağıdaki şekli bakmadan çizebilmelisin.

[[G-H2-02]]

1. **Girişler** ($x_1, \\dots, x_n$): dış dünyadan ya da başka hücrelerin çıkışından gelir.
2. **Ağırlıklar** ($w_1, \\dots, w_n$): her girişin çıkışa **ne kadar ve hangi yönde** etki ettiğini gösterir.
3. **Toplama fonksiyonu:** girişlerden NET girdiyi hesaplar.
4. **Aktivasyon (transfer) fonksiyonu:** NET'ten çıktıyı üretir.
5. **Çıkış** ($y$): başka hücreye, dış dünyaya ya da geri besleme varsa hücrenin kendisine gider.

| Biyolojik | Yapay |
|---|---|
| Nöron | İşlem elemanı |
| Dentrit | Girdiler |
| Sinaps | Ağırlıklar |
| Hücre gövdesi | Transfer fonksiyonu |
| Akson | Çıkış |

> **Sık hata:** Eksi ağırlığı "önemsiz" saymak. İşaret yönü, **mutlak değer** gücü gösterir: ağırlığı $-2$ olan giriş, $0.1$ olandan çok daha etkilidir ve çıkışı aşağı çeker.
`),
      dene: ["ys-d2-31", "ys-u2-eksi-agirlik"],
    },
    {
      baslik: "Toplama fonksiyonu ve NET",
      metin: md(`
**Neden önemli?** Bundan sonraki bütün hesaplar NET ile başlar; burada yapılan bir işaret hatası sonuna kadar taşınır.

En çok kullanılan toplama fonksiyonu **ağırlıklı toplamdır**: $NET = \\sum_i w_i x_i$. Bias varsa onun ağırlığı da eklenir, çünkü bias girişi her zaman 1'dir: $NET = \\sum_i w_i x_i + b$.

Sunumda geçen öteki toplama fonksiyonları:

| Fonksiyon | NET |
|---|---|
| Çarpım | $\\prod_i w_i x_i$ |
| Maksimum | $\\max_i(w_i x_i)$ |
| Minimum | $\\min_i(w_i x_i)$ |
| Çoğunluk | artı ve eksi $w_i x_i$ sayılarına bakar, çok olanı seçer |
| Kümülatif toplam | $NET(\\text{eski}) + \\sum_i w_i x_i$ |

> **Örnek: $x = (1, 2, -1)$, $w = (0.4, 0.3, 0.5)$, bias yok.** Önce çarpımlar: $0.4$, $0.6$, $-0.5$. Ağırlıklı toplam $0.5$; maksimum $0.6$; minimum $-0.5$; çarpım $0.4 \\cdot 0.6 \\cdot (-0.5) = -0.12$. $NET(\\text{eski}) = 0.2$ olsaydı kümülatif toplam $0.7$ olurdu.

> **Sık hata:** Maksimumu yalnızca girişler arasında aramak. Karşılaştırılan, giriş ile ağırlığın **çarpımıdır**.
`),
      dene: ["ys-u2-net", "ys-u2-diger-toplama"],
    },
    {
      baslik: "Aktivasyon fonksiyonları",
      metin: md(`
**Neden önemli?** 2020 finalinin ilk sorusu tam olarak buydu: tanjant hiperbolik, sigmoid, eşik değer ve adım. Her biri için **formül, çıktı aralığı ve kısa bir yorum** yaz.

[[G-H2-03]]

| Fonksiyon | Formül | Çıktı |
|---|---|---|
| Doğrusal | $F(NET) = A \\cdot NET$ | sınırsız |
| Adım (step) | NET eşiği geçerse 1, geçmezse 0 | yalnızca iki değer |
| Eşik değer | $NET \\le 0$: 0; $0 < NET < 1$: NET; $NET \\ge 1$: 1 | 0 ile 1 arası, köşeli |
| Sigmoid | $\\frac{1}{1 + e^{-NET}}$ | 0 ile 1 arası, yumuşak |
| Tanjant hiperbolik | $\\frac{e^{NET} - e^{-NET}}{e^{NET} + e^{-NET}}$ | −1 ile 1 arası, yumuşak |
| İşaret (signum) | negatifse −1, değilse 1 | yalnızca iki değer |

$NET = 0$'da sigmoid $0.5$, tanjant hiperbolik $0$ verir.

> **Örnek: $NET = 0.5$.** Sigmoid: $e^{-0.5} \\approx 0.6065$, çıktı $1/1.6065 \\approx 0.6225$. Tanjant hiperbolik: $(1.6487 - 0.6065)/(1.6487 + 0.6065) \\approx 0.4621$. Eşik değer: $0.5$. Eşiği 0 olan adım: $1$.

> **Sık hata:** Adım fonksiyonu ile eşik değer fonksiyonunu aynı sanmak. Adım yalnızca iki değer verir; eşik değer fonksiyonunun arada **eğimli** bir bölgesi vardır. Bazı soru derlemelerinde "eşik fonksiyon" sözü bütün aktivasyon fonksiyonları için kullanılır; soruda hangisinin kastedildiğine bak.
`),
      dene: ["ys-u2-sigmoid", "ys-u2-adim-esik"],
    },
    {
      baslik: "Hangi fonksiyon seçilir? Sigmoidin türevi",
      metin: md(`
**Neden önemli?** Geri yayılımda her ağırlık değişimi aktivasyon fonksiyonunun **türevini** içerir. Türevi kolay olan fonksiyon hesabı kısaltır.

Seçerken iki ölçüt:

1. **Doğrusal olmaması.** Bütün hücreleri doğrusal olan çok katmanlı bir ağ, tek katmanlı bir ağdan fazlasını yapamaz.
2. **Türevinin kolay hesaplanması.** Çok katmanlı algılayıcıda genellikle **sigmoid** kullanılır, çünkü türevi kendi çıktısıyla yazılır:

$$f'(NET) = \\text{Ç}(1 - \\text{Ç})$$

> **Örnek: çıktı $\\text{Ç} = 0.7$.** Türev $0.7 \\cdot 0.3 = 0.21$. Üstel fonksiyonu yeniden hesaplamaya gerek yoktur.

Türev en çok $\\text{Ç} = 0.5$'te büyüktür ($0.25$). Çıktı 0'a ya da 1'e yaklaştıkça sıfıra iner: hücre **doyar** ve çok yavaş öğrenir.

> **Dikkat:** Sunumda bu bilgi "geri beslemeli ağlarda türev kullanılır" diye geçer. Kastedilen hatanın **geri yayılımıdır**; geri besleme, çıktının girdi olarak dönmesidir ve ayrı bir konudur ([10. ünite](/ysa/ders/10)).
`),
      dene: ["ys-u2-turev"],
    },
  ],
  test: ["ys-u2-sinir-sistemi", "ys-u2-dentrit", "ys-d1-20", "ys-d2-34", "ys-u2-toplama-yaygin", "ys-u2-kumulatif", "ys-u2-tanh", "ys-u2-aralik", "ys-u2-sigmoid-sifir", "ys-u2-turev-neden"],
};
