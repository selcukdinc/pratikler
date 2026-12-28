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

Sigma bağında orbitaller **uç uca**, pi bağında **yan yana** örtüşür. İki atom arasındaki ilk bağ hep sigmadır.

| Molekül | Yapı | σ | π |
|---|---|---|---|
| N₂ | N≡N | 1 | 2 |
| CO | C≡O | 1 | 2 |
| CO₂ | O=C=O | 2 | 2 |
| C₂H₄ | H₂C=CH₂ | 5 | 1 |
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

**Elektron bölgesi** = merkez atomun sigma bağı sayısı + ortaklanmamış elektron çifti sayısı. İkili ve üçlü bağ **tek** bölge sayılır.

| Bölge | Hibritleşme | Bölgelerin dizilişi | Açı |
|---|---|---|---|
| 2 | sp | Doğrusal | 180° |
| 3 | sp² | Düzlem üçgen | 120° |
| 4 | sp³ | Dörtyüzlü | 109,5° |
| 5 | sp³d | Üçgen çift piramit | 90°, 120° |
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

Şekli bulurken bölgeleri dizersin, sonra yalnız **atomlara** bakarsın. Ortaklanmamış çift görünmez ama yer kaplar ve bağları sıkıştırır.

| Bağ + çift | Şekil | Örnek | Açı |
|---|---|---|---|
| 2 + 0 | Doğrusal | CO₂, BeCl₂ | 180° |
| 3 + 0 | Düzlem üçgen | BH₃, BF₃ | 120° |
| 4 + 0 | Dörtyüzlü | CH₄, CCl₄ | 109,5° |
| 3 + 1 | Üçgen piramit | NH₃, PCl₃, AsF₃ | yaklaşık 107° |
| 2 + 2 | Açısal | H₂O, H₂S | yaklaşık 104,5° |

> **İpucu:** AX₃ görünce grubuna bak. **3A (B, Al)** → düzlem üçgen. **5A (N, P, As)** → üçgen piramit.

**Polarlık.** Bağların polar olması yetmez; dipoller birbirini götürüyorsa molekül apolardır.

[[G-H7-11]]

- Simetrik ve uçlar aynı → **apolar**: CO₂, BF₃, CCl₄
- Ortaklanmamış çift var ya da uçlar farklı → çoğunlukla **polar**: H₂O, NH₃, SO₂, N₂O
`),
      dene: ["km-t25-08d", "km-t25-20a"],
    },
  ],
  test: ["km-f25-04", "km-f25-08", "km-f25-20", "km-t25-04c", "km-t25-08e", "km-t25-20b", "km-t25-17c"],
};
