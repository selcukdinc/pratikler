import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_18: Ders = {
  hafta: 18,
  donem: "final",
  baslik: "Organik kimyaya giriş",
  ozet: "Hidrokarbonlar ve kapalı formül; iskelet çizimi okuma; adlandırma; fonksiyonel gruplar; aromatiklik.",
  bolumler: [
    {
      baslik: "İskelet çizimi ve kapalı formül",
      metin: md(`
**Neden önemli?** 2025 finalinin en kalabalık konusu buydu: üç soru doğrudan "H sayısını bul" sorusuydu.

**Çizimi okumak.** Zikzağın her ucu ve her köşesi bir **karbondur**. H'ler yazılmaz; her karbonun dört bağı olacak kadar H vardır. O ve N harfle yazılır.

[[G-S18-7]]

Burada dört uç ve iki köşe var: **6 karbon**. Uçlar CH₃ (4 · 3 = 12 H), köşeler CH (2 · 1 = 2 H): C₆H₁₄.

[[G-H18-10]]

| Sınıf | Bağ | Formül (açık zincir) | Örnek |
|---|---|---|---|
| Alkan | Yalnız tekli | CₙH₂ₙ₊₂ | C₇H₁₆ |
| Alken | Bir ikili | CₙH₂ₙ | C₆H₁₂ |
| Alkin | Bir üçlü | CₙH₂ₙ₋₂ | C₅H₈ |

**Tek yöntem hepsine yeter.** 2C + 2 ile başla, sonra çıkar:

- her **halka** için 2 H
- her **ikili bağ** için 2 H
- her **üçlü bağ** için 4 H

Oksijen sayıyı değiştirmez. Eksik H'nin yarısına **doymamışlık derecesi** denir: $(2C + 2 - H)/2$ = halka sayısı + pi bağı sayısı.

> **Çözümlü örnek:** Beş karbonlu, halkalı bir dialkenin formülü nedir?
>
> 1. 2 · 5 + 2 = 12
> 2. Bir halka (−2) ve iki ikili bağ (−4) → 6
> 3. C₅H₆ (siklopentadien)

**Doymuş** demek "yalnız tekli bağ" demektir. Halka doymamışlık değildir: siklo-C₆H₁₂ doymuştur. Başında **siklo** yazmayan C₁₀H₂₀ ise alken kabul edilir. Alkenler bromlu suyun rengini giderir, doymuş hidrokarbonlar bu katılmayı vermez.

> **Dikkat:** Bitişik iki halkanın ortak kenarındaki iki karbonu **bir kez** say. Naftalin 12 değil 10 karbonludur.
`),
      dene: ["km-t25-02d", "km-t25-19b"],
    },
    {
      baslik: "Adlandırma",
      metin: md(`
**Neden önemli?** Şıkların çoğu, kuralı bilmeden bile elenebilir.

1. **En uzun karbon zincirini** bul (–OH taşıyan karbonları içermeli). Zincir köşede dönebilir.
2. –OH varsa ona en küçük numarayı verecek uçtan say; yoksa ilk dala en yakın uçtan.
3. Dalları numarasıyla yaz: aynı dallar **di-, tri-, tetra-** ile toplanır.
4. Sonek: –OH bir tane **-ol**, iki tane **-diol**.

Zincir adları: met 1, et 2, prop 3, büt 4, pent 5, hekz 6, hept 7, okt 8, non 9, dek 10.

> **Çözümlü örnek:** CH₃–CH(CH₃)–CH(OH)–CH₃ bileşiğinin adı nedir?
>
> 1. En uzun zincir 4 karbon: bütan
> 2. OH'ye en küçük numara: 2 → bütan-2-ol
> 3. Metil 3. karbonda → 3-metilbütan-2-ol

**Hatalı adı hemen tanı**

- "1-metil…" ile başlayan açık zincirli alkan ya da alkol: uçtaki metil zinciri uzatır, zincir yanlış seçilmiştir.
- Aynı dalın iki kez ayrı yazılması ("4,6-dimetil-2,6-dimetil…").
- "-diol" yazıp OH'lerin yerini söylememek.
`),
      dene: ["km-t25-05a", "km-t25-05c"],
    },
    {
      baslik: "Fonksiyonel gruplar",
      metin: md(`
**Neden önemli?** Molekülün sınıfını, kokusunu ve C=O taşıyıp taşımayacağını bu gruplar söyler.

| Sınıf | Grup | C=O | Örnek |
|---|---|---|---|
| Alkol | –OH | yok | Etanol |
| Eter | R–O–R′ | yok | Metoksietan |
| Aldehit | –CHO | var | Propanal |
| Keton | –CO– | var | Propanon (aseton) |
| Karboksilik asit | –COOH | var | Etanoik asit |
| Ester | –COO– | var | Metil propanoat |
| Amit | –CON– | var | Etanamit |
| Amin | –N– | yok | Metilamin |

[[G-H18-11]]

**Küçük esterler kokuludur**: meyve aromalarının çoğu esterdir.

**Esteri adlandırmak:** önce oksijene bağlı grup, sonra asit kısmı. CH₃CH₂**COO**CH₃: O'da metil, C=O karbonuyla birlikte 3 karbon → **metil propanoat**.

**Formülden C=O tahmini.** C=O bir pi bağıdır, 2 H eksiltir. H sayısı 2C + 2 ise C=O **olamaz**.

| Formül | Eksik H | C=O olabilir mi? |
|---|---|---|
| C₃H₈O | 0 | Hayır: alkol ya da eter |
| C₃H₆O | 2 | Evet: propanal, propanon |
| C₃H₈O₂ | 0 | Hayır: ör. propan-1,2-diol |
`),
      dene: ["km-t25-01b", "km-t25-07c"],
    },
    {
      baslik: "Aromatiklik",
      metin: md(`
**Neden önemli?** Dört şart ezberlenirse soru biter; koku şartlardan biri **değildir**.

1. **Halkalı**
2. **Düzlemsel** (bütün halka atomları aynı düzlemde)
3. **Kesintisiz konjuge** (her halka atomunda p orbitali)
4. **Hückel kuralı:** 4n + 2 tane π elektronu (2, 6, 10, 14 …)

| Molekül | π elektronu | Sonuç |
|---|---|---|
| Benzen | 6 | Aromatik (n = 1) |
| Naftalin | 10 | Aromatik (n = 2) |
| Siklooktatetraen | 8 | Aromatik değil: 4n + 2'ye uymaz, düzlemsel değil |
| Siklohekzan | 0 | Aromatik değil: konjugasyon yok |
| 1,3,5-hekzatrien | 6 | Aromatik değil: halka yok |

Her π bağı 2 elektron getirir: benzende 3 ikili bağ · 2 = 6.

> **Sık hata:** "Aromatik" sözcüğünü kokuyla açıklamak. Ad tarihseldir; esterler kokulu olduğu hâlde aromatik değildir.
`),
      dene: ["km-t25-13a", "km-t25-13d"],
    },
  ],
  test: ["km-f25-01", "km-f25-02", "km-f25-05", "km-f25-07", "km-f25-13", "km-f25-14", "km-f25-19", "km-t25-14a", "km-t25-19c", "km-t25-07a"],
};
