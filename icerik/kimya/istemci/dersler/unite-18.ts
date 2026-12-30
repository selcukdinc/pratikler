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
- **Benzen** özel addır, ekine bakıp okunmaz: 6 karbonlu halka, **üç** ikili bağ. Çizimde ya üç çift çizgiyle ya da ortasında bir çemberle (rezonans halkası) gösterilir; ikisi aynı moleküldür.

**Çizimi okumak.** Kimyacılar C ve H harflerini yazmaktan kaçınır, yalnız bağları çizer. Aşağıdaki üç yazılış aynı moleküldür; aynı numara aynı karbondur.

[[G-H18-13]]

Zikzağın her ucu ve her köşesi bir **karbondur**. H'ler yazılmaz; her karbonun dört bağı olacak kadar H vardır. Yan yana iki çizgi ikili, üç çizgi üçlü bağdır. O ve N harfle yazılır. Çizginin ucunda **harf varsa** (OH, O, N) orası karbon **değildir**; yalnız boş uçları ve köşeleri say.

**Bir karbonda kaç H var?** Ona değen çizgileri say, 4'ten çıkar (ikili bağ 2, üçlü bağ 3 çizgidir). Uçta 1 çizgi var → CH₃. Köşede 2 çizgi var → CH₂. Üç çizginin buluştuğu yerde 1 H kalır → CH. Dört çizgi buluşuyorsa H yoktur → C.

Dene: aşağıdaki çizimde kaç karbon, kaç hidrojen var?

[[G-S18-7]]

Dört uç ve üç çizginin buluştuğu iki köşe: **6 karbon**. Uçlar CH₃ (4 · 3 = 12 H), köşeler CH (2 · 1 = 2 H): C₆H₁₄.

[[G-H18-10]]

| Sınıf | Bağ | Formül (açık zincir) | Örnek |
|---|---|---|---|
| Alkan | Yalnız tekli | CₙH₂ₙ₊₂ | C₇H₁₆ |
| Alken | Bir ikili | CₙH₂ₙ | C₆H₁₂ |
| Alkin | Bir üçlü | CₙH₂ₙ₋₂ | C₅H₈ |

**2C + 2 nereden geliyor?** Açık zincirde her karbon 2 H taşır, iki uçtaki karbonlar birer H daha. Bütanda: 4 · 2 + 2 = 10.

**Neden 2 H eksilir?** Karbonun yalnız dört bağı var. Yeni bir bağ kurmak için iki karbonun **birer H bırakması** gerekir. İkinci bir bağ eklemek de, iki ucu birleştirip halka yapmak da bu yüzden 2 H eksiltir.

[[G-H18-14]]

**Tek yöntem hepsine yeter.** 2C + 2 ile başla, sonra çıkar:

- her **halka** için 2 H
- her **ikili bağ** için 2 H
- her **üçlü bağ** için 4 H

Altı karbonlu bileşiklerde (2 · 6 + 2 = 14) ad doğrudan formüle çevrilir. Her adın çizimini bul, sonra tablodan denetle:

[[G-H18-15]]

| Ad | Okunuşu | H | Formül |
|---|---|---|---|
| Hekzan | açık zincir, tekli | 14 | C₆H₁₄ |
| Siklohekzan | halka, tekli | 14 − 2 | C₆H₁₂ |
| Hekz-1-en | açık zincir, bir ikili | 14 − 2 | C₆H₁₂ |
| Siklohekzen | halka, bir ikili | 14 − 2 − 2 | C₆H₁₀ |
| Hekz-1-in | açık zincir, bir üçlü | 14 − 4 | C₆H₁₀ |
| Benzen | halka, üç ikili | 14 − 2 − 6 | C₆H₆ |

Siklohekzan ile hekz-1-en'in formülü aynı, yapısı farklıdır. Böyle bileşiklere birbirinin **izomeri** denir.

**Oksijen H sayısını değiştirmez.** Oksijen iki bağ yapar, var olan bir bağın arasına girer: CH₃–CH₃ (6 H) → CH₃–CH₂–O–H (yine 6 H). Bu yüzden hesapta O'yu sayma. **C=O** yazıyorsa durum başka: o da bir ikili bağdır, 2 H eksiltir. İkili bağın ilki **sigma**, ikincisi **pi** bağıdır; üçlü bağda bir sigma, iki pi vardır. Eksik H'nin yarısına **doymamışlık derecesi** denir: $(2C + 2 - H)/2$ = halka sayısı + pi bağı sayısı. Oksijen bu formüle de girmez.

**Çizimden aynı sonuca iki yoldan varılır.** Sınavda birini yap, vaktin kalırsa ötekiyle denetle:

[[G-H18-16]]

> **Çözümlü örnek:** Beş karbonlu, halkalı bir dialkenin (iki ikili bağlı) formülü nedir?
>
> 1. 2 · 5 + 2 = 12
> 2. Bir halka (−2) ve iki ikili bağ (−4) → 6
> 3. C₅H₆ (siklopentadien)

**Doymuş** demek "yalnız tekli bağ" demektir. Halka doymamışlık değildir: siklo-C₆H₁₂ doymuştur. C₁₀H₂₀ de 2 H eksiktir; bu halkadan da ikili bağdan da gelebilir. Sınavda halka varsa başına **siklo** yazılır, yazmıyorsa alken kabul edilir.

**Alkeni alkandan ayıran deney.** Bromlu su kahverengi-turuncu bir Br₂ çözeltisidir. Brom, ikili bağın karbonlarına tutunur (**katılma tepkimesi**) ve renk kaybolur. Doymuş hidrokarbonda boş yer yoktur, katılma olmaz.

**İki halkalı çizimler.** Ortak kenardaki iki karbon iki halkaya da aittir ama **bir kez** sayılır. Halkalar bir CH₂ ile bağlıysa ortak kenar yoktur; aradaki köşe ayrı bir karbondur:

[[G-H18-17]]
`),
      dene: ["km-t25-02d", "km-t25-19b"],
    },
    {
      baslik: "Adlandırma",
      metin: md(`
**Neden önemli?** Finalde dallı bir molekül çizilip adı sorulur. Önceki bölümde adı okudun; burada çizimden ad yazacaksın. Bu kuralların ortak adı **IUPAC** adlandırmasıdır.

**Üç parça, üç soru.** Her adda en çok üç şey yazar: **dallar** (nerede, ne?), **ana zincir** (kaç karbon, hangi bağ?) ve varsa **OH** (nerede, kaç tane?).

[[G-H18-20]]

**1. En uzun zinciri bul.** Kalemini bir uca koy, kaldırmadan ve geri dönmeden en çok karbondan geçen yolu ara. Yolun düz gitmesi gerekmez: köşeden yukarı ya da aşağı dönebilir. Her dallanma noktasında bütün kolları dene.

[[G-H18-18]]

Alt satır sık düşülen bir tuzaktır. Zincirin **ucundaki** karbona takılı görünen çizgi dal değildir, zincirin devamıdır. Bu yüzden açık zincirli bir alkanın adı "1-metil…" diye başlamaz.

Bileşikte OH varsa zincir, OH'nin bağlı olduğu karbondan **geçmek zorundadır**.

**2. Hangi uçtan sayacağını seç.** Zinciri iki uçtan da numarala, sonra karşılaştır:

- OH yoksa: ilk dala **küçük** numara veren yön.
- OH varsa: OH'ye küçük numara veren yön. Dalların numarasına ancak iki yön eşitse bakılır.

[[G-H18-19]]

**3. Dalları adlandır.** **Dal**, boyadığın yolun dışında kalan karbon grubudur. Adı karbon sayısı + **-il**: 1 karbon **metil** (–CH₃), 2 karbon **etil** (–CH₂CH₃). Çizimde metil tek çizgi, etil iki çizgidir. Dalın numarası, bağlandığı zincir karbonunun numarasıdır.

- Aynı daldan birkaç tane varsa **di-** (2), **tri-** (3), **tetra-** (4) eklenir ve **her birinin** yeri yazılır: 2,3-**di**metil. İki metil aynı karbondaysa numara iki kez yazılır: 2,2-dimetil.
- Farklı dallar alfabe sırasıyla yazılır: **e**til, **m**etilden önce gelir. di- ve tri- ekleri sıralamada sayılmaz.

**4. Adı birleştir.** Dallar + zincir + OH. Numaralar arasına virgül, numara ile harf arasına tire konur.

- Bir OH: zincir adı + yer + **-ol** → pentan-2-ol
- İki OH: zincir adı + yerler + **-diol** → pentan-1,5-diol

**Şimdi birlikte yap.** Bir molekül seç, her adımı önce kendin yap, sonra aç:

[[G-H18-21]]

> **Çözümlü örnek:** Çizim yerine yazı verilirse: CH₃–CH(CH₃)–CH(OH)–CH₃ bileşiğinin adı nedir? Parantez içindeki grup, hemen solundaki karbona yandan bağlıdır.
>
> 1. Parantezleri atla, zinciri say: CH₃, CH, CH, CH₃ → 4 karbon, bütan
> 2. OH soldan 3., sağdan 2. karbonda → sağdan say: bütan-2-ol
> 3. Sağdan sayınca metil 3. karbonda → **3-metilbütan-2-ol**

**Addan karbon sayısı.** Ana zincir + dallar. 3-metilpentan-2,4-diol: 5 + 1 = **6 karbon**. OH karbon eklemez.

**Şıklarda hatalı adı hemen tanı**

| Adda gördüğün | Neden yanlış? |
|---|---|
| "1-metil…" (açık zincir) | Uçtaki metil zincirin parçasıdır, zincir kısa seçilmiştir |
| "4,6-dimetil-2,6-dimetil…" | Aynı dal iki kez ayrı yazılmaz: hepsi tek seferde sayılır |
| "…oktandiol" | OH'lerin yeri yazılmamış |
| Tersten sayınca OH'nin numarası küçülüyor | Yanlış uçtan sayılmıştır |
`),
      dene: ["km-t25-05a", "km-t25-05c"],
    },
    {
      baslik: "Fonksiyonel gruplar",
      metin: md(`
**Neden önemli?** Molekülün sınıfını, kokusunu ve C=O taşıyıp taşımayacağını bu gruplar söyler.

**Fonksiyonel grup**, karbon zincirine takılıp molekülün davranışını belirleyen atom grubudur. Tabloda **R** ve **R′** "herhangi bir karbon grubu" demektir. **C=O** grubunun adı **karbonil**dir. Önce resme bak: boyalı yer grubun kendisi, boyasız çizgiler R'dir.

[[G-H18-22]]

**Tanımak için iki soru yeter.** (1) C=O var mı? (2) C=O karbonuna başka ne bağlı?

- C=O yok: **OH** varsa alkol, iki karbonun arasında **O** varsa eter, **N** varsa amin.
- C=O var, yanında **OH** → karboksilik asit; **O–karbon** → ester; **N** → amit.
- C=O var, yanında yalnız karbon ya da H: zincirin **ucundaysa** aldehit, **arasındaysa** keton.

| Sınıf | Grup | C=O | Adın sonu | Örnek |
|---|---|---|---|---|
| Alkol | –OH | yok | -ol | Etanol |
| Eter | R–O–R′ | yok | ortada -oksi- | Metoksietan |
| Aldehit | –CO–H (–CHO) | var, zincirin ucunda | -al | Propanal |
| Keton | –CO– | var, iki karbonun arasında | -on | Propanon (aseton) |
| Karboksilik asit | –CO–OH (–COOH) | var | -oik asit | Etanoik asit |
| Ester | –CO–O–R′ (–COO–) | var | -oat | Metil propanoat |
| Amit | –CO–NH₂ ya da –CO–NH– | var | -amit | Etanamit |
| Amin | –NH₂ ya da –NH– | yok | -amin | Etilamin |

[[G-H18-11]]

**Oksijen sayısı da ipucudur.** Asit ve esterde iki O vardır (O₂); alkol, eter, aldehit ve ketonda bir. Eterde önce kısa taraf söylenir: metoksietan = CH₃–**O**–CH₂CH₃, toplam 3 karbon, C₃H₈O.

**Küçük esterler kokuludur**: meyve aromalarının çoğu esterdir.

**Esteri adlandırmak.** Molekülü C=O karbonu ile tekli bağlı O'nun arasından ikiye böl. Önce O'ya bağlı taraf söylenir (**-il**), sonra C=O'nun tarafı (**-oat**). C=O karbonunu da saymayı unutma.

[[G-H18-23]]

Yer değiştirirse ad da değişir: CH₃–CO–O–CH₂CH₃'te O'nun tarafı 2 karbon, C=O'nun tarafı 2 karbondur → **etil etanoat**. Kapalı formül aynı kalır (C₄H₈O₂).

**Formülden C=O tahmini.** C=O bir pi bağıdır, 2 H eksiltir. H sayısı 2C + 2 ise (3 karbonda 8) boş yer yoktur, C=O **olamaz**. 2 H eksikse olabilir; ama eksik H bir halkadan ya da C=C'den de gelebilir, o yüzden "olabilir" deriz.

[[G-H18-24]]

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
- **p orbitali:** bu elektronların bulunduğu, halkanın altına ve üstüne uzanan bölge. Çizimde her köşede bir halter gibi durur. Yalnız tekli bağ yapan karbonda (–CH₂–) boşta p orbitali yoktur.
- **Konjuge:** ikili ve tekli bağlar sırayla dizilmiş, yan yana p orbitalleri birbirine değiyor. π elektronları bütün halkada dolaşabilir; aradaki tek bir –CH₂– bunu keser.

[[G-H18-12]]

**Dört şart**

1. **Halkalı**
2. **Düzlemsel** (bütün halka atomları aynı düzlemde)
3. **Kesintisiz konjuge** (her halka atomunda p orbitali)
4. **Hückel kuralı:** 4n + 2 tane π elektronu (2, 6, 10, 14 …). n, 0'dan başlayan bir tam sayıdır; atom sayısı değildir.

Molekülü görünce sırayla sor: halka mı? Her köşede ikili bağ var mı, araya CH₂ girmiş mi? İkili bağ sayısının iki katı 2, 6, 10 … dizisinde mi? İlk "hayır"da dur: aromatik değildir.

[[G-H18-25]]

| Molekül | π elektronu | Sonuç |
|---|---|---|
| Benzen | 6 | Aromatik (n = 1) |
| Naftalin (kenarı ortak iki halka) | 10 | Aromatik (n = 2) |
| Toluen (metil takılmış benzen) | 6 | Aromatik (n = 1) |
| Piridin (benzenin bir CH'si yerine N) | 6 | Aromatik (n = 1) |
| Siklooktatetraen | 8 | Aromatik değil: 4n + 2'ye uymaz, düzlemsel değil |
| Siklohekzan | 0 | Aromatik değil: konjugasyon yok |
| 1,3,5-hekzatrien | 6 | Aromatik değil: halka yok |

**Piridin neden 8 değil 6?** Azotun ortaklanmamış çifti halka düzleminde, dışarıya bakar; p orbitallerinin bulutuna katılmaz. Yalnız üç ikili bağın 6 elektronu sayılır.

**Hesap:** benzende 3 ikili bağ · 2 = 6 π elektronu. 4n + 2 = 6 olunca n = 1; n tam sayı çıktığı için kurala uyar. Siklooktatetraende 4n + 2 = 8 olunca n = 1,5: uymaz. (Okta 8 karbon, tetraen dört ikili bağ.)

> **Sık hata:** "Aromatik" sözcüğünü kokuyla açıklamak. Ad tarihseldir; esterler kokulu olduğu hâlde aromatik değildir.
`),
      dene: ["km-t25-13a", "km-t25-13d"],
    },
  ],
  test: ["km-f25-01", "km-f25-02", "km-f25-05", "km-f25-07", "km-f25-13", "km-f25-14", "km-f25-19", "km-t25-14a", "km-t25-19c", "km-t25-07a"],
};
