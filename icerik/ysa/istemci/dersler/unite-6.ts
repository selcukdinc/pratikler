import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_6: Ders = {
  hafta: 6,
  donem: "final",
  baslik: "Çok Katmanlı Algılayıcı ve Geri Yayılım",
  ozet: "ÇKA'nın yapısı, ileri hesap, toplam hata, çıktı ve ara katman δ'ları, momentum ve sunumdaki 3-2-2 ağında tam bir adım.",
  bolumler: [
    {
      baslik: "ÇKA'nın yapısı",
      metin: md(`
**Neden önemli?** 2020 finalinin 40 puanı bir geri yayılım adımıydı. Bu ünite formülleri, [7. ünite](/ysa/ders/7) final kalıbını verir.

**Çok katmanlı algılayıcı (ÇKA, MLP)**, giriş ile çıkış arasına en az bir **ara (gizli) katman** ekler. XOR gibi **doğrusal olmayan** problemleri bu sayede çözer. **İleri** beslemelidir ve danışmanlı öğrenir. Rumelhart ve arkadaşları geliştirdi; modele geri yayılım (backpropagation, **BP**) ağı da denir.

Öğrenme kuralı, delta kuralının genelleştirilmişidir: **genelleştirilmiş delta kuralı**. İki aşaması vardır:

1. **İleri doğru hesaplama:** girdiden çıktıya değerler bulunur.
2. **Geri doğru hesaplama:** çıktıdaki hata ağırlıklara dağıtılır.

[[G-H6-01]]

> **Dikkat:** Katman sayarken kaynaklar ayrılır. Girişi de sayan kaynağa göre XOR ağı üç katmanlıdır; yalnızca ağırlıklı katmanları sayan ona iki katmanlı der. Bu derste giriş de sayılır.

> **Örnek:** $3 \\times 3$ noktalı harfleri dört sınıfa ayıran ağda 9 giriş ve 4 çıkış elemanı olur. Ara katmanın boyutunu tasarımcı seçer.
`),
      dene: ["ys-u6-iki-asama", "ys-d2-3"],
    },
    {
      baslik: "İleri doğru hesaplama",
      metin: md(`
**Neden önemli?** Geri hesabın her terimi ileri hesapta bulunan çıktıları kullanır. İlk yanlış burada olursa sonraki bütün satırlar yanlış çıkar.

Girdi elemanı bilgiyi olduğu gibi geçirir. Ara eleman $j$ için:

$$NET_j = \\sum_k A_{kj} x_k + \\beta_j \\qquad \\text{Ç}_j = \\frac{1}{1 + e^{-NET_j}}$$

$A_{kj}$: **k. girdiden j. ara elemana** giden ağırlık (önce kaynak, sonra hedef). $\\beta_j$ bias ağırlığıdır; soruda verilmemişse yoktur. Çıktı katmanı da aynı biçimde, girdi olarak ara çıktıları kullanarak hesaplanır.

> **Örnek: 2-2-1 ağı.** $x = (0.35, 0.9)$; $A_{11} = 0.1$, $A_{21} = 0.8$, $A_{12} = 0.4$, $A_{22} = 0.6$; ara → çıktı $W_1 = 0.3$, $W_2 = 0.9$; bias yok.
>
> $NET_1 = 0.1 \\cdot 0.35 + 0.8 \\cdot 0.9 = 0.755$, $\\text{Ç}_1 \\approx 0.6803$
>
> $NET_2 = 0.4 \\cdot 0.35 + 0.6 \\cdot 0.9 = 0.68$, $\\text{Ç}_2 \\approx 0.6637$
>
> Çıktı: $NET = 0.3 \\cdot 0.6803 + 0.9 \\cdot 0.6637 \\approx 0.8014$, $\\text{Ç} \\approx 0.6903$

> **Sık hata:** $A_{12}$ ile $A_{21}$'i karıştırmak. Şekilde her okun üstüne değerini yazmak bu hatayı önler.
`),
      dene: ["ys-u6-ileri"],
    },
    {
      baslik: "Hata ve toplam hata",
      metin: md(`
**Neden önemli?** "Toplam hatayı hesaplayınız" finalde tek başına 15 puandı.

Bir çıktı elemanının hatası $E_m = B_m - \\text{Ç}_m$'dir. Bütün çıktıların toplam hatası:

$$TH = \\frac{1}{2}\\sum_m E_m^2$$

Kare alınmasının nedeni, artı ve eksi hataların **birbirini götürmemesidir**. $\\frac{1}{2}$ çarpanı türev alınınca gelen 2'yi sadeleştirir.

> **Örnek (aynı ağ), $B = 0.5$:** $E = 0.5 - 0.6903 = -0.1903$ ve $TH = \\frac{1}{2} \\cdot 0.0362 \\approx 0.0181$.

> **Sık hata:** $\\frac{1}{2}$'yi unutmak ya da kareyi hatalar toplandıktan **sonra** almak. Önce her hatanın karesi, sonra toplam, sonra yarısı.
`),
      dene: ["ys-u6-th"],
    },
    {
      baslik: "Çıktı δ'sı, ağırlık değişimi ve momentum",
      metin: md(`
**Neden önemli?** Geri yayılımın birinci adımı: ara → çıktı ağırlıkları.

1. Çıktı elemanının **δ**'sı (delta): $\\delta_m = \\text{Ç}_m(1 - \\text{Ç}_m)E_m$. Baştaki çarpan sigmoidin türevidir.
2. Değişim: $\\Delta A_{jm}(t) = \\lambda \\, \\delta_m \\, \\text{Ç}_j + \\alpha \\, \\Delta A_{jm}(t-1)$
3. Yeni ağırlık: $A_{jm}(t) = A_{jm}(t-1) + \\Delta A_{jm}(t)$

$\\lambda$ **öğrenme katsayısı**, $\\alpha$ **momentum katsayısıdır**. Momentum önceki değişimin bir bölümünü ekler; ağın yerel bir çukura takılmasını zorlaştırır. İlk adımda önceki değişim 0'dır; soruda momentum verilmemişse terim yazılmaz.

Bias'ın girişi 1 olduğu için onun değişiminde $\\text{Ç}_j$ yoktur: $\\Delta\\beta_m(t) = \\lambda\\delta_m + \\alpha\\Delta\\beta_m(t-1)$.

> **Örnek (aynı ağ), $\\lambda = 1$:** $\\delta = 0.6903 \\cdot 0.3097 \\cdot (-0.1903) \\approx -0.0407$. Yeni ağırlıklar: $W_1 = 0.3 - 0.0407 \\cdot 0.6803 \\approx 0.2723$, $W_2 = 0.9 - 0.0407 \\cdot 0.6637 \\approx 0.8730$.

> **Dikkat:** Harfler kaynaktan kaynağa değişir. Bu derste ADALINE'da öğrenme katsayısı $\\alpha$ idi; ÇKA'da $\\alpha$ **momentumdur**.
`),
      dene: ["ys-u6-delta-cikti", "ys-u6-momentum"],
    },
    {
      baslik: "Ara katman δ'sı",
      metin: md(`
**Neden önemli?** Yöntemin adını veren adım budur: ara elemanın hedefi bilinmez, hatası **geriden taşınır**.

$$\\delta_j = \\text{Ç}_j(1 - \\text{Ç}_j)\\sum_m \\delta_m A_{jm}$$

Her çıktı elemanının δ'sı, ara elemanla arasındaki ağırlıkla çarpılıp toplanır. Sonra girdi → ara ağırlıkları güncellenir: $\\Delta A_{kj} = \\lambda\\delta_j x_k + \\alpha\\Delta A_{kj}(t-1)$.

> **Örnek (aynı ağ):** $\\delta_1 = 0.6803 \\cdot 0.3197 \\cdot (-0.0407 \\cdot 0.3) \\approx -0.0027$, $\\delta_2 = 0.6637 \\cdot 0.3363 \\cdot (-0.0407 \\cdot 0.9) \\approx -0.0082$.
>
> $A_{11} = 0.1 - 0.0027 \\cdot 0.35 \\approx 0.0991$, $A_{21} = 0.8 - 0.0027 \\cdot 0.9 \\approx 0.7976$
>
> $A_{12} = 0.4 - 0.0082 \\cdot 0.35 \\approx 0.3971$, $A_{22} = 0.6 - 0.0082 \\cdot 0.9 \\approx 0.5926$
>
> Yeni ağırlıklarla çıktı $0.6820$ olur: $0.6903$'ten hedef $0.5$'e doğru küçük bir adım.

> **Sık hata:** Ara δ'yı **güncellenmiş** ara → çıktı ağırlığıyla hesaplamak. Sıra şöyledir: önce bütün δ'lar, sonra bütün ağırlıklar.
`),
      dene: ["ys-u6-delta-ara", "ys-u6-ara-beklenen"],
    },
    {
      baslik: "Çözümlü örnek: 3-2-2 ağı",
      metin: md(`
**Neden önemli?** Sunumdaki ilk örnek. Çıktı sayısı ikiye çıkınca ara δ'daki toplamın nasıl kurulduğunu gösterir.

[[G-H6-02]]

Girdi $(10, 30, 20)$, beklenen $(1, 0)$, öğrenme katsayısı $0.1$, bias ve momentum yok.

**1. İleri hesap**

| Eleman | NET | Çıktı |
|---|---|---|
| H1 | $2 - 3 + 8 = 7$ | 0.9991 |
| H2 | $7 - 36 + 24 = -5$ | 0.0067 |
| O1 | $1.1 \\cdot 0.9991 + 0.1 \\cdot 0.0067 = 1.0997$ | 0.7502 |
| O2 | $3.1 \\cdot 0.9991 + 1.17 \\cdot 0.0067 = 3.1050$ | 0.9571 |

**2. δ'lar**

- $\\delta_{O1} = 0.7502 \\cdot 0.2498 \\cdot 0.2498 \\approx 0.0468$
- $\\delta_{O2} = 0.9571 \\cdot 0.0429 \\cdot (-0.9571) \\approx -0.0393$
- $\\delta_{H1} \\approx 0.00091 \\cdot (1.1 \\cdot 0.0468 - 3.1 \\cdot 0.0393) \\approx -0.000064$
- $\\delta_{H2} \\approx 0.00665 \\cdot (0.1 \\cdot 0.0468 - 1.17 \\cdot 0.0393) \\approx -0.000275$

**3. Yeni ağırlıklar**

| Bağ | Eski | Yeni |
|---|---|---|
| H1 → O1 | 1.1 | 1.1047 |
| H1 → O2 | 3.1 | 3.0961 |
| H2 → O1 | 0.1 | 0.1000 |
| H2 → O2 | 1.17 | 1.1700 |
| I1 → H1 | 0.2 | 0.1999 |
| I2 → H1 | −0.1 | −0.1002 |
| I3 → H1 | 0.4 | 0.3999 |
| I1 → H2 | 0.7 | 0.6997 |
| I2 → H2 | −1.2 | −1.2008 |
| I3 → H2 | 1.2 | 1.1995 |

Girdi ağırlıkları neredeyse değişmedi, çünkü H1 ve H2 **doymuş**: $\\text{Ç}(1-\\text{Ç})$ çok küçük. Girdileri $10$, $30$, $20$ yerine küçük bir aralığa ölçeklemek bunu önler.

> **Dikkat:** Sunum ara çıktıyı $0.999$'a yuvarladığı için $\\delta_{H1}$'i $-0.0000705$ bulur; tam hesap $-0.0000640$'tır. Sunum tablosunda I3 → H1 için yazan $0.39999$ da kendi sayılarıyla $0.39986$ olmalıdır. Sınavda sonucu, kullandığın ondalık sayısıyla birlikte yaz.
`),
      dene: ["ys-u6-ornek-delta"],
    },
  ],
  test: ["ys-d1-22", "ys-d2-4", "ys-d2-5", "ys-u6-neden-cka", "ys-u6-girdi-elemani", "ys-u6-kare-neden", "ys-u6-delta-isaret", "ys-d2-29", "ys-u6-zincir", "ys-u6-doyma"],
};
