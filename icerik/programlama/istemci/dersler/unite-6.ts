import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_6: Ders = {
  hafta: 6,
  donem: "final",
  baslik: "Diziler ve String'ler",
  ozet: "Diziler ve 0'dan başlayan indeksleme; string'ler ve string.h fonksiyonları; sıralama ve arama.",
  bolumler: [
    {
      baslik: "Diziler ve indeksleme",
      metin: md(`
**Neden önemli?** Birden fazla veriyi tek bir ad altında tutmak için dizi kullanılır; indeks sınırını 1 kaydırmak en yaygın C hatasıdır.

**Dizi (array)**, aynı tipten elemanların bellekte ardışık olarak tutulduğu yapıdır. C'de indeksler her zaman **0'dan başlar**; ~n~ elemanlı bir dizinin son elemanı **~a[n - 1]~**'dir.

- ~int a[10];~ → geçerli indeksler ~a[0]~ ile ~a[9]~ arasındadır. ~a[10]~ dizinin dışındadır; derleyici uyarmaz ama tanımsız davranış oluşur.
- **Eksik ilk değer:** ~int a[5] = {4, 7};~ yazıldığında verilmeyen elemanlar (~a[2]~, ~a[3]~, ~a[4]~) otomatik olarak **0** olur.
- **Çok boyutlu dizi:** ~char kelimeler[5][50];~ her biri en fazla 49 karakterlik 5 kelime tutar; ~i~'nci kelime ~kelimeler[i]~'dir.

Dizi elemanlarını döngü içinde güncellerken bir sonraki adımın **güncellenmiş yeni değeri** okuyabileceğine dikkat et.

> **Çözümlü örnek:** Birikimli toplam oluşturan döngüyü izle:
>
> ~~~c
> int a[5] = {1, 2, 3, 4, 5}, i;
> for (i = 1; i < 5; i++)
>     a[i] = a[i] + a[i - 1];
> // i=1: a[1]=3, i=2: a[2]=6, i=3: a[3]=10, i=4: a[4]=15
> // Dizi: 1 3 6 10 15
> ~~~

> **Sık hata:** ~int a[10];~ dizisinde son elemanı ~a[10]~ sanmak ya da döngüde ~i <= 10~ yazarak dizinin dışına taşmak.
`),
      dene: ["pr-t6-son-eleman", "pr-t6-eksik-ilk"],
    },
    {
      baslik: "String'ler ve string.h fonksiyonları",
      metin: md(`
**Neden önemli?** Final ve bütünleme sınavlarının 2. sorusu neredeyse her yıl ~string.h~ fonksiyonlarıyla boşluk doldurma ya da hata düzeltme sorusudur.

C'de ayrı bir metin tipi yoktur; **string**, sonunda **~'\\0'~** (null, sayısal değeri ~0~) karakteri bulunan bir **~char~ dizisidir**. ~printf("%s", s);~ ekrana ~'\\0'~ görene kadar yazar.

**~strlen~ ile ~sizeof~ farkı:** ~char s[20] = "Konya";~ için ~strlen(s)~ yalnızca harfleri sayar (**5**), ~sizeof(s)~ ise diziye ayrılan toplam byte'ı verir (**20**).

**Güvenli metin okuma:** ~fgets(str1, 100, stdin);~ boşluklu satırları okur ama sonuna ~\\\\n~ karakterini de katar. Bunu temizlemek için standart kalıp kullanılır:

~~~c
str1[strcspn(str1, "\\\\n")] = '\\0'; // (veya = 0) ilk \\\\n yerine bitiş koyar
~~~

**Temel ~#include <string.h>~ fonksiyonları:**

| Fonksiyon | Ne yapar? |
|---|---|
| ~strlen(s)~ | ~'\\0'~ hariç uzunluğu döndürür |
| ~strcpy(hedef, kaynak)~ | ~kaynak~ string'ini ~hedef~'e kopyalar |
| ~strcat(hedef, ek)~ | ~ek~ string'ini ~hedef~'in sonuna ekler |
| ~strncat(hedef, ek, n)~ | ~ek~'ten en fazla ~n~ karakteri ~hedef~'in sonuna ekler |
| ~strcmp(s1, s2)~ | Eşitse **~0~**, ~s1~ alfabetik önceyse **~< 0~**, sonraysa **~> 0~** döner |

Harfleri küçük harfe çevirmek için ~#include <ctype.h>~ içindeki ~tolower(c)~ kullanılır. Bir string'in ~i~'nci karakterinden başlayan kalan kısmına **~&str1[i]~** ile erişilir.

> **Çözümlü örnek:** İki string'in uzunluklarını karşılaştırıp kısanın sonuna uzundan parça ekleme:
>
> ~~~c
> #include <stdio.h>
> #include <string.h>
>
> int main() {
>     char str1[100] = "elma", str2[100] = "armut", result[200];
>     int len1 = strlen(str1), len2 = strlen(str2);
>     if (len1 > len2) {
>         strncat(str2, str1, len2);
>         strcpy(result, str2);
>     } else if (strcmp(str1, str2) == 0) {
>         strcpy(result, str1);
>     } else {
>         strcpy(result, str1);
>         strcat(result, str2);
>     }
>     printf("%s\\\\n", result);
>     return 0;
> }
> ~~~

> **Sık hata:** İki string'i ~s1 == s2~ ile karşılaştırmak (bu içerikleri değil **bellek adreslerini** karşılaştırır; doğrusu ~strcmp(s1, s2) == 0~) ya da ~s1 = s2;~ ile atama yapmaya çalışmak (doğrusu ~strcpy(s1, s2)~).
`),
      dene: ["pr-t6-strlen-boyut", "pr-t6-karsilastir"],
    },
    {
      baslik: "Sıralama ve arama",
      metin: md(`
**Neden önemli?** Dizide en büyüğü bulma ve sayıları ya da kelimeleri küçükten büyüğe sıralama hem finalde boşluk doldurma hem de kod yazma sorusu olarak gelir.

**En büyük / en küçük arama:** Adayı ~0~ değil, **dizinin ilk elemanı (~a[0]~ veya indisi ~0~)** olarak başlat. Bütün sayılar negatifse ~0~'dan başlamak yanlış sonuç verir! Kullanıcıya sıra numarası yazdırırken 0'dan başlayan indise 1 eklenir: ~i + 1~.

**Yer değiştirme (takas):** İki elemanı doğrudan ~a = b; b = a;~ diye değiştiremezsin (ilk değer kaybolur). Geçici bir **~temp~** değişkeniyle 3 adımda takas yapılır:

- Sayılar için: ~temp = a[i]; a[i] = a[j]; a[j] = temp;~
- String'ler için: ~strcpy(temp, kelimeler[i]); strcpy(kelimeler[i], kelimeler[j]); strcpy(kelimeler[j], temp);~

**İç içe döngüyle sıralama:** Dış döngü ~i = 0~'dan ~n - 2~'ye, iç döngü ~j = i + 1~'den ~n - 1~'e gider. ~a[i] > a[j]~ ise yer değiştirilir. İlk dış tur (~i = 0~) bittiğinde **en küçük eleman ~a[0]~'a** yerleşmiş olur.

> **Çözümlü örnek:** 4 elemanlı dizide ~i = 0~ ilk geçişini izleyelim:
>
> ~~~c
> int a[4] = {5, 3, 8, 1}, i, j, temp;
> for (i = 0; i < 3; i++)
>     for (j = i + 1; j < 4; j++)
>         if (a[i] > a[j]) {
>             temp = a[i];
>             a[i] = a[j];
>             a[j] = temp;
>         }
> // i = 0 turu: {5,3,8,1} -> (5>3) {3,5,8,1} -> (3>8 hayır) -> (3>1) {1,5,8,3}
> ~~~
>
> Kelimeleri önce uzunluğa, uzunluk eşitse alfabeye göre sıralarken koşul ~strlen(kelimeler[i]) > strlen(kelimeler[j])~ ve ~else if (strlen(...) == strlen(...) && strcmp(kelimeler[i], kelimeler[j]) > 0)~ biçiminde kurulur.

> **Sık hata:** En büyük ararken başlangıcı ~enb = 0;~ almak (negatif dizide hata verir) ya da sıralamada ~temp~ kullanmadan doğrudan atama yapmak.
`),
      dene: ["pr-t6-ilk-gecis", "pr-t6-en-buyuk"],
    },
  ],
  test: [
    "pr-t6-kaydir",
    "pr-t6-strcspn",
    "pr-c-birlestir-1",
    "pr-c-birlestir-2",
    "pr-c-ortak",
    "pr-c-sesli",
    "pr-c-kelime-sirala",
  ],
};
