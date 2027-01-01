import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_15: Ders = {
  hafta: 15,
  donem: "final",
  baslik: "Kombinatorik 3. bölüm: Tekrarlı Permütasyon ve Kombinasyon",
  ozet: "Özdeş harfleri dizme, kafes yolları, yıldız ve çubuk, denklemlerin tam sayı çözümleri.",
  bolumler: [
    {
      baslik: "Özdeş harfleri dizme",
      metin: md(r`
ANA sözcüğünün iki A'sını kırmızı ve mavi yapsan 6 diziliş görürsün. Renkleri silince her diziliş ikişer kez yazılmış olur: $6/2 = 3$.

[[G-H15-03]]

Kural: bütün harfleri diz, her özdeş grubun kendi içindeki dizilişine böl.

$$\frac{n!}{n_1! \, n_2! \cdots n_k!}$$

> **Çözümlü örnek:** KELEBEK: 7 harf, 3 E, 2 K, 1 L, 1 B. $\frac{7!}{3!\,2!} = \frac{5040}{12} = 420$.

**Aynı formülün başka kılıkları:**

- 3–2 biten maçta gollerin sırası: GGGBB dizilişi, $\frac{5!}{3!\,2!} = 10$.
- 7 kişiyi 4 ve 3 kişilik iki odaya yerleştirmek: kişilere "A odası" ya da "B odası" etiketi dağıtmaktır, $\frac{7!}{4!\,3!} = 35$.

**0 varsa** önce hepsini diz, sonra 0 ile başlayanları çıkar. 0, 1, 1, 2 ile dört basamaklılar: $\frac{4!}{2!} - \frac{3!}{2!} = 12 - 3 = 9$.

**Aynı harfler yan yana gelmesin** istenirse boşluk yöntemi kullanılır. Fark şu: özdeş harfler boşluklara sırayla konmaz, boşluk yalnız **seçilir**. ANANAS'ta üç A ayrı: önce N, N, S dizilir ($\frac{3!}{2!} = 3$), 4 boşluktan 3'ü seçilir ($\binom{4}{3} = 4$): 12.

**Harflerin yalnız bir kısmı kullanılıyorsa** az olan harfin kaç kez kullanıldığına göre ayır. Dört A ve iki B'den üçüyle yazılan diziler: B sayısı 0, 1, 2 olabilir, $\binom{3}{0} + \binom{3}{1} + \binom{3}{2} = 7$. BBB yazılamaz, çünkü iki B var.
`),
      dene: ["ay-u15-karakaya", "ay-u15-mac42"],
    },
    {
      baslik: "Kafes yolları",
      metin: md(r`
Bir noktadan ötekine yalnız **sağa** ve **yukarı** birim adımlarla gidilecek. Her yol, S ve Y harflerinin bir dizilişidir; öyleyse sorun özdeş harfleri dizmektir.

[[G-H15-02]]

$m$ sağ ve $n$ yukarı adım için:

$$\binom{m+n}{n}$$

**Bir noktadan geçsin** denirse yolu orada böl, iki parçanın sayılarını çarp. **Geçmesin** denirse hepsinden geçenleri çıkar.

> **Çözümlü örnek:** $(0,0)$'dan $(4,4)$'e giden yolların kaçı $(1,2)$'den geçmez?
>
> 1. Hepsi: $\binom{8}{4} = 70$.
> 2. $(0,0) \to (1,2)$: $\binom{3}{1} = 3$. $(1,2) \to (4,4)$: 3 sağ, 2 yukarı, $\binom{5}{2} = 10$. Geçen: 30.
> 3. $70 - 30 = 40$.

> **Sık hata:** İkinci parçada adım sayısını baştan saymak. $(1,2)$'den $(4,4)$'e **fark** alınır: 3 sağ, 2 yukarı.
`),
      dene: ["ay-u15-kafes53"],
    },
    {
      baslik: "Yıldız ve çubuk",
      metin: md(r`
7 özdeş top 3 farklı kutuya nasıl dağılır? Topları yıldız, kutu sınırlarını çubuk yap. 3 kutu için **2** çubuk yeter.

[[G-H15-01]]

9 yerden 2'sini çubuğa ayır: $\binom{9}{2} = 36$. Genel olarak $r$ özdeş nesne $n$ farklı kutuya:

$$\binom{r + n - 1}{n - 1} = \binom{n + r - 1}{r}$$

Bu aynı zamanda **tekrarlı kombinasyondur**: $n$ çeşitten, sırasız ve tekrar serbest $r$ seçim. 4 çeşit meyveden 6 tane almak $\binom{9}{3} = 84$.

**Ne zaman kullanılır?** Nesneler özdeş, kutular farklı olmalı. Karıştırılan iki durum:

| 5 nesne, 3 farklı kutu | Sayısı |
|---|---|
| Nesneler **özdeş** | $\binom{7}{2} = 21$ |
| Nesneler **farklı** | $3^5 = 243$ |

**Sıralı eşitsizlikler.** $1 \le a \le b \le 4$ çiftlerini saymak, 4 sayıdan tekrarlı 2 seçmektir (artan yazılış tektir): $\binom{5}{2} = 10$. Eşitlik yoksa ($a < b$) tekrar da yoktur: $\binom{4}{2} = 6$.

**Ardışık sayı içermeyen alt kümeler.** $\{1, \dots, n\}$'den, ardışık iki sayı içermeyen $k$ sayı seçelim. Seçilmeyen $n - k$ sayıyı diz; $n - k + 1$ boşluk oluşur ve seçilenler farklı boşluklara girer:

$$\binom{n-k+1}{k}$$

$n = 7$, $k = 3$ için $\binom{5}{3} = 10$.
`),
      dene: ["ay-u15-hangisi", "ay-u15-dondurma"],
    },
    {
      baslik: "x + y + z = n denklemi",
      metin: md(r`
Denklemin tam sayı çözümünü saymak, $n$ özdeş topu bilinmeyenlere dağıtmaktır. Alt sınır değişince önce sınırı **baştan dağıt**, sonra kalanı yıldız ve çubukla say.

| Koşul | $x+y+z = 8$ için | Sonuç |
|---|---|---|
| $x, y, z \ge 0$ | $\binom{8+2}{2}$ | 45 |
| $x, y, z \ge 1$ | önce birer ver, 5 kalır: $\binom{5+2}{2}$ | 21 |
| $x \ge 3$, öteki ikisi $\ge 0$ | önce 3 ver, 5 kalır: $\binom{5+2}{2}$ | 21 |

Pozitif çözümlerin kısa formülü $\binom{n-1}{k-1}$'dir ($k$ bilinmeyen sayısı): $\binom{7}{2} = 21$.

**Hepsi tek sayı olsun:** $x = 2a+1$, $y = 2b+1$, $z = 2c+1$ yaz. $x+y+z = 11$ için $2(a+b+c) = 8$, $a+b+c = 4$: $\binom{6}{2} = 15$ çözüm.

**Rakamları toplamı:** 0–99 arasında rakamları toplamı 6 olan sayılar $x + y = 6$'nın çözümleridir: $\binom{7}{1} = 7$ tane (6, 15, 24, 33, 42, 51, 60). Toplam 9'u aşmadıkça hiçbir rakam taşmaz, ek kısıt gerekmez.

> **Sık hata:** $\ge 0$ ile $\ge 1$'i karıştırmak. Soruda "pozitif", "boş kutu kalmasın" ya da "en az bir" geçiyorsa önce birer tane dağıt.
`),
      dene: ["ay-u15-den9", "ay-u15-den-alt"],
    },
  ],
  test: ["ay-u15-rakam6", "ay-u15-sifir-bas", "ay-u15-arabaci", "ay-u15-oda", "ay-u15-kafes-gecen", "ay-u15-top10", "ay-u15-sirali-uclu", "ay-u15-ardisiksiz4", "ay-u15-den-poz", "ay-u15-den-tek", "ay-u15-rakam-toplami", "ay-u15-bir-kismi"],
};
