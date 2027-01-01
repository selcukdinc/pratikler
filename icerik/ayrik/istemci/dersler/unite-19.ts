import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_19: Ders = {
  hafta: 19,
  donem: "final",
  baslik: "Kombinatorik 7. bölüm: İçerme–Dışlama",
  ozet: "İki ve üç kümenin birleşimi, örten fonksiyonlar, düzensizlik, üst sınırlı denklem ve Euler φ.",
  bolumler: [
    {
      baslik: "Topla, çıkar, geri ekle",
      metin: md(r`
İki kümeyi toplarsan kesişim iki kez sayılır; bir kez çıkar.

[[G-H19-01]]

$$|A \cup B| = |A| + |B| - |A \cap B|$$

Üç kümede ikili kesişimleri çıkarınca ortadaki bölge tamamen silinir; geri ekle.

[[G-H19-02]]

$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$

Kural genelleşir: tekleri **topla**, ikilileri **çıkar**, üçlüleri **ekle**, dörtlüleri **çıkar**…

**Hiçbirinde olmayanlar:** toplam $- |A \cup B \cup C|$.

**Yalnız A'da olanlar:** $|A| - |A \cap B| - |A \cap C| + |A \cap B \cap C|$.

> **Çözümlü örnek:** 1–120 arasında 2, 3 ve 5'ten hiçbirine bölünmeyen kaç sayı vardır?
>
> 1. Tekler: $60 + 40 + 24 = 124$.
> 2. İkililer (6, 10, 15): $20 + 12 + 8 = 40$. Üçlü (30): 4.
> 3. En az birine bölünen: $124 - 40 + 4 = 88$.
> 4. Hiçbirine bölünmeyen: $120 - 88 = 32$.

$1$'den $N$'ye kadar $d$'nin katlarının sayısı $\lfloor N/d \rfloor$'dir; $\lfloor \; \rfloor$ taban işaretidir, aşağı yuvarlar.

> **Sık hata:** Kesişimde çarpım almak. 6'ya **ve** 9'a bölünenler 54'ün değil, en küçük ortak katın, **18**'in katlarıdır.
`),
      dene: ["ay-u19-cay-kahve", "ay-u19-dort-alti"],
    },
    {
      baslik: "Örten fonksiyonlar: kimse boş kalmasın",
      metin: md(r`
4 farklı ödülü 3 kişiye, **herkese en az bir ödül** düşecek biçimde dağıt. Ödülden kişiye örten fonksiyon kurmaktır.

1. Kısıtsız: $3^4 = 81$.
2. Belirli bir kişi boş kalsın: $2^4 = 16$. Üç kişi için $3 \cdot 16 = 48$ çıkar.
3. İki kişi birden boş kalan dağıtımlar iki kez çıkarıldı: $\binom{3}{2} \cdot 1^4 = 3$ ekle.
4. $81 - 48 + 3 = 36$.

$m$ elemandan $n$ elemana örten fonksiyon sayısı:

$$n^m - \binom{n}{1}(n-1)^m + \binom{n}{2}(n-2)^m - \cdots$$

Aynı soru şu cümlelerle de gelir: "her çalışana en az bir iş", "her rakam en az bir kez kullanılsın", "hiçbir kutu boş kalmasın" (nesneler **farklı** ise).

**Hızlı kontrol.** Eleman sayısı hedeften yalnız 1 fazlaysa bir görüntü iki kez kullanılır. 4'ten 3'e: eş görüntülü ikili $\binom{4}{2} = 6$, sonra $3! = 6$ yerleşim: 36.

> **Sık hata:** "Önce herkese birer tane ver, kalanı serbest dağıt." Farklı nesnelerde aynı sonucu defalarca sayar. Bu yöntem yalnız **özdeş** nesnelerde doğrudur (15. ünite).
`),
      dene: ["ay-u19-orten43"],
    },
    {
      baslik: "Düzensizlik: kimse kendi yerinde değil",
      metin: md(r`
3 kişi şapkalarını karıştırıp rastgele alıyor. Kimsenin kendi şapkasını almadığı kaç durum var?

[[G-H19-03]]

Hiçbir elemanı yerinde bırakmayan dizilişe **düzensizlik** denir, sayısı $D_n$ ile gösterilir. "En az biri yerinde" durumlarını içerme–dışlamayla çıkarınca:

$$D_n = n!\left(1 - \frac{1}{1!} + \frac{1}{2!} - \frac{1}{3!} + \cdots + (-1)^n\frac{1}{n!}\right)$$

Hesaplarken $n!$'i içeri dağıt: $D_4 = 24 - 24 + 12 - 4 + 1$.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $D_n$ | 0 | 1 | 2 | 9 | 44 | 265 |

**Tam $k$ kişi doğru alsın:** doğru alanları seç, kalanların **hiçbiri** doğru almasın:

$$\binom{n}{k} D_{n-k}$$

> **Çözümlü örnek:** 6 mektup 6 zarfa konuyor. Tam 2'si doğru olsun: $\binom{6}{2} D_4 = 15 \cdot 9 = 135$.

**En az biri doğru:** $n! - D_n$. 3 kişi için $6 - 2 = 4$.

**Tam $n - 1$ kişi doğru** olamaz: geriye bir kişi ve onun kendi şapkası kalır. $D_1 = 0$ bunu söyler.

> **Sık hata:** Kalanları $(n-k)!$ ile serbest dizmek. O zaman fazladan doğru alanlar çıkar ve sayı "tam $k$" olmaz.
`),
      dene: ["ay-u19-d5", "ay-u19-tam-iki"],
    },
    {
      baslik: "Üst sınırlı denklem, yan yana gelmeme ve φ",
      metin: md(r`
**Üst sınırlı denklem.** $x + y + z = 13$, hepsi $0$ ile $5$ arasında.

1. Sınırsız: $\binom{15}{2} = 105$.
2. Biri $\ge 6$: $13 - 6 = 7$, $\binom{9}{2} = 36$; üç tane: 108 çıkar.
3. İkisi $\ge 6$: $13 - 12 = 1$, $\binom{3}{2} = 3$; üç çift: 9 ekle.
4. $105 - 108 + 9 = 6$.

**Kısa yol:** toplam, üst sınırların toplamına yakınsa **eksikleri** say. $x' = 5 - x$ yaz: $x' + y' + z' = 15 - 13 = 2$, $\binom{4}{2} = 6$. Aynı cevap, tek adım.

**Hiçbir eş ikili yan yana gelmesin.** AABB harflerinde: hepsi $\frac{4!}{2!\,2!} = 6$. AA blok: $\frac{3!}{2!} = 3$; BB blok: 3; ikisi birden: $2! = 2$. $6 - (3 + 3) + 2 = 2$ (ABAB ve BABA).

Evli çiftlerde de yöntem aynıdır; yalnız kişiler farklı olduğu için her blok içinde $2$ diziliş vardır. 2 çift, hiçbiri yan yana değil: $4! - 2 \cdot 3! \cdot 2 + 2! \cdot 2^2 = 24 - 24 + 8 = 8$.

**Euler φ.** $\varphi(n)$, $n$'yi aşmayan ve $n$ ile **aralarında asal** (1'den başka ortak böleni olmayan) pozitif tam sayıların sayısıdır. $n$'nin asal bölenlerinden hiçbirine bölünmeyenleri saymaktır ve içerme–dışlama şu çarpıma dönüşür:

$$\varphi(n) = n\left(1 - \frac{1}{p_1}\right)\left(1 - \frac{1}{p_2}\right)\cdots$$

Burada $p_1, p_2, \dots$ sayının **farklı** asal bölenleridir. $60 = 2^2 \cdot 3 \cdot 5$: $60 \cdot \frac12 \cdot \frac23 \cdot \frac45 = 16$.

> **Sık hata:** Aynı asalı üssü kadar yazmak. $2^2$ için $\left(1 - \frac12\right)$ yalnız **bir** kez gelir.
`),
      dene: ["ay-u19-phi84", "ay-u19-aabbc"],
    },
  ],
  test: ["ay-u19-hicbiri300", "ay-u19-uc-kume", "ay-u19-yalniz-a", "ay-u19-is53", "ay-u19-dort-rakam", "ay-u19-orten73", "ay-u19-d4", "ay-u19-en-az-bir", "ay-u19-tam-dort", "ay-u19-tam-bir6", "ay-u19-ust-sinir", "ay-u19-phi100", "ay-u19-uc-cift"],
};
