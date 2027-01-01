import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_18: Ders = {
  hafta: 18,
  donem: "final",
  baslik: "Kombinatorik 6. bölüm: Binom ve Multinom",
  ozet: "Genel terim, sabit terim, katsayılar toplamı; Pascal, hokey sopası ve Vandermonde özdeşlikleri; üç terimli açılımlar.",
  bolumler: [
    {
      baslik: "Binom teoremi ve genel terim",
      metin: md(r`
$(x + y)^3$ açılırken üç parantezin her birinden ya $x$ ya $y$ seçilir. $x^2y$ terimi, $y$'nin hangi parantezden geldiğine göre $\binom{3}{1} = 3$ kez oluşur. Katsayının bir **seçim sayısı** olmasının nedeni budur.

[[G-H18-03]]

$$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$$

Sorular hemen hep **genel terimle** çözülür: $\binom{n}{k} a^{n-k} b^k$. Üç adım: genel terimi yaz, $x$'in üssünü topla, istenen üsse eşitleyip $k$'yi bul.

> **Çözümlü örnek 1:** $(2x - 3)^4$ açılımında $x^3$'ün katsayısı. $4 - k = 3$, $k = 1$: $\binom{4}{1}(2)^3(-3)^1 = 4 \cdot 8 \cdot (-3) = -96$.

> **Çözümlü örnek 2:** $\left(x + \frac{1}{x^2}\right)^6$ açılımındaki sabit terim.
>
> 1. Genel terim: $\binom{6}{k} x^{6-k} \cdot x^{-2k} = \binom{6}{k} x^{6-3k}$.
> 2. Sabit terimde üs 0: $6 - 3k = 0$, $k = 2$.
> 3. $\binom{6}{2} = 15$.

**Katsayılar toplamı** için bütün değişkenlere 1 yaz. $(5x - 3y)^4$ için $(5 - 3)^4 = 16$.

**Çarpımlarda önce sadeleştir.** $(1+x)^5(1-x)^5 = (1 - x^2)^5$. Burada $x^4 = (x^2)^2$'nin katsayısı $\binom{5}{2}(-1)^2 = 10$; $x$'in tek kuvvetleri ise hiç yoktur.

> **Sık hata:** Katsayıyı ve işareti kuvvetin dışında bırakmak. $(2x)^3 = 8x^3$'tür, $2x^3$ değil; eksi terimin **tek** kuvveti eksidir.

**Açılımı tersten tanı.** $x^3 + 3x^2y + 3xy^2 + y^3$ görünce katsayılara bak: 1, 3, 3, 1. Bu $(x+y)^3$'tür; toplam 125 ise $x + y = 5$.
`),
      dene: ["ay-u18-x3", "ay-u18-sabit6"],
    },
    {
      baslik: "Binom katsayılarının özdeşlikleri",
      metin: md(r`
Pascal üçgeninde her sayı, üstündeki iki sayının toplamıdır.

[[G-H18-01]]

**Pascal özdeşliği:** $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$. Nedeni: $n$ kişiden $r$'sini seçerken Ayşe ya vardır (kalan $n-1$'den $r-1$) ya yoktur ($n-1$'den $r$).

| Özdeşlik | Nasıl hatırlanır? |
|---|---|
| $\binom{n}{k} = \binom{n}{n-k}$ | Gideni seçmek, kalanı seçmektir |
| $\sum_k \binom{n}{k} = 2^n$ | Bütün alt kümeler |
| Çift sıralılar = tek sıralılar = $2^{n-1}$ | $(1-1)^n = 0$ |
| $\sum_k a^k\binom{n}{k} = (1+a)^n$ | Binomda $x = a$ yaz |
| $\sum_k k\binom{n}{k} = n \cdot 2^{n-1}$ | Önce başkanı seç, kalan serbest |

**Hokey sopası.** Alttaki sayı sabitken çapraz boyunca toplarsan, sonuç bir alt satırda ve **bir yanda** durur.

[[G-H18-02]]

$$\binom{r}{r} + \binom{r+1}{r} + \cdots + \binom{n}{r} = \binom{n+1}{r+1}$$

Şekildeki örnek: $1 + 3 + 6 + 10 = \binom{2}{2} + \binom{3}{2} + \binom{4}{2} + \binom{5}{2} = \binom{6}{3} = 20$.

**Vandermonde.** $m$ erkek ve $n$ kadından $r$ kişiyi, erkek sayısına göre ayırarak say:

$$\sum_k \binom{m}{k}\binom{n}{r-k} = \binom{m+n}{r}$$

Örnek: $\binom{3}{0}\binom{4}{2} + \binom{3}{1}\binom{4}{1} + \binom{3}{2}\binom{4}{0} = 6 + 12 + 3 = 21 = \binom{7}{2}$. İki grup eşit büyüklükte ve $r = n$ ise $\sum_k \binom{n}{k}^2 = \binom{2n}{n}$ çıkar.

**İki yolla sayma.** "Kombinatorik olarak gösteriniz" denirse cebir yapma. Tek bir soru kur, iki farklı yolla say; iki sayı aynı şeyi saydığı için eşittir. Örnek: $k\binom{n}{k} = n\binom{n-1}{k-1}$ eşitliğinin iki yanı da "$n$ kişiden $k$ kişilik ekip ve ekipten bir başkan" sayısıdır. Solda önce ekip, sağda önce başkan seçilir.

**Toplamı tanıdık bir özdeşliğe çevirmek.** Zor görünen toplamların çoğu tek bir adımla yukarıdakilerden birine dönüşür:

| Toplam | Adım | Örnek |
|---|---|---|
| $\sum k(k+1)$ | $k(k+1) = 2\binom{k+1}{2}$, sonra hokey sopası | $1{\cdot}2 + 2{\cdot}3 + 3{\cdot}4 = 2\binom{5}{3} = 20$ |
| $\sum k^2\binom{n}{k}$ | $k^2 = k(k-1) + k$; ilk kısım $n(n-1)2^{n-2}$ | $n = 3$: $12 + 12 = 24$ |
| $\sum \binom{n}{k}\binom{n}{k+1}$ | $\binom{n}{k+1} = \binom{n}{n-k-1}$, sonra Vandermonde | $n = 3$: $\binom{6}{2} = 15$ |
| $\binom{n}{0} - \binom{n}{1} + \cdots \pm \binom{n}{m}$ | Pascal ile aç, ara terimler gider: $(-1)^m\binom{n-1}{m}$ | $1 - 5 + 10 = \binom{4}{2} = 6$ |
| $\sum \frac{1}{k+1}\binom{n}{k}$ | $\frac{n+1}{k+1}\binom{n}{k} = \binom{n+1}{k+1}$ | $n = 2$: $\frac{2^3 - 1}{3} = \frac73$ |
| $\sum \frac{1}{k!\,(n-k)!}$ | $n!$ ile çarp: $\binom{n}{k}$ olur | $\frac{1}{1!\,3!} + \frac{1}{3!\,1!} = \frac{4+4}{4!}$ |

**Cebirle ve tümevarımla ispat.** Pascal özdeşliği, sağdaki iki kesrin paydasını $r!\,(n-r)!$'de eşitleyerek de gösterilir; paylar $r$ ve $n-r$ ile genişler, toplamları $n$'dir. Hokey sopasında tümevarım adımı Pascal'ın kendisidir: yeni terim eklenince iki komşu katsayı birleşir.
`),
      dene: ["ay-u18-pascal13", "ay-u18-cift8"],
    },
    {
      baslik: "Üç ve daha çok terim: multinom",
      metin: md(r`
$(a + b + c)^5$ açılımında $a^2b^2c$ terimi, beş parantezin ikisinden $a$, ikisinden $b$, birinden $c$ almakla oluşur. Bu, AABBC harflerini dizmektir:

$$\frac{5!}{2!\,2!\,1!} = 30$$

Genel katsayı $\frac{n!}{n_1!\,n_2! \cdots n_m!}$'dir ve üslerin toplamı $n$ olmalıdır.

**Terimlerin kendi katsayısı varsa** o da kuvvetiyle çarpılır. $(x + 3y - z)^4$'te $x^2yz$: $\frac{4!}{2!\,1!\,1!} \cdot 3 \cdot (-1) = 12 \cdot (-3) = -36$.

**Kaç farklı terim var?** Her terim $x^a y^b z^c$ biçimindedir, $a + b + c = n$. Yıldız ve çubukla: $\binom{n + m - 1}{m - 1}$. $(x+y+z)^4$ için $\binom{6}{2} = 15$ terim.

**Katsayılar toplamı** yine bütün değişkenlere 1 yazılarak bulunur: $(x+y+z)^4$ için $3^4 = 81$.

> **Çözümlü örnek:** $(1 + x + x^2)^3$ açılımında $x^2$'nin katsayısı.
>
> 1. $b$ parantezden $x$, $c$ parantezden $x^2$ alınsın: $b + 2c = 2$.
> 2. $b = 2, c = 0$: $\frac{3!}{2!\,1!} = 3$. $\quad b = 0, c = 1$: $\frac{3!}{1!\,2!} = 3$.
> 3. Toplam 6.

> **Sık hata:** Terim sayısı ile katsayılar toplamını karıştırmak. İlki yıldız ve çubuktur (15), ikincisi $3^n$'dir (81).

**Üsler arasında boşluk varsa** aynı yol izlenir, yalnız denklem değişir. $(1 + x^2 - x^3)^4$'te $x^5$: $2a + 3c = 5$'in tek çözümü $a = 1, c = 1$. Katsayı $\frac{4!}{1!\,1!\,2!} \cdot (-1) = -12$.
`),
      dene: ["ay-u18-abc6", "ay-u18-terim-say"],
    },
  ],
  test: ["ay-u18-x4y2", "ay-u18-x1", "ay-u18-sabit-eksi", "ay-u18-carpim8", "ay-u18-katsayi-top", "ay-u18-satir9", "ay-u18-hokey", "ay-u18-vander", "ay-u18-iki-kuvvet", "ay-u18-k-binom", "ay-u18-x2yz", "ay-u18-x3-uclu", "ay-u18-acilimi-tani", "ay-u18-ters-faktoriyel", "ay-u18-ardisik-carpim", "ay-u18-k-kare", "ay-u18-komsu-carpim", "ay-u18-isaretli", "ay-u18-arti-bir", "ay-u18-pascal-ispat", "ay-u18-hokey-ispat", "ay-u18-kurul-ispat", "ay-u18-bosluklu-us"],
};
