import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  baslik: "Anahtar Bağlantıları",
  ozet: "Açık ve kapalı şema okuma; basit, komütatör, vaviyen ve deviyatör (ara vaviyen) anahtar bağlantıları.",
  bolumler: [
    {
      baslik: "Açık ve kapalı şema okuma",
      metin: md(`
**Neden önemli?** 2025 finalinde dört anahtar bağlantısının hem açık hem kapalı şeması soruldu; önce iki şemanın dilini okumayı bilmelisin.

**İki şema türü:**

- **Açık şema:** Devredeki her iletken (faz, nötr, dönüş, ara iletken) ayrı ayrı çizilir. Bağlantının **nasıl yapılacağını** gösterir.
- **Kapalı şema (tek hat şeması):** Aynı boru içinden geçen iletkenler tek bir çizgiyle gösterilir. Tesisatın **plandaki yerleşimini** anlatır.

**Kapalı şemadaki işaretler:**

- Hat çizgisinin üstündeki **çentikler**, o borunun içindeki **iletken sayısını** gösterir (2 çentik = 2 iletken, 3 çentik = 3 iletken).
- **PØ18** yazısı **18 mm çaplı plastik (PVC) boru** demektir.
- Aydınlatma hattında yanında genellikle **1,5 mm²** iletken kesiti ve **6 A** sigorta değerleri yazar.

**Değişmeyen güvenlik kuralı.** Bütün aydınlatma devrelerinde sigorta ve anahtar her zaman **faz** iletkenine konur; **nötr** iletkeni anahtara girmeden doğrudan lambaya gider.

> **Çözümlü örnek:** Bir kapalı şemada anahtara inen dikey çizginin üstünde 3 çentik ve yanında "PØ18" yazıyor. Bu ne demektir?
>
> - O inişte 18 mm çaplı plastik boru kullanılmıştır ve borunun içinden **3 iletken** geçmektedir.

> **Sık hata:** Çentik sayısını kesit ya da sigorta akımıyla karıştırmak. Çentikler her zaman yalnızca borudaki **iletken sayısını** verir; kesit ve boru çapı yazıyla belirtilir.
`),
      dene: ["at-t2-centik", "at-t2-etiket"],
    },
    {
      baslik: "Basit (tek kutuplu) anahtar",
      metin: md(`
**Neden önemli?** En temel aydınlatma devresidir; diğer tüm anahtar bağlantıları bunun üzerine kurulur.

**Ne işe yarar?** Bir lambayı ya da bir lamba grubunu **tek bir yerden** yakıp söndürmeye yarar.

[[G-S2-1]]

**Bağlantı kuralı ve nedeni.** Nötr iletkeni doğrudan lambaya gider. Faz iletkeni sigortadan çıktıktan sonra buattan geçerek anahtara iner; anahtardan çıkan dönüş iletkeni lambaya bağlanır. Anahtar **mutlaka faz iletkenine** konur: eğer nötre konursa anahtar açıldığında lamba söner ama duyda hâlâ faz gerilimi kalır ve lambayı değiştiren kişi çarpılabilir.

**Kapalı şemada iletken sayıları.** Sigortadan buata 2 (faz + nötr), buattan anahtara 2 (faz + dönüş), buattan lambaya 2 (nötr + dönüş) iletken vardır; yani her parçada **2 çentik** bulunur.

> **Çözümlü örnek:** Tek lambalı bir odada lamba sönükken duya kontrol kalemi değdirildiğinde ışık yanıyor. Bağlantıda ne hata yapılmıştır?
>
> - Anahtar faz yerine **nötr** iletkenine bağlanmıştır; faz doğrudan lambaya ulaştığı için duy gerilim altında kalmıştır.

> **Sık hata:** Nötr iletkenini de anahtara indirmek. Basit anahtar yalnızca fazı keser; nötr hiçbir zaman anahtara inmez.
`),
      dene: ["at-t2-faz-anahtar"],
    },
    {
      baslik: "Komütatör anahtar",
      metin: md(`
**Neden önemli?** Çok lambalı avizelerde tüm lambaları aynı anda yakmak yerine iki grubu ayrı ayrı kontrol etmek gerekir; bunu tek bir komütatör çözer.

**Ne işe yarar?** İki ayrı lamba grubunu **tek bir yerden**, ayrı ayrı ya da birlikte yakıp söndürür (ör. 1 + 2 lambalı avize). Tek bir kutu içinde iki bağımsız anahtar kontağı barındırır.

[[G-S2-2]]

**Bağlantı ve iletken sayıları.** Faz iletkeni sigortadan sonra komütatörün ortak giriş ucuna iner. Anahtardan **iki ayrı dönüş iletkeni** çıkar: biri birinci lamba grubuna, diğeri ikinci lamba grubuna gider. Nötr iletkeni anahtara inmeden bütün lambalara doğrudan bağlanır.

Kapalı şemada çentik sayıları:

- Sigorta → buat: **2 iletken** (faz + nötr)
- Buat → komütatör inişi: **3 iletken** (1 faz girişi + 2 lamba dönüşü)
- Buat → avize (lamba hattı): **3 iletken** (1 nötr + 2 dönüş)

> **Çözümlü örnek:** Salondaki 3 lambalı avizenin 1 lambasını ve diğer 2 lambasını aynı noktadan ayrı ayrı yakmak için hangi anahtar kullanılır, inişte kaç iletken bulunur?
>
> - **Komütatör anahtar** kullanılır; inişte 1 faz ve 2 dönüş olmak üzere **3 iletken** bulunur.

> **Sık hata:** Komütatör anahtarı iki ayrı yerden kumanda (vaviyen) ile karıştırmak. Komütatör **tek yerden iki grubu** yakar; iki ayrı yerden tek lambayı yakmak vaviyenin işidir.
`),
      dene: ["at-t2-avize", "at-t2-komutator-iletken"],
    },
    {
      baslik: "Vaviyen anahtar",
      metin: md(`
**Neden önemli?** Uzun koridorlarda, merdivenlerde ya da iki kapılı odalarda lambayı girişten yakıp çıkıştan söndürebilmek gerekir.

**Neden iki basit anahtar yetmez?** İki basit anahtar seri bağlansa lamba ancak ikisi de kapalıyken yanar; paralel bağlansa biri kapalı kaldıkça öbürü lambayı söndüremez. Bu yüzden 3 uçlu (1 ortak uç + 2 ara uç) **iki vaviyen anahtar** kullanılır.

[[G-S2-3]]

**Bağlantı ve çalışma ilkesi.** Faz, birinci vaviyenin **ortak ucuna** girer. İki vaviyenin diğer ikişer ucu, **iki ara iletkenle** birbirine bağlanır. İkinci vaviyenin ortak ucu lambaya, nötr ise doğrudan lambaya gider.

- İki anahtar **aynı ara iletkene** basıyorsa devre tamamlanır ve lamba yanar.
- Herhangi bir anahtarın konumu değiştirilince yol kesilir ve lamba söner.
- Lamba yanıyorken **her iki anahtarın da** konumu değiştirilirse iki anahtar yine aynı (öbür) ara iletkene basacağından lamba **yanmaya devam eder**.

**Kapalı şemada iletken sayıları.** Beslemede 2, iki vaviyen inişinde **3'er** (1 ortak + 2 ara), iki buat arasında **3** (nötr + 2 ara iletken), lambaya giden parçada **2** (nötr + dönüş) iletken vardır.

> **Çözümlü örnek:** Merdivenin altındaki ve üstündeki vaviyen anahtarlar sayesinde lamba şu an yanıyor. Önce alttaki, ardından üstteki anahtarın konumu değiştirilirse lamba ne olur?
>
> - İlk değişiklik lambayı söndürür; ikinci değişiklik tekrar yakar. Sonuçta lamba **yanmaya devam eder**.

> **Sık hata:** İki buat arasında 2 iletken çizmek. İki buat arasında hem iki ara iletken hem de lambaya giden nötr bulunduğu için **3 iletken** vardır.
`),
      dene: ["at-t2-koridor", "at-t2-vaviyen-durum"],
    },
    {
      baslik: "Deviyatör (ara vaviyen) bağlantısı",
      metin: md(`
**Neden önemli?** Çok katlı merdivenlerde ya da üç kapılı uzun koridorlarda iki kumanda noktası yetmez; üç ya da daha fazla yerden aynı lambayı yönetmek gerekir.

**Yapısı ve anahtar sayısı.** Bir lambayı $n$ ayrı yerden kumanda etmek için uçlarda her zaman **2 vaviyen**, aralarında ise **$n - 2$ tane ara vaviyen (deviyatör)** kullanılır.

[[G-S2-4]]

**Ara vaviyen nasıl çalışır?** Ara vaviyen anahtarın **4 bağlantı ucu** vardır (2 giriş, 2 çıkış). İki vaviyen arasındaki iki ara iletken ara vaviyenden geçer:

- Bir konumda iki ara iletkeni **düz** geçirir.
- Diğer konumda iki ara iletkeni **çapraz** bağlar.

Her çaprazlama devrenin açık/kapalı durumunu tersine çevirir; böylece hangi kattaki anahtara basılırsa basılsın lamba yanıyorsa söner, sönükse yanar. Kumanda yeri arttıkça araya bir ara vaviyen daha eklenir.

**Kapalı şemada iletken sayıları.** Uçlardaki vaviyen inişlerinde **3'er**, ortadaki ara vaviyen inişinde **4** (2 giriş + 2 çıkış), buatlar arasında **3** (nötr + 2 ara iletken), lamba hattında **2** iletken vardır.

> **Çözümlü örnek:** Bir koridorun 4 farklı noktasından aynı lambayı yakıp söndürmek için kaç vaviyen ve kaç ara vaviyen gerekir?
>
> - Uçlarda her zaman **2 vaviyen**, ortada $4 - 2 = 2$ tane **ara vaviyen** gerekir.

> **Sık hata:** 3 yerden kumanda için "3 ara vaviyen" demek. Uçlardaki iki nokta her zaman normal vaviyendir; ara vaviyen yalnızca ortadaki noktalara konur ($n - 2$ adet).
`),
      dene: ["at-t2-ara-uc"],
    },
  ],
  test: ["at-t2-acik-kapali", "at-c-basit", "at-c-komutator", "at-c-vaviyen", "at-c-deviyator", "at-t2-bes-yer"],
};
