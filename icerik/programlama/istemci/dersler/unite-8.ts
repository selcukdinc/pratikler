import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_8: Ders = {
  hafta: 8,
  donem: "final",
  baslik: "İşaretçiler, Bellek ve Dosyalar",
  ozet: "İşaretçi, adres (&) ve değer (*); işaretçi aritmetiği ve diziler; dinamik bellek, struct ve union; dosya işlemleri.",
  bolumler: [
    {
      baslik: "İşaretçi, adres (&) ve değer (*)",
      metin: md(`
**Neden önemli?** İşaretçiler C'nin en güçlü aracıdır ve final/bütünleme sınavlarının hem doğru-yanlış hem de kod izleme sorularında mutlaka yer alır.

**İşaretçi (pointer)**, doğrudan bir değer yerine başka bir değişkenin **bellek adresini** tutan değişkendir. Yalnızca ~int~ için değil; **her veri türü** için işaretçi tanımlanabilir (~float *~, ~char *~, ~struct ... *~).

**İki temel operatör:**

- **~&x~ (adres operatörü):** ~x~ değişkeninin bellekteki adresini verir.
- **~*p~ (dereference / değer operatörü):** ~p~ işaretçisinin gösterdiği adresteki değere erişir; ~*p = 9;~ o adresteki değişkeni değiştirir.

**~q = p~ ile ~*p = *q~ farkı:**

- ~*p = *q;~ → ~q~'nun gösterdiği **değeri** ~p~'nin gösterdiği değişkene kopyalar (adresler değişmez).
- ~q = p;~ → ~q~ artık ~p~ ile **aynı değişkeni** göstermeye başlar.

**Adresle çağrı:** Fonksiyonun ~main~'deki değişkeni değiştirebilmesi için adres gönderilir (~takas(&x, &y)~), fonksiyon içinde ~*a~ ve ~*b~ ile değiştirilir.

> **Çözümlü örnek:**
>
> ~~~c
> int a = 4, b = 7;
> int *p = &a, *q = &b;
> *p = *q;   // a = 7 (b hâlâ 7)
> q = p;     // q artık a'yı gösterir
> *q = 1;    // a = 1 (b hâlâ 7)
> printf("a=%d b=%d\\\\n", a, b); // Çıktı: a=1 b=7
> ~~~

> **Sık hata:** ~p = 9;~ yazarak ~x~'in değerini 9 yaptığını sanmak. ~p~ bir adrestir; değeri değiştirmek için ~*p = 9;~ yazılır.
`),
      dene: ["pr-t8-adres-deger", "pr-t8-iki-isaretci"],
    },
    {
      baslik: "İşaretçi aritmetiği ve diziler",
      metin: md(`
**Neden önemli?** Final ve bütünleme sınavlarının 3. sorusu her yıl bir dizi üzerinde ~*(ptr + i)~ ile işlem yapan döngünün çıktısını sorar.

C'de bir **dizinin adı**, ilk elemanının adresidir: ~int *p = a;~ yazmak ~int *p = &a[0];~ ile aynıdır.

**İşaretçilerde ~++~ ve ~+ i~ farklı çalışır:** Bir ~int *p~ işaretçisine 1 eklemek (~p++~) adresi 1 byte değil, gösterdiği türün boyutu kadar (genellikle **4 byte**) ilerletir; yani **bir sonraki dizi elemanına** geçer.

- **~*(p + i)~** ile **~a[i]~** birebir aynıdır (~i~'nci elemanın değeri).
- **~*p + i~** ise parantezsizdir: önce ~*p~ (yani ~a[0]~) alınır, sonra üzerine ~i~ eklenir!
- **~*p++~ vs ~*++p~:** ~*p++~ önce mevcut elemanı okur, sonra ~p~'yi bir sonraki elemana ilerletir. ~*++p~ önce ~p~'yi bir ilerletir, sonra yeni elemanı okur.

**Yerinde değiştirme tuzağı:** ~for (i = 0; i < 5; i++)~ içinde ~*(ptr + i) = *(ptr + 4 - i) * 2;~ çalıştırıldığında, ~i = 0, 1~ adımlarında dizinin başı değişir; bu yüzden ~i = 3, 4~ adımları eski değerleri değil **az önce yazılan yeni değerleri** okur!

> **Çözümlü örnek:**
>
> ~~~c
> int a[4] = {10, 20, 30, 40};
> int *p = a;
> int x = *p++;   // x = 10, p artık a[1]'i (20) gösterir
> int y = *++p;   // p önce a[2]'ye (30) geçer, y = 30
> printf("x=%d y=%d a[3]=%d\\\\n", x, y, *(a + 3)); // Çıktı: x=10 y=30 a[3]=40
> ~~~

> **Sık hata:** ~*(p + 3)~ ile ~*p + 3~ ifadelerini aynı sanmak ya da dizi yerinde güncellenirken sonraki adımlarda eski değerleri kullanmaya devam etmek.
`),
      dene: ["pr-t8-esdeger", "pr-t8-artir-oku"],
    },
    {
      baslik: "Dinamik bellek, struct ve union",
      metin: md(`
**Neden önemli?** Çalışma anında boyutu değişen veriler dinamik bellekle yönetilir; ~malloc~/~free~ ve ~union~ farkı finalde doğrudan sorulur.

**Dinamik bellek (~#include <stdlib.h>~)**, program çalışırken kullanıcının ya da programın kontrolünde bellek ayırıp geri vermeyi sağlar:

- **~malloc(byteSayisi)~:** İstenen byte kadar bellek ayırır ve başlangıç adresini döndürür; yer yoksa **~NULL~** döner. ~n~ elemanlı ~int~ dizisi için: ~p = malloc(n * sizeof(int));~. (~calloc~ sıfırlayarak ayırır, ~realloc~ boyutu değiştirir.)
- **~free(p);~:** Ayrılan belleği sisteme geri verir. Unutulursa program çalıştıkça kullanılmayan bellek birikir; buna **bellek sızıntısı (memory leak)** denir.

**~struct~ ve ~union~ farkı:**

- **~struct~ (yapı):** Farklı türden üyeleri bir arada tutar; **her üyenin kendi ayrı bellek alanı** vardır.
- **~union~ (birleşim):** Tüm üyeler **aynı bellek bölümünü paylaşır** (boyutu en büyük üye kadardır). Dolayısıyla C'de bir hafıza bölümü her zaman tek bir değişken/dizi için ayrılmaz; ~union~ üyeleri aynı alanı paylaşabilir.

> **Çözümlü örnek:**
>
> ~~~c
> #include <stdio.h>
> #include <stdlib.h>
>
> int main() {
>     int n = 5;
>     int *p = malloc(n * sizeof(int));
>     if (p == NULL) return 1;      // bellek ayrılamadıysa çık
>     p[0] = 42;
>     printf("%d\\\\n", p[0]);
>     free(p);                      // bellek sızıntısını önle
>     return 0;
> }
> ~~~

> **Sık hata:** ~malloc(n)~ yazıp ~sizeof(int)~ çarpanını unutmak (yalnızca ~n~ byte ayırır) ya da iş bitince ~free(p)~ çağırmamak.
`),
      dene: ["pr-t8-malloc", "pr-t8-sizinti"],
    },
    {
      baslik: "Dosya işlemleri",
      metin: md(`
**Neden önemli?** Program kapanınca bellekteki veriler silinir; verileri kalıcı saklamak için dosya işlemleri kullanılır ve dosya modları finalde her yıl sorulur.

C'de dosyalar ~<stdio.h>~ içindeki ~FILE *~ işaretçisiyle yönetilir. **~fopen(dosyaAdi, mod)~** dosyayı açar, **~fclose(f)~** kapatır.

Dosyalarla **üç temel modda** işlem yapılır (bunlara ~+~ okuma+yazma veya ~b~ ikili dosya ekleri gelebilir: ~"r+"~, ~"rb"~):

| Mod | İşlem | Dosya varsa | Dosya yoksa |
|---|---|---|---|
| **~"r"~** | Yalnızca **okuma** | Baştan okur | **~NULL~** döner |
| **~"w"~** | **Yazma** | **Eski içeriği siler!** | Yeni dosya oluşturur |
| **~"a"~** | **Sona ekleme** | Eski içeriği korur, sona yazar | Yeni dosya oluşturur |

**Zorunlu ~NULL~ denetimi:** ~fopen~ başarısız olursa (örneğin ~"r"~ modunda dosya yoksa) ~NULL~ döndürür. Açtıktan hemen sonra ~if (f == NULL)~ kontrolü yapılmazsa program okuma/yazma anında çöker.

> **Çözümlü örnek:** Dosyaya yazıp kapatma ve güvenli açma kalıbı:
>
> ~~~c
> #include <stdio.h>
>
> int main() {
>     FILE *f = fopen("veri.txt", "w");
>     if (f == NULL) {
>         printf("Dosya acilamadi\\\\n");
>         return 1;
>     }
>     fprintf(f, "Merhaba %d\\\\n", 2026);
>     fclose(f);
>     return 0;
> }
> ~~~

> **Sık hata:** İçinde veri olan bir dosyaya ekleme yapmak isterken ~"a"~ yerine ~"w"~ kullanıp bütün eski içeriği silmek ya da ~f == NULL~ kontrolünü atlamak.
`),
      dene: ["pr-t8-w-mod", "pr-t8-null"],
    },
  ],
  test: [
    "pr-c-isaretci-int",
    "pr-c-isaretci-artir",
    "pr-c-dinamik",
    "pr-c-hafiza-bir",
    "pr-c-uc-mod",
    "pr-c-r-mod",
    "pr-c-ptr-25",
    "pr-c-ptr-b26",
  ],
};
