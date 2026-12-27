import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_9: Ders = {
  hafta: 9,
  donem: "final",
  baslik: "ART Ağları",
  ozet: "Adaptif Rezonans Teorisi: bellek türleri ve üç özellik, F1-F2 yapısı, benzerlik testi, ART1 algoritması ve sunumdaki beş vektörlü örnek.",
  bolumler: [
    {
      baslik: "ART nedir? Bellek ve üç özellik",
      metin: md(`
**Neden önemli?** 2020 finalinin 3. sorusu (20 puan): "ART ağı hakkında bilgi verin, çalışma mantığını ve özelliklerini anlatın." Bu ünitenin ilk iki bölümü o cevabın iskeletidir.

**ART (Uyarlamalı ya da Adaptif Rezonans Teorisi)**, Grossberg'in 1976'da beynin işlevlerini açıklama çalışmalarından doğdu. **Danışmansız** öğrenir; gerçek zamanlı çalışır ve **çevrimiçi** (kullanılırken) öğrenir.

ART'ta öğrenmek, doğru bilgiyi hafızaya almaktır. İki hafıza vardır:

- **Kısa dönemli hafıza (KDH):** geçicidir, eskiyen bilginin yerine yenisi gelir.
- **Uzun dönemli hafıza (UDH):** kalıcıdır, kolay unutulmaz. Sürekli tekrar edilen bilgi KDH'den UDH'ye geçebilir.

**Üç temel özellik:**

1. **Normalizasyon:** çevredeki değişime uyum. Gözün karanlığa alışması gibi; çok düşük ve çok yüksek girdilerin etkisi azalır.
2. **Ayrıştırabilme:** zor fark edilen ayrıntıyı ayırt etme. Dinlenen kaplan ile saldırmak üzere olan kaplanı ayırmak gibi.
3. **Ayrıntıların kısa dönemli hafızada saklanması:** farklar davranışa dönüşmeden önce geçici olarak tutulur.
`),
      dene: ["ys-u9-kdh", "ys-u9-normalizasyon"],
    },
    {
      baslik: "Yapı ve çalışma mantığı",
      metin: md(`
**Neden önemli?** ART'ı öteki yarışmacı ağlardan ayıran şey, kazananın bir de **sınavdan** geçmesidir.

[[G-H9-01]]

- **F1 katmanı:** girdinin özelliklerini gösterir.
- **F2 katmanı:** kategorileri (sınıfları) gösterir.
- İki katman arasında **aşağıdan yukarı** ve **yukarıdan aşağı** ağırlıklar vardır; bunlar uzun dönemli hafızadır.
- **Oryantasyon** modülü, girdi hiçbir sınıfa uymadığında yeni sınıf açılmasını sağlar.

Çalışma sırası:

1. Girdi F1'e verilir, aşağıdan yukarı ağırlıklarla F2 çıktıları bulunur.
2. En yüksek çıktılı F2 elemanı **kazanır**.
3. Kazananın hafızadaki vektörü girdiyle karşılaştırılır; ölçüt **benzerlik katsayısıdır** ($\\rho$).
4. Benziyorsa girdi o sınıfa girer, ağırlıklar güncellenir.
5. Benzemiyorsa sıradaki kazanan denenir; hiçbiri uymazsa yeni sınıf açılır.

Bu yüzden bir ART ağında en çok **örnek sayısı kadar** sınıf oluşabilir.

> **Sık hata:** Kazanan bulunur bulunmaz güncelleme yapmak. SOM'da öyledir; ART'ta önce **benzerlik testi** gelir.
`),
      dene: ["ys-u9-sira", "ys-u9-oryantasyon"],
    },
    {
      baslik: "ART1 algoritması",
      metin: md(`
**Neden önemli?** Hesap sorusu gelirse kullanılacak dört formül buradadır.

[[G-H9-02]]

$n$ girdi sayısı, $x$ ikili (0/1) girdi vektörüdür.

1. **Başlangıç:** yukarıdan aşağı $t_{ji} = 1$, aşağıdan yukarı $b_{ij} = \\frac{1}{n + 1}$.
2. **Çıktı:** $y_j = \\sum_i b_{ij}x_i$; en büyüğü kazanır.
3. **Benzerlik testi:** kazanan $j^*$ için

$$\\frac{\\sum_i t_{j^*i}\\,x_i}{\\sum_i x_i} > \\rho$$

4. **Güncelleme** (test geçildiyse): $t_{yeni} = t \\cdot x$ (eleman eleman) ve $b_{yeni} = \\frac{t_{yeni}}{0.5 + \\sum t_{yeni}}$.

Testteki payın anlamı: hem hafızada hem girdide 1 olan yer sayısı. Payda: girdideki 1 sayısı.

> **Örnek: $t = (1, 0, 1, 1)$, $x = (1, 1, 1, 1)$.** Oran $3/4 = 0.75$. $\\rho = 0.7$ ise kabul: $t_{yeni} = (1, 0, 1, 1)$, sıfır olmayan $b = 1/3.5 \\approx 0.286$. $\\rho = 0.8$ olsaydı ret.

$\\rho$ büyüdükçe sınıflar **incelir ve çoğalır**, küçüldükçe **genişler ve azalır**.

> **Sık hata:** Oranı hafızadaki 1 sayısına bölmek. Payda **girdinin** 1 sayısıdır.
`),
      dene: ["ys-u9-kabul", "ys-u9-ret"],
    },
    {
      baslik: "Çözümlü örnek: beş vektör",
      metin: md(`
**Neden önemli?** Sunumdaki örneğin tamamı: 7 girdi, $\\rho = 0.7$, beş vektör. Bir sınıfın hafızasının nasıl küçüldüğünü ve neden ikinci tur gerektiğini gösterir.

| | Vektör |
|---|---|
| $v_1$ | 1 1 0 0 0 0 1 |
| $v_2$ | 0 0 1 1 1 1 0 |
| $v_3$ | 1 0 1 1 1 1 0 |
| $v_4$ | 0 0 0 1 1 1 0 |
| $v_5$ | 1 1 0 1 1 1 0 |

Başlangıç: $b = 1/8 = 0.125$, $t = 1$.

> **Örnek: birinci tur.**
>
> **$v_1$:** $y_1 = 3 \\cdot 0.125 = 0.375$; oran $3/3 = 1$, kabul. $t_1 = v_1$, sıfır olmayan $b_1 = 1/3.5 \\approx 0.286$.
>
> **$v_2$:** 1. sınıfla ortak 1 yok, oran 0. **2. sınıf** açılır; sıfır olmayan $b_2 = 1/4.5 \\approx 0.222$.
>
> **$v_3$:** $y_1 = 0.286$, $y_2 = 0.889$; kazanan 2, oran $4/5 = 0.8 > 0.7$, kabul. $t_2$ değişmez.
>
> **$v_4$:** kazanan 2, oran $3/3 = 1$. $t_2 = (0,0,0,1,1,1,0)$ olur: hafıza küçüldü. Yeni $b_2 \\approx 0.286$.
>
> **$v_5$:** $y_1 = 0.571$, $y_2 = 0.857$. 2. sınıf: $3/5 = 0.6$, ret. 1. sınıf: $2/5 = 0.4$, ret. **3. sınıf** açılır.

İkinci turda $v_3$ artık 2. sınıfa giremez (oran $3/5$), çünkü o sınıfın hafızası küçülmüştür; 3. sınıfa geçer ve onun hafızasını $(1,0,0,1,1,1,0)$ yapar. Sonraki turda hiçbir şey değişmez. Sonuç: $\\{v_1\\}$, $\\{v_2, v_4\\}$, $\\{v_3, v_5\\}$.

> **Dikkat:** Sunumda ikinci turda $v_2$'nin oranı $3/3 = 1$ yazılmıştır; doğrusu $3/4 = 0.75$'tir (girdide dört tane 1 var). $\\rho$ yine aşıldığı için sonuç değişmez. Son adımda $v_5$ için 2. sınıfın kazandığı yazar; hesap $y_3 = 0.889$, $y_2 = 0.857$ verir, yani doğrudan 3. sınıf kazanır.
`),
      dene: ["ys-u9-kazanan", "ys-u9-sinif-sayisi"],
    },
    {
      baslik: "ART türleri ve diğer ağlardan farkı",
      metin: md(`
**Neden önemli?** "Bu ağın özellikleri nelerdir?" sorusunun son parçası.

| Tür | Girdi |
|---|---|
| ART1 | yalnızca **ikili** (0/1); ilk geliştirilen |
| ART2 | **sürekli** değerler de |
| ART3, Fuzzy ART, ARTMAP | sonraki geliştirmeler |

Öteki ağların çoğundan farkları:

- **Gerçek zamanlı, hızlı ve kararlı** öğrenir.
- **Çevrimiçi** öğrenir; çoğu ağ çevrimdışı eğitilir ve yeni veri gelince eğitimin yenilenmesi gerekir.
- **Danışman gerektirmez**; tanımadığı durum için **yeni sınıf** açıp büyür.
- Girdiyi **kendiliğinden normalize** eder.

> **Sık hata:** "ART bir kez öğrendiğini hiç değiştirmez" demek. Sunum, ağın öğrenirken bir yandan da **unutabildiğini** söyler; yukarıdaki örnekte 2. sınıfın hafızasının küçülmesi buna örnektir.
`),
      dene: ["ys-u9-art1-art2"],
    },
  ],
  test: ["ys-u9-grossberg", "ys-u9-uc-ozellik", "ys-u9-f1f2", "ys-u9-en-cok-sinif", "ys-u9-baslangic", "ys-u9-ro", "ys-u9-cevrimici", "ys-f20-3"],
};
