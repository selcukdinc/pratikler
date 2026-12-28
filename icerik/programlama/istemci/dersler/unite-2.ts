import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  donem: "vize",
  baslik: "Değişkenler, Veri Tipleri ve Giriş-Çıkış",
  ozet: "Değişken adlandırma kuralları; veri tipleri ve bellek boyutları; printf ve scanf; koddaki hataları bulma.",
  bolumler: [
    {
      baslik: "Değişkenler ve adlandırma kuralları",
      metin: md(`
**Neden önemli?** Vize sınavlarının ilk sorusu genellikle beş değişken adını verip hangilerinin **geçerli**, hangilerinin **geçersiz** olduğunu sorar.

**Değişken**, program çalışırken bellekte veri saklamak için ayrılan, **adı** ve **tipi** olan bir kutudur. C'de bir değişkene değer atamadan önce onu mutlaka tanımlaman gerekir; çünkü derleyici o kutunun bellekte kaç byte tutacağını önceden bilmelidir.

**Geçerli değişken adı kuralları:**

1. Yalnızca **İngilizce harf** (~a-z~, ~A-Z~), **rakam** (~0-9~) ve **alt çizgi** (~_~) kullanılabilir.
2. **Rakamla başlayamaz** (~2sayi~ geçersiz, ~sayi2~ geçerli). Alt çizgiyle başlayabilir (~_sayac~, ~_C~ geçerli).
3. **Boşluk** ve özel karakterler (~-~, ~.~, ~*~, ~@~ ...) kullanılamaz.
4. Türkçe karakterler (~ç, ğ, ı, ö, ş, ü~) kullanılmaz.
5. C'nin **ayrılmış kelimeleri** (~int~, ~float~, ~if~, ~for~, ~return~ ...) değişken adı olamaz.

C **büyük-küçük harfe duyarlıdır**: ~Toplam~ ile ~toplam~ bellekte iki ayrı değişkendir.

| Ad | Durum | Nedeni |
|---|---|---|
| ~_ortalama~, ~toplam2~ | geçerli | Harf veya alt çizgiyle başlıyor |
| ~2sayi~ | geçersiz | Rakamla başlayamaz |
| ~isim-soyisim~ | geçersiz | ~-~ çıkarma operatörüdür |
| ~a.b~, ~Kara kartal~ | geçersiz | Nokta ve boşluk kullanılamaz |
| ~if~, ~return~ | geçersiz | C'nin ayrılmış kelimesidir |

> **Çözümlü örnek:** Tanımlama ve ilk değer atama aynı satırda yapılabilir:
>
> ~~~c
> int yas = 20;
> float _ortalama = 85.6;
> double toplam = 12.34;
> ~~~

> **Sık hata:** Alt çizgiyle başlayan ~_C~ gibi isimleri geçersiz sanmak ya da tire (~-~) ile alt çizgiyi (~_~) karıştırmak.
`),
      dene: ["pr-t2-gecerli", "pr-t2-buyuk-kucuk"],
    },
    {
      baslik: "Veri tipleri ve bellek boyutları",
      metin: md(`
**Neden önemli?** Bir değişkenin bellekte kaç byte tuttuğunu ve ~char~ ile ~int~ arasındaki ilişkiyi bilmek hem doğru-yanlış sorularını hem de çıktı sorularını çözdürür.

Belleğin en küçük birimi **bit** (0 veya 1), 8 bit ise **1 byte**'tır. İkilik düzende her üst birim 2¹⁰ = **1024** kattır: 1 KB = 1024 byte, 1 MB = 1024 KB, 1 GB = 1024 MB.

| Veri tipi | Ne tutar? | Tipik boyut | Örnek |
|---|---|---|---|
| ~char~ | Tek karakter / küçük tam sayı | **1 byte (8 bit)** | ~char h = 'A';~ |
| ~int~ | Tam sayı | **4 byte (32 bit)** | ~int x = -42;~ |
| ~float~ | Ondalıklı sayı (tek duyarlıklı) | 4 byte | ~float pi = 3.14f;~ |
| ~double~ | Ondalıklı sayı (çift duyarlıklı) | 8 byte | ~double d = 3.14159;~ |

**İki kritik gerçek:**

- **~char~ yalnızca harf değildir:** 1 byte'lık (8 bitlik) küçük bir tam sayıdır; 32 bit veya 64 bit işlemcide boyutu değişmez. Karakterler **ASCII** tablosundaki sayı karşılıklarıyla saklanır: ~'A'~ sayısı **65**'tir. Bu yüzden ~'A' + 2~ işlemi **67**, yani ~'C'~ olur.
- **Ondalıklı sayıyı ~int~'e atamak:** Ondalıklı sayılar ~float~, ~double~ veya ~long double~ türlerinde tutulur. Bir ~int~ değişkene ondalıklı sayı atanırsa **yuvarlanmaz, kesirli kısım atılır** (~int x = 7.9;~ → ~x = 7~).

Kesin boyutu öğrenmek için ~sizeof(int)~ gibi ~sizeof~ operatörü kullanılır.

> **Çözümlü örnek:**
>
> ~~~c
> #include <stdio.h>
> int main() {
>     int x = 7.9;         // kesir atılır, x = 7
>     char h = 'A' + 2;    // 65 + 2 = 67 -> 'C'
>     printf("%d %c %d\\\\n", x, h, h); // Çıktı: 7 C 67
>     return 0;
> }
> ~~~

> **Sık hata:** ~int x = 7.9;~ satırının ~x~'i 8'e yuvarladığını sanmak ya da ~char~ tipinin sadece alfabe ve noktalama işaretleri için kullanıldığını düşünmek.
`),
      dene: ["pr-c-int4", "pr-t2-int-atama"],
    },
    {
      baslik: "printf ve scanf ile giriş-çıkış",
      metin: md(`
**Neden önemli?** Ekrana yazdıramayan ya da klavyeden okuyamayan bir C programı sınavda puan getirmez; ~&~ ve biçim belirteci hataları en sık puan kaybıdır.

**~#include <stdio.h>~**, ~printf~ ve ~scanf~ fonksiyonlarını programa ekler. Her C programı ~int main()~ fonksiyonundan başlar ve başarılı bitişi ~return 0;~ ile bildirir.

**Biçim belirteci (format specifier)**, tırnak içinde değerin hangi tipte yazılacağını ya da okunacağını söyler:

| Belirteç | Tip | Örnek kullanım |
|---|---|---|
| ~%d~ | ~int~ (tam sayı) | ~printf("%d", yas);~ |
| ~%f~ | ~float~ (~printf~'te ~double~ da) | ~printf("%.2f", ort);~ |
| ~%lf~ | ~double~ (~scanf~ için) | ~scanf("%lf", &x);~ |
| ~%c~ | ~char~ (tek karakter) | ~scanf(" %c", &harf);~ |
| ~%s~ | string (metin) | ~printf("%s", ad);~ |

- **Ondalık basamak sınırı:** ~%.2f~ virgülden sonra **2 basamak** yazdırır (~3.14159~ → ~3.14~).
- **Satır sonu:** ~\\\\n~ alt satıra geçer (ters eğik çizgi ~\\~, düz eğik çizgi ~/n~ değil!).
- **~scanf~'te ~&~ (adres operatörü):** ~scanf~, klavyeden okuduğu değeri değişkenin bellekteki yerine yazmak için adresini ister: ~scanf("%d", &yas);~.
- **~scanf(" %c", &ch);~ içindeki boşluk:** Önceki bir ~scanf~ sonrası giriş tamponunda kalan **Enter** (~\\\\n~) karakterini atlar; boşluk olmasaydı ~%c~ o Enter'ı okurdu.

> **Çözümlü örnek:**
>
> ~~~c
> #include <stdio.h>
> int main() {
>     int yas;
>     float boy;
>     char harf;
>     scanf("%d %f", &yas, &boy);
>     scanf(" %c", &harf); // önceki Enter'ı atlar
>     printf("Yas: %d, Boy: %.2f, Harf: %c\\\\n", yas, boy, harf);
>     return 0;
> }
> ~~~

> **Sık hata:** ~scanf("%d", yas);~ yazıp ~&~ işaretini unutmak ya da ~int~ değişkeni ~%f~ ile yazdırmaya çalışmak.
`),
      dene: ["pr-t2-ampersand", "pr-t2-ondalik-yaz"],
    },
    {
      baslik: "Koddaki hataları bulma ve düzeltme",
      metin: md(`
**Neden önemli?** Her vizede yaklaşık 10 satırlık hatalı bir C programı verilip hem sözdizimi hem mantık hatalarını bulman istenir.

Hatalı bir kodu rastgele okumak yerine **yukarıdan aşağı 6 maddelik bir kontrol listesiyle** tara:

1. **Başlık ve ~main~:** ~#include <stdio.h>~ başındaki ~#~ ve ~<...>~ tam mı? ~int main()~ ve sonunda ~return 0;~ var mı?
2. **Noktalı virgül (~;~) ve tırnaklar (~"..."~):** Her deyimin sonunda ~;~ var mı? Açılan her çift tırnak ve parantez kapanmış mı? (Derleyici eksik ~;~ işaretini çoğu zaman **bir sonraki satırda** raporlar.)
3. **Değişken tanımları ve tipler:** Sabit sayı tırnak içinde mi yazılmış (~"3.14"~ yerine ~3.14~)? Ondalıklı sayı ~int~'e mi atanmış (~int PI = 3.14~ → ~float PI = 3.14~)? Türkçe karakter ya da tanımsız değişken adı var mı?
4. **~scanf~ satırı:** Biçim belirteci değişkenin tipiyle uyumlu mu (~%d~ / ~%f~ / ~%c~)? Değişken adının önünde ~&~ var mı?
5. **Formül (mantık hatası):** Doğru değişkenler mi çarpılmış? İki formül (ör. alan ve çevre) yer mi değiştirmiş? ~4 / 3~ yerine ~4.0 / 3.0~ mı yazılmış?
6. **~printf~ satırı:** Tırnaktan sonra noktalı virgül değil **virgül** (~,~) var mı? ~%.2~ yerine ~%.2f~, ~/n~ yerine ~\\\\n~ yazılmış mı?

> **Çözümlü örnek:** Aşağıdaki 3 hatalı satırı düzeltelim:
>
> ~~~c
> // Hatalı:
> int PI = 3.14
> scanf("%c", r);
> printf("Sonuc = %.2/n"; PI * r);
>
> // Düzeltilmiş:
> float PI = 3.14;
> scanf("%f", &r);
> printf("Sonuc = %.2f\\\\n", PI * r);
> ~~~

> **Sık hata:** Sadece eksik noktalı virgülleri bulup formüldeki mantık hatasını (örneğin ~PI * PI * PI~ ya da yer değiştirmiş alan/çevre formülünü) gözden kaçırmak.
`),
      dene: ["pr-t2-hata-satir", "pr-c-kure-hata"],
    },
  ],
  test: [
    "pr-c-isim24",
    "pr-c-isim25",
    "pr-c-char8",
    "pr-c-char-sadece",
    "pr-c-ondalik",
    "pr-c-tanim",
    "pr-t2-char-toplam",
    "pr-t2-bosluk-c",
  ],
};
