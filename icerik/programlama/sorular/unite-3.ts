// 3. ünite: Operatörler ve ifadeler
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 3;

export const unite3: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-sonuc-a", tip: "num", zorluk: 1, kavram: "u3-aritmetik", sinav: `${sinavAdi("vize24", 3)}a`,
      soru: "~sonuc = 10.0+2.0/1.0-2.0*2.0;~ ifadesinde sonuc değeri kaç olur?",
      bosluklar: [["8"]],
      aciklama: "Önce bölme ve çarpma: 2.0/1.0 = 2.0 ve 2.0·2.0 = 4.0. Sonra soldan sağa 10 + 2 − 4 = 8.0.",
    },
    {
      id: "pr-c-sonuc-b", tip: "yaz", zorluk: 3, kavram: "u3-aritmetik", sinav: `${sinavAdi("vize24", 3)}b`,
      soru: "~sonuc = 10.0+2.0/1.0-2.0*2.0;~ ifadesini parantezler yerleştirerek sonuç 9.0 olacak şekilde tekrar yazınız.",
      aciklama: "~sonuc = 10.0+2.0/((1.0-2.0)*2.0);~\n\nİçteki parantez −1.0, onun 2.0 ile çarpımı −2.0 olur. 2.0/(−2.0) = −1.0 ve 10.0 − 1.0 = 9.0.\n\nİpucu: 10'dan 9'a inmek için ikinci terimin −1 olması gerekir; bu da bölenin −2 olması demektir.",
    },
    {
      id: "pr-c-zincir", tip: "num", zorluk: 2, kavram: "u3-mantiksal", sinav: sinavAdi("vize25", 4),
      soru: `Aşağıdaki kodun çıktısı ne olur?${kod(String.raw`
int a = 4, b = 2, c = 1;
int sonuc = a > b > c;
printf("%d", sonuc);
`)}`,
      bosluklar: [["0±0"]],
      aciklama: "Karşılaştırma soldan sağa yapılır: ~a > b~ doğru, yani 1. Sonra ~1 > c~, yani 1 > 1 yanlış: 0. Matematikteki a > b > c için ~a > b && b > c~ yazılır.",
    },
  ]),
  ...turet(U, "u3-aritmetik", [
    {
      id: "pr-t3-oncelik", tip: "num", zorluk: 1,
      soru: "~int x = 2 + 3 * 4 - 6 / 2;~ satırından sonra x kaçtır?",
      bosluklar: [["11±0"]],
      aciklama: "3·4 = 12, 6/2 = 3; 2 + 12 − 3 = 11.",
    },
    {
      id: "pr-t3-donusum", tip: "mcq", zorluk: 2,
      soru: "~int a = 7, b = 2;~ iken 3.5 sonucunu hangisi verir?",
      secenekler: ["~(float) a / b~", "~a / b~", "~(float) (a / b)~", "~a % b~"],
      dogru: 0,
      aciklama: "Bölmeden önce taraflardan biri float olmalı. ~(float) (a / b)~ önce tam sayı bölmesini yapar, 3.0 verir.",
    },
  ]),
  ...turet(U, "u3-tamsayi", [
    {
      id: "pr-t3-bolme-mod", tip: "num", zorluk: 1,
      soru: "17 sayısı için aşağıdaki ifadelerin değerini yaz.\n\nBoşluk 1: ~17 / 5~, Boşluk 2: ~17 % 5~",
      bosluklar: [["3±0"], ["2±0"]],
      aciklama: "İki int bölününce kesirli kısım atılır: 3. Kalan: 17 − 3·5 = 2.",
    },
    {
      id: "pr-t3-son-basamak", tip: "mcq", zorluk: 1,
      soru: "Pozitif bir ~int n~ sayısının son basamağını hangisi verir?",
      secenekler: ["~n % 10~", "~n / 10~", "~n - 10~", "~10 % n~"],
      dogru: 0,
      aciklama: "10'a bölümden kalan son basamaktır; ~n / 10~ ise son basamağı atar. Basamak sayma ve basamak toplama sorularının temelidir.",
    },
    {
      id: "pr-t3-uc-uzeri", tip: "num", zorluk: 2,
      soru: "~float h = 4 / 3 * 3.0;~ satırından sonra h kaçtır?",
      bosluklar: [["3"]],
      aciklama: "~4 / 3~ iki int'in bölmesidir ve 1 verir; 1·3.0 = 3.0. Bu yüzden küre hacminde ~4.0/3.0~ yazılır.",
    },
  ]),
  ...turet(U, "u3-artirma", [
    {
      id: "pr-t3-on-son", tip: "num", zorluk: 2,
      soru: `Kod çalışınca değişkenler kaç olur?${kod(String.raw`
int a = 5, b, c;
b = a++;
c = ++a;
`)}Boşluk 1: a, Boşluk 2: b, Boşluk 3: c`,
      bosluklar: [["7±0"], ["5±0"], ["7±0"]],
      aciklama: "~a++~ önce eski değeri verir (b = 5), sonra a 6 olur. ~++a~ önce artırır: a = 7, c = 7.",
    },
    {
      id: "pr-t3-bilesik", tip: "num", zorluk: 1,
      soru: "~int x = 10; x -= 3; x *= 2;~ satırlarından sonra x kaçtır?",
      bosluklar: [["14±0"]],
      aciklama: "x = 10 − 3 = 7, sonra 7·2 = 14.",
    },
  ]),
  ...turet(U, "u3-mantiksal", [
    {
      id: "pr-t3-ve-veya", tip: "num", zorluk: 2,
      soru: "~int a = 3, b = 0;~ iken ifadelerin değerini (0 ya da 1) yaz.\n\nBoşluk 1: ~a && b~, Boşluk 2: ~a || b~, Boşluk 3: ~!a~",
      bosluklar: [["0±0"], ["1±0"], ["0±0"]],
      aciklama: "C'de sıfır dışındaki her değer doğrudur. a doğru, b yanlış: VE 0, VEYA 1, a'nın değili 0.",
    },
    {
      id: "pr-t3-kisa-devre", tip: "num", zorluk: 3,
      soru: `Kodun sonunda b kaçtır?${kod(String.raw`
int a = 0, b = 5;
if (a && b++)
    b = 100;
`)}`,
      bosluklar: [["5±0"]],
      aciklama: "a yanlış olduğu için ~&&~'in sonucu bellidir; sağ taraf (~b++~) hiç çalışmaz. b 5 kalır.",
    },
    {
      id: "pr-t3-esittir", tip: "mcq", zorluk: 1,
      soru: "Bir değişkenin 5'e eşit olup olmadığını sınayan ifade hangisidir?",
      secenekler: ["~x == 5~", "~x = 5~", "~x := 5~", "~x === 5~"],
      dogru: 0,
      aciklama: "~=~ atamadır; ~if (x = 5)~ yazılırsa x 5 olur ve koşul her zaman doğru çıkar.",
    },
  ]),
];
