import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_8: Ders = {
  hafta: 8,
  donem: "vize",
  baslik: "Moleküller arası etkileşimler, sıvılar ve katılar",
  ozet: "London, dipol-dipol ve hidrojen bağı; hangi maddede hangisi var; birim hücre.",
  bolumler: [
    {
      baslik: "Hangi maddede hangi etkileşim var?",
      metin: md(`
**Neden önemli?** "Hangisinde dipol-dipol var?" sorusu 2024 vizesinde NO, 2025 finalinde CO ile soruldu. Yöntem aynı.

**Önce: molekül polar mı?** Polar molekülün bir ucu hafifçe eksi (**δ−**), öteki ucu hafifçe artıdır (**δ+**). Apolar molekülde yük dengelidir.

- İki atomlu: atomlar aynıysa apolar (F₂, N₂, O₂), farklıysa polar (CO, NO, HCl).
- Çok atomlu: merkezde ortaklanmamış çift (bağ yapmamış elektron çifti) yoksa ve bütün uçlar aynıysa apolar (CO₂, CH₄, CCl₄); değilse çoğunlukla polar (H₂O, NH₃, N₂O).

**Etkileşimler ne demek?**

- **London kuvveti:** elektronlar bir an bir yana toplanır, molekül kısa süreliğine kutuplanır ve komşusunu çeker.
- **Dipol-dipol:** polar moleküllerin artı ucu, komşunun eksi ucunu çeker.
- **Hidrojen bağı:** H'si F, O ya da N'ye bağlı moleküller arasındaki güçlü çekim (sonraki bölümde).
- **İyon-dipol:** bir iyon, polar bir molekülün zıt yüklü ucunu çeker. Tuz suda böyle çözünür: suda O elektronları daha çok çeker, O ucu δ−, H uçları δ+ olur. Na⁺ suyun O ucuna, Cl⁻ H ucuna yönelir.

Dipol-dipol ve London kuvvetlerinin ortak adı **Van der Waals kuvvetleridir**.

[[G-H8-10]]

Şekildeki N–H···N yazımında düz çizgi (–) molekülün **içindeki** bağı, üç nokta (···) moleküller **arasındaki** çekimi gösterir. Bir madde verildiğinde sırayla sor:

[[G-H8-11]]

1. **İyonlardan mı oluşuyor?** Metal (Li, Na, K, Mg, Ca, Al) + ametal (F, Cl, Br, I, O) → iyonik katı. İçinde ayrı moleküller yoktur, kristalin tamamı artı (katyon) ve eksi (anyon) iyonlardır; bu yüzden moleküller arası etkileşim aranmaz.
2. **H, doğrudan F, O ya da N'ye mi bağlı?** → hidrojen bağı.
3. **Molekül polar mı?** → dipol-dipol.
4. **Apolar mı?** → yalnız London kuvveti.

London kuvveti **bütün** moleküllerde vardır; ötekiler onun üstüne eklenir. Elektron sayısı arttıkça London kuvveti büyür: 7A grubunda (**halojenler**) kaynama noktası F₂ < Cl₂ < Br₂ < I₂. Büyüklükleri benzer iki molekülde polar olan daha yüksek kaynar: CO (dipol-dipol + London) > N₂ (yalnız London).

| Madde | Etkileşim |
|---|---|
| NaCl, MgCl₂, LiBr | İyonik bağ |
| CO, NO, HCl, N₂O | Dipol-dipol (+ London) |
| CO₂, N₂, F₂, CH₄ | London |
| Tuzlu su (Na⁺ ile H₂O) | İyon-dipol |

> **Sık hata:** Bağ ile etkileşimi karıştırmak. HCl kaynarken H–Cl **bağı** kopmaz; moleküller birbirinden ayrılır. NaCl erirken ise iyonik **bağın** kendisi yenilir; bu yüzden erime noktası (801 °C) çok yüksek, HCl'nin kaynama noktası (−85 °C) çok düşüktür.
`),
      dene: ["km-t25-15b", "km-t25-17b"],
    },
    {
      baslik: "Hidrojen bağı",
      metin: md(`
**Neden önemli?** "Moleküller arası bağ en güçlü hangisinde?" sorusunun cevabı, hidrojen bağı kurabilen maddedir (HF, H₂O, NH₃).

Hidrojen bağı için H atomu **F, O ya da N'ye doğrudan bağlı** olmalıdır. Bağdaki elektronlar bu atoma doğru iyice çekilir; H'nin açıkta kalan artı ucu, komşu moleküldeki F, O ya da N'nin **ortaklanmamış çiftine** (bağ yapmamış elektron çiftine) yaklaşır.

[[G-H8-12]]

**Neden yalnız F, O ve N?** Elektronu en güçlü çeken küçük atomlar bunlardır; H'yi ancak onlar yeterince soyar. Düz çizgi molekülün içindeki kovalent bağdır; hidrojen bağı kesik çizgidir ve iki **ayrı** molekülü tutar.

- NH₃ hidrojen bağı kurar, PH₃ kurmaz. PH₃ daha ağırdır, London kuvveti daha büyüktür; yalnız buna bakılsa daha yüksek kaynaması beklenirdi. Hidrojen bağı NH₃'ü öne geçirir.
- F₂'de F vardır ama H yoktur: hidrojen bağı yok.
- CH₄'te H vardır ama C'ye bağlıdır: hidrojen bağı yok.

**Güç sırası** (benzer büyüklükte moleküllerde): London < dipol-dipol < hidrojen bağı. Hepsi atomları bir arada tutan kovalent bağdan çok daha zayıftır. **Güçlü** etkileşimler atomları ya da iyonları bir arada tutan bağlardır: iyonik, kovalent, metalik.
`),
      dene: ["km-t25-17e"],
    },
    {
      baslik: "Birim hücre ve katının yoğunluğu",
      metin: md(`
**Neden önemli?** Kristalin en küçük tekrar eden parçası bilinirse yoğunluk hesaplanır.

Birim hücredeki tanecik sayısı, köşedekilerin 1/8'i, yüzdekilerin 1/2'si, içeridekilerin tamamı sayılarak bulunur. Çünkü köşedeki tanecik 8, yüzdeki 2 komşu hücreyle paylaşılır. **Koordinasyon sayısı**, bir taneciğe değen en yakın komşuların sayısıdır.

| Hücre | Sayım | Tanecik | Koordinasyon sayısı |
|---|---|---|---|
| Basit kübik | 8 · 1/8 | 1 | 6 |
| Hacim merkezli kübik | 8 · 1/8 + 1 | 2 | 8 |
| Yüzey merkezli kübik | 8 · 1/8 + 6 · 1/2 | 4 | 12 |

**CsCl yapısı.** Köşelerde bir tür iyon (Cl⁻), küpün tam ortasında öteki tür iyon (Cs⁺) vardır; koordinasyon sayısı 8'dir. Hacim merkezli kübiğe benzer ama aynı sayılmaz: hacim merkezlide köşe ve merkez **aynı** taneciktir.

$$d = \\frac{n \\cdot M_A}{N \\cdot a^3}$$

Burada n birim hücredeki tanecik sayısı, $M_A$ mol kütlesi, N Avogadro sayısı, a birim hücrenin kenar uzunluğudur.
`),
      dene: ["km-v24-19"],
    },
  ],
  test: ["km-f25-15", "km-f25-17", "km-v24-13", "km-v24-21", "km-t25-15a", "km-t25-15d", "km-t25-17a"],
};
