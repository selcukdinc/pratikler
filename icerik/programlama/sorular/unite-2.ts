// 2. ünite: Değişkenler, veri tipleri ve giriş-çıkış
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 2;

export const unite2: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-isim24", tip: "fill", zorluk: 2, kavram: "u2-isim", sinav: sinavAdi("vize24", 1),
      soru: "Aşağıdaki değişken isimleri C'de geçerli midir? (geçerli / geçersiz)\n\nBoşluk 1: ~babisko_Asuman~, Boşluk 2: ~_C~, Boşluk 3: ~*****fEnErBaHcE~, Boşluk 4: ~a.b~, Boşluk 5: ~Kara kartal8~",
      bosluklar: [["geçerli"], ["geçerli"], ["geçersiz", "geçerli değil"], ["geçersiz", "geçerli değil"], ["geçersiz", "geçerli değil"]],
      aciklama: "Değişken adı yalnızca harf, rakam ve alt çizgi içerir, rakamla başlayamaz.\n\n- ~babisko_Asuman~ ve ~_C~: geçerli (alt çizgiyle başlayabilir)\n- ~*****fEnErBaHcE~: ~*~ özel karakterdir\n- ~a.b~: nokta kullanılamaz\n- ~Kara kartal8~: boşluk kullanılamaz",
    },
    {
      id: "pr-c-isim25", tip: "fill", zorluk: 2, kavram: "u2-isim", sinav: sinavAdi("vize25", 1),
      soru: "Aşağıdaki değişken isim ve atamaları C'de geçerli midir? (geçerli / geçersiz)\n\nBoşluk 1: ~int 2sayi = 10;~, Boşluk 2: ~float _ortalama = 85.6;~, Boşluk 3: ~char isim-soyisim = 'A';~, Boşluk 4: ~double toplam = 12.34;~, Boşluk 5: ~int if = 5;~",
      bosluklar: [["geçersiz", "geçerli değil"], ["geçerli"], ["geçersiz", "geçerli değil"], ["geçerli"], ["geçersiz", "geçerli değil"]],
      aciklama: "- ~2sayi~: isim rakamla başlayamaz\n- ~isim-soyisim~: ~-~ çıkarma işlecidir, isimde kullanılamaz\n- ~if~: C'nin ayrılmış kelimesidir\n- ~_ortalama~ ve ~toplam~ geçerlidir",
    },
    {
      id: "pr-c-int4", tip: "tf", zorluk: 1, kavram: "u2-tip", sinav: sinavAdi("final25", 1),
      soru: "Bir int değişkeni 4 byte yer kaplar.",
      dogru: true,
      aciklama: "Bugünkü 32 ve 64 bit derleyicilerde int 4 byte'tır. C standardı yalnızca en az 2 byte olmasını şart koşar; kesin değer ~sizeof(int)~ ile öğrenilir.",
    },
    {
      id: "pr-c-char8", tip: "tf", zorluk: 1, kavram: "u2-tip", sinav: sinavAdi("final26", 1),
      soru: "32 bit işlemcilerde bir char değişkeni **8 bit** yer kaplar.",
      dogru: true,
      aciklama: "char 1 byte, yani 8 bittir; işlemcinin 32 bit olması bunu değiştirmez.",
    },
    {
      id: "pr-c-char-sadece", tip: "tf", zorluk: 1, kavram: "u2-tip", sinav: `${sinavAdi("but25", 1)} ve ${sinavAdi("but26", 1)}`,
      soru: "char veri tipi sadece alfabe ve noktalama işaretleri için kullanılır.",
      dogru: false,
      aciklama: "char aslında küçük bir tam sayıdır (1 byte); rakamları, kontrol karakterlerini ve küçük sayıları da tutar. ~'A'~ ile 65 aynı değerdir.",
    },
    {
      id: "pr-c-ondalik", tip: "tf", zorluk: 1, kavram: "u2-tip", sinav: sinavAdi("but26", 1),
      soru: "C'de ondalıklı sayılar farklı değişken türlerine atanabilir.",
      dogru: true,
      aciklama: "float, double ve long double ondalıklı sayı tutar; duyarlıkları farklıdır. int'e atanırsa kesirli kısım atılır.",
    },
    {
      id: "pr-c-tanim", tip: "tf", zorluk: 1, kavram: "u2-tip", sinav: sinavAdi("but25", 1),
      soru: "C programlama dilinde, bir değişkene değer atamadan önce mutlaka tanımlanması gerekir.",
      dogru: true,
      aciklama: "Derleyicinin değişkenin tipini bilmesi gerekir; tanımlanmamış ada atama derleme hatasıdır. Tanım ve atama aynı satırda olabilir: ~int x = 5;~.",
    },
    {
      id: "pr-c-kure-hata", tip: "yaz", zorluk: 2, kavram: "u2-hata", sinav: sinavAdi("vize24", 2),
      soru: `Aşağıdaki program bir kürenin hacmini hesaplamakta ve mantıksal ve sözdizimi hataları içermektedir. Hataları bulup düzeltiniz (hacim formülü 4.0/3.0·π·r³).${kod(String.raw`
#include <stdio.h>
int main()
{
    float PI “3.14159”
    int yaricap
    float hacim;
    printf("Kurenin yaricapini giriniz: ")
    scanf("%c",radius)
    hacim = 4.0/3.0 * PI * PI * PI;
    printf("%f yaricapli kurenin hacmi %f\n\n"; yaricap, hacim);
    return 0;
}
`)}`,
      aciklama: `Hatalar: PI satırında ~=~ ve ~;~ yok, değer tırnak içinde; ~int yaricap~ sonunda ~;~ yok; printf ve scanf sonunda ~;~ yok; ~%c~ yerine ~%d~; ~radius~ diye bir değişken yok ve ~&~ unutulmuş; formülde yarıçap yerine PI'nin küpü alınmış; son printf'te ~;~ yerine virgül olmalı ve int değişken ~%f~ ile yazdırılmış.${kod(String.raw`
#include <stdio.h>
int main()
{
    float PI = 3.14159;
    int yaricap;
    float hacim;
    printf("Kurenin yaricapini giriniz: ");
    scanf("%d", &yaricap);
    hacim = 4.0/3.0 * PI * yaricap * yaricap * yaricap;
    printf("%d yaricapli kurenin hacmi %f\n\n", yaricap, hacim);
    return 0;
}
`)}`,
    },
    {
      id: "pr-c-daire-hata", tip: "yaz", zorluk: 2, kavram: "u2-hata", sinav: sinavAdi("vize25", 2),
      soru: `Aşağıdaki program bir dairenin alan ve çevresini hesaplamaktadır. Kod mantıksal ve sözdizimi hataları içermektedir. Hataları bulup programı düzeltiniz.${kod(String.raw`
include stdio.h
int main()
{
    float yarıçap, alan, cevre;
    int PI = 3.14159
    printf("Dairenin yaricapini giriniz: );
    scanf("%c", yaricap);
    cevre = PI * yaricap * yaricap;
    alan = 2 * PI * yaricap;
    printf("Alan = %.2, Çevre = %.2f/n", alan, cevre);
    return
}
`)}`,
      aciklama: `Hatalar: ~#include <stdio.h>~ yazılmalı; değişken adında Türkçe karakter var ve kodun kalanında ~yaricap~ kullanılmış; PI int olduğu için 3'e yuvarlanır, sonunda ~;~ yok; ilk printf'in tırnağı kapanmamış; ~%c~ yerine ~%f~ ve ~&yaricap~; alan ile çevre formülleri yer değiştirmiş; ~%.2~ yerine ~%.2f~, ~/n~ yerine ~\\\\n~; ~return 0;~ olmalı.${kod(String.raw`
#include <stdio.h>
int main()
{
    float yaricap, alan, cevre;
    float PI = 3.14159;
    printf("Dairenin yaricapini giriniz: ");
    scanf("%f", &yaricap);
    alan = PI * yaricap * yaricap;
    cevre = 2 * PI * yaricap;
    printf("Alan = %.2f, Cevre = %.2f\n", alan, cevre);
    return 0;
}
`)}`,
    },
  ]),
  ...turet(U, "u2-isim", [
    {
      id: "pr-t2-gecerli", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi C'de geçerli bir değişken adıdır?",
      secenekler: ["~_sayac2~", "~2sayac~", "~sayac-2~", "~return~"],
      dogru: 0,
      aciklama: "Alt çizgi başta olabilir. Rakamla başlamak, tire kullanmak ve ayrılmış kelime (~return~) geçersizdir.",
    },
    {
      id: "pr-t2-buyuk-kucuk", tip: "tf", zorluk: 1,
      soru: "C'de ~Toplam~ ve ~toplam~ aynı değişkendir.",
      dogru: false,
      aciklama: "C büyük-küçük harfe duyarlıdır; ikisi ayrı değişkendir.",
    },
  ]),
  ...turet(U, "u2-tip", [
    {
      id: "pr-t2-gb", tip: "num", zorluk: 1,
      soru: "Bellek kapasitesi ikilik düzende (1024 katlı) hesaplanırsa 1 GB kaç MB'dir?",
      bosluklar: [["1024±0"]],
      aciklama: "İkilik düzende her basamak 2¹⁰ = 1024 kattır. Sınavlarda \"1000MB = 1 GB\" ve \"1000kB = 1 MB\" doğru-yanlış olarak soruldu: derste ikilik düzen esas alındıysa yanlış, SI önekleri (disk üreticilerinin kullandığı 1000 kat) esas alındıysa doğrudur. Hangisinin beklendiğini hocana sor.",
    },
    {
      id: "pr-t2-int-atama", tip: "num", zorluk: 1,
      soru: "~int x = 7.9;~ satırından sonra x'in değeri kaçtır?",
      bosluklar: [["7±0"]],
      aciklama: "Ondalıklı değer int'e atanırken yuvarlanmaz, kesirli kısmı atılır.",
    },
    {
      id: "pr-t2-char-toplam", tip: "mcq", zorluk: 2,
      soru: "~char h = 'A' + 2;~ satırından sonra ~printf(\"%c\", h);~ ne yazar?",
      secenekler: ["C", "A2", "67", "B"],
      dogru: 0,
      aciklama: "'A' 65'tir; 65 + 2 = 67, yani 'C'. ~%d~ ile yazdırılsaydı 67 görünürdü.",
    },
  ]),
  ...turet(U, "u2-giris-cikis", [
    {
      id: "pr-t2-ampersand", tip: "mcq", zorluk: 1,
      soru: "Klavyeden int bir ~yas~ değişkeni okumak için hangisi doğrudur?",
      secenekler: ["~scanf(\"%d\", &yas);~", "~scanf(\"%d\", yas);~", "~scanf(\"%f\", &yas);~", "~scanf(yas, \"%d\");~"],
      dogru: 0,
      aciklama: "scanf değeri yazacağı yerin adresini ister (~&yas~); int'in belirteci ~%d~'dir.",
    },
    {
      id: "pr-t2-ondalik-yaz", tip: "fill", zorluk: 1,
      soru: "~float x = 3.14159;~ değişkenini virgülden sonra iki basamakla (3.14) yazdırmak için printf'te hangi biçim belirteci kullanılır?",
      bosluklar: [["%.2f"]],
      aciklama: "Noktadan sonraki sayı, yazdırılacak ondalık basamak sayısıdır.",
    },
    {
      id: "pr-t2-bosluk-c", tip: "mcq", zorluk: 3,
      soru: "~scanf(\" %c\", &islem);~ satırında ~%c~'den önceki boşluk ne işe yarar?",
      secenekler: ["Girişte kalan Enter'ı atlar", "Ekrana bir boşluk yazar", "İki karakter okunmasını sağlar", "Karakteri büyük harfe çevirir"],
      dogru: 0,
      aciklama: "Sayı okunurken basılan Enter girişte kalır; boşluk olmasaydı ~%c~ onu okurdu. 2025-2026 bütünlemesindeki hesap makinesi kodunda bu yüzden vardır.",
    },
  ]),
  ...turet(U, "u2-hata", [
    {
      id: "pr-t2-hata-satir", tip: "mcq", zorluk: 2,
      soru: `Bu kodda derleyicinin hata vereceği satır hangisidir?${kod(String.raw`
1  #include <stdio.h>
2  int main() {
3      int a = 5
4      printf("%d", a);
5      return 0;
6  }
`)}`,
      secenekler: ["3. satır", "1. satır", "4. satır", "5. satır"],
      dogru: 0,
      aciklama: "3. satırın sonunda noktalı virgül yok. (Derleyici eksikliği bir sonraki satıra gelince fark eder, mesajda 4. satır da görünebilir.)",
    },
  ]),
];
