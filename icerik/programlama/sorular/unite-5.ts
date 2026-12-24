// 5. ünite: Döngüler
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 5;

const ADIM = kod(String.raw`
int sayi, i = 1;
while (sayi > 0 && i <= 5) {
    if (sayi % 2 == 0)
        sayi = sayi / 2 + i;
    else if (sayi % 3 == 0)
        sayi = sayi - i * 2;
    else if (sayi % 5 == 0)
        sayi = sayi + 7;
    else
        sayi -= 3;
    printf("%d. adim: sayi = %d\n", i, sayi);
    if (sayi > 50)
        break;
    i++;
}
printf("Dongu sonlandi. son sayi = %d\n", sayi);
`);

export const unite5: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-adim-2", tip: "num", zorluk: 3, kavram: "u5-izleme", sinav: sinavAdi("vize25", 3),
      soru: `Aşağıdaki kod ilk atama **sayi = 2** ile çalıştırılırsa her adımda ekrana yazılan sayi değerlerini sırayla yazınız.${ADIM}Cevabı köşeli parantezle, boşlukla ayırarak yaz: [1 2 3]`,
      bosluklar: [["[2 3 -3]"]],
      aciklama: "- i = 1: 2 çift, 2/2 + 1 = 2\n- i = 2: 2 çift, 2/2 + 2 = 3\n- i = 3: 3 tek ve 3'e bölünür, 3 − 3·2 = −3\n\n−3 > 0 yanlış, döngü biter ve \"son sayi = -3\" yazılır.",
    },
    {
      id: "pr-c-adim-10", tip: "num", zorluk: 3, kavram: "u5-izleme", sinav: sinavAdi("vize25", 3),
      soru: `Aşağıdaki kod ilk atama **sayi = 10** ile çalıştırılırsa her adımda ekrana yazılan sayi değerlerini sırayla yazınız.${ADIM}Cevabı köşeli parantezle, boşlukla ayırarak yaz: [1 2 3]`,
      bosluklar: [["[6 5 12 10 10]"]],
      aciklama: "- i = 1: 10/2 + 1 = 6\n- i = 2: 6/2 + 2 = 5\n- i = 3: 5, 5'e bölünür, 5 + 7 = 12\n- i = 4: 12/2 + 4 = 10\n- i = 5: 10/2 + 5 = 10\n\ni = 6 olunca döngü biter, son sayi = 10.",
    },
    {
      id: "pr-c-islem-sonucu", tip: "num", zorluk: 3, kavram: "u5-izleme", sinav: sinavAdi("vize24", 6),
      soru: `Aşağıdaki program kaç satır çıktı verir ve **son** satırda hangi değerler yazar?${kod(String.raw`
int dizi[] = {2,2,4,7,2,9,5,1};
int a, b, i = 0;
for (a = 3, b = 2; a * b > 0;) {
    int sonuc = (a-- * dizi[i] + b * dizi[i+1]) / 2;
    if (sonuc <= 5)
        b += 2;
    else if (sonuc > 5)
        b += 6;
    else if (sonuc > 11)
        b += 1;
    printf("islem sonucu: %d'dur.a=%d ve b=%d oldu.\n", sonuc, a, b);
}
`)}Boşluk 1: satır sayısı, Boşluk 2: son satırda sonuc, Boşluk 3: son satırda a, Boşluk 4: son satırda b`,
      bosluklar: [["3±0"], ["11±0"], ["0±0"], ["16±0"]],
      aciklama: "i hiç değişmez, hep dizi[0] = 2 ve dizi[1] = 2 kullanılır. ~a--~ eski değeri verir, sonra azaltır.\n\n1. tur: (3·2 + 2·2)/2 = 5, a = 2, b = 4\n2. tur: (2·2 + 4·2)/2 = 6, a = 1, b = 10\n3. tur: (1·2 + 10·2)/2 = 11, a = 0, b = 16\n\na·b = 0 olunca döngü biter.",
    },
    {
      id: "pr-c-zengin", tip: "yaz", zorluk: 3, kavram: "u5-yazma", sinav: sinavAdi("vize24", 4),
      soru: "Kendisi hariç pozitif tam sayı bölenlerinin toplamı kendisinden büyük olan sayılara zengin (abundant) sayı denir. Örneğin 18 için 1+2+3+6+9 = 21 > 18'dir.\n\nKullanıcıdan bir tam sayı alan ve zengin olup olmadığını aşağıdaki gibi yazdıran C kodunu, satırların yanına açıklama ekleyerek yazınız.\n\n- \"Bölenlerin toplamı 21 olup 18'den büyük olduğu için 18 sayısı zengin bir sayıdır.\"\n- \"Bölenlerin toplamı 1 olup 17'den küçük olduğu için 17 sayısı zengin bir sayı değildir.\"",
      aciklama: `1'den n/2'ye kadar her sayı denenir; kalansız bölenler toplanır.${kod(String.raw`
#include <stdio.h>
int main()
{
    int n, i, toplam = 0;          // toplam sifirdan baslar
    printf("Bir sayi giriniz: ");
    scanf("%d", &n);               // sayiyi oku
    for (i = 1; i <= n / 2; i++)   // n'nin yarisindan buyuk bolen olmaz
        if (n % i == 0)            // kalansiz boluyorsa
            toplam += i;           // toplama ekle
    if (toplam > n)                // zengin sayi kosulu
        printf("Bolenlerin toplami %d olup %d'den buyuk oldugu icin %d sayisi zengin bir sayidir.\n", toplam, n, n);
    else
        printf("Bolenlerin toplami %d olup %d'den kucuk oldugu icin %d sayisi zengin bir sayi degildir.\n", toplam, n, n);
    return 0;
}
`)}Not: 6 gibi mükemmel sayılarda toplam sayıya eşittir; bu kod onları da "zengin değil" sayar.`,
    },
    {
      id: "pr-c-basamak", tip: "yaz", zorluk: 2, kavram: "u5-yazma", sinav: sinavAdi("vize25", 5),
      soru: "Girilen bir sayının basamak sayısını döngü kullanarak bulan C kodunu yazınız.\n\n1. Kullanıcının bir sayı girmesini isteyiniz.\n2. Girilen sayı negatifse pozitif yapınız.\n3. Döngü içinde sayının sırasıyla 10'un katlarından (10, 100, 1000...) küçük olup olmadığını kontrol ediniz; küçük olduğu kata göre basamak sayısını belirleyiniz.\n4. Ekrana yazdırınız. Örnek: \"1245 sayısı 4 basamaklıdır.\"",
      aciklama: `sinir 10, 100, 1000... diye büyür; sayı sinirdan küçük olunca durulur.${kod(String.raw`
#include <stdio.h>
int main()
{
    int sayi, pozitif, basamak = 1;
    long long sinir = 10;
    printf("Bir sayi giriniz: ");
    scanf("%d", &sayi);
    pozitif = sayi < 0 ? -sayi : sayi;
    while (pozitif >= sinir) {
        sinir *= 10;
        basamak++;
    }
    printf("%d sayisi %d basamaklidir.\n", sayi, basamak);
    return 0;
}
`)}`,
    },
  ]),
  ...turet(U, "u5-izleme", [
    {
      id: "pr-t5-toplam", tip: "num", zorluk: 1,
      soru: `Kodun çıktısı kaçtır?${kod(String.raw`
int i, t = 0;
for (i = 1; i <= 10; i += 3)
    t += i;
printf("%d", t);
`)}`,
      bosluklar: [["22±0"]],
      aciklama: "i = 1, 4, 7, 10 değerlerini alır: 1 + 4 + 7 + 10 = 22.",
    },
    {
      id: "pr-t5-ic-ice", tip: "num", zorluk: 2,
      soru: `Ekrana kaç yıldız yazılır?${kod(String.raw`
int i, j;
for (i = 1; i <= 4; i++)
    for (j = 1; j <= i; j++)
        printf("*");
`)}`,
      bosluklar: [["10±0"]],
      aciklama: "İçteki döngü sırayla 1, 2, 3, 4 kez döner: toplam 10.",
    },
    {
      id: "pr-t5-basamak-toplam", tip: "num", zorluk: 2,
      soru: `Kodun çıktısı kaçtır?${kod(String.raw`
int n = 4725, t = 0;
while (n > 0) {
    t += n % 10;
    n /= 10;
}
printf("%d", t);
`)}`,
      bosluklar: [["18±0"]],
      aciklama: "Her turda son basamak toplanıp atılır: 5 + 2 + 7 + 4 = 18.",
    },
    {
      id: "pr-t5-son-deger", tip: "num", zorluk: 2,
      soru: "~for (i = 0; i < 3; i++);~ döngüsü bittikten sonra i kaçtır?",
      bosluklar: [["3±0"]],
      aciklama: "Döngü, koşul bozulunca biter; koşulu bozan ilk değer 3'tür. 2025-2026 bütünlemesinde \"i = ?\" diye sorulan değer de budur.",
    },
  ]),
  ...turet(U, "u5-tur", [
    {
      id: "pr-t5-do-while", tip: "mcq", zorluk: 1,
      soru: "Koşulu baştan yanlış olsa bile gövdesi en az bir kez çalışan döngü hangisidir?",
      secenekler: ["do-while", "while", "for", "iç içe for"],
      dogru: 0,
      aciklama: "do-while koşulu sonda denetler.",
    },
    {
      id: "pr-t5-do-izle", tip: "num", zorluk: 2,
      soru: `Kodun çıktısı kaçtır?${kod(String.raw`
int x = 20;
do {
    x -= 7;
} while (x > 100);
printf("%d", x);
`)}`,
      bosluklar: [["13±0"]],
      aciklama: "Gövde koşula bakılmadan bir kez çalışır: 20 − 7 = 13. Koşul yanlış, döngü biter.",
    },
  ]),
  ...turet(U, "u5-kontrol", [
    {
      id: "pr-t5-continue", tip: "num", zorluk: 2,
      soru: `Ekrana yazılan sayıları sırayla yaz (köşeli parantezle, boşlukla ayırarak).${kod(String.raw`
int i;
for (i = 1; i <= 8; i++) {
    if (i % 2 == 0) continue;
    if (i == 7) break;
    printf("%d ", i);
}
`)}`,
      bosluklar: [["[1 3 5]"]],
      aciklama: "continue çift sayıları atlar, break 7'ye gelince döngüyü bitirir.",
    },
    {
      id: "pr-t5-sonsuz", tip: "mcq", zorluk: 1,
      soru: "Aşağıdakilerden hangisi sonsuz döngüdür?",
      secenekler: ["~for (;;) { }~", "~while (0) { }~", "~for (i = 0; i < 5; i++) { }~", "~do { } while (0);~"],
      dogru: 0,
      aciklama: "for'da koşul boş bırakılırsa hep doğru sayılır. Kod çözümlerinde break ile çıkmak için kullanılır.",
    },
  ]),
  ...turet(U, "u5-yazma", [
    {
      id: "pr-t5-faktoriyel", tip: "yaz", zorluk: 2,
      soru: "Kullanıcıdan alınan n sayısının faktöriyelini döngüyle hesaplayıp yazdıran C programını yazınız. Negatif sayı girilirse uyarı veriniz.",
      aciklama: `Çarpım 1'den başlar; 0'dan başlasaydı sonuç hep 0 olurdu.${kod(String.raw`
#include <stdio.h>
int main()
{
    int n, i;
    long long f = 1;
    printf("n: ");
    scanf("%d", &n);
    if (n < 0) {
        printf("Negatif sayinin faktoriyeli yoktur.\n");
        return 0;
    }
    for (i = 2; i <= n; i++)
        f *= i;
    printf("%d! = %lld\n", n, f);
    return 0;
}
`)}`,
    },
  ]),
];
