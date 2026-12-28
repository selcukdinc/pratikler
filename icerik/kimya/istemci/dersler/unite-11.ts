import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_11: Ders = {
  hafta: 11,
  donem: "final",
  baslik: "Sulu çözeltiler, asitler ve bazlar",
  ozet: "Beş asit-baz tanımı ve sert-yumuşak asit-baz ilkesi.",
  bolumler: [
    {
      baslik: "Beş asit-baz tanımı",
      metin: md(`
**Neden önemli?** Sınav tanımı verip adını soruyor. Her tanımın bir **anahtar sözcüğü** var; onu yakalamak yeter.

[[G-H11-10]]

| Tanım | Asit | Baz | Anahtar sözcük |
|---|---|---|---|
| Arrhenius | Suda H⁺ verir | Suda OH⁻ verir | **suda** |
| Brønsted-Lowry | Proton verir | Proton alır | **proton** |
| Lewis | Elektron çifti alır | Elektron çifti verir | **elektron çifti** |
| Lux-Flood | Oksit iyonu (O²⁻) alır | Oksit iyonu verir | **oksit** |
| Usanoviç | Katyon verir; anyon ya da elektron alır | Tersi | **hepsi** |

Liste aşağı indikçe genişler: her Arrhenius asidi Brønsted asididir; Usanoviç redoks tepkimelerini (elektron alışverişi olan tepkimeleri) bile içine alır.

> **Çözümlü örnek:** NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesinde asit hangisi?
>
> 1. H₂O bir proton kaybedip OH⁻ oldu → **asit**.
> 2. NH₃ protonu alıp NH₄⁺ oldu → **baz**.

**Proton = H⁺.** Hidrojen atomu tek elektronunu verince geriye yalnız çekirdeğindeki proton kalır.

**Su iki yüzlüdür** (amfoter): NH₃'ün yanında proton verip asit olur; HCl'nin yanında proton alıp H₃O⁺'ya dönüşür ve **baz** olur.

> **Sık hata:** Lewis'te yönü karıştırmak. Asit elektron çiftini **alır**: BF₃ (borun boş orbitali vardır) ve metal katyonları Lewis asididir. NH₃, F⁻ ve CN⁻ çift verdiği için Lewis bazıdır; kompleks bileşiklerde ligand olmalarının nedeni de budur.
`),
      dene: ["km-t25-10b", "km-t25-10c"],
    },
    {
      baslik: "Sert ve yumuşak asitler, bazlar",
      metin: md(`
**Neden önemli?** Hangi iyonun hangisiyle sıkı bağlandığını tek cümle açıklar: **sert sertle, yumuşak yumuşakla**.

[[G-H11-11]]

| | Sert | Yumuşak |
|---|---|---|
| Boyut | Küçük | Büyük |
| Yük | Yüksek | Düşük |
| Elektron bulutu | Zor bozulur | Kolay bozulur (kutuplanır) |
| Asit örneği | H⁺, Li⁺, Mg²⁺, Al³⁺ | Ag⁺, Cu⁺, Hg²⁺, Tl⁺ |
| Baz örneği | F⁻, OH⁻, H₂O, NH₃ | I⁻, S²⁻, CN⁻ |

**Aynı grupta aşağı inildikçe** iyon büyür ve yumuşaklık artar:

Be²⁺ < Mg²⁺ < Ca²⁺ < Sr²⁺ < Ba²⁺

> **Çözümlü örnek:** AgI neden suda çok az çözünür, AgF ise iyi çözünür?
>
> 1. Ag⁺ yumuşak, I⁻ yumuşak: sıkı bağlanırlar, çözünmez.
> 2. F⁻ serttir; Ag⁺ yerine sert olan suyla etkileşmeyi yeğler, çözünür.
`),
      dene: ["km-t25-06b"],
    },
  ],
  test: ["km-f25-06", "km-f25-10", "km-t25-06a", "km-t25-06d", "km-t25-06e", "km-t25-10a", "km-t25-10d"],
};
