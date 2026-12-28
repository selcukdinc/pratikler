import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_18: Ders = {
  hafta: 18,
  donem: "final",
  baslik: "Organik kimyaya giriş",
  ozet: "Hidrokarbonlar ve kapalı formül; iskelet çizimi okuma; adlandırma; fonksiyonel gruplar; aromatiklik.",
  bolumler: [
    {
      baslik: "Adı ve çizimi oku, formülü bul",
      metin: md(`
**Neden önemli?** 2025 finalinin en kalabalık konusu buydu: üç soru doğrudan "H sayısını bul" sorusuydu. Sorular bileşiği ya **adıyla** ya da **çizimiyle** verir; önce ikisini okumayı öğren.

**Karbonun dört bağı.** Karbon her zaman 4 bağ yapar, hidrojen 1. İki karbon birbirine bir, iki ya da üç bağla tutunabilir: **tekli**, **ikili**, **üçlü** bağ. Yalnız karbon ve hidrojenden oluşan bileşiğe **hidrokarbon** denir.

**Ad bir şifredir, üç parçada okunur.** Örnek: siklo + hekz + an.

| Parça | Hangi soruyu cevaplar? | Seçenekler |
|---|---|---|
| Baş: **siklo** | Karbonlar halka mı kurmuş? | Yazıyorsa halka, yazmıyorsa açık zincir |
| Orta: **hekz** | Kaç karbon var? | met 1, et 2, prop 3, büt 4, pent 5, hekz 6, hept 7, okt 8, non 9, dek 10 |
| Son: **‑an** | Karbonlar arasında hangi bağ var? | **-an** hepsi tekli, **-en** ikili bağ var, **-in** üçlü bağ var |

Yani **siklohekzan**: halka kurmuş 6 karbon, aralarında yalnız tekli bağ. Sondaki ek sınıfın da adıdır: **alkan**, **alken**, **alkin**.

- Araya giren sayı bağın yerini söyler. Hekz-**1**-en: ikili bağ 1. karbondan başlar. Yer değişince H sayısı değişmez.
- Ekin önündeki **di** iki, **tri** üç, **tetra** dört tane demektir. Siklopenta**dien**: 5 karbonlu halka, iki ikili bağ. (**Dien**, dialken demektir.)
- **Benzen** özel addır, ekine bakıp okunmaz: 6 karbonlu halka, **üç** ikili bağ.

**Çizimi okumak.** Zikzağın her ucu ve her köşesi bir **karbondur**. H'ler yazılmaz; her karbonun dört bağı olacak kadar H vardır. O ve N harfle yazılır. Çizginin ucunda **harf varsa** (OH, O, N) orası karbon **değildir**; yalnız boş uçları ve köşeleri say.

[[G-S18-7]]

Burada dört uç ve iki köşe var: **6 karbon**. Uçlar CH₃ (4 · 3 = 12 H), köşeler CH (2 · 1 = 2 H): C₆H₁₄.

[[G-H18-10]]

| Sınıf | Bağ | Formül (açık zincir) | Örnek |
|---|---|---|---|
| Alkan | Yalnız tekli | CₙH₂ₙ₊₂ | C₇H₁₆ |
| Alken | Bir ikili | CₙH₂ₙ | C₆H₁₂ |
| Alkin | Bir üçlü | CₙH₂ₙ₋₂ | C₅H₈ |

**2C + 2 nereden geliyor?** Açık zincirde her karbon 2 H taşır, iki uçtaki karbonlar birer H daha. Yeni bir bağ kurmak için iki karbonun elini boşaltması, yani **birer H bırakması** gerekir. İki ucu bağlayıp halka yapmak da, ikinci bir bağ eklemek de bu yüzden 2 H eksiltir.

**Tek yöntem hepsine yeter.** 2C + 2 ile başla, sonra çıkar:

- her **halka** için 2 H
- her **ikili bağ** için 2 H
- her **üçlü bağ** için 4 H

Altı karbonlu bileşiklerde (2 · 6 + 2 = 14) ad doğrudan formüle çevrilir:

| Ad | Okunuşu | H | Formül |
|---|---|---|---|
| Hekzan | açık zincir, tekli | 14 | C₆H₁₄ |
| Siklohekzan | halka, tekli | 14 − 2 | C₆H₁₂ |
| Hekz-1-en | açık zincir, bir ikili | 14 − 2 | C₆H₁₂ |
| Siklohekzen | halka, bir ikili | 14 − 2 − 2 | C₆H₁₀ |
| Hekz-1-in | açık zincir, bir üçlü | 14 − 4 | C₆H₁₀ |
| Benzen | halka, üç ikili | 14 − 2 − 6 | C₆H₆ |

Siklohekzan ile hekz-1-en'in formülü aynı, yapısı farklıdır. Böyle bileşiklere birbirinin **izomeri** denir.

Oksijen iki bağ yapar, iki atomun arasına girer; H sayısını değiştirmez. **C=O** yazıyorsa durum başka: o da bir ikili bağdır, 2 H eksiltir. İkili bağın ilki **sigma**, ikincisi **pi** bağıdır; üçlü bağda bir sigma, iki pi vardır. Eksik H'nin yarısına **doymamışlık derecesi** denir: $(2C + 2 - H)/2$ = halka sayısı + pi bağı sayısı.

> **Çözümlü örnek:** Beş karbonlu, halkalı bir dialkenin (iki ikili bağlı) formülü nedir?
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
**Neden önemli?** Finalde dallı bir molekül çizilip adı sorulur. Önceki bölümde adı okudun; burada çizimden ad yazacaksın. Bu kuralların ortak adı **IUPAC** adlandırmasıdır.

**Dal nedir?** Ana zincire yandan takılan karbon grubudur. Adı karbon sayısı + **-il**: 1 karbonlu dal **metil** (CH₃), 2 karbonlu dal **etil** (CH₂CH₃). Önündeki sayı kaçıncı karbona takılı olduğunu söyler: 3-metilhekzan, 6 karbonlu zincirin 3. karbonunda bir metil.

**Yazma sırası**

1. **En uzun karbon zincirini** bul (–OH taşıyan karbonları içermeli). Zincir köşede dönebilir.
2. –OH varsa ona en küçük numarayı verecek uçtan say; yoksa ilk dala en yakın uçtan.
3. Dalları numarasıyla yaz: aynı dallar **di-, tri-, tetra-** ile toplanır. Numaralar virgülle ayrılır, ada tireyle bağlanır: 2,4,6-trimetil.
4. Bileşikte –OH (alkol) varsa adın sonuna eklenir: bir tane **-ol**, iki tane **-diol**. Önüne yerleri yazılır: pentan-1,5-diol.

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

**Fonksiyonel grup**, karbon zincirine takılıp molekülün davranışını belirleyen atom grubudur. Tabloda **R** ve **R′** "herhangi bir karbon grubu" demektir. **C=O** grubunun adı **karbonil**dir.

| Sınıf | Grup | C=O | Adın sonu | Örnek |
|---|---|---|---|---|
| Alkol | –OH | yok | -ol | Etanol |
| Eter | R–O–R′ | yok | ortada -oksi- | Metoksietan |
| Aldehit | –CHO | var, zincirin ucunda | -al | Propanal |
| Keton | –CO– | var, iki karbonun arasında | -on | Propanon (aseton) |
| Karboksilik asit | –COOH | var | -oik asit | Etanoik asit |
| Ester | –COO– | var | -oat | Metil propanoat |
| Amit | –CON– | var | -amit | Etanamit |
| Amin | –N– | yok | -amin | Metilamin |

Karıştırılan ikililer: C=O'nun yanında O varsa **ester**, N varsa **amit**. N var ama C=O yoksa **amin**.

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

**Önce üç sözcük**

- **π (pi) elektronu:** ikili bağın ikinci bağını kuran iki elektron. Her ikili bağ 2 tane getirir.
- **p orbitali:** bu elektronların bulunduğu, halkanın altına ve üstüne uzanan bölge. Yalnız tekli bağ yapan karbonda (–CH₂–) boşta p orbitali yoktur.
- **Konjuge:** ikili ve tekli bağlar sırayla dizilmiş, yan yana p orbitalleri birbirine değiyor. π elektronları bütün halkada dolaşabilir; aradaki tek bir –CH₂– bunu keser.

**Dört şart**

1. **Halkalı**
2. **Düzlemsel** (bütün halka atomları aynı düzlemde)
3. **Kesintisiz konjuge** (her halka atomunda p orbitali)
4. **Hückel kuralı:** 4n + 2 tane π elektronu (2, 6, 10, 14 …)

| Molekül | π elektronu | Sonuç |
|---|---|---|
| Benzen | 6 | Aromatik (n = 1) |
| Naftalin (kenarı ortak iki halka) | 10 | Aromatik (n = 2) |
| Toluen (metil takılmış benzen) | 6 | Aromatik (n = 1) |
| Piridin (benzenin bir CH'si yerine N) | 6 | Aromatik (n = 1) |
| Siklooktatetraen | 8 | Aromatik değil: 4n + 2'ye uymaz, düzlemsel değil |
| Siklohekzan | 0 | Aromatik değil: konjugasyon yok |
| 1,3,5-hekzatrien | 6 | Aromatik değil: halka yok |

**Hesap:** benzende 3 ikili bağ · 2 = 6 π elektronu. 4n + 2 = 6 olunca n = 1; n tam sayı çıktığı için kurala uyar. Siklooktatetraende 4n + 2 = 8 olunca n = 1,5: uymaz. (Okta 8 karbon, tetraen dört ikili bağ.)

> **Sık hata:** "Aromatik" sözcüğünü kokuyla açıklamak. Ad tarihseldir; esterler kokulu olduğu hâlde aromatik değildir.
`),
      dene: ["km-t25-13a", "km-t25-13d"],
    },
  ],
  test: ["km-f25-01", "km-f25-02", "km-f25-05", "km-f25-07", "km-f25-13", "km-f25-14", "km-f25-19", "km-t25-14a", "km-t25-19c", "km-t25-07a"],
};
