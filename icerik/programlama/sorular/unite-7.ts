// 7. ünite: Fonksiyonlar
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 7;

export const unite7: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-tek-return", tip: "tf", zorluk: 1, kavram: "u7-deger", sinav: `${sinavAdi("final25", 1)} ve ${sinavAdi("final26", 1)}`,
      soru: "Fonksiyon bloğunun içine en fazla bir tane \"return\" yazılabilir.",
      dogru: false,
      aciklama: "İstendiği kadar return yazılabilir (ör. if'in içinde ve sonunda); çalışan ilk return fonksiyonu bitirir.",
    },
    {
      id: "pr-c-kutuphane", tip: "tf", zorluk: 1, kavram: "u7-parca", sinav: sinavAdi("but25", 1),
      soru: "C'de standart kütüphaneler her türlü işlem için yeterlidir.",
      dogru: false,
      aciklama: "Standart kütüphane temel işleri (giriş-çıkış, string, matematik) kapsar. Grafik, ağ, belirli bir donanım gibi işler için başka kütüphaneler ya da kendi fonksiyonların gerekir.",
    },
    {
      id: "pr-c-parcalar", tip: "yaz", zorluk: 2, kavram: "u7-parca", sinav: sinavAdi("but25", 4),
      soru: "Bir fonksiyon kaç temel parçadan oluşur ve bunlar nelerdir? Ardından belirli aralıkta rastgele sayı üreten ~rastgele_sayi~ adında fonksiyonun tüm temel parçalarını kullanılabilecek şekilde yazınız.",
      aciklama: `Üç temel parça: **prototip** (bildirim), **tanım** (gövde) ve **çağrı**.${kod(String.raw`
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int rastgele_sayi(int alt, int ust);          // prototip

int main()
{
    srand(time(NULL));                        // tohum bir kez verilir
    printf("%d\n", rastgele_sayi(10, 90));    // cagri
    return 0;
}

int rastgele_sayi(int alt, int ust)           // tanim
{
    return alt + rand() % (ust - alt + 1);
}
`)}~rand() % n~, 0 ile n−1 arasında sayı verir; aralıkta ust − alt + 1 tane tam sayı vardır.`,
    },
    {
      id: "pr-c-top", tip: "yaz", zorluk: 3, kavram: "u7-rastgele", sinav: sinavAdi("final25", 4),
      soru: "Bir top belirli bir yükseklikten bırakılıyor. Yere her çarptığında bir önceki yüksekliğin sin(yükseklik°) katına çıkıyor. Hareket, sektikten sonra çıkacağı yükseklik 0.1 metreden az olana kadar sürüyor.\n\n- İlk yüksekliği 10 ile 90 arasında rastgele üretiniz.\n- Her sekmede çıkacağı yüksekliği yazdırınız (\"3. sekmede çıkacağı yükseklik 19.05 m\").\n- Hareket bitince kaç kere sektiğini ve düşey eksende aşağıya doğru aldığı toplam yolu yazdırınız.",
      aciklama: `sin radyan ister, derece π/180 ile çarpılır. Aşağı yol, topun her düşüşte aldığı yükseklikler toplamıdır.${kod(String.raw`
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double h, yol = 0;
    int sekme = 0;
    srand(time(NULL));
    h = 10 + rand() % 81;                 // 10..90
    printf("Ilk yukseklik %.2f m\n", h);
    while (h >= 0.1) {
        yol += h;                         // h kadar dustu
        h = h * sin(h * PI / 180);        // sekince cikacagi yukseklik
        sekme++;
        printf("%d. sekmede cikacagi yukseklik %.2f m\n", sekme, h);
    }
    printf("%d kere sekti, asagi dogru %.2f m yol aldi\n", sekme, yol);
    return 0;
}
`)}Not: ilk yükseklik tam 90 gelirse sin 90° = 1 olduğu için top hep 90 m'ye çıkar ve döngü hemen hemen hiç bitmez; istersen aralığı 10-89 al ya da bir üst sekme sınırı koy. Son düşüş (0.1 m'den az) hesaba katılmadı.`,
    },
    {
      id: "pr-c-not-fonksiyon", tip: "yaz", zorluk: 3, kavram: "u7-yazma", sinav: sinavAdi("final25", 5),
      soru: `Aşağıdaki kodun ne yaptığını bir cümleyle açıklayınız. Sonra geçen öğrenci sayısını bulan ~gecenOgrencileriSay~ ve ortalamayı bulan ~sinifOrtalamasi~ fonksiyonlarının prototiplerini ve tanımlarını yazınız; main'de ~gecenSayisi = gecenOgrencileriSay(gecmeNotlari);~ ve ~ortalama = sinifOrtalamasi(gecmeNotlari);~ çağrıları vardır.${kod(String.raw`
#define OGR_SAYISI 5
...
for (i = 0; i < OGR_SAYISI; i++) {
    gecmeNotlari[i] = (vizeNotlari[i] * 0.4) + (finalNotlari[i] * 0.6);
    sinifToplamNotu += gecmeNotlari[i];
    if (gecmeNotlari[i] >= 70) {
        gecenSayisi++;
    }}
sinifOrtalamasi = sinifToplamNotu / OGR_SAYISI;
printf("\nGecen Ogrenci Sayisi: %d\n", gecenSayisi);
printf("Sinif Ortalamasi: %.2f\n", sinifOrtalamasi);
`)}`,
      aciklama: `Kod, 5 öğrencinin vize (%40) ve final (%60) notlarından geçme notunu hesaplar; 70 ve üstü alanların sayısını ve sınıf ortalamasını yazdırır.${kod(String.raw`
int gecenOgrencileriSay(float notlar[]);
float sinifOrtalamasi(float notlar[]);

int gecenOgrencileriSay(float notlar[])
{
    int i, sayi = 0;
    for (i = 0; i < OGR_SAYISI; i++)
        if (notlar[i] >= 70)
            sayi++;
    return sayi;
}

float sinifOrtalamasi(float notlar[])
{
    int i;
    float toplam = 0;
    for (i = 0; i < OGR_SAYISI; i++)
        toplam += notlar[i];
    return toplam / OGR_SAYISI;
}
`)}Prototipler main'den önce, tanımlar main'den sonra yazılır.`,
    },
    {
      id: "pr-c-robot-kol", tip: "yaz", zorluk: 3, kavram: "u7-rastgele", sinav: sinavAdi("but25", 5),
      soru: "Yatay hareket edebilen bir robot, 5 metre uzunluğundaki uzvunu döndürerek 5x10 metrelik çalışma alanındaki nesneye erişiyor. Çalışma alanı robotun başlangıcından 5 metre sonra başlıyor; nesnenin yeri alanın başından x, yerden y uzaklıktadır.\n\nHerhangi bir (x, y) noktası için uzvun döndürüleceği açıyı ve yatay hareket miktarını hesaplayan, bu işlemi 3 kere tekrarlayan C kodunu yazınız.\n\nÖneri: önce y'ye göre açıyı, sonra yatay hareketi (x − uzvun yatay bileşeni + 5) hesaplayınız.",
      aciklama: `sin(açı) = y/5, yatay bileşen 5·cos(açı).${kod(String.raw`
#include <stdio.h>
#include <math.h>
#define PI 3.14159265
#define UZUV 5.0

int main()
{
    double x, y, aci, yatay;
    int i;
    for (i = 1; i <= 3; i++) {
        printf("%d. nesnenin x ve y degeri: ", i);
        scanf("%lf %lf", &x, &y);
        if (x < 0 || x > 10 || y < 0 || y > 5) {
            printf("Nesne calisma alaninin disinda\n");
            continue;
        }
        aci = asin(y / UZUV);                    // radyan
        yatay = x - UZUV * cos(aci) + 5;
        printf("Aci: %.2f derece, yatay hareket: %.2f m\n", aci * 180 / PI, yatay);
    }
    return 0;
}
`)}Örnek: x = 4, y = 3 için açı 36.87°, yatay hareket 4 − 4 + 5 = 5 m.`,
    },
    {
      id: "pr-c-yarisma", tip: "yaz", zorluk: 3, kavram: "u7-rastgele", sinav: sinavAdi("final26", 4),
      soru: "İki yarışmacı sırayla atış yapıyor. Atış değerleri 0-360 arasında rastgele üretiliyor. Birinci yarışmacı sayının derece cinsinden sinüsü, ikinci yarışmacı kosinüsü kadar puan alıyor. 5 tur sonunda en çok puanı olan kazanıyor; herhangi bir atıştan sonra aradaki fark 3 olursa yarış o anda bitiyor.\n\nHer atıştan sonra puanları (\"1. Atış sonucu birinci yarışmacı puanı ..., ikinci yarışmacı puanı ...\"), sonunda kazananı yazdıran C programını yazınız.",
      aciklama: `Puanlar ondalıklı olduğu için fark tam 3 olmaz; "3 ya da daha fazla" diye denetlenir. ~fabs~ math.h'tedir.${kod(String.raw`
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double p1 = 0, p2 = 0;
    int atis;
    srand(time(NULL));
    for (atis = 1; atis <= 10; atis++) {        // 5 tur x 2 yarismaci
        double r = (rand() % 361) * PI / 180;
        if (atis % 2 == 1)
            p1 += sin(r);
        else
            p2 += cos(r);
        printf("%d. Atis sonucu birinci yarismaci puani %.2f, ikinci yarismaci puani %.2f\n", atis, p1, p2);
        if (fabs(p1 - p2) >= 3)
            break;
    }
    if (p1 > p2)
        printf("Kazanan birinci yarismacidir\n");
    else if (p2 > p1)
        printf("Kazanan ikinci yarismacidir\n");
    else
        printf("Berabere\n");
    return 0;
}
`)}`,
    },
    {
      id: "pr-c-zengin-fonksiyon", tip: "yaz", zorluk: 2, kavram: "u7-yazma", sinav: sinavAdi("final26", 5),
      soru: `Aşağıdaki kodu, işaretli kısımları yapan **iki fonksiyonla** tekrar yazınız.${kod(String.raw`
#include <stdio.h>
int main() {
    int n, i, toplam = 0;
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);
    //fonksiyon 1 baslangic: pozitif bolenleri bul (kendisi haric)
    for (i = 1; i <= n / 2; i++) {
        if (n % i == 0) {
            toplam += i;
        }
    }   //fonksiyon 1 bitis
    //fonksiyon 2 baslangic
    if (toplam > n) {
        printf("%d bir ZENGIN sayidir.\n", n);
    } else {
        printf("%d bir zengin sayi DEGILDIR.\n", n);
    }  //fonksiyon 2 bitis
    return 0; }
`)}`,
      aciklama: `Birinci fonksiyon toplamı döndürür; ikincisi yalnızca yazdırdığı için void'dir.${kod(String.raw`
#include <stdio.h>

int bolenToplami(int n);
void sonucYaz(int n, int toplam);

int main() {
    int n;
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);
    sonucYaz(n, bolenToplami(n));
    return 0;
}

int bolenToplami(int n) {
    int i, toplam = 0;
    for (i = 1; i <= n / 2; i++)
        if (n % i == 0)
            toplam += i;
    return toplam;
}

void sonucYaz(int n, int toplam) {
    if (toplam > n)
        printf("%d bir ZENGIN sayidir.\n", n);
    else
        printf("%d bir zengin sayi DEGILDIR.\n", n);
}
`)}`,
    },
    {
      id: "pr-c-hesap-makinesi", tip: "yaz", zorluk: 2, kavram: "u7-yazma", sinav: sinavAdi("but26", 3),
      soru: `Aşağıdaki program iki sayı ve yapılacak işlemi alıp sonucu hesaplıyor. Sayıları ve işlem türünü parametre olarak alan ve sonucu döndüren **tek bir fonksiyon** tanımlayarak programın tamamını yeniden yazınız.${kod(String.raw`
#include <stdio.h>
int main() {
    float x, y, sonuc;
    char islem;
    printf("Iki sayi giriniz: ");
    scanf("%f %f", &x, &y);
    printf("Islem giriniz (+ - *): ");
    scanf(" %c", &islem);
    if (islem == '+') {
        sonuc = x + y;
        printf("Sonuc = %.2f\n", sonuc);
    }
    else if (islem == '-') {
        sonuc = x - y;
        printf("Sonuc = %.2f\n", sonuc);
    }
    else if (islem == '*') {
        sonuc = x * y;
        printf("Sonuc = %.2f\n", sonuc);
    }
    return 0;}
`)}`,
      aciklama: `Yazdırma satırı artık bir kez yazılır.${kod(String.raw`
#include <stdio.h>

float hesapla(float x, float y, char islem);

int main() {
    float x, y;
    char islem;
    printf("Iki sayi giriniz: ");
    scanf("%f %f", &x, &y);
    printf("Islem giriniz (+ - *): ");
    scanf(" %c", &islem);
    printf("Sonuc = %.2f\n", hesapla(x, y, islem));
    return 0;
}

float hesapla(float x, float y, char islem) {
    if (islem == '+') return x + y;
    if (islem == '-') return x - y;
    if (islem == '*') return x * y;
    return 0;
}
`)}Özgün program tanımadığı bir işlemde hiçbir şey yazmaz, bu sürüm 0.00 yazar. İstenirse main'de işlem önce denetlenebilir.`,
    },
    {
      id: "pr-c-robot-hareket", tip: "yaz", zorluk: 3, kavram: "u7-rastgele", sinav: sinavAdi("but26", 5),
      soru: "(0, 0) noktasındaki bir robot en fazla 5 hareket yapıyor. Her harekette gidilecek uzaklık d 0-10 metre, x ekseniyle yapılan açı θ 0-90 derece aralığında rastgele üretiliyor.\n\nHer hareketten sonra x ve y yönündeki yer değiştirmeleri yazdırınız. Robot merkezden 25 metre uzaklaşmışsa durdurunuz. Sonunda son konumu yazdırınız.\n\nÖrnek çıktı: \"Uzaklik = 8.57 m, Aci = 86.69 derece, dx = 0.50 m, dy = 8.56 m, Yeni konum: (9.23, 23.16)\"",
      aciklama: `Örnekteki değerler ondalıklı olduğu için rand() sonucu RAND_MAX'e bölünüp aralıkla çarpılır.${kod(String.raw`
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#define PI 3.14159265

int main()
{
    double x = 0, y = 0;
    int i;
    srand(time(NULL));
    for (i = 1; i <= 5; i++) {
        double d = 10.0 * rand() / RAND_MAX;
        double aci = 90.0 * rand() / RAND_MAX;
        double dx = d * cos(aci * PI / 180);
        double dy = d * sin(aci * PI / 180);
        x += dx;
        y += dy;
        printf("%d. hareket:\n", i);
        printf("  Uzaklik = %.2f m, Aci = %.2f derece\n", d, aci);
        printf("  dx = %.2f m, dy = %.2f m\n", dx, dy);
        printf("  Yeni konum: (%.2f, %.2f)\n", x, y);
        if (sqrt(x * x + y * y) >= 25)
            break;
    }
    printf("Robotun son konumu: (%.2f, %.2f)\n", x, y);
    return 0;
}
`)}`,
    },
  ]),
  ...turet(U, "u7-parca", [
    {
      id: "pr-t7-prototip", tip: "mcq", zorluk: 1,
      soru: "İki float alıp float döndüren ~ortalama~ fonksiyonunun prototipi hangisidir?",
      secenekler: ["~float ortalama(float a, float b);~", "~ortalama(float a, float b);~", "~void ortalama(float a, float b);~", "~float ortalama[float a, float b];~"],
      dogru: 0,
      aciklama: "Prototip: dönüş tipi, ad, parantez içinde parametreler ve sonunda noktalı virgül.",
    },
    {
      id: "pr-t7-void", tip: "tf", zorluk: 1,
      soru: "Dönüş tipi void olan bir fonksiyon çağırana değer döndürmez.",
      dogru: true,
      aciklama: "void fonksiyon iş yapar (ör. ekrana yazar) ama değer vermez; ~x = f();~ biçiminde kullanılamaz.",
    },
  ]),
  ...turet(U, "u7-deger", [
    {
      id: "pr-t7-kopya", tip: "num", zorluk: 2,
      soru: `Kodun çıktısı kaçtır?${kod(String.raw`
void arttir(int x) { x = x + 10; }

int main() {
    int x = 5;
    arttir(x);
    printf("%d", x);
    return 0;
}
`)}`,
      bosluklar: [["5±0"]],
      aciklama: "C'de parametreler kopyalanır; fonksiyon kendi x'ini değiştirir, main'deki x aynı kalır. Değişmesi için adresi (~&x~) gönderilmelidir.",
    },
    {
      id: "pr-t7-return-izle", tip: "num", zorluk: 2,
      soru: `~f(f(3))~ kaçtır?${kod(String.raw`
int f(int n) {
    if (n % 2 == 0)
        return n / 2;
    return 3 * n + 1;
}
`)}`,
      bosluklar: [["5±0"]],
      aciklama: "f(3) = 10 (tek). f(10) = 5 (çift). Fonksiyonda iki return var, her çağrıda biri çalışır.",
    },
    {
      id: "pr-t7-ozyineleme", tip: "num", zorluk: 3,
      soru: `~g(5)~ kaçtır?${kod(String.raw`
int g(int n) {
    if (n <= 1) return 1;
    return n + g(n - 2);
}
`)}`,
      bosluklar: [["9±0"]],
      aciklama: "g(5) = 5 + g(3) = 5 + 3 + g(1) = 5 + 3 + 1 = 9.",
    },
  ]),
  ...turet(U, "u7-yazma", [
    {
      id: "pr-t7-asal", tip: "yaz", zorluk: 2,
      soru: "Parametre olarak aldığı tam sayı asalsa 1, değilse 0 döndüren ~asalMi~ fonksiyonunu ve onu kullanan kısa bir main yazınız.",
      aciklama: `Bir bölen bulununca hemen return edilir. 2'den küçükler asal değildir.${kod(String.raw`
#include <stdio.h>

int asalMi(int n);

int main() {
    int n;
    printf("Sayi: ");
    scanf("%d", &n);
    printf(asalMi(n) ? "Asal\n" : "Asal degil\n");
    return 0;
}

int asalMi(int n) {
    int i;
    if (n < 2) return 0;
    for (i = 2; i <= n / i; i++)
        if (n % i == 0) return 0;
    return 1;
}
`)}`,
    },
  ]),
  ...turet(U, "u7-rastgele", [
    {
      id: "pr-t7-aralik", tip: "mcq", zorluk: 2,
      soru: "10 ile 90 (ikisi de dahil) arasında rastgele tam sayı üreten ifade hangisidir?",
      secenekler: ["~10 + rand() % 81~", "~rand() % 90~", "~10 + rand() % 90~", "~10 + rand() % 80~"],
      dogru: 0,
      aciklama: "Aralıkta 90 − 10 + 1 = 81 sayı var. ~rand() % 81~ 0-80 verir, 10 eklenince 10-90 olur.",
    },
    {
      id: "pr-t7-radyan", tip: "mcq", zorluk: 1,
      soru: "30 derecenin sinüsünü doğru hesaplayan ifade hangisidir?",
      secenekler: ["~sin(30 * PI / 180)~", "~sin(30)~", "~sin(30 * 180 / PI)~", "~sin(PI / 30)~"],
      dogru: 0,
      aciklama: "math.h'taki sin açıyı radyan olarak bekler; derece π/180 ile çarpılır.",
    },
    {
      id: "pr-t7-srand", tip: "mcq", zorluk: 2,
      soru: "~srand(time(NULL));~ satırı yazılmazsa ne olur?",
      secenekler: ["Her çalışmada aynı sayılar gelir", "rand her zaman sıfır verir", "Program derlenmez", "Sayılar negatif gelir"],
      dogru: 0,
      aciklama: "rand aynı başlangıç tohumundan hep aynı diziyi üretir; srand tohumu o anki saate göre değiştirir.",
    },
  ]),
];
