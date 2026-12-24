// 8. ünite: İşaretçiler, bellek ve dosyalar
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 8;

export const unite8: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-dinamik", tip: "tf", zorluk: 1, kavram: "u8-bellek", sinav: sinavAdi("final25", 1),
      soru: "C'de dinamik bellek ile kullanıcının kontrolünde bellek kullanımı yapılabilir.",
      dogru: true,
      aciklama: "malloc, calloc ve realloc ile çalışma sırasında bellek ayrılır, free ile geri verilir; ne zaman ve ne kadar ayrılacağına program karar verir.",
    },
    {
      id: "pr-c-uc-mod", tip: "tf", zorluk: 1, kavram: "u8-dosya", sinav: sinavAdi("final25", 1),
      soru: "Dosyalarla üç modda işlemler yapılabilir.",
      dogru: true,
      aciklama: "Temel modlar okuma (~\"r\"~), yazma (~\"w\"~) ve eklemedir (~\"a\"~). Bunların ~+~ ve ~b~ ekli çeşitleri de vardır (~\"r+\"~, ~\"rb\"~).",
    },
    {
      id: "pr-c-r-mod", tip: "tf", zorluk: 1, kavram: "u8-dosya", sinav: sinavAdi("final26", 1),
      soru: "Bir .txt dosyası 'r' modunda açıldığında sadece okuma yapılır.",
      dogru: true,
      aciklama: "Yazmak için ~\"w\"~, ~\"a\"~ ya da ~\"r+\"~ gerekir. Dosya yoksa ~\"r\"~ ile fopen NULL döner.",
    },
    {
      id: "pr-c-isaretci-int", tip: "tf", zorluk: 1, kavram: "u8-isaretci", sinav: sinavAdi("but25", 1),
      soru: "İşaretçiler sadece tam sayı türündeki değişkenlere işaret edebilir.",
      dogru: false,
      aciklama: "Her türün işaretçisi olur: ~float *~, ~char *~, ~struct ogrenci *~, hatta fonksiyon işaretçisi.",
    },
    {
      id: "pr-c-isaretci-artir", tip: "tf", zorluk: 2, kavram: "u8-aritmetik", sinav: sinavAdi("but26", 1),
      soru: "İşaretçilerde ++ operatörü normal sayılardakinden farklı çalışır.",
      dogru: true,
      aciklama: "Adres 1 değil, gösterdiği türün boyutu kadar artar: ~int *p~ için ~p++~ adresi genellikle 4 byte ilerletir, yani bir sonraki elemana geçer.",
    },
    {
      id: "pr-c-hafiza-bir", tip: "tf", zorluk: 3, kavram: "u8-bellek", sinav: sinavAdi("final26", 1),
      soru: "C'de bir hafıza bölümü **her zaman** en fazla bir değişken/dizi için ayrılır.",
      dogru: false,
      aciklama: "union üyeleri aynı bellek bölümünü paylaşır; ayrıca bir işaretçi başka bir değişkenin yerini gösterebilir.",
    },
    {
      id: "pr-c-ptr-25", tip: "num", zorluk: 3, kavram: "u8-aritmetik", sinav: sinavAdi("final25", 3),
      soru: `Programın sonunda dizinin yeni hali ne olarak yazılır? Köşeli parantezle, boşlukla ayırarak yaz.${kod(String.raw`
int numbers[5] = {1, 2, 3, 4, 5};
int i;
int *ptr = numbers;

for (i = 0; i < 5; i++) {
    *(ptr + i) = *(ptr - i + 4) * 2;
}

for (i = 0; i < 5; i++) {
    printf("%d ", *(ptr + i));
}
`)}`,
      bosluklar: [["[10 8 6 16 20]"]],
      aciklama: "Her eleman, karşısındaki elemanın 2 katı olur; ama dizi yerinde değiştiği için sonraki adımlar yeni değerleri okur.\n\n- i = 0: 5·2 = 10\n- i = 1: 4·2 = 8\n- i = 2: 3·2 = 6\n- i = 3: numbers[1] artık 8, 8·2 = 16\n- i = 4: numbers[0] artık 10, 10·2 = 20",
    },
    {
      id: "pr-c-ptr-b25", tip: "num", zorluk: 3, kavram: "u8-aritmetik", sinav: sinavAdi("but25", 3),
      soru: `Programın çıktısı ne olur? İki satırı köşeli parantezle, boşlukla ayırarak yaz.${kod(String.raw`
int numbers[5] = {1, 3, 5, 7, 11};
int i, j, k, *ptr2, *ptr3;
int *ptr = numbers;
j = 3; k = 5;
numbers[1]=j; numbers[2]=k;
ptr2 = &j; ptr3 = &k;
*ptr3 = *ptr2;
numbers[4]=j; numbers[3]=k++;
for (i = 0; i < 5; i++)
    printf("%d ", *(ptr + i));      // Orijinal dizi
for (i = 0; i < 5; i++)
    *(ptr + i) = *(ptr + i) + (*(ptr + (4 - i)) % 3);
for (i = 0; i < 5; i++)
    printf("%d ", *(ptr + i));      // Guncellenmis dizi
`)}Boşluk 1: Orijinal dizi, Boşluk 2: Güncellenmiş dizi`,
      bosluklar: [["[1 3 5 3 3]"], ["[1 3 7 3 4]"]],
      aciklama: "~*ptr3 = *ptr2~ ile k = 3 olur. numbers[4] = 3; ~k++~ önce eski değeri verdiği için numbers[3] = 3. Dizi: 1 3 5 3 3.\n\nGüncelleme:\n- i = 0: 1 + 3 % 3 = 1\n- i = 1: 3 + 3 % 3 = 3\n- i = 2: 5 + 5 % 3 = 7\n- i = 3: 3 + 3 % 3 = 3\n- i = 4: 3 + 1 % 3 = 4",
    },
    {
      id: "pr-c-ptr-26", tip: "num", zorluk: 3, kavram: "u8-aritmetik", sinav: sinavAdi("final26", 3),
      soru: `Programın sonunda dizinin yeni hali ne olarak yazılır? Köşeli parantezle, boşlukla ayırarak yaz.${kod(String.raw`
int arr[5] = {3, 6, 9, 12, 15};
int i;
int *p = arr;
for (i = 0; i < 5; i++) {
    if (*(p + i) > *(p + 4 - i)) {
        *(p + i) = *(p + i) - *(p + 4 - i) + 1;
    } else {
        *(p + i) = *(p + 4 - i) - *(p + i) - 1;
    }
}
for (i = 0; i < 5; i++)
    printf("%d ", *(p + i));
`)}`,
      bosluklar: [["[11 5 -1 8 5]"]],
      aciklama: "- i = 0: 3 > 15 yanlış, 15 − 3 − 1 = 11\n- i = 1: 6 > 12 yanlış, 12 − 6 − 1 = 5\n- i = 2: 9 > 9 yanlış, 9 − 9 − 1 = −1\n- i = 3: 12 > 5 (yeni değer) doğru, 12 − 5 + 1 = 8\n- i = 4: 15 > 11 doğru, 15 − 11 + 1 = 5",
    },
    {
      id: "pr-c-ptr-b26", tip: "num", zorluk: 3, kavram: "u8-isaretci", sinav: sinavAdi("but26", 4),
      soru: `Program çalıştırıldığında değişkenlerin değeri ne olur?${kod(String.raw`
int a = 2, b = 5, c = 3, d = 0, e = 1, i, dizi[3]={2, 4, 5};
int *p1 = &a;
int *p2 = &b;
int *p3 = dizi;
for (i = 0; i < 3; i++) {
    (*p1) += i;
    (*p2) -= 1;
    if (a % 2 == 0)
        c += *p2;
    else {
        d += *p1;
    }
    e = a + b;
    *p3 = dizi[i] + i;
    p3++;
}
`)}Boşluk 1: a, Boşluk 2: b, Boşluk 3: c, Boşluk 4: d, Boşluk 5: e, Boşluk 6: dizi (köşeli parantezle), Boşluk 7: i`,
      bosluklar: [["5±0"], ["2±0"], ["7±0"], ["8±0"], ["7±0"], ["[2 5 7]"], ["3±0"]],
      aciklama: "p1 a'yı, p2 b'yi gösterir.\n\n- i = 0: a = 2, b = 4; a çift, c = 7; e = 6; dizi[0] = 2\n- i = 1: a = 3, b = 3; a tek, d = 3; e = 6; dizi[1] = 5\n- i = 2: a = 5, b = 2; a tek, d = 8; e = 7; dizi[2] = 7\n\nDöngü i = 3 olunca biter.",
    },
  ]),
  ...turet(U, "u8-isaretci", [
    {
      id: "pr-t8-adres-deger", tip: "mcq", zorluk: 1,
      soru: "~int x = 5, *p = &x;~ iken x'in değerini 9 yapan satır hangisidir?",
      secenekler: ["~*p = 9;~", "~p = 9;~", "~&p = 9;~", "~p = &9;~"],
      dogru: 0,
      aciklama: "~p~ adrestir, ~*p~ o adresteki değerdir. ~*p = 9~, x'e 9 yazar.",
    },
    {
      id: "pr-t8-takas", tip: "yaz", zorluk: 2,
      soru: "İki int değişkenin değerlerini yer değiştiren ~takas~ fonksiyonunu ve main'den çağrısını yazınız.",
      aciklama: `Parametreler kopyalandığı için adresler gönderilir.${kod(String.raw`
#include <stdio.h>

void takas(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}

int main() {
    int x = 3, y = 8;
    takas(&x, &y);
    printf("%d %d\n", x, y);   // 8 3
    return 0;
}
`)}`,
    },
    {
      id: "pr-t8-iki-isaretci", tip: "num", zorluk: 2,
      soru: `Kodun sonunda değerler kaç olur?${kod(String.raw`
int a = 4, b = 7;
int *p = &a, *q = &b;
*p = *q;
q = p;
*q = 1;
`)}Boşluk 1: a, Boşluk 2: b`,
      bosluklar: [["1±0"], ["7±0"]],
      aciklama: "~*p = *q~ ile a = 7. ~q = p~ ile q da a'yı gösterir; ~*q = 1~ a'yı 1 yapar. b değişmez.",
    },
  ]),
  ...turet(U, "u8-aritmetik", [
    {
      id: "pr-t8-esdeger", tip: "mcq", zorluk: 1,
      soru: "~int a[5], *p = a;~ iken ~a[3]~ ile aynı elemanı veren ifade hangisidir?",
      secenekler: ["~*(p + 3)~", "~*p + 3~", "~p + 3~", "~&p[3]~"],
      dogru: 0,
      aciklama: "~*p + 3~ ise a[0]'ın değerine 3 ekler; ~p + 3~ ve ~&p[3]~ adrestir.",
    },
    {
      id: "pr-t8-artir-oku", tip: "num", zorluk: 3,
      soru: `Kodun sonunda değerler kaçtır?${kod(String.raw`
int a[4] = {10, 20, 30, 40};
int *p = a, x, y;
x = *p++;
y = *++p;
`)}Boşluk 1: x, Boşluk 2: y`,
      bosluklar: [["10±0"], ["30±0"]],
      aciklama: "~*p++~ önce a[0]'ı verir, sonra p a[1]'e geçer. ~*++p~ önce a[2]'ye ilerler, sonra okur: 30.",
    },
  ]),
  ...turet(U, "u8-bellek", [
    {
      id: "pr-t8-malloc", tip: "mcq", zorluk: 2,
      soru: "n elemanlı bir int dizisi için dinamik bellek ayıran satır hangisidir?",
      secenekler: ["~p = malloc(n * sizeof(int));~", "~p = malloc(int, n);~", "~p = free(n * sizeof(int));~", "~int p[n] = malloc();~"],
      dogru: 0,
      aciklama: "malloc byte sayısı ister. Ayrılamazsa NULL döner; iş bitince ~free(p);~ çağrılır.",
    },
    {
      id: "pr-t8-sizinti", tip: "mcq", zorluk: 1,
      soru: "malloc ile ayrılan bellek free ile geri verilmezse ne oluşur?",
      secenekler: ["Bellek sızıntısı", "Sözdizimi hatası", "Dosya hatası", "Sıfıra bölme"],
      dogru: 0,
      aciklama: "Program sürdükçe kullanılmayan bellek birikir (memory leak).",
    },
  ]),
  ...turet(U, "u8-dosya", [
    {
      id: "pr-t8-w-mod", tip: "mcq", zorluk: 2,
      soru: "İçinde veri olan bir dosya ~fopen(\"veri.txt\", \"w\")~ ile açılırsa ne olur?",
      secenekler: ["Eski içerik silinir", "Yazılanlar sona eklenir", "Dosya yalnızca okunur", "fopen her zaman NULL döner"],
      dogru: 0,
      aciklama: "~\"w\"~ dosyayı sıfırdan yazar. Sona eklemek için ~\"a\"~ kullanılır.",
    },
    {
      id: "pr-t8-null", tip: "mcq", zorluk: 2,
      soru: "Dosya açıldıktan hemen sonra hangi denetim yapılmalıdır?",
      secenekler: ["İşaretçinin NULL olup olmadığı", "Dosyanın kaç satır olduğu", "Dosya adının uzunluğu", "Dosyanın kapatılıp kapatılmadığı"],
      dogru: 0,
      aciklama: "fopen başarısızsa NULL döner; denetlenmeden okunursa program çöker. İş bitince ~fclose~ ile kapatılır.",
    },
  ]),
];
