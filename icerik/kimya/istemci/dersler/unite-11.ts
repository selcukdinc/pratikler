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

**Proton = H⁺.** Hidrojen atomu tek elektronunu verince geriye yalnız çekirdeğindeki proton kalır. Bu bölümde "proton" ve "H⁺" aynı şeydir. **Katyon** artı, **anyon** eksi yüklü iyondur; **⇌** tepkimenin iki yöne de yürüdüğünü gösterir.

[[G-H11-10]]

Şekilde HA herhangi bir asidi, B herhangi bir bazı temsil eder (bor değil).

| Tanım | Asit | Baz | Anahtar sözcük |
|---|---|---|---|
| Arrhenius | Suda H⁺ verir | Suda OH⁻ verir | **suda** |
| Brønsted-Lowry | Proton verir | Proton alır | **proton** |
| Lewis | Elektron çifti alır | Elektron çifti verir | **elektron çifti** |
| Lux-Flood | Oksit iyonu (O²⁻) alır | Oksit iyonu verir | **oksit** |
| Usanoviç | Katyon verir; anyon ya da elektron alır | Tersi | **hepsi** |

Birer örnek:

- **Arrhenius:** HCl suda H⁺ verir (asit), NaOH suda OH⁻ verir (baz).
- **Lux-Flood:** CaO + SiO₂ → CaSiO₃. CaO oksit iyonunu verir (baz), SiO₂ alır (asit). Su yoktur; erimiş oksitlerde kullanılır.

**Kapsam** Arrhenius → Brønsted-Lowry → Lewis → Usanoviç sırasıyla genişler: her Arrhenius asidi Brønsted asididir; Usanoviç redoks tepkimelerini (elektron alışverişi olan tepkimeleri) bile içine alır. Lux-Flood bu sıranın dışında, oksitlere özel bir tanımdır.

Brønsted-Lowry'de protonu izle:

[[G-H11-12]]

> **Çözümlü örnek:** NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ tepkimesinde asit hangisi?
>
> 1. H₂O bir proton kaybedip OH⁻ oldu → **asit**.
> 2. NH₃ protonu alıp NH₄⁺ oldu → **baz**.

Aralarında yalnız bir H⁺ fark olan ikililere **eşlenik çift** denir: H₂O / OH⁻ ve NH₄⁺ / NH₃.

**Su iki yüzlüdür** (amfoter): NH₃'ün yanında proton verip asit olur; HCl'nin yanında proton alıp H₃O⁺'ya dönüşür ve **baz** olur.

Lewis'te protona değil **elektron çiftine** bakılır:

[[G-H11-13]]

> **Sık hata:** Lewis'te yönü karıştırmak. Asit elektron çiftini **alır**: BF₃ (borun boş orbitali vardır) ve metal katyonları Lewis asididir. NH₃, OH⁻, F⁻ ve CN⁻ çift verdiği için Lewis bazıdır. 17. ünitede metale bağlanan parçalar (ligandlar) da bu yüzden Lewis bazıdır.
`),
      dene: ["km-t25-10b", "km-t25-10c"],
    },
    {
      baslik: "Sert ve yumuşak asitler, bazlar",
      metin: md(`
**Neden önemli?** Hangi iyonun hangisiyle sıkı bağlandığını tek cümle açıklar: **sert sertle, yumuşak yumuşakla**.

Buradaki asit ve baz, Lewis anlamındadır: elektron çifti alan katyonlar asit, çifti veren anyon ve moleküller bazdır.

[[G-H11-11]]

| | Sert | Yumuşak |
|---|---|---|
| Boyut | Küçük | Büyük |
| Yük | Yüksek | Düşük |
| Elektron bulutu | Zor bozulur | Kolay bozulur (kutuplanır) |
| Asit örneği | H⁺, Li⁺, Mg²⁺, Al³⁺ | Ag⁺, Cu⁺, Hg²⁺, Tl⁺ |
| Baz örneği | F⁻, OH⁻, H₂O, NH₃ | I⁻, S²⁻, CN⁻ |

**Yük tek başına yetmez, boyutla birlikte bakılır.** H⁺ ve Li⁺ yalnız +1 yüklüdür ama çok küçüktür: sert. Hg²⁺ +2 yüklüdür ama büyüktür ve elektron bulutu kolay bozulur: yumuşak.

**Aynı grupta aşağı inildikçe** iyon büyür, elektron bulutu çekirdekten uzaklaşır, kolay **kutuplanır** (şekli bozulur) ve yumuşaklık artar:

- 2A katyonları (yük hep +2): Be²⁺ < Mg²⁺ < Ca²⁺ < Sr²⁺ < Ba²⁺
- 7A anyonları (yük hep −1): F⁻ (sert) < Cl⁻ < Br⁻ (arada) < I⁻ (yumuşak)

> **Dikkat:** Ba²⁺ bu sıranın **en yumuşağıdır** ama genel sınıflamada yine sert asit sayılır. Soru "diğerlerine göre daha yumuşak" diyorsa sıraya bak.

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
