import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_17: Ders = {
  hafta: 17,
  donem: "final",
  baslik: "Koordinasyon (kompleks) bileşikleri",
  ozet: "Ligand, koordinasyon sayısı ve yükseltgenme basamağı; adlandırma; şekil ve manyetik özellik.",
  bolumler: [
    {
      baslik: "Kompleksin parçaları",
      metin: md(`
**Neden önemli?** Finaldeki dört kompleks sorusunun hepsi köşeli parantezi doğru okumakla başlıyor.

Örnek: **K₄[Fe(CN)₆]**

- **İç küre** (köşeli parantez): metal ve ona bağlı **ligandlar** (metale elektron çifti vererek bağlanan molekül ya da iyonlar). Suda bütün kalır: [Fe(CN)₆]⁴⁻
- **Dış küre**: yükü dengeleyen iyonlar, burada 4 K⁺
- **Koordinasyon sayısı**: metale bağlanan **atom** sayısı, burada 6

**Yükseltgenme basamağı** yük toplamından bulunur. Ligand yükleri: Cl⁻, CN⁻, Br⁻ → −1; H₂O, NH₃, CO, en → 0. Dış küredeki K⁺ +1'dir. Bileşik yüksüzse bütün yüklerin toplamı **0**, iyonsa iyonun yüküdür.

> **Çözümlü örnek:** K₄[Fe(CN)₆]'da demirin yükü nedir?
>
> 1. 4·(+1) + x + 6·(−1) = 0
> 2. x = +2

**Werner'in iki valansı.** **Esas valans** yükseltgenme basamağıdır, **yardımcı valans** koordinasyon sayısıdır. Her kompleks ikisini de taşır.

[[G-H17-10]]

**Dişlilik.** Ligand metale kaç atomundan tutunuyorsa o kadar dişlidir. Cl⁻, CN⁻, H₂O ve NH₃ **tek dişli**, etilendiamin (en) **çift dişlidir** (iki azotundan tutunur). [Cu(en)₂]²⁺'da iki ligand vardır ama koordinasyon sayısı 4'tür.

**Kompleks olmayanlar**

| Tür | Örnek | Suda |
|---|---|---|
| Çift tuz | KAl(SO₄)₂·12H₂O (şap), (NH₄)₂Fe(SO₄)₂ | Bütün iyonlarına ayrışır |
| Hidrat (kristal suyu) | CdSO₄·5H₂O | Tuz çözünür, su ayrılır |
| Kompleks | [Zn(H₂O)₄]SO₄ | İç küre bütün kalır |

> **İpucu:** Adında ligand ve sayısı (tetra**akua**, hekza**siyano**, di**amin**) geçiyorsa komplekstir.
`),
      dene: ["km-t25-12d", "km-t25-18b"],
    },
    {
      baslik: "Adlandırma",
      metin: md(`
**Neden önemli?** Addan formüle, formülden ada geçmek üç adımdır.

1. Önce **katyon**, sonra anyon söylenir (sıradan tuzlardaki gibi).
2. İç kürede önce **ligandlar** (sayı ekiyle), sonra **metal** ve parantez içinde yükü (Romen rakamıyla: II, III).
3. İç küre **anyonsa** metal "-at" eki alır; katyon ya da nötrse almaz.

| Ligand | Adı | | Metal | Anyonda |
|---|---|---|---|---|
| Cl⁻ | kloro | | Co | kobaltat |
| CN⁻ | siyano | | Ni | nikelat |
| H₂O | akua | | Fe | ferrat |
| NH₃ | amin | | Cu | kuprat |
| CO | karbonil | | Pt | platinat |

Sayılar: di 2, tri 3, tetra 4, penta 5, hekza 6.

> **Çözümlü örnek:** Potasyum hekzasiyanoferrat(III) bileşiğinin formülü nedir?
>
> 1. Hekzasiyano → (CN)₆, ferrat(III) → Fe³⁺
> 2. İç kürenin yükü: +3 − 6 = −3
> 3. Üç K⁺ gerekir: K₃[Fe(CN)₆]

- [Cu(NH₃)₄]²⁺ → tetraaminbakır(II), katyon olduğu için "kuprat" değil
- [Ni(CN)₄]²⁻ → tetrasiyanonikelat(II)
- [Co(NH₃)₄Cl₂]Cl → tetraamindiklorokobalt(III) **klorür**

Son örnekte Cl iki yerde geçer: köşeli parantezin **içindeki** liganddır, **kloro** denir; **dışındaki** anyondur, sona **klorür** diye eklenir.

> **Sık hata:** Potasyumu P sanmak (P fosfordur, potasyum **K**) ve dış küredeki K sayısını ada yazmak. "Tripotasyum" denmez; sayı yükten bulunur.
`),
      dene: ["km-t25-11b", "km-t25-11d"],
    },
    {
      baslik: "Hibritleşme, şekil ve manyetik özellik",
      metin: md(`
**Neden önemli?** [Ni(CN)₄]²⁻ sorusu hibritleşme, şekil ve manyetikliği bir arada soruyor. Üçü birbirine bağlı.

[[G-H17-11]]

| Koordinasyon sayısı | Hibritleşme | Şekil | Örnek |
|---|---|---|---|
| 4 | sp³ | Dörtyüzlü (tetrahedral) | [NiCl₄]²⁻, [Zn(NH₃)₄]²⁺ |
| 4 | dsp² | Kare düzlem | [Ni(CN)₄]²⁻, [PtCl₄]²⁻ |
| 6 | d²sp³ ya da sp³d² | Oktahedral | [Fe(CN)₆]⁴⁻, [CoF₆]³⁻ |

**Kuvvetli ligand** (CN⁻, CO) d elektronlarını çiftleşmeye zorlar ve d orbitali boşaltır. **Zayıf ligand** (Cl⁻, F⁻, Br⁻) zorlamaz.

Ligandların verdiği elektron çiftleri metalin **boş** orbitallerine yerleşir. İçteki 3d boşsa d²sp³ (d önce yazılır), dolu olduğu için dıştaki 4d kullanılırsa sp³d² olur.

- Bütün elektronlar çift → **diamanyetik**
- Eşleşmemiş elektron var → **paramanyetik**

> **Çözümlü örnek:** [Ni(CN)₄]²⁻ neden kare düzlem ve diamanyetiktir? (₂₈Ni)
>
> 1. Ni: [Ar] 4s² 3d⁸ → Ni²⁺: [Ar] 3d⁸ (önce 4s elektronları gider)
> 2. CN⁻ kuvvetli: 8 elektron 4 orbitalde çiftleşir (↑↓ ↑↓ ↑↓ ↑↓), bir 3d boş kalır
> 3. Boş 3d + 4s + iki 4p = dsp² → kare düzlem; eşleşmemiş elektron yok → diamanyetik

Aynı Ni²⁺, Cl⁻ ile: 3d⁸ dizilimi ↑↓ ↑↓ ↑↓ ↑ ↑ kalır, boş 3d yoktur → sp³, dörtyüzlü, **2 eşleşmemiş elektron**, paramanyetik.
`),
      dene: ["km-t25-16a", "km-t25-16c"],
    },
  ],
  test: ["km-f25-11", "km-f25-12", "km-f25-16", "km-f25-18", "km-t25-11c", "km-t25-12a", "km-t25-16d", "km-t25-18c", "km-t25-18d"],
};
