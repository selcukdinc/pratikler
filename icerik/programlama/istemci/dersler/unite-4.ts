import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_4: Ders = {
  hafta: 4,
  donem: "vize",
  baslik: "Karar Yapıları",
  ozet: "if, else if ve else; üçlü koşul operatörü; switch ve break.",
  bolumler: [
    {
      baslik: "if, else if ve else",
      metin: md(`
**Neden önemli?** Programın farklı girdilere farklı tepki vermesi karar yapılarıyla kurulur; sınavdaki çıktı sorularının çoğu ~if~ / ~else if~ tuzaklarına dayanır.

**~if~**, parantez içindeki koşul doğruysa (0 değilse) bağlı bloğu çalıştırır. Tek satırlık blokta süslü parantez ~{ }~ isteğe bağlıdır; birden fazla satırda **zorunludur**.

**Bağımsız ~if~'ler ile ~else if~ zincirinin farkı:**

- Peş peşe yazılan bağımsız ~if~'lerin **her biri ayrı ayrı** sınanır; birden fazlası çalışabilir.
- ~if - else if - else~ zincirinde **doğru çıkan ilk dal** çalışır, geri kalan dallar atlanır.

**Üç sınav tuzağı:**

1. **Öncelik:** ~&&~ operatörü ~||~ operatöründen önce yapılır. ~a > 2 && b < 5 || !c~ ifadesi ~(a > 2 && b < 5) || !c~ olarak değerlendirilir.
2. **Asılı ~else~ (dangling else):** Girinti C derleyicisi için önemsizdir; ~else~ her zaman **kendine en yakın, eşleşmemiş ~if~'e** aittir.
3. **Erişilmez dal:** İlk iki koşul tüm sayıları kapsıyorsa (ör. ~x <= 5~ ve ~else if (x > 5)~), alttaki ~else if (x > 11)~ dalı **hiçbir zaman** çalışmaz.

> **Çözümlü örnek:**
>
> ~~~c
> int x = 3, y = 8;
> if (x > 5)
>     if (y > 5)
>         printf("A");
>     else               // içteki if (y > 5)'e aittir!
>         printf("B");
> printf("C");           // Çıktı: C
> ~~~
>
> Dıştaki ~x > 5~ yanlış olduğu için içteki ~if-else~ bloğuna hiç girilmez; yalnızca ~C~ yazılır.

> **Sık hata:** Girintiye aldanıp ~else~'in dıştaki ~if~'e bağlı olduğunu sanmak. Şüphe duyduğun her yerde ~{ }~ kullan.
`),
      dene: ["pr-t4-not"],
    },
    {
      baslik: "Üçlü (koşul) operatörü (? :)",
      metin: md(`
**Neden önemli?** Kısa bir ~if-else~ atamasını tek satırda yazmak için kullanılır ve vizede doğrudan çıktı sorusu olarak gelir.

**Üçlü operatör**, C'de üç terim alan tek operatördür:

~~~c
kosul ? dogruDeger : yanlisDeger
~~~

Önce ~kosul~ hesaplanır. Sonuç **doğru** (0 dışı) ise soru işaretinden sonraki ~dogruDeger~, **yanlış** (0) ise iki noktadan sonraki ~yanlisDeger~ üretilir.

**Öncelik kuralı:** Aritmetik (~+~, ~-~, ~*~, ~/~, ~%~) ve karşılaştırma (~<~, ~>~, ~==~) operatörleri ~? :~ operatöründen **önce** çalışır. Yani ~a > b + 2 ? a - b : b - a~ ifadesinde önce ~b + 2~, sonra ~a > (b + 2)~ hesaplanır.

> **Çözümlü örnek:** Bir sayının mutlak değerini ve tek/çift durumuna göre yeni değerini tek satırda hesaplayalım:
>
> ~~~c
> int x = -6;
> int mutlak = x < 0 ? -x : x;             // mutlak = 6
>
> int a = 5, b = 3;
> int s = a > b + 2 ? a - b : b - a;       // 5 > 5 yanlış -> 3 - 5 = -2
> printf("%d %d\\\\n", mutlak, s);           // Çıktı: 6 -2
> ~~~

> **Sık hata:** ~?~ ile ~:~ arasındaki iki dalı ters yazmak (örneğin mutlak değer için ~x < 0 ? x : -x~ yazmak). Her zaman "~koşul doğruysa sol, yanlışsa sağ~" sırasını kontrol et.
`),
      dene: ["pr-t4-mutlak"],
    },
    {
      baslik: "switch ve break",
      metin: md(`
**Neden önemli?** Bir değişkenin belirli sabit değerlerine göre dallanırken ~switch~ kullanılır; ~break~ unutulduğunda ne olacağı klasik sınav sorusudur.

**~switch~**, parantez içindeki ifadenin değerini ~case~ etiketleriyle karşılaştırır ve eşleşen etiketten itibaren kodu çalıştırır. Hiçbir ~case~ tutmazsa ~default~ çalışır.

**İki temel kural:**

1. **Yalnızca tam sayı türleri:** ~switch~ ifadesi **~int~**, **~char~** veya **~enum~** olmalıdır; **~float~ ve ~double~ kullanılamaz** (ondalıklı sayılarda tam eşitlik güvenilir değildir).
2. **~break~ ve aşağı düşme (fall-through):** Eşleşen ~case~ bulunduktan sonra ~break~ görülmezse program durmaz, **alttaki ~case~'lerin içine de girerek** çalışmaya devam eder.

> **Çözümlü örnek:** ~x = 2~ iken ~break~ olmamasının etkisini izle:
>
> ~~~c
> int x = 2;
> switch (x) {
>     case 1: printf("A");
>     case 2: printf("B");       // x = 2 buradan girer, break yok!
>     case 3: printf("C"); break; // buraya da düşer, C yazar ve çıkar
>     default: printf("D");
> }
> // Çıktı: BC
> ~~~

> **Sık hata:** ~case 2:~ bittikten sonra ~switch~'in kendiliğinden çıkacağını sanmak. Her ~case~'in sonunda (bilerek aşağı düşürmüyorsan) ~break;~ olmalıdır.
`),
      dene: ["pr-t4-switch-tip"],
    },
  ],
  test: [
    "pr-c-dogru-yanlis",
    "pr-t4-asil-else",
    "pr-t4-erisilmez",
    "pr-c-uclu",
    "pr-t4-cift-tek",
    "pr-t4-switch-dusme",
    "pr-t4-buyuk",
  ],
};
