import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_7: Ders = {
  hafta: 7,
  donem: "vize",
  baslik: "Kimyasal bağlar ve molekül geometrisi",
  ozet: "İyonik ve kovalent bağ; sigma ve pi; elektron bölgesi sayarak hibritleşme ve şekil bulma; polarlık.",
  bolumler: [
    {
      baslik: "Bağ türleri: iyonik ve kovalent",
      metin: md(`
**Neden önemli?** Sınavda "bağ türü farklı olan" ya da "yanlış verilen bağ" sorusu tek bakışta çözülür: atomların metal mi ametal mi olduğuna bakmak yeter.

**Metal mi, ametal mi?** 1A (Li, Na, K), 2A (Be, Mg, Ca) ve Al metaldir. H, C, N, O, F, P, S, Cl, Br ve I ametaldir.

- **İyonik bağ:** metal elektron verir, ametal alır; zıt yüklü iyonlar birbirini çeker.
- **Kovalent bağ:** iki ametal elektronları **ortak** kullanır. Atomlar aynıysa eşit paylaşırlar (**apolar**), farklıysa elektronegatifliği yüksek olan daha çok çeker (**polar**: bir uç kısmen artı, öteki kısmen eksi).

| Atomlar | Bağ | Örnek |
|---|---|---|
| Metal + ametal | İyonik | NaCl, MgCl₂, LiBr |
| Ametal + ametal, farklı | Polar kovalent | H₂O, CO, NH₃ |
| Ametal + ametal, aynı | Apolar kovalent | N₂, F₂ |

**Kovalent bağın koşulları.** Atomların orbitalleri örtüşmelidir. Bunun için atomlar yeterince **yakın**, orbitallerin **enerji düzeyleri** birbirine yakın ve orbitaller **simetri** bakımından uygun olmalıdır.

> **Sık hata:** H₂O'da H ile O arasını iyonik sanmak. H bir ametaldir; bağ polar kovalenttir.
`),
      dene: ["km-t25-04d"],
    },
    {
      baslik: "Sigma ve pi bağları",
      metin: md(`
**Neden önemli?** Bağ sayma sorusu ezber değil, toplama işlemidir.

- **Tekli bağ:** 1 sigma (σ)
- **İkili bağ:** 1 sigma + 1 pi (π)
- **Üçlü bağ:** 1 sigma + 2 pi

**Orbital**, elektronun bulunduğu bölgedir. Bağ, iki atomun orbitalleri üst üste binince (**örtüşünce**) kurulur. Sigma bağında orbitaller **uç uca**, pi bağında **yan yana** örtüşür:

[[G-H7-12]]

İki çekirdeğin arasındaki düz yolda tek bir örtüşmeye yer vardır. Bu yüzden iki atom arasındaki ilk bağ hep sigmadır; ikinci ve üçüncü bağ onun üstüne ve yanına kurulan pi'dir.

**Tekli mi, ikili mi, üçlü mü?** **Değerlik elektronu**, en dış katmandaki elektrondur. Ametal, çevresinde 8 değerlik elektronu (H için 2) olana kadar bağ yapar; buna **oktet kuralı** denir.

| Atom | Eksik elektron | Bağ sayısı | Örnek |
|---|---|---|---|
| H, F, Cl, Br | 1 | 1 | Cl–Cl |
| O, S | 2 | 2 | O=O |
| N | 3 | 3 | N≡N |
| C | 4 | 4 | O=C=O |
| B | kural dışı | 3 | BH₃ |

İki kural dışı durum: **B**'nin yalnız 3 değerlik elektronu vardır, 3 bağ yapar ve çevresinde 6 elektronla kalır (BH₃: 3 σ). **CO**'da iki atom da okteti ancak üçlü bağla tamamlar; üçüncü bağın iki elektronunu da O verir.

| Molekül | Yapı | σ | π |
|---|---|---|---|
| N₂ | N≡N | 1 | 2 |
| CO | C≡O | 1 | 2 |
| CO₂ | O=C=O | 2 | 2 |
| C₂H₄ | H₂C=CH₂ | 4 C–H + 1 C–C = 5 | 1 |
| CH₄ | dört C–H | 4 | 0 |

> **Çözümlü örnek:** HCN'de (H–C≡N) kaç σ ve kaç π bağı vardır?
>
> 1. H–C tekli: 1 σ
> 2. C≡N üçlü: 1 σ + 2 π
> 3. Toplam 2 σ, 2 π
`),
      dene: ["km-t25-04a"],
    },
    {
      baslik: "Hibritleşme: elektron bölgesi say",
      metin: md(`
**Neden önemli?** Hibritleşme de şekil de aynı sayımdan çıkar.

**Üç sözcük**

- **Değerlik elektronu:** en dış katmandaki elektron. A grubunda grup numarasına eşittir: 1A (H) 1, 2A (Be) 2, 3A (B, Al) 3, 4A (C, Si) 4, 5A (N, P, As) 5, 6A (O, S) 6, 7A (F, Cl) 7.
- **Ortaklanmamış elektron çifti:** değerlik elektronlarından bağa girmeyen ikili.
- **Hibritleşme:** atomun s, p (gerekirse d) orbitallerinin karışıp birbirine eş yeni orbitaller kurması. Kaç bölge varsa o kadar orbital karışır.

**Elektron bölgesi** = merkez atomun sigma bağı sayısı + ortaklanmamış elektron çifti sayısı. İkili ve üçlü bağ **tek** bölge sayılır, çünkü elektronlarının hepsi aynı iki atomun arasında, aynı yöndedir.

[[G-H7-13]]

**Merkez atomda çift kaldı mı?** Merkezin değerlik elektronundan çevresindeki **çizgi** sayısını çıkar, 2'ye böl. Her çizgiye merkez 1 elektron verir; ikili bağ 2 çizgidir. CO₂'de C: (4 − 4) / 2 = 0 çift. H₂O'da O: (6 − 2) / 2 = 2 çift.

| Bölge | Hibritleşme | Bölgelerin dizilişi | Açı |
|---|---|---|---|
| 2 | sp | Doğrusal | 180° |
| 3 | sp² | Düzlem üçgen | 120° |
| 4 | sp³ | Dörtyüzlü | 109,5° |
| 5 | sp³d (dsp³ de yazılır) | Üçgen çift piramit | 90°, 120° |
| 6 | sp³d² | Oktahedral | 90° |

> **Çözümlü örnek:** NH₃'te azotun hibritleşmesi nedir?
>
> 1. N'nin 5 değerlik elektronu var; 3'ü bağlarda, kalan 2 elektron 1 çift.
> 2. 3 bağ + 1 çift = 4 bölge → sp³.

> **Dikkat:** Dört bölge her zaman dörtyüzlü değildir. Kompleks bileşiklerde metalin d orbitali işe karışırsa dsp² ve **kare düzlem** olur (17. ünite).
`),
      dene: ["km-t25-08c"],
    },
    {
      baslik: "Molekülün şekli ve polarlığı",
      metin: md(`
**Neden önemli?** "Geometrisi farklı olan" ve "CO₂ hakkında yanlış olan" soruları iki sınavda da çıktı.

[[G-H7-10]]

Şekli bulurken bölgeleri dizersin, sonra yalnız **atomlara** bakarsın. Ortaklanmamış çift görünmez ama yer kaplar ve bağları sıkıştırır. Çift arttıkça açı daralır: CH₄ 109,5° > NH₃ 107° > H₂O 104,5°.

[[G-H7-14]]

Çizimlerde düz çizgi kâğıdın üstünde, dolu kama sana doğru, kesik çizgi arkaya doğru giden bağdır.

| Bağ + çift | Şekil | Örnek | Açı |
|---|---|---|---|
| 2 + 0 | Doğrusal | CO₂, BeCl₂, HCN, C₂H₂ | 180° |
| 3 + 0 | Düzlem üçgen | BH₃, BF₃ | 120° |
| 2 + 1 | Açısal | SO₂ | yaklaşık 120° |
| 4 + 0 | Dörtyüzlü | CH₄, CCl₄ | 109,5° |
| 3 + 1 | Üçgen piramit | NH₃, PCl₃, AsF₃ | yaklaşık 107° |
| 2 + 2 | Açısal | H₂O, H₂S | yaklaşık 104,5° |

Soldaki sayılar yalnız **merkez atom** içindir: ilki bağlı atom, ikincisi ortaklanmamış çift. Harfle de yazılır: **A** merkez, **X** bağlı atom, **E** çift; NH₃ → AX₃E. Dörtyüzlüye **tetrahedral**, açısala **kırık doğru** da denir.

**Uçlardaki atomların da çifti olabilir.** CO₂'nin karbonunda çift yoktur ama oksijenlerin her birinde ikişer çift vardır. Moleküldeki **toplam** çift sayısı:

1. Bütün değerlik elektronlarını topla: 4 + 2 · 6 = 16
2. Bağlardakileri çıkar (her çizgi 2 elektron): O=C=O'da 4 çizgi, 16 − 8 = 8
3. İkiye böl: **4 çift**

> **İpucu:** AX₃ görünce grubuna bak. **3A (B, Al)** → düzlem üçgen. **5A (N, P, As)** → üçgen piramit.

**Polarlık.** Bağların polar olması yetmez. Her polar bağ, elektronun kaydığı yöne bakan bir ok (**dipol**) gibidir; oklar birbirini götürüyorsa molekül apolardır.

[[G-H7-11]]

- Simetrik ve uçlar aynı → **apolar**: CO₂, BF₃, CCl₄
- Ortaklanmamış çift var ya da uçlar farklı → çoğunlukla **polar**: H₂O, NH₃, SO₂
- N₂O doğrusaldır ama N–N–O dizilişinde iki uç farklıdır; oklar eşit değildir → **polar**
`),
      dene: ["km-t25-08d", "km-t25-20a"],
    },
  ],
  test: ["km-f25-04", "km-f25-08", "km-f25-20", "km-t25-04c", "km-t25-08e", "km-t25-20b", "km-t25-17c"],
};
