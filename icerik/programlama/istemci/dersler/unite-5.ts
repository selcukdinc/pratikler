import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_5: Ders = {
  hafta: 5,
  donem: "vize",
  baslik: "Döngüler",
  ozet: "for, while ve do-while; break, continue ve sonsuz döngü; döngü izleme; döngüyle program yazma.",
  bolumler: [
    {
      baslik: "for, while ve do-while",
      metin: md(`
**Neden önemli?** Tekrarlı işlemleri (toplam, sayaç, basamak ayırma) tek tek yazmak yerine döngüyle kurarsın; üç döngü arasındaki tek fark koşulun ne zaman denetlendiğidir.

**Döngü**, belirli bir koşul doğru olduğu sürece aynı kod bloğunu tekrar çalıştıran yapıdır. C'de üç döngü vardır:

| Döngü | Ne zaman seçilir? | Koşul ne zaman denetlenir? |
|---|---|---|
| ~for (baslangic; kosul; adim)~ | Tekrar sayısı belli ise | **Başta** (0 kez çalışabilir) |
| ~while (kosul)~ | Kaç tur süreceği başta belli değilse | **Başta** (0 kez çalışabilir) |
| ~do { ... } while (kosul);~ | Gövde **en az bir kez** çalışmalıysa | **Sonda** (en az 1 kez çalışır) |

**Neden ~do-while~ farklıdır?** ~while~ ve ~for~ koşulu gövdeden önce sınar; koşul baştan yanlışsa gövde hiç çalışmaz. ~do-while~ ise önce gövdeyi bir kez çalıştırır, koşula sonda bakar (sondaki ~;~ zorunludur).

> **Çözümlü örnek:** Koşul baştan yanlış olsa bile ~do-while~ gövdesinin bir kez çalışmasını gör:
>
> ~~~c
> int x = 20;
> do {
>     x -= 7;           // koşula bakılmadan 1 kez çalışır: x = 13
> } while (x > 100);    // 13 > 100 yanlış, döngü biter
> printf("%d\\\\n", x);   // Çıktı: 13
> ~~~

> **Sık hata:** ~do { ... } while (kosul);~ yapısının sonundaki noktalı virgülü unutmak ya da ~for (i = 0; i < 5; i++);~ yazıp gövdeyi boş bırakmak.
`),
      dene: ["pr-t5-do-while"],
    },
    {
      baslik: "break, continue ve sonsuz döngü",
      metin: md(`
**Neden önemli?** Döngüyü erken durdurmak veya tek bir adımı atlamak sınavdaki çıktı sorularında sıkça kullanılır.

İki kontrol deyimi döngünün normal akışını değiştirir:

- **~break~:** İçinde bulunduğu döngüyü **tamamen bitirir**, kontrol döngüden sonraki ilk satıra geçer.
- **~continue~:** Yalnızca **o turu yarıda keser**, döngüyü bitirmez; doğrudan bir sonraki tura geçer (~for~'da artırma adımı yine çalışır!).

**Sonsuz döngü**, koşulu hiç yanlış olmadığı için kendiliğinden bitmeyen döngüdür:

- ~for (;;) { ... }~ — ~for~'da koşul kısmı boş bırakılırsa her zaman doğru sayılır.
- ~while (1) { ... }~ — 1 sıfır olmadığı için hep doğrudur.

Sonsuz döngüler genellikle içeride bir ~if (...) break;~ koşuluyla kontrollü olarak bitirilir. (Buna karşılık ~while (0)~ ve ~do { } while (0);~ sonsuz döngü değildir.)

> **Çözümlü örnek:**
>
> ~~~c
> int i;
> for (i = 1; i <= 8; i++) {
>     if (i % 2 == 0) continue; // çiftleri atla
>     if (i == 7) break;        // 7'de döngüyü bitir
>     printf("%d ", i);         // Çıktı: 1 3 5
> }
> ~~~

> **Sık hata:** ~continue~ deyiminin döngüyü tamamen sonlandırdığını sanmak ya da ~while~ içinde ~continue~ kullanırken sayaç artırma satırını atlayıp sonsuz döngüye düşmek.
`),
      dene: ["pr-t5-sonsuz"],
    },
    {
      baslik: "Döngüyü elle izleme",
      metin: md(`
**Neden önemli?** Vize sınavlarının en yüksek puanlı soruları, verilen bir ~while~ veya ~for~ döngüsünün her turda ne yazdırdığını adım adım bulmanı ister.

Döngüyü kafadan izleme; her değişken için bir sütun açıp **tur tablosu** kur. Üç detaya özellikle dikkat et:

1. **Döngü bittikten sonra sayaç:** ~for (i = 0; i < 3; i++);~ döngüsü ~i = 0, 1, 2~ için çalışır; ~i++~ ile ~i = 3~ olunca ~3 < 3~ yanlış olur ve döngü biter. Yani döngüden çıkıldığında **~i = 3~**'tür (2 değil!).
2. **İç içe döngüler:** Dıştaki her 1 tur için içteki döngü baştan sona tamamlanır. ~i = 1..4~ iken ~j = 1..i~ toplam ~1 + 2 + 3 + 4 = 10~ kez çalışır.
3. **Virgüllü ~for~ ve ~a--~:** ~for (a = 3, b = 2; a * b > 0;)~ gibi bir döngüde ~a--~ eski değeri ifadeye verip ardından ~a~'yı azaltır; ~a~ veya ~b~ sıfır olunca ~a * b > 0~ bozulur.

> **Çözümlü örnek:** ~n = 4725~ sayısının basamaklarını toplayan döngüyü izleyelim:
>
> ~~~c
> int n = 4725, t = 0;
> while (n > 0) {
>     t += n % 10;   // son basamağı ekle
>     n /= 10;       // son basamağı at
> }
> printf("%d\\\\n", t);
> ~~~
>
> | Tur | ~n~ (başta) | ~n % 10~ | ~t~ (yeni) | ~n~ (yeni) |
> |---|---|---|---|---|
> | 1 | 4725 | 5 | 5 | 472 |
> | 2 | 472 | 2 | 7 | 47 |
> | 3 | 47 | 7 | 14 | 4 |
> | 4 | 4 | 4 | 18 | 0 |
>
> ~n = 0~ olunca koşul bozulur, ekrana **18** yazılır.

> **Sık hata:** Döngü içindeki ~if / else if~ zincirinde bir değişkenin **aynı turda** değiştiğini unutmak ya da döngü bittiğinde sayacın son değerini 1 eksik söylemek.
`),
      dene: ["pr-t5-toplam", "pr-t5-son-deger"],
    },
    {
      baslik: "Döngüyle program yazma",
      metin: md(`
**Neden önemli?** Vizede bölen toplamı (zengin sayı), basamak sayısı veya faktöriyel gibi tam bir C programı yazman istenir.

Döngülü kod yazma soruları neredeyse her zaman şu **dört temel kalıptan** birine oturur:

- **Toplam biriktirme:** Başlangıç **~toplam = 0~** (etkisiz eleman 0); her turda ~toplam += ...~.
- **Çarpım / faktöriyel:** Başlangıç **~f = 1~** (0 olursa sonuç hep 0 çıkar!); büyük sonuçlar için ~long long~ kullan (~%lld~).
- **Bölen bulma:** Bir ~n~ sayısının kendisi hariç en büyük böleni ~n / 2~ olabilir. ~for (i = 1; i <= n / 2; i++)~ içinde ~if (n % i == 0)~ ile kalansız bölenleri yakalarsın.
- **Basamak sayma:** Negatif sayıyı önce ~pozitif = sayi < 0 ? -sayi : sayi;~ ile pozitife çevir. ~long long sinir = 10;~ ile ~while (pozitif >= sinir) { sinir *= 10; basamak++; }~ yazarak 10, 100, 1000... katlarıyla karşılaştırırsın (veya ~n /= 10~ ile sayarsın).

> **Çözümlü örnek:** Bir sayının kendisi hariç pozitif bölenlerinin toplamını bulalım:
>
> ~~~c
> #include <stdio.h>
> int main() {
>     int n, i, toplam = 0;
>     scanf("%d", &n);
>     for (i = 1; i <= n / 2; i++)
>         if (n % i == 0)
>             toplam += i;
>     printf("Bolen toplami: %d\\\\n", toplam);
>     return 0;
> }
> ~~~

> **Sık hata:** Toplam veya çarpım değişkenine ilk değer vermemek (~int toplam;~ bellekteki çöp değeri taşır) ya da çarpımı 0'dan başlatmak.
`),
      dene: ["pr-t5-faktoriyel"],
    },
  ],
  test: [
    "pr-t5-do-izle",
    "pr-t5-continue",
    "pr-t5-ic-ice",
    "pr-t5-basamak-toplam",
    "pr-c-adim-2",
    "pr-c-islem-sonucu",
    "pr-c-zengin",
    "pr-c-basamak",
  ],
};
