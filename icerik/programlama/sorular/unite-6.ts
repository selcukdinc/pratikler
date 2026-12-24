// 6. ünite: Diziler ve string'ler
import { kod, sinav, sinavAdi, turet, type Soru } from "./yardimci.ts";

const U = 6;

export const unite6: Soru[] = [
  ...sinav(U, [
    {
      id: "pr-c-birlestir-1", tip: "fill", zorluk: 2, kavram: "u6-string", sinav: sinavAdi("final25", 2),
      soru: `Program iki string alır; uzunlukları farklıysa kısa olanın sonuna, uzun olandan **kısa string'in uzunluğu kadar** karakter ekler. Eşitse alfabetik olarak önce geleni öne yazar. İlk yarıdaki boşlukları doldurunuz.${kod(String.raw`
#include <stdio.h>
#include <...1...>
int main() {
    ...2... str1[100], str2[100], result[200];
    ...3... len1, len2;
    fgets(str1, 100, stdin);
    fgets(str2, 100, stdin);
    // Yeni satir karakterini temizle
    str1[strcspn(str1, "\n")] = 0;
    str2[strcspn(str2, "\n")] = 0;
    len1 = ...4...(str1);
    len2 = ...4...(str2);
`)}Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk`,
      bosluklar: [["string.h"], ["char"], ["int", "size_t"], ["strlen"]],
      aciklama: "strlen, strcpy, strncat ve strcmp ~string.h~ içindedir. String'ler char dizisidir; uzunluklar tam sayıdır.",
    },
    {
      id: "pr-c-birlestir-2", tip: "fill", zorluk: 3, kavram: "u6-string", sinav: sinavAdi("final25", 2),
      soru: `Aynı programın ikinci yarısındaki boşlukları doldurunuz: uzunlukları farklıysa kısa string'in sonuna, uzun olandan kısa string'in uzunluğu kadar eklenir.${kod(String.raw`
    ...1... (len1 > len2) {
        strncat(str2, str1, ...2...);
        strcpy(result, ...3...);
    } else if (len2 > len1) {
        strncat(str1, str2, ...4...);
        strcpy(result, str1);
    } else {
        if (strcmp(str1, str2) < ...5...) {
            strcpy(result, str1);
            strcat(result, str2);
        } else {
            strcpy(result, str2);
            strcat(result, str1);
        }
    }
    printf("Birlestirilmis string: %s\n", result);
    return 0;
}
`)}Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk`,
      bosluklar: [["if"], ["len2"], ["str2"], ["len1"], ["0"]],
      aciklama: "~len1 > len2~ ise kısa olan str2'dir: sonuna str1'den len2 karakter eklenir ve sonuç str2'den kopyalanır. Diğer dalda tersidir. ~strcmp~ ilk string alfabetik olarak önceyse negatif döner.",
    },
    {
      id: "pr-c-sesli", tip: "yaz", zorluk: 3, kavram: "u6-string", sinav: sinavAdi("but25", 2),
      soru: `Aşağıdaki program bir cümledeki sesli harfleri saymaktadır. Noktalı kısımları doldurunuz, ayrıca koddaki hata ve eksikleri bulup düzeltiniz.${kod(String.raw`
include <stdio.h>
#include <......>

int main {
    .... ....[100];
    int sesli HarfSayisi = .......
    int i;
    printf("Bir cümle giriniz: ");
    ......(str);

    for (i = 0; str[i] != .....; i++)
        char c = tolower(str[i]);
        if (c == 'a' || c == 'e' || c == 'ı' || C == 'i' || c == 'o' || c == 'ö' || c == 'u' || c == 'ü') {
            sesliHarfSayisi.....;
        }
    }

    .....("Cümledeki sesli harf sayısı: d\n", sesliHarfSayisi);

    return
}
`)}`,
      aciklama: `Hatalar: ~#include~'daki ~#~ yok; ~main~'den sonra ~()~ yok; ~sesli HarfSayisi~ boşluklu; for'un ~{~'i yok; koşulda ~C~ büyük yazılmış; printf'te ~%d~ yerine ~d~ var; ~return 0;~ olmalı.\n\nBoşluklar: ~ctype.h~ (tolower için), ~char str~, ~0;~, ~gets~, ~'\\0'~, ~++~, ~printf~.${kod(String.raw`
#include <stdio.h>
#include <ctype.h>

int main() {
    char str[100];
    int sesliHarfSayisi = 0;
    int i;
    printf("Bir cumle giriniz: ");
    fgets(str, 100, stdin);

    for (i = 0; str[i] != '\0'; i++) {
        char c = tolower(str[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            sesliHarfSayisi++;
        }
    }

    printf("Cumledeki sesli harf sayisi: %d\n", sesliHarfSayisi);
    return 0;
}
`)}Sınavdaki ~......(str);~ boşluğuna ~gets~ uyar; ama gets dizinin boyunu denetlemediği için C11'de dilden çıkarıldı, doğrusu ~fgets~'tir. UTF-8 kullanan derleyicilerde ı, ö, ü tek char'a sığmaz; bu yüzden örnek çözümde yalnızca İngilizce sesli harfler var.`,
    },
    {
      id: "pr-c-ortak", tip: "fill", zorluk: 2, kavram: "u6-string", sinav: sinavAdi("final26", 2),
      soru: `Program iki string'in baştan aynı olan harflerini atlayıp farklı kısımlarını birleştirir (kapi ve kale için "pile"). Boşlukları doldurunuz.${kod(String.raw`
    ...1... i = 0;
    ...2...(str1, 100, stdin);
    ...2...(str2, 100, stdin);
    str1[strcspn(str1, "\n")] = '\0';
    str2[strcspn(str2, "\n")] = '\0';
    // Ortak kismi gec
    while (str1[i] != '\0' && str2[i] != '\0' && str1[i] ...3... str2[i]) {
        i++; }
    // Farkli kisimlari birlestir
    ...4...(result, &str1[i]);   // i. elemandan sonrasini kopyala
    ...5...(result, &str2[i]);   // i. elemandan sonrasini ekle
    printf("Farkli kisimlarin birlesimi: ...6...\n", result);
`)}Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk, Boşluk 6: 6. boşluk`,
      bosluklar: [["int"], ["fgets"], ["=="], ["strcpy"], ["strcat"], ["%s"]],
      aciklama: "Harfler aynı oldukça i ilerler. ~&str1[i]~, i. harften başlayan string'dir: önce strcpy ile kopyalanır, sonra strcat ile arkasına eklenir.",
    },
    {
      id: "pr-c-kelime-sirala", tip: "fill", zorluk: 3, kavram: "u6-sirala", sinav: sinavAdi("but26", 2),
      soru: `Program 5 kelimeyi uzunluğuna, uzunluklar eşitse alfabeye göre sıralar. Boşlukları doldurunuz.${kod(String.raw`
    ...1... kelimeler[5][50], temp[50];
    int i, j;
    for (i = 0; i < 5; i++) {
        printf("%d. kelimeyi giriniz: ", ...2...);
        scanf("%s", kelimeler[i]); }
    for (i = 0; i < 4; i++) {
        for (j = i + 1; j < 5; j++) {
            if (...3...(kelimeler[i]) > ...3...(kelimeler[j])) {
                strcpy(...4..., kelimeler[i]);
                strcpy(kelimeler[i], kelimeler[j]);
                strcpy(kelimeler[j], temp);
            }
            else if (strlen(kelimeler[i]) == strlen(kelimeler[j]) &&
                     ...5...(kelimeler[i], kelimeler[j]) > 0) {
                strcpy(temp, kelimeler[i]);
                strcpy(kelimeler[i], kelimeler[j]);
                strcpy(kelimeler[j], temp);
            } } }
`)}Boşluk 1: 1. boşluk, Boşluk 2: 2. boşluk, Boşluk 3: 3. boşluk, Boşluk 4: 4. boşluk, Boşluk 5: 5. boşluk`,
      bosluklar: [["char"], ["i + 1", "i+1", "1+i"], ["strlen"], ["temp"], ["strcmp"]],
      aciklama: "Yer değiştirme üç kopyayla yapılır: i'deki temp'e, j'deki i'ye, temp j'ye. strcmp > 0 ise i'deki kelime alfabetik olarak sonradır, yer değiştirir.",
    },
  ]),
  ...turet(U, "u6-dizi", [
    {
      id: "pr-t6-son-eleman", tip: "mcq", zorluk: 1,
      soru: "~int a[10];~ dizisinin son elemanı hangisidir?",
      secenekler: ["~a[9]~", "~a[10]~", "~a[11]~", "~a[-1]~"],
      dogru: 0,
      aciklama: "İndeksler 0'dan başlar. ~a[10]~ dizinin dışıdır; derleyici uyarmaz, davranış tanımsızdır.",
    },
    {
      id: "pr-t6-kaydir", tip: "num", zorluk: 2,
      soru: `Döngüden sonra dizinin elemanlarını sırayla yaz (köşeli parantezle, boşlukla ayırarak).${kod(String.raw`
int a[5] = {1, 2, 3, 4, 5}, i;
for (i = 1; i < 5; i++)
    a[i] = a[i] + a[i-1];
`)}`,
      bosluklar: [["[1 3 6 10 15]"]],
      aciklama: "Her eleman, güncellenmiş bir öncekiyle toplanır; sonuç birikimli toplamdır.",
    },
    {
      id: "pr-t6-eksik-ilk", tip: "num", zorluk: 2,
      soru: "~int a[5] = {4, 7};~ tanımından sonra ~a[0] + a[1] + a[4]~ kaçtır?",
      bosluklar: [["11±0"]],
      aciklama: "Listede verilmeyen elemanlar 0 olur: 4 + 7 + 0 = 11.",
    },
  ]),
  ...turet(U, "u6-string", [
    {
      id: "pr-t6-strlen-boyut", tip: "num", zorluk: 2,
      soru: "~char s[20] = \"Konya\";~ için aşağıdaki değerleri yaz.\n\nBoşluk 1: ~strlen(s)~, Boşluk 2: ~sizeof(s)~",
      bosluklar: [["5±0"], ["20±0"]],
      aciklama: "strlen sondaki ~'\\0'~ karakterine kadar sayar: 5. sizeof dizinin ayrılan boyudur: 20 byte.",
    },
    {
      id: "pr-t6-karsilastir", tip: "mcq", zorluk: 2,
      soru: "İki string'in içeriğinin aynı olduğunu sınayan ifade hangisidir?",
      secenekler: ["~strcmp(s1, s2) == 0~", "~s1 == s2~", "~strcmp(s1, s2) == 1~", "~strcpy(s1, s2)~"],
      dogru: 0,
      aciklama: "strcmp eşitlikte 0 döner. ~s1 == s2~ içerikleri değil, dizilerin adreslerini karşılaştırır.",
    },
    {
      id: "pr-t6-strcspn", tip: "mcq", zorluk: 2,
      soru: "~str[strcspn(str, \"\\\\n\")] = 0;~ satırı ne yapar?",
      secenekler: ["fgets'in string'e kattığı satır sonunu siler", "String'in bütün harflerini siler", "String'in sonuna yeni satır ekler", "String'in uzunluğunu sıfır olarak yazdırır"],
      dogru: 0,
      aciklama: "strcspn ilk ~\\\\n~'in indeksini verir; o yere ~'\\0'~ (0) yazılınca string orada biter.",
    },
  ]),
  ...turet(U, "u6-sirala", [
    {
      id: "pr-t6-ilk-gecis", tip: "num", zorluk: 3,
      soru: `Dıştaki döngünün **ilk turu** (i = 0) bittiğinde dizi ne olur? Köşeli parantezle, boşlukla ayırarak yaz.${kod(String.raw`
int a[4] = {5, 3, 8, 1}, i, j, t;
for (i = 0; i < 3; i++)
    for (j = i + 1; j < 4; j++)
        if (a[i] > a[j]) {
            t = a[i]; a[i] = a[j]; a[j] = t;
        }
`)}`,
      bosluklar: [["[1 5 8 3]"]],
      aciklama: "i = 0: 5 > 3, yer değişir: 3 5 8 1. 3 > 8 yanlış. 3 > 1, yer değişir: 1 5 8 3. İlk turun sonunda en küçük eleman başa gelir.",
    },
    {
      id: "pr-t6-en-buyuk", tip: "yaz", zorluk: 2,
      soru: "Kullanıcıdan 10 tam sayı alıp en büyüğünü ve kaçıncı sırada girildiğini yazdıran C programını yazınız.",
      aciklama: `En büyük için 0 değil, ilk eleman başlangıç alınır; yoksa bütün sayılar negatifken sonuç yanlış çıkar.${kod(String.raw`
#include <stdio.h>
int main()
{
    int a[10], i, enb = 0;
    for (i = 0; i < 10; i++) {
        printf("%d. sayi: ", i + 1);
        scanf("%d", &a[i]);
    }
    for (i = 1; i < 10; i++)
        if (a[i] > a[enb])
            enb = i;
    printf("En buyuk: %d, sirasi: %d\n", a[enb], enb + 1);
    return 0;
}
`)}`,
    },
  ]),
];
