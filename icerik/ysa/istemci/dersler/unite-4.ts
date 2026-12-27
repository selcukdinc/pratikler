import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  donem: "vize",
  baslik: "Perceptron",
  ozet: "Tek katmanlı algılayıcı ve bias, perceptron öğrenme kuralı, epok epok elle eğitim, karar doğrusu ve XOR'un neden çözülemediği.",
  bolumler: [
    {
      baslik: "Tek katmanlı algılayıcı ve bias",
      metin: md(`
**Neden önemli?** Vizenin hesap sorularının ikisi de tek katmanlı ağdandı. Yapıyı ve bias'ın rolünü bilmeden tablo kurulamaz.

Tek katmanlı ağ **girdi ve çıktı** katmanından oluşur, ara katmanı yoktur. Her çıktı elemanı bütün girdilere bağlıdır. En basit hali iki girdi ve bir çıktıdır.

$$NET = w_1x_1 + w_2x_2 + b$$

**Bias**, girişi **her zaman 1** olan ek bağdır; ağırlığı $b$ öteki ağırlıklar gibi eğitilir. Bütün girdiler 0 iken NET'in de 0 olmasını önler.

**Perceptron** 1958'de Rosenblatt tarafından şekil sınıflandırma amacıyla geliştirildi. Çıktısı eşiklidir: NET eşiği geçerse 1, geçmezse 0.

> **Dikkat:** Eşik kuralı soruya göre değişir: $NET > 0$, $NET \\ge 0$, $NET > 1$ ya da $NET > \\phi$. Hesaba başlamadan soruda yazan kuralı ve **eşitlik halinde** ne olduğunu not et.
`),
      dene: ["ys-u4-bias-giris"],
    },
    {
      baslik: "Öğrenme kuralı",
      metin: md(`
**Neden önemli?** Bütün eğitim tek bir cümledir: **yanlışsa düzelt, doğruysa dokunma.**

1. Başlangıç ağırlıklarını ve öğrenme katsayısını ($\\eta$, 0 ile 1 arası) belirle.
2. Örneği göster, NET'i ve çıktıyı hesapla.
3. Çıktı hedefe eşitse hiçbir şeyi değiştirme.
4. Değilse ağırlıkları ve bias'ı düzelt.

- Hedef 1, çıktı 0: $w_i \\leftarrow w_i + \\eta x_i$, $b \\leftarrow b + \\eta$
- Hedef 0, çıktı 1: $w_i \\leftarrow w_i - \\eta x_i$, $b \\leftarrow b - \\eta$

İki durum tek formülde birleşir: $E = B - \\text{Ç}$ olmak üzere $w_i \\leftarrow w_i + \\eta E x_i$ ve $b \\leftarrow b + \\eta E$.

> **Örnek: $w = (0.6, 0.5)$, $b = -0.4$, $\\eta = 0.5$, $x = (1, 0)$, hedef 0, $NET > 0$ ise 1.** $NET = 0.6 - 0.4 = 0.2$, çıktı 1. $E = -1$. Yeni değerler: $w_1 = 0.6 - 0.5 = 0.1$, $w_2 = 0.5$ (girdisi 0), $b = -0.4 - 0.5 = -0.9$.

> **Sık hata:** Girdisi 0 olan ağırlığı da değiştirmek. Değişim $x_i$ ile çarpılır; $x_i = 0$ ise ağırlık aynı kalır. Bias'ın girişi 1 olduğu için o **her hatada** değişir.
`),
      dene: ["ys-u4-adim", "ys-u4-sifir-girdi"],
    },
    {
      baslik: "Epok epok eğitim",
      metin: md(`
**Neden önemli?** 2020 vizesinin 4. sorusu (30 puan) OR tablosunu perceptronla eğitmekti. Aynı tabloyu burada başka sayılarla kuruyoruz.

**Epok**, bütün örneklerin ağa bir kez gösterilmesidir. Bir epok **hiç hata olmadan** tamamlanınca eğitim biter.

> **Örnek: OR işlemi.** $w = (0, 0)$, $b = 0$, $\\eta = 0.5$, $NET > 0$ ise 1.
>
> | Epok | $x_1, x_2$ | Hedef | NET | Çıktı | E | Yeni $w_1, w_2, b$ |
> |---|---|---|---|---|---|---|
> | 1 | 0, 0 | 0 | 0 | 0 | 0 | 0, 0, 0 |
> | 1 | 0, 1 | 1 | 0 | 0 | 1 | 0, 0.5, 0.5 |
> | 1 | 1, 0 | 1 | 0.5 | 1 | 0 | 0, 0.5, 0.5 |
> | 1 | 1, 1 | 1 | 1 | 1 | 0 | 0, 0.5, 0.5 |
> | 2 | 0, 0 | 0 | 0.5 | 1 | −1 | 0, 0.5, 0 |
> | 2 | 0, 1 | 1 | 0.5 | 1 | 0 | 0, 0.5, 0 |
> | 2 | 1, 0 | 1 | 0 | 0 | 1 | 0.5, 0.5, 0.5 |
> | 2 | 1, 1 | 1 | 1.5 | 1 | 0 | 0.5, 0.5, 0.5 |
>
> Üçüncü epokta yalnızca $(0,0)$ yanlış çıkar ve $b = 0$ olur. Dördüncü epok hatasızdır: $w = (0.5, 0.5)$, $b = 0$.

Tabloyu şekilde de adım adım ilerletebilirsin:

[[G-H4-01]]

> **Sık hata:** Aynı epokun sonraki satırını eski ağırlıkla hesaplamak. Ağırlık değiştiyse bir **sonraki satır** yeni değerle başlar.
`),
      dene: ["ys-u4-and", "ys-v20-4"],
    },
    {
      baslik: "Karar doğrusu ve XOR",
      metin: md(`
**Neden önemli?** Perceptronun gücü de sınırı da bu resimdedir: iki girdili perceptron düzlemi **tek bir doğruyla** ikiye böler.

Doğrunun denklemi $w_1x_1 + w_2x_2 + b = 0$'dır (eşik 0 ise). Bir yanında çıktı 1, öteki yanında 0 olur. Eğitim, bu doğruyu kaydırıp döndürmektir.

> **Örnek: $w = (1, 2)$, $b = -2$.** $x_2 = 0$ için $x_1 = 2$; $x_1 = 0$ için $x_2 = 1$. Doğru eksenleri $(2, 0)$ ve $(0, 1)$'de keser.

İki sınıf bir doğruyla ayrılabiliyorsa küme **doğrusal ayrılabilirdir**. AND ve OR böyledir. XOR'da 1 olan iki nokta köşegenin iki ucundadır; hangi doğruyu çizersen çiz bir nokta yanlış yanda kalır.

[[G-H4-02]]

Minsky ve Papert 1969'da bunu gösterdi. Çözüm iki yoldan gelir: birden çok doğruyu birleştirmek ([MADALINE](/ysa/ders/5)) ya da ara katman eklemek ([çok katmanlı algılayıcı](/ysa/ders/6)).

> **Dikkat:** XOR'da eğitim hiç bitmez; ağırlıklar aynı değerler arasında döner durur. Sınavda XOR tablosu verilmişse kaç epok yapılacağı da yazar.
`),
      dene: ["ys-d1-11", "ys-u4-kesim"],
    },
  ],
  test: ["ys-d1-1", "ys-u4-rosenblatt", "ys-u4-katmanlar", "ys-u4-yon", "ys-u4-dogru-cikti", "ys-u4-esik-sabit", "ys-u4-and-iki-hata", "ys-u4-dur", "ys-u4-hangi-kapi", "ys-u4-ayrilabilir"],
};
