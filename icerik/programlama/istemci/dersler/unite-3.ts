import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  donem: "vize",
  baslik: "Operatörler ve İfadeler",
  ozet: "Aritmetik işlem önceliği ve tip dönüşümü; tam sayı bölmesi ve mod; artırma ve bileşik atama; karşılaştırma ve mantıksal operatörler.",
  bolumler: [
    {
      baslik: "Aritmetik ve işlem önceliği",
      metin: md(`
**Neden önemli?** Sınavlarda hem karmaşık bir ifadenin değerini hesaplama hem de parantez ekleyerek sonucu değiştirme sorusu çıkar.

**Operatör**, bir veya iki değer üzerinde işlem yapan simgedir (~+~, ~-~, ~*~, ~/~, ~%~). Bir satırda birden çok operatör varsa C bunları rastgele değil, **işlem önceliğine** göre yapar:

1. **Parantez** ~(...)~ — en içteki parantezden dışa doğru
2. **Çarpma, bölme, mod** (~*~, ~/~, ~%~) — eşit öncelikli, **soldan sağa**
3. **Toplama, çıkarma** (~+~, ~-~) — eşit öncelikli, **soldan sağa**

**Tip dönüşümü (type casting):** İki ~int~ değişkeni bölüp ondalıklı sonuç almak istediğinde, bölmeden önce en az birini ~float~'a çevirirsin: ~(float) a / b~. Parantezi tüm bölmenin dışına koyarsan ~(float) (a / b)~ önce tam sayı bölmesi yapılır, kesirli kısım kaybolur.

> **Çözümlü örnek:** ~2 + 3 * 4 - 6 / 2~ ifadesini hesapla; ardından ~10.0 + 2.0 / 1.0 - 2.0 * 2.0~ ifadesinin parantezsiz ve parantezli sonucunu gör:
>
> ~~~c
> int x = 2 + 3 * 4 - 6 / 2;   // 3*4 = 12, 6/2 = 3 -> 2 + 12 - 3 = 11
>
> float s1 = 10.0 + 2.0 / 1.0 - 2.0 * 2.0;      // 10 + 2 - 4 = 8.0
> float s2 = 10.0 + 2.0 / ((1.0 - 2.0) * 2.0);  // 10 + 2/(-2) = 9.0
>
> int a = 7, b = 2;
> float f1 = (float) a / b;    // 7.0 / 2 = 3.5
> float f2 = (float) (a / b);  // (float) 3 = 3.0
> ~~~

> **Sık hata:** ~(float) (a / b)~ yazarak ondalıklı bölme yaptığını sanmak. Tip dönüşümü bölme işleminden **önce** uygulanmalıdır.
`),
      dene: ["pr-t3-oncelik", "pr-t3-donusum"],
    },
    {
      baslik: "Tam sayı bölmesi ve mod (%)",
      metin: md(`
**Neden önemli?** Küre hacminde ~4/3~ tuzağından basamak ayırmaya kadar neredeyse her C sorusu tam sayı bölmesi ve mod operatörüne dayanır.

**Tam sayı bölmesi:** C'de iki ~int~ birbirine bölünürse sonuç yine ~int~ olur; **kesirli kısım yuvarlanmaz, doğrudan atılır**:

- ~17 / 5~ → **3** (3.4 değil)
- ~4 / 3~ → **1** (bu yüzden ~4 / 3 * 3.0~ ifadesi ~1 * 3.0 = 3.0~ verir; ondalıklı sonuç için ~4.0 / 3.0~ yazılır)

**Mod operatörü (~%~)**, tam sayı bölmesinden **kalanı** verir (yalnızca tam sayılarla kullanılır):

- ~17 % 5~ → **2** (çünkü 17 = 3·5 + 2)
- ~n % 2 == 0~ → ~n~ çift mi?
- ~n % i == 0~ → ~i~, ~n~'yi kalansız bölüyor mu?

**Basamak ayırma kalıbı:** Pozitif bir tam sayıda **~n % 10~ son basamağı verir**, **~n / 10~ son basamağı atar**.

> **Çözümlü örnek:** ~n = 472~ sayısının son basamağını al ve sayıdan çıkar:
>
> ~~~c
> int n = 472;
> int son = n % 10;   // 2
> int kalan = n / 10; // 47
> printf("Son: %d, Kalan: %d\\\\n", son, kalan);
> ~~~

> **Sık hata:** ~float h = 4 / 3 * 3.0;~ satırında ~h~'nin ~float~ olmasının ~4 / 3~ işlemini ondalıklı yapacağını sanmak. C önce sağdaki ~4 / 3~ işlemini ~int~ olarak yapar (1), sonra ~3.0~ ile çarpar.
`),
      dene: ["pr-t3-bolme-mod", "pr-t3-son-basamak"],
    },
    {
      baslik: "Artırma (++ / --) ve bileşik atama",
      metin: md(`
**Neden önemli?** Döngü ve işaretçi izleme sorularında ~a++~ ile ~++a~ arasındaki 1'lik fark bütün çıktıyı değiştirir.

**Bileşik atama operatörleri**, bir değişkeni kendi değeri üzerinden güncellemenin kısa yoludur:

| Kısa yazım | Açılımı |
|---|---|
| ~x += 3~ | ~x = x + 3~ |
| ~x -= 3~ | ~x = x - 3~ |
| ~x *= 2~ | ~x = x * 2~ |
| ~x /= 10~ | ~x = x / 10~ |

**Artırma (~++~) ve azaltma (~--~)** değişkeni 1 değiştirir; operatörün **önde** ya da **sonda** olması ifadeye verilen değeri belirler:

- **Ön artırma (~++a~):** **Önce** ~a~'yı 1 artırır, **sonra** yeni değeri ifadeye verir.
- **Son artırma (~a++~):** **Önce** eski değeri ifadeye verir, **sonra** ~a~'yı 1 artırır.

Aynı kural ~--a~ ve ~a--~ için de geçerlidir.

> **Çözümlü örnek:**
>
> ~~~c
> int a = 5, b, c;
> b = a++;   // önce b = 5 olur, sonra a = 6
> c = ++a;   // önce a = 7 olur, sonra c = 7
> printf("a=%d b=%d c=%d\\\\n", a, b, c); // Çıktı: a=7 b=5 c=7
> ~~~

> **Sık hata:** ~b = a++;~ satırında ~b~'nin de 6 olduğunu düşünmek. Artırma değişkenin **sağındaysa** eski değer kullanılır, artış hemen ardından gerçekleşir.
`),
      dene: ["pr-t3-bilesik"],
    },
    {
      baslik: "Karşılaştırma ve mantıksal operatörler",
      metin: md(`
**Neden önemli?** Koşul ve döngü sorularında ~a > b > c~ gibi tuzaklar ve kısa devre değerlendirme doğrudan çıktı belirler.

C'de mantıksal doğru-yanlış tam sayılarla temsil edilir: **0 yanlış**, **0 dışındaki her sayı doğru** kabul edilir. Karşılaştırma operatörleri (~==~, ~!=~, ~<~, ~>~, ~<=~, ~>=~) doğruysa **1**, yanlışsa **0** üretir.

**Mantıksal operatörler** (öncelik sırasıyla):

1. **~!~ (DEĞİL):** Doğruyu 0, yanlışı 1 yapar (~!3~ → ~0~, ~!0~ → ~1~).
2. **~&&~ (VE):** İki taraf da doğruysa 1, aksi hâlde 0.
3. **~||~ (VEYA):** En az bir taraf doğruysa 1, ikisi de yanlışsa 0.

**İki kritik C kuralı:**

- **Zincirleme karşılaştırma tuzağı:** Matematikteki ~a > b > c~ ifadesi C'de soldan sağa ~(a > b) > c~ diye çalışır. ~a = 4, b = 2, c = 1~ için ~4 > 2~ sonucu **1** verir; ardından ~1 > 1~ yanlış (**0**) olur! Doğrusu ~a > b && b > c~ yazmaktır.
- **Kısa devre değerlendirme (short-circuit):** ~&&~ işleminde sol taraf 0 (yanlış) ise sonuç zaten 0'dır; sağ taraf **hiç çalıştırılmaz**. Benzer biçimde ~||~ işleminde sol taraf doğruysa sağ taraf çalıştırılmaz.

> **Çözümlü örnek:**
>
> ~~~c
> int a = 0, b = 5;
> if (a && b++)   // a = 0 (yanlış), sağ taraf (b++) hiç çalışmaz!
>     b = 100;
> printf("%d\\\\n", b); // Çıktı: 5
> ~~~

> **Sık hata:** Eşitlik sınarken ~==~ yerine tek ~=~ yazmak. ~if (x = 5)~ ifadesi karşılaştırma yapmaz, ~x~'e 5 atar ve 5 sıfır olmadığı için koşul her zaman doğru çıkar.
`),
      dene: ["pr-t3-esittir", "pr-t3-ve-veya"],
    },
  ],
  test: [
    "pr-c-sonuc-a",
    "pr-c-sonuc-b",
    "pr-t3-uc-uzeri",
    "pr-t3-on-son",
    "pr-c-zincir",
    "pr-t3-kisa-devre",
  ],
};
