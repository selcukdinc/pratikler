import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_7: Ders = {
  hafta: 7,
  donem: "final",
  baslik: "Fonksiyonlar",
  ozet: "Prototip, tanım ve çağrı; değerle çağrı, return ve özyineleme; programı fonksiyonlara bölme; rastgele sayılar ve math.h.",
  bolumler: [
    {
      baslik: "Prototip, tanım ve çağrı",
      metin: md(`
**Neden önemli?** Final ve bütünlemede bir fonksiyonun üç temel parçasını yazman ve standart kütüphanelerin sınırlarını bilmen istenir.

**Fonksiyon**, belirli bir işi yapan, adlandırılmış ve tekrar çağrılabilen kod bloğudur. Standart kütüphaneler (~stdio.h~, ~math.h~, ~string.h~) temel işleri sağlar ama **her türlü işlem için yeterli değildir**; özel işler için kendi fonksiyonlarımızı yazarız.

Bir fonksiyon **üç temel parçadan** oluşur:

1. **Prototip (bildirim):** ~main~'den önce derleyiciye fonksiyonun dönüş tipini, adını ve parametrelerini bildirir; sonunda **~;~** vardır.
2. **Çağrı:** ~main~ (veya başka bir fonksiyon) içinde fonksiyonu adıyla çalıştırma.
3. **Tanım (gövde):** Fonksiyonun gerçek kodunun yazıldığı blok (genellikle ~main~'den sonra).

Dönüş tipi **~void~** olan fonksiyon çağırana değer döndürmez (yalnızca ekrana yazma gibi bir iş yapar); bu yüzden ~x = f();~ şeklinde atanamaz.

> **Çözümlü örnek:** İki ~float~ sayının ortalamasını döndüren fonksiyonun 3 parçası:
>
> ~~~c
> #include <stdio.h>
>
> float ortalama(float a, float b);          // 1. Prototip
>
> int main() {
>     printf("%.2f\\n", ortalama(6.0, 9.0)); // 2. Çağrı -> 7.50
>     return 0;
> }
>
> float ortalama(float a, float b) {         // 3. Tanım
>     return (a + b) / 2.0;
> }
> ~~~

> **Sık hata:** Prototipin sonunda noktalı virgülü unutmak ya da ~void~ fonksiyonu bir değişkene atamaya çalışmak.
`),
      dene: ["pr-t7-prototip", "pr-t7-void"],
    },
    {
      baslik: "Parametre, return ve özyineleme",
      metin: md(`
**Neden önemli?** Fonksiyon içinde değişen bir parametrenin ~main~'deki değişkeni neden değiştirmediğini ve birden fazla ~return~'ün nasıl çalıştığını bilmek çıktı sorularını çözdürür.

**Değerle çağrı (pass by value):** C'de bir değişkeni fonksiyona gönderdiğinde değişkenin kendisi değil **kopyası** gider. Fonksiyon kendi yerel kopyasını değiştirir; ~main~'deki özgün değişken **değişmez**. (Değiştirmek için 8. ünitedeki gibi adres ~&x~ gönderilir.)

**~return~ kuralı:** Bir fonksiyon bloğunda **birden fazla ~return~** bulunabilir (örneğin ~if~ dallarında). Çalışan **ilk ~return~** değeri çağırana verir ve fonksiyonu anında bitirir.

**Özyineleme (recursion):** Bir fonksiyonun kendi kendini çağırmasıdır. Sonsuz çağrıyı önlemek için mutlaka bir **durma koşulu** (taban durum) bulunur.

> **Çözümlü örnek:** Değerle çağrı ve özyinelemeyi yan yana gör:
>
> ~~~c
> void arttir(int x) { x = x + 10; } // yalnızca kendi kopyasını değiştirir
>
> int g(int n) {
>     if (n <= 1) return 1;          // durma koşulu
>     return n + g(n - 2);           // g(5) = 5 + g(3) = 5 + 3 + g(1) = 9
> }
>
> int main() {
>     int x = 5;
>     arttir(x);
>     printf("%d %d\\n", x, g(5));   // Çıktı: 5 9
>     return 0;
> }
> ~~~

> **Sık hata:** "Bir fonksiyonda en fazla bir tane ~return~ yazılabilir" sanmak ya da ~arttir(x)~ çağrısının ~main~'deki ~x~'i değiştirdiğini düşünmek.
`),
      dene: ["pr-t7-kopya", "pr-t7-return-izle"],
    },
    {
      baslik: "Programı fonksiyonlara bölme",
      metin: md(`
**Neden önemli?** Final ve bütünlemede ~main~ içinde tek parça verilmiş bir kodu 1 veya 2 fonksiyona bölerek yeniden yazman istenir.

Tek parça bir kodu fonksiyonlara ayırırken şu **3 adımı** izle:

1. **Girdi ne? (Parametreler):** İşaretle ayrılan bloğun dışarıdan kullandığı değişkenleri (~n~, ~notlar[]~, ~x, y, islem~) parametre listesine yaz.
2. **Çıktı ne? (Dönüş tipi):** Blok bir sayı hesaplayıp ~main~'e geri veriyorsa uygun tipi (~int~, ~float~) döndür; yalnızca ~printf~ yapıyorsa **~void~** seç.
3. **~main~'i sadeleştir:** Eski bloğun yerine fonksiyon çağrısını koy; prototipi ~main~'in üstüne, tanımı altına yerleştir.

Dizi parametreleri ~float notlar[]~ biçiminde yazılır.

> **Çözümlü örnek:** Bir sayının pozitif bölenleri toplamını ayrı fonksiyona, yazdırmayı ~void~ fonksiyona ayıralım:
>
> ~~~c
> #include <stdio.h>
>
> int bolenToplami(int n);
> void sonucYaz(int n, int toplam);
>
> int main() {
>     int n;
>     scanf("%d", &n);
>     sonucYaz(n, bolenToplami(n));
>     return 0;
> }
>
> int bolenToplami(int n) {
>     int i, t = 0;
>     for (i = 1; i <= n / 2; i++)
>         if (n % i == 0) t += i;
>     return t;
> }
>
> void sonucYaz(int n, int toplam) {
>     printf(toplam > n ? "%d zengin\\n" : "%d zengin degil\\n", n);
> }
> ~~~

> **Sık hata:** Hesaplanan değeri döndürmek yerine fonksiyon içinde ~printf~ yapıp ~return~ yazmayı unutmak ya da dizi parametresinde köşeli parantezi (~[]~) eksik bırakmak.
`),
      dene: ["pr-t7-asal", "pr-c-hesap-makinesi"],
    },
    {
      baslik: "Rastgele sayılar ve math.h",
      metin: md(`
**Neden önemli?** Final ve bütünlemenin büyük benzetim soruları (seken top, robot hareketi, yarışma) ~rand()~ ve ~math.h~ trigonometrisini birlikte kullanır.

**Rastgele sayı üretme (~<stdlib.h>~ ve ~<time.h>~):**

- **Tohum (seed):** Programın başında **bir kez** ~srand(time(NULL));~ çağrılır. Yazılmazsa ~rand()~ her çalışmada **aynı sayı dizisini** üretir.
- **Tam sayı aralığı [alt, ust] (ikisi de dahil):** Arada ~ust - alt + 1~ tane sayı vardır:
  ~~~c
  alt + rand() % (ust - alt + 1)
  ~~~
  Örneğin 10 ile 90 arası: ~10 + rand() % 81~ (çünkü 90 − 10 + 1 = 81).
- **Ondalıklı aralık [0, ust]:** ~ust * (double) rand() / RAND_MAX~.

**~#include <math.h>~ fonksiyonları:** ~sin~, ~cos~, ~asin~, ~sqrt~ (karekök), ~fabs~ (ondalıklı mutlak değer).

**Derece–radyan kuralı:** ~math.h~ içindeki tüm trigonometrik fonksiyonlar açıyı **radyan** olarak bekler (ve ~asin~ sonucu radyan döndürür):

- Dereceden radyana: ~derece * PI / 180~
- Radyandan dereceye: ~radyan * 180 / PI~

> **Çözümlü örnek:** 0–90 derece arası rastgele bir açının sinüsünü hesaplayalım:
>
> ~~~c
> #include <stdio.h>
> #include <stdlib.h>
> #include <math.h>
> #include <time.h>
> #define PI 3.14159265
>
> int main() {
>     srand(time(NULL));
>     int aci = rand() % 91;                  // 0..90 dahil
>     double s = sin(aci * PI / 180.0);       // radyana çevir
>     printf("sin(%d) = %.2f\\n", aci, s);
>     return 0;
> }
> ~~~

> **Sık hata:** ~sin(30)~ yazarak 30 derecenin sinüsünü aldığını sanmak (30 radyan hesaplar!) ya da 10–90 aralığı için ~10 + rand() % 80~ yazıp 90'ı dışarıda bırakmak.
`),
      dene: ["pr-t7-aralik", "pr-t7-radyan"],
    },
  ],
  test: [
    "pr-c-tek-return",
    "pr-c-kutuphane",
    "pr-t7-ozyineleme",
    "pr-t7-srand",
    "pr-c-parcalar",
    "pr-c-zengin-fonksiyon",
    "pr-c-not-fonksiyon",
    "pr-c-top",
  ],
};
