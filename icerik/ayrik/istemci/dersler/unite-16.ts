import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_16: Ders = {
  hafta: 16,
  donem: "final",
  baslik: "Kombinatorik 4. bölüm: Dağıtım ve Gruplara Ayırma",
  ozet: "Alt ve üst sınırlı dağıtım, eşitsizlikler, çarpanlara dağıtma; adlı ve adsız gruplar.",
  bolumler: [
    {
      baslik: "Sınırlı dağıtım ve eşitsizlik",
      metin: md(r`
15. ünitedeki yıldız ve çubuk burada üç yeni kılıkta karşına çıkar.

**1. Eşitsizlik.** $x + y \le 5$ çözümlerini toplam toplam saymak yerine artanı tutan bir bilinmeyen ekle: $x + y + w = 5$, $w \ge 0$. Sayısı $\binom{7}{2} = 21$.

**2. Alt sınır.** "Her çocuk en az 2 bilye alsın" denirse önce ikişer ver, kalanı dağıt. 11 bilye, 3 çocuk: $11 - 6 = 5$, $\binom{7}{2} = 21$.

**3. Üst sınır.** Sınırı **aşanları** çıkar.

> **Çözümlü örnek:** $x + y + z = 8$, $0 \le x, y, z \le 4$.
>
> 1. Sınırsız: $\binom{10}{2} = 45$.
> 2. $x \ge 5$: önce 5 ver, 3 kalır, $\binom{5}{2} = 10$. Üç bilinmeyen için $3 \cdot 10 = 30$.
> 3. İkisi birden 5 olamaz ($5 + 5 > 8$), geri eklenecek bir şey yok.
> 4. $45 - 30 = 15$.

İki bilinmeyen birden sınırı aşabiliyorsa onlar iki kez çıkarılmış olur ve geri eklenir; bu 19. ünitedeki içerme–dışlamadır.

**Hem alt hem üst sınır varsa** önce alt sınırı dağıt. Üst sınır da aynı miktarda küçülür: "en az 1, en çok 5", birer tane verildikten sonra "en çok 4" olur.

**4. Çarpım.** $a \cdot b \cdot c = 72$ kaç pozitif tam sayı üçlüsüyle sağlanır? $72 = 2^3 \cdot 3^2$. Her asalın üssü üç çarpana paylaştırılır: 2'ler $\binom{5}{2} = 10$, 3'ler $\binom{4}{2} = 6$. Paylaşımlar bağımsızdır: 60.

> **Sık hata:** "En çok 4" koşulunda fazlayı 4 vererek aramak. Sınırı aşan ilk değer **5**'tir.

**"Birinin payı ötekilerin her birinden çok"** koşulunda simetri kullan. 6 özdeş bilye 3 çocuğa, herkese en az bir: $\binom{5}{2} = 10$ dağıtım. En büyük payın ortak olduğu yalnız 2, 2, 2'dir. Kalan 9 dağıtımda en çok alan tektir ve üç çocuktan her biri eşit sıklıkla o kişidir: $9/3 = 3$.
`),
      dene: ["ay-u16-en-az-3", "ay-u16-carpim1000"],
    },
    {
      baslik: "Adlı ve adsız gruplar",
      metin: md(r`
Kişileri gruplara ayırırken tek bir soru sonucu değiştirir: **grupların adı var mı?**

[[G-H16-01]]

- **Adlı** (A takımı ve B takımı, farklı odalar): grupları sırayla seç, çarp.
- **Adsız** ("iki gruba ayrılsın"): aynı ayrılış, grupların yer değiştirmesi kadar çok sayılır; böl.

Böleni yalnız **aynı boydaki** gruplar belirler. Boyları farklı gruplar zaten birbirinden ayırt edilir.

$$\text{adsız ayrılış} = \frac{n!}{(\text{her grubun boyu})! \cdots} \cdot \frac{1}{(\text{her boydan kaç grup varsa})! \cdots}$$

> **Çözümlü örnek:** 6 kişi üç ikiliye ayrılacak.
>
> 1. Adlı olsalardı: $\frac{6!}{2!\,2!\,2!} = 90$.
> 2. Aynı boyda 3 grup var: $90 / 3! = 15$.

Farklı ve aynı boylar bir aradaysa yalnız aynı olanlara böl. 7 kişi bir üçlü ve iki ikiliye: $\frac{7!}{3!\,2!\,2!} = 210$, iki ikili için $210 / 2! = 105$.

Böyle boş olmayan, ayrık parçalara ayırmaya kümenin **parçalanışı** denir.

**Çiftler maçı.** 5 kişiden ikişer kişilik iki takım kurulup oynanacak: oynayacak 4 kişi $\binom{5}{4} = 5$; 4 kişi adsız iki çifte $\binom{4}{2}/2 = 3$ biçimde ayrılır. $5 \cdot 3 = 15$ maç.

> **Sık hata:** 5 kişiyi 3 ve 2'lik iki gruba ayırırken de 2'ye bölmek. Boylar farklı; cevap $\binom{5}{3} = 10$'dur.

**İkililerde eş seçme yolu.** İlk kişiye eş seç, ikisini ayır, kalanların ilkiyle sürdür. 6 kişide $5 \cdot 3 \cdot 1 = 15$; formülle aynı. Belirli iki kişi aynı ikilideyse onları ayır, kalanları böl.
`),
      dene: ["ay-u16-uc-uc", "ay-u16-uc-dort"],
    },
  ],
  test: ["ay-u16-esitsizlik", "ay-u16-carpim144", "ay-u16-ust-sinir", "ay-u16-alt-ust", "ay-u16-ab-takim", "ay-u16-dort-ikili", "ay-u16-karisik", "ay-u16-tenis", "ay-u16-en-buyuk", "ay-u16-ikili-genel"],
};
