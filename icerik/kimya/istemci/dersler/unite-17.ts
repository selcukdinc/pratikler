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

[[G-H17-12]]

- **İç küre** (köşeli parantez): metal ve ona bağlı **ligandlar** (metale elektron çifti vererek bağlanan molekül ya da iyonlar). Suda dağılmaz, tek bir iyon gibi yüzer.
- **Dış küre**: yükü dengeleyen iyonlar, burada 4 K⁺. Suda ayrılırlar: K₄[Fe(CN)₆] → 4 K⁺ + [Fe(CN)₆]⁴⁻
- **Koordinasyon sayısı**: metale **doğrudan tutunan** atom sayısı. CN⁻ iki atomludur ama metale yalnız C atomuyla tutunur; altı CN⁻ → 6

**Yükseltgenme basamağı**, metalin bileşikteki yüküdür. Yük toplamından bulunur. Ligand yükleri: Cl⁻, CN⁻, Br⁻ → −1; H₂O, NH₃, CO, en → 0. Dış küredeki K⁺ +1'dir. Bileşik yüksüzse bütün yüklerin toplamı **0**, iyonsa iyonun yüküdür.

> **Çözümlü örnek:** K₄[Fe(CN)₆]'da demirin yükü nedir?
>
> 1. 4·(+1) + x + 6·(−1) = 0
> 2. x = +2

**Werner'in iki valansı.** Valans, "kaç bağ yapabildiği" demektir. **Esas valans** yükseltgenme basamağıdır, **yardımcı valans** koordinasyon sayısıdır. Her kompleks ikisini de taşır.

[[G-H17-10]]

**Dişlilik.** Ligand metale kaç atomundan tutunuyorsa o kadar dişlidir. Cl⁻, CN⁻, H₂O ve NH₃ **tek dişli**, etilendiamin (en) **çift dişlidir** (iki azotundan tutunur). [Cu(en)₂]²⁺'da iki ligand vardır ama koordinasyon sayısı 2 · 2 = 4'tür. Çok dişli ligand metali halka gibi sardığı için kompleks daha sağlam olur; buna **şelat etkisi** denir.

**Kompleks olmayanlar.** Köşeli parantez yoksa kuşkulan. **Çift tuz**, iki tuzun birlikte kristallenmesidir. Formülün sonundaki **·5H₂O** ise kristalin arasına sıkışmış sudur (**hidrat**); bu yazımda su ligand olarak gösterilmemiştir.

| Tür | Örnek | Suda |
|---|---|---|
| Çift tuz | KAl(SO₄)₂·12H₂O (şap), (NH₄)₂Fe(SO₄)₂ | Bütün iyonlarına ayrışır |
| Hidrat (kristal suyu) | CdSO₄·5H₂O | Tuz çözünür, su ayrılır |
| Kompleks | [Zn(H₂O)₄]SO₄ | İç küre bütün kalır |

> **İpucu:** Adında ligand ve sayısı (tetra**akua**, hekza**siyano**, di**amin**) geçiyorsa komplekstir: tetraakua = 4 su, hekzasiyano = 6 CN⁻, diamin = 2 NH₃.
`),
      dene: ["km-t25-12d", "km-t25-18b"],
    },
    {
      baslik: "Adlandırma",
      metin: md(`
**Neden önemli?** Addan formüle, formülden ada geçmek üç adımdır.

**Katyon** artı yüklü, **anyon** eksi yüklü iyondur.

1. Önce **katyon**, sonra anyon söylenir (sıradan tuzlardaki gibi).
2. İç kürede önce **ligandlar** (sayı ekiyle), sonra **metal** ve parantez içinde yükü (Romen rakamıyla: II, III).
3. İç küre **anyonsa** metal "-at" eki alır; katyon ya da nötrse almaz.

**Sıra terstir.** Formülde önce metal yazılır: [**Fe**(CN)₆]. Okurken önce ligand söylenir: hekza**siyano**ferrat. Adın her parçası formülde bir yere düşer:

[[G-H17-13]]

| Ligand | Adı |
|---|---|
| Cl⁻ | kloro |
| CN⁻ | siyano |
| H₂O | akua |
| NH₃ | amin |
| CO | karbonil |

| Metal | İç küre katyon ya da nötr | İç küre anyon |
|---|---|---|
| Co | kobalt | kobaltat |
| Ni | nikel | nikelat |
| Fe | demir | ferrat |
| Cu | bakır | kuprat |
| Pt | platin | platinat |
| Zn | çinko | çinkat |

Sayılar: di 2, tri 3, tetra 4, penta 5, hekza 6. Romen rakamları: I 1, II 2, III 3, IV 4, V 5, VI 6.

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

**Kutu ve ok nasıl okunur?** Her kutu bir orbitaldir: 3d'de 5, 4s'te 1, 4p'de 3 kutu. Ok bir elektrondur. Elektronlar önce kutulara tek tek (↑) yerleşir, kutu kalmayınca çiftleşir (↑↓). **[Ar]** ilk 18 elektronun kısaltmasıdır; ₂₈Ni'nin kalan 10 elektronu 4s² 3d⁸ olur.

| Koordinasyon sayısı | Hibritleşme | Şekil | Örnek |
|---|---|---|---|
| 4 | sp³ | Dörtyüzlü (tetrahedral) | [NiCl₄]²⁻, [Zn(NH₃)₄]²⁺ |
| 4 | dsp² | Kare düzlem | [Ni(CN)₄]²⁻, [PtCl₄]²⁻ |
| 6 | d²sp³ ya da sp³d² | Oktahedral | [Fe(CN)₆]⁴⁻, [CoF₆]³⁻ |

**Kuvvetli ligand** (CN⁻, CO) d elektronlarını çiftleşmeye zorlar ve d orbitali boşaltır. **Zayıf ligand** (Cl⁻, F⁻, Br⁻) zorlamaz. NH₃ arada kalır; Co³⁺ ile kuvvetli ligand gibi davranır.

Tablodaki [PtCl₄]²⁻ bu kurala aykırı görünür: Cl⁻ zayıf olduğu hâlde kare düzlemdir. Nedeni metaldir; Pt gibi büyük atomlarda elektronlar zayıf ligandla bile çiftleşir. Sınavda Ni²⁺ ile çalışırken liganda bak.

Ligandların verdiği elektron çiftleri metalin **boş** orbitallerine yerleşir. İçteki 3d boşsa d²sp³ (d önce yazılır), dolu olduğu için dıştaki 4d kullanılırsa sp³d² olur.

- Bütün elektronlar çift → **diamanyetik**
- Eşleşmemiş elektron var → **paramanyetik**

> **Çözümlü örnek:** [Ni(CN)₄]²⁻ neden kare düzlem ve diamanyetiktir? (₂₈Ni)
>
> 1. Ni: [Ar] 4s² 3d⁸ → Ni²⁺: [Ar] 3d⁸ (önce 4s elektronları gider)
> 2. CN⁻ kuvvetli: 8 elektron 4 orbitalde çiftleşir (↑↓ ↑↓ ↑↓ ↑↓), bir 3d boş kalır
> 3. Boş 3d + 4s + iki 4p = dsp² → kare düzlem; eşleşmemiş elektron yok → diamanyetik

[[G-H17-14]]

Aynı Ni²⁺, Cl⁻ ile: 3d⁸ dizilimi ↑↓ ↑↓ ↑↓ ↑ ↑ kalır, boş 3d yoktur → sp³, dörtyüzlü, **2 eşleşmemiş elektron**, paramanyetik.

**Altı ligand varsa** altı boş kutu gerekir. Soru yine aynıdır: 3d'de yer açıldı mı?

[[G-H17-15]]

> **Sınavda sıra:** metalin yükü → d elektron sayısı → ligand kuvvetli mi → kutuları doldur → boş kutulardan hibritleşmeyi, tek oklardan manyetikliği oku.
`),
      dene: ["km-t25-16a", "km-t25-16c"],
    },
  ],
  test: ["km-f25-11", "km-f25-12", "km-f25-16", "km-f25-18", "km-t25-11c", "km-t25-12a", "km-t25-16d", "km-t25-18c", "km-t25-18d"],
};
