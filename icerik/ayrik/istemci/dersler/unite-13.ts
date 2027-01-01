import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_13: Ders = {
  hafta: 13,
  donem: "final",
  baslik: "Kombinatorik 1. bölüm: Temel İlkeler",
  ozet: "Dizide kaç terim var, ne zaman toplanır ne zaman çarpılır, kısıtlı basamaklar, fonksiyon ve bölen sayısı, tümleyeni sayma.",
  bolumler: [
    {
      baslik: "Dizide kaç terim var?",
      metin: md(r`
Saymak, nesneleri 1, 2, 3, … sayılarıyla **eşlemektir**. Artışı sabit bir dizide bu eşleme hazır bir formül verir:

$$\text{terim sayısı} = \frac{\text{son} - \text{ilk}}{\text{artış}} + 1$$

Neden $+1$? Bölme işlemi **aralıkları** sayar. 5 direğin arasında 4 aralık vardır; terimler direklerdir.

> **Çözümlü örnek:** 13, 20, 27, …, 202 dizisinde kaç terim vardır?
>
> 1. Artış 7'dir.
> 2. $\frac{202 - 13}{7} = \frac{189}{7} = 27$ aralık.
> 3. Terim sayısı $27 + 1 = 28$.

**"Kaç tanesi 9'a bölünür?"** sorusu da dizi sorusudur: aralıktaki ilk ve son katı bul, formülü uygula. İki basamaklılarda 9'un katları 18, 27, …, 99: $\frac{99-18}{9} + 1 = 10$.

**Artış sabit değilse** formül çalışmaz; eşlemeyi kendin kur. $\{3, 9, 27, \dots, 729\}$ kümesinde elemanlar $3^1, 3^2, \dots, 3^6$'dır. Her elemanı üssüyle eşlersen 6 eleman olduğunu görürsün.

> **Sık hata:** Aralığın ucundaki sayıyı kat sanmak. "100 ile 300 arasındaki 7'nin katları" 100'den değil, 105'ten başlar.
`),
      dene: ["ay-u13-dizi-8", "ay-u13-dizi-kuvvet"],
    },
    {
      baslik: "Toplama ve çarpma kuralı",
      metin: md(r`
Bütün sayma konusu iki kurala dayanır.

| Kural | Ne zaman? | Cümledeki ipucu |
|---|---|---|
| **Toplama** | Yollar birbirini dışlıyor, yalnız biri yapılacak | "ya … ya da", "veya" |
| **Çarpma** | İşler art arda yapılıyor, hepsi yapılacak | "önce … sonra", "ve" |

[[G-H13-01]]

Şekilde A'dan D'ye B üzerinden $4 \cdot 2 = 8$, C üzerinden $3 \cdot 3 = 9$ güzergâh vardır. Bir yolculuk ya B'den ya C'den geçer, öyleyse toplanır: $8 + 9 = 17$.

**İsteğe bağlı seçim** bir seçenek daha demektir: 6 çeşit içecek arasından birini almak ya da hiç almamak 7 seçenektir.

> **Çözümlü örnek:** 4 farklı kalem, 3 farklı defter ve 2 farklı silgi var. **Türleri farklı iki** eşya kaç biçimde seçilir?
>
> 1. Hangi iki tür? Üç ayrık durum: kalem–defter, kalem–silgi, defter–silgi.
> 2. Her durumun içi çarpılır: $4 \cdot 3 = 12$, $4 \cdot 2 = 8$, $3 \cdot 2 = 6$.
> 3. Durumlar toplanır: $12 + 8 + 6 = 26$.

**Tekrar serbest mi, değil mi?** Serbestse her adımda seçenek sayısı aynı kalır. Farklı olmaları isteniyorsa her adımda bir azalır. İki farklı rakam $10 \cdot 9$, herhangi iki rakam $10 \cdot 10$ biçimde yazılır.

> **Sık hata:** Ayrık durumları da çarpmak. Yukarıdaki örnekte $4 \cdot 3 \cdot 2 = 24$, üç eşyayı birden seçmenin sayısıdır.
`),
      dene: ["ay-u13-menu", "ay-u13-iki-tur"],
    },
    {
      baslik: "Kısıtlı basamaklar",
      metin: md(r`
Rakam sorularında her basamak bir kutudur. Kutulara kaç seçenek düştüğünü yaz, çarp. Tek püf nokta sıradır: **en kısıtlı kutuyu önce doldur.**

- Sayı 0 ile başlayamaz.
- Çift sayıda son basamak 0, 2, 4, 6, 8; tek sayıda 1, 3, 5, 7, 9 olur.
- "Rakamları farklı" deniyorsa kullanılan rakam öteki kutulardan düşer.

> **Çözümlü örnek:** {1, 2, 3, 4, 5} ile rakamları farklı üç basamaklı kaç **tek** sayı yazılır?
>
> 1. Son basamak 1, 3 ya da 5: 3 seçenek.
> 2. Kalan iki basamağa 4 ve 3 seçenek: $3 \cdot 4 \cdot 3 = 36$.

**0 işin içindeyse durumlara ayır.** 0 hem çift rakamdır hem başa gelemez; iki kısıt birbirini etkiler. Aşağıda rakamları farklı dört basamaklı **çift** sayılar sayılıyor.

[[G-H13-02]]

Son basamak 0 ise öteki üç basamak serbestçe dolar: $9 \cdot 8 \cdot 7 = 504$. Son basamak 2, 4, 6 ya da 8 ise ilk basamaktan hem 0 hem kullanılan rakam düşer: $4 \cdot 8 \cdot 8 \cdot 7 = 1792$. Toplam 2296.

**Aynı yöntem** iki kısıt çakıştığında da çalışır. "200'den büyük ve çift" gibi bir soruda ilk basamağın çift olup olmamasına göre ayır, çünkü ilk basamağa çift rakam koymak son basamağın bir seçeneğini götürür.

**Palindrom**, tersten okunuşu aynı olan sayıdır (4774 gibi). İlk yarı ikinci yarıyı belirler; yalnız ilk yarıyı sayarsın. Beş basamaklı palindrom $abcba$ biçimindedir: $9 \cdot 10 \cdot 10 = 900$ tane.

**Rakamların toplamı çift olsun.** Son basamağı en sona bırak: öndekiler ne olursa olsun, toplamı çift yapan tam 5 rakam vardır. İki basamaklılar için $9 \cdot 5 = 45$.
`),
      dene: ["ay-u13-tek4", "ay-u13-palindrom6"],
    },
    {
      baslik: "Fonksiyon ve alt küme sayısı",
      metin: md(r`
$m$ elemanlı $A$'dan $n$ elemanlı $B$'ye fonksiyon kurmak, $A$'nın her elemanına $B$'den bir görüntü seçmektir.

| Ne sayılıyor? | Sayısı | Neden? |
|---|---|---|
| Bütün fonksiyonlar | $n^m$ | Her elemanın $n$ seçeneği var |
| Bire-bir fonksiyonlar | $n(n-1)\cdots(n-m+1)$ | Görüntüler farklı; seçenek azalır |
| Bire-bir, $m > n$ ise | $0$ | Yeterince farklı görüntü yok |
| İki elemanlı kümeye örten | $2^m - 2$ | Yalnız iki sabit fonksiyon örten değil |

> **Çözümlü örnek:** $|A| = 4$, $|B| = 6$. Fonksiyon sayısı $6^4 = 1296$, bire-bir fonksiyon sayısı $6 \cdot 5 \cdot 4 \cdot 3 = 360$.

Daha büyük kümelere örten fonksiyonlar 19. ünitede, içerme–dışlama ile sayılır.

**Alt kümeler.** $n$ elemanlı kümenin her elemanı için tek soru vardır: alt kümede mi, değil mi? İki seçenek, $n$ kez:

$$\text{alt küme sayısı} = 2^n$$

Boş küme de bu sayıya dahildir; "boş olmayan" denirse 1 çıkar. Bir eleman için karar verilmişse o eleman artık sayılmaz. $\{1, \dots, 6\}$'nın 3'ü içeren alt kümeleri, kalan 5 eleman serbest olduğu için $2^5 = 32$ tanedir.

> **Sık hata:** Taban ile üssü karıştırmak. Üs, seçim **yapan** elemanların (tanım kümesi) sayısıdır.
`),
      dene: ["ay-u13-fonk", "ay-u13-altkume-sart"],
    },
    {
      baslik: "Özdeş nesneler ve bölen sayısı",
      metin: md(r`
Özdeş nesnelerde "hangisi" sorusunun anlamı yoktur, yalnız **kaç tane** sorulur. 4 özdeş kalemden 0, 1, 2, 3 ya da 4 tane alabilirsin: 5 seçenek. Genel olarak $k$ özdeş nesne $k + 1$ seçenek verir.

> **Çözümlü örnek:** 4 özdeş kalem ve 2 özdeş defterden en az bir eşya kaç biçimde alınır?
>
> 1. Kalemden 5, defterden 3 seçenek: $5 \cdot 3 = 15$.
> 2. Hiçbir şey almamak bunlardan biridir, çıkar: $15 - 1 = 14$.

**Bölen sayısı aynı sorudur.** $360 = 2^3 \cdot 3^2 \cdot 5$ sayısının her böleni $2^a 3^b 5^c$ biçimindedir; $a$ için 4, $b$ için 3, $c$ için 2 seçenek vardır:

$$4 \cdot 3 \cdot 2 = 24 \text{ bölen}$$

Koşul, üslerin seçeneklerini değiştirir:

| 360'ın hangi bölenleri? | $a$ | $b$ | $c$ | Sayısı |
|---|---|---|---|---|
| Tek | 0 | 0, 1, 2 | 0, 1 | 6 |
| Tam kare (üsler çift) | 0, 2 | 0, 2 | 0 | 4 |
| 10'a bölünen | 1, 2, 3 | 0, 1, 2 | 1 | 9 |

**"Tam $k$ böleni olan en küçük sayı"** sorusunda $k$'yi çarpanlara ayır, her çarpandan 1 eksilterek üsleri bul ve büyük üssü küçük asala ver. 6 bölen için: $6 = 6$ ya da $3 \cdot 2$, yani $2^5 = 32$ ya da $2^2 \cdot 3 = 12$. En küçüğü 12.

**Tam kare ve tam küp bölenler.** Tam karede bütün üsler çift, tam küpte 3'ün katıdır. $2^6 \cdot 3^3$ için küp bölenler: 2'nin üssü 0, 3, 6; 3'ün üssü 0, 3. $3 \cdot 2 = 6$ tane.
`),
      dene: ["ay-u13-bolen600", "ay-u13-bolen-kare"],
    },
    {
      baslik: "Tümleyeni say: \"en az bir\"",
      metin: md(r`
"En az bir" koşulu birçok duruma bölünür: bir tane, iki tane, üç tane… Tersi ise tek durumdur: **hiç**.

$$\text{en az bir} = \text{hepsi} - \text{hiç}$$

[[G-H13-03]]

> **Çözümlü örnek:** İki basamaklı sayıların kaç tanesinde en az bir 7 vardır?
>
> 1. Hepsi: 90.
> 2. 7'siz: ilk basamak 0 ve 7 olamaz, 8 seçenek; ikinci basamak 9 seçenek: 72.
> 3. $90 - 72 = 18$.

**"En az iki" istenirse** tümleyen iki parçadır: hiç ve tam bir tane. 4 uzunluklu bit dizgilerinde en az iki tane 1 olanlar: $16 - 1 - 4 = 11$.

**"En az bir tekrar var"** koşulunun tümleyeni "hepsi farklı"dır. İki haneli şifrede $100 - 10 \cdot 9 = 10$.

> **Sık hata:** "Önce bir 7 koy, kalanı serbest doldur" demek. 77 sayısı iki kez sayılır ve sonuç fazla çıkar.
`),
      dene: ["ay-u13-sifre3", "ay-u13-en-az-cift"],
    },
  ],
  test: ["ay-u13-dizi-7kat", "ay-u13-yol", "ay-u13-kod", "ay-u13-cift3", "ay-u13-iki-kisit", "ay-u13-birebir", "ay-u13-orten2", "ay-u13-top-secim", "ay-u13-bolen8", "ay-u13-en-az-5", "ay-u13-cift-toplam", "ay-u13-bolen-kup"],
};
