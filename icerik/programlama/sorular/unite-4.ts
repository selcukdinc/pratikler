// 4. ünite: Karar yapıları
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 4;

export const unite4: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-dogru-yanlis", tip: "mcq", zorluk: 2, kavram: "u4-if", sinav: sinavAdi("vize25", 4),
      soru: `Aşağıdaki kod parçasının çıktısı ne olur?${kod(String.raw`
int a = 5, b = 10, c = 0;
if (a > 2 && b < 5 || !c)
    printf("Dogru");
else
    printf("Yanlis");
`)}`,
      secenekler: ["Dogru", "Yanlis", "DogruYanlis", "Hata verir"],
      dogru: 0,
      aciklama: "~&&~, ~||~'den önce yapılır: (5 > 2 && 10 < 5) yanlış. c = 0 olduğu için ~!c~ doğru. yanlış || doğru = doğru.",
    },
    {
      id: "pr-c-uclu", tip: "num", zorluk: 2, kavram: "u4-uclu", sinav: sinavAdi("vize25", 4),
      soru: `Aşağıdaki kod parçasının çıktısı ne olur?${kod(String.raw`
int a = 5, b = 3;
printf("%d", a > b + 2 ? a - b : b - a);
`)}`,
      bosluklar: [["-2±0"]],
      aciklama: "Toplama karşılaştırmadan önce yapılır: 5 > 3 + 2, yani 5 > 5 yanlış. İki noktadan sonraki kısım çalışır: b − a = −2.",
    },
  ]),
  ...turet(U, "u4-if", [
    {
      id: "pr-t4-asil-else", tip: "mcq", zorluk: 3,
      soru: `Kodun çıktısı ne olur?${kod(String.raw`
int x = 3, y = 8;
if (x > 5)
    if (y > 5)
        printf("A");
    else
        printf("B");
printf("C");
`)}`,
      secenekler: ["C", "BC", "AC", "B"],
      dogru: 0,
      aciklama: "else en yakın if'e aittir, yani içteki ~if (y > 5)~'e. Dıştaki koşul yanlış olduğu için içteki if-else hiç çalışmaz; yalnızca C yazılır.",
    },
    {
      id: "pr-t4-erisilmez", tip: "mcq", zorluk: 2,
      soru: `Bu kodda hangi dal **hiçbir** sonuc değeri için çalışmaz?${kod(String.raw`
if (sonuc <= 5)
    b += 2;
else if (sonuc > 5)
    b += 6;
else if (sonuc > 11)
    b += 1;
`)}`,
      secenekler: ["~b += 1~", "~b += 2~", "~b += 6~", "Hepsi çalışabilir"],
      dogru: 0,
      sabit: true,
      aciklama: "Bir sayı ya 5'ten küçük eşittir ya da 5'ten büyük; ilk iki koşul bütün durumları kapsar. 2024 vizesindeki çıktı sorusunun tuzağı budur.",
    },
    {
      id: "pr-t4-not", tip: "mcq", zorluk: 2,
      soru: `~not = 85~ için çıktı ne olur?${kod(String.raw`
if (not >= 50) printf("G");
if (not >= 70) printf("I");
else printf("Z");
if (not >= 90) printf("P");
`)}`,
      secenekler: ["GI", "G", "GIP", "GIZ"],
      dogru: 0,
      aciklama: "Üç if birbirinden bağımsızdır: ilki doğru (G), ikincisi doğru (I, else atlanır), üçüncüsü yanlış.",
    },
    {
      id: "pr-t4-buyuk", tip: "yaz", zorluk: 1,
      soru: "Kullanıcıdan iki tam sayı alıp büyük olanı yazan, eşitlerse \"Sayılar eşit\" yazan C programını yazınız.",
      aciklama: `Üç durum var: eşit, birinci büyük, ikinci büyük.${kod(String.raw`
#include <stdio.h>
int main()
{
    int a, b;
    printf("Iki sayi giriniz: ");
    scanf("%d %d", &a, &b);
    if (a == b)
        printf("Sayilar esit\n");
    else if (a > b)
        printf("Buyuk sayi: %d\n", a);
    else
        printf("Buyuk sayi: %d\n", b);
    return 0;
}
`)}`,
    },
  ]),
  ...turet(U, "u4-uclu", [
    {
      id: "pr-t4-mutlak", tip: "mcq", zorluk: 1,
      soru: "x'in mutlak değerini veren ifade hangisidir?",
      secenekler: ["~x < 0 ? -x : x~", "~x < 0 ? x : -x~", "~x > 0 ? -x : x~", "~x ? -x : x~"],
      dogru: 0,
      aciklama: "Koşul doğruysa soru işaretinden sonraki, yanlışsa iki noktadan sonraki değer alınır. Negatifse işareti değiştirilir.",
    },
    {
      id: "pr-t4-cift-tek", tip: "num", zorluk: 1,
      soru: "~int n = 7; int s = n % 2 == 0 ? n / 2 : 3 * n + 1;~ satırlarından sonra s kaçtır?",
      bosluklar: [["22±0"]],
      aciklama: "7 tek olduğu için koşul yanlış: 3·7 + 1 = 22.",
    },
  ]),
  ...turet(U, "u4-switch", [
    {
      id: "pr-t4-switch-dusme", tip: "mcq", zorluk: 2,
      soru: `~x = 2~ için çıktı ne olur?${kod(String.raw`
switch (x) {
    case 1: printf("A");
    case 2: printf("B");
    case 3: printf("C"); break;
    default: printf("D");
}
`)}`,
      secenekler: ["BC", "B", "BCD", "ABC"],
      dogru: 0,
      aciklama: "case 2'de break olmadığı için case 3'e düşülür ve C de yazılır; oradaki break switch'ten çıkarır.",
    },
    {
      id: "pr-t4-switch-tip", tip: "mcq", zorluk: 2,
      soru: "switch ile aşağıdaki türlerden hangisi **kullanılamaz**?",
      secenekler: ["float", "int", "char", "enum"],
      dogru: 0,
      aciklama: "switch ifadesi tam sayı türünde olmalıdır; char ve enum da tam sayı sayılır.",
    },
  ]),
];
