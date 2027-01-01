import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_20: Ders = {
  hafta: 20,
  donem: "final",
  baslik: "Kombinatorik 8. bölüm: İndirgeme Bağıntıları",
  ozet: "Son adıma bakarak bağıntı kurma, açık formül bulma, dizgi sayma; doğrular, çemberler ve Hanoi.",
  bolumler: [
    {
      baslik: "Bağıntı kurma: ilk ya da son adıma bak",
      metin: md(r`
**İndirgeme bağıntısı**, bir terimi önceki terimlerden hesaplayan kuraldır. Tek başına yetmez, **başlangıç değerleri** de gerekir: $a_n = 2a_{n-1} + 3$ ve $a_1 = 1$ verilirse $1, 5, 13, 29, \dots$

Bağıntı kurmanın yolu hep aynıdır:

1. $a_n$'nin **neyi** saydığını bir cümleyle yaz.
2. İlk ya da son adımı durumlara ayır.
3. Her durumda geriye kalan, **aynı sorunun** daha küçük hâlidir.
4. Durumlar ayrıksa topla. Başlangıç değerlerini elle say.

**Merdiven.** Her adımda 1 ya da 2 basamak. İlk adım 1 ise $n-1$, 2 ise $n-2$ basamak kalır: $s_n = s_{n-1} + s_{n-2}$. $s_1 = 1$, $s_2 = 2$; sonra 3, 5, 8, 13, … (Fibonacci sayıları). Adımlar değişirse yalnız indisler değişir: 1, 2 ya da 3 basamaksa $s_n = s_{n-1} + s_{n-2} + s_{n-3}$.

**Domino.** $2 \times n$ dikdörtgenin sol kenarı iki türlü kapanır:

[[G-H20-03]]

Yine $t_n = t_{n-1} + t_{n-2}$ (şekillerdeki $t(n)$, $a(n)$, $d(n)$ yazımı $t_n$, $a_n$, $d_n$ ile aynıdır). Farklı görünen iki soru aynı bağıntıyı verdi.

**Büyüme ve faiz.** Her dönem %5 artan para: eskisi durur, üstüne %5'i gelir. $P_n = P_{n-1} + 0{,}05 P_{n-1} = 1{,}05\,P_{n-1}$.

> **Sık hata:** Başlangıç değerini eksik vermek. Bağıntı iki geri gidiyorsa **iki**, üç geri gidiyorsa **üç** başlangıç değeri gerekir.

**Gecikmeli üreme.** Fibonacci'nin tavşanları da böyledir: bir çift ilk ayını büyüyerek geçirir, sonra her ay bir çift yavrular. Bu ayki çiftler, geçen ay olanlar ile iki ay önce var olanların yavrularıdır: $f_n = f_{n-1} + f_{n-2}$, $f_1 = f_2 = 1$.
`),
      dene: ["ay-u20-terim5", "ay-u20-merdiven7"],
    },
    {
      baslik: "Açık formül bulma",
      metin: md(r`
**Açık formül**, $a_{50}$'yi önceki 49 terimi hesaplamadan verir. Bu bölümdeki bağıntılar üç yolla çözülür.

| Bağıntı | Açık formül |
|---|---|
| $a_n = a_{n-1} + d$ (hep aynı sayı eklenir) | $a_1 + (n-1)d$ |
| $a_n = q\,a_{n-1}$ (hep aynı sayıyla çarpılır) | $a_1 q^{\,n-1}$ |
| $a_n = a_{n-1} + f(n)$ (eklenen değişir) | $a_1 + f(2) + f(3) + \cdots + f(n)$ |

Üsteki $n - 1$'in nedeni: $a_1$'den $a_n$'ye $n-1$ adım vardır. Dizi $a_0$'dan başlıyorsa $n$ adım olur.

**Üçüncü satır: taraf tarafa toplama.** $a_1 = 3$, $a_n = a_{n-1} + 2n$ olsun.

1. Farkları yaz: $a_2 - a_1 = 4$, $a_3 - a_2 = 6$, …, $a_n - a_{n-1} = 2n$.
2. Topla; solda ara terimler birbirini götürür: $a_n - a_1 = 4 + 6 + \cdots + 2n$.
3. Sağ taraf $2(2 + 3 + \cdots + n) = 2\left(\frac{n(n+1)}{2} - 1\right) = n(n+1) - 2$.
4. $a_n = n^2 + n + 1$. Kontrol: $a_1 = 3$, $a_2 = 7$.

Gereken iki toplam: $1 + 2 + \cdots + n = \frac{n(n+1)}{2}$ ve ilk $n$ tek sayının toplamı $1 + 3 + \cdots + (2n-1) = n^2$.

> Bulduğun formülü her zaman **iki** terimle sına. Yalnız $n = 1$'i denemek, üsteki $n$ ile $n-1$ hatasını bazen yakalamaz.

**Formül verilmişse tümevarım.** $a_1 = 1$, $a_n = 2a_{n-1} + 3$ için $a_n = 2^{n+1} - 3$ mü? Başlangıç: $4 - 3 = 1$. Adım: $2(2^{n+1} - 3) + 3 = 2^{n+2} - 3$. Bağıntıya varsayımı yaz, sonucu istenen biçime getir.
`),
      dene: ["ay-u20-geo", "ay-u20-ucgensel"],
    },
    {
      baslik: "Dizgi sayma",
      metin: md(r`
Soru: $n$ uzunluklu bit dizgilerinin kaçında ardışık iki 0 (00) **yoktur**? Son bite bak.

[[G-H20-04]]

- Son bit 1 ise öndeki $n-1$ bit serbest: $a_{n-1}$.
- Son bit 0 ise ondan önceki 1 olmak **zorundadır**; son iki bit belli, önü $a_{n-2}$.

$a_n = a_{n-1} + a_{n-2}$, $a_1 = 2$ (0, 1), $a_2 = 3$ (01, 10, 11). Dizi: 2, 3, 5, 8, 13, …

**Alfabe büyürse katsayılar gelir.** 0, 1, 2, 3 ile yazılan ve 00 içermeyen dizgiler: son harf 1, 2, 3 ise $3a_{n-1}$; son harf 0 ise öncesi 3 seçenekli, $3a_{n-2}$. $a_n = 3a_{n-1} + 3a_{n-2}$.

**Üç ardışık yasaksa** dizginin sonu üç türlüdür. 000 yasaksa son parça 1, 10 ya da 100'dür: $a_n = a_{n-1} + a_{n-2} + a_{n-3}$.

**Ardışık sayı içermeyen alt kümeler** aynı sorudur. $n$ alınmadıysa $a_{n-1}$, alındıysa $n-1$ yasaktır, $a_{n-2}$. Eleman sayısı belliyse 15. ünitedeki $\binom{n-k+1}{k}$ daha hızlıdır.

**Çift sayıda 0.** 0–9 rakamlarıyla yazılan, içinde çift sayıda 0 bulunan $n$ haneli şifreler:

1. Önü zaten çift 0'lıysa sona 0 **dışında** 9 rakam: $9a_{n-1}$.
2. Önü tek 0'lıysa sona 0 eklenir. Tek 0'lıların sayısı, hepsinden çift 0'lıları çıkararak bulunur: $10^{n-1} - a_{n-1}$.
3. $a_n = 9a_{n-1} + 10^{n-1} - a_{n-1} = 8a_{n-1} + 10^{n-1}$, $a_1 = 9$.

Hiç 0 olmaması da çift sayılır, çünkü 0 çift sayıdır.

**Başı ve sonu aynı diziler.** 3 renk, komşular farklı, ilk ve son aynı. Son kareyi kaldır: kalan dizinin sonu baştan **farklı** olmalıdır. Öyleyse $b_n = 3 \cdot 2^{n-2} - b_{n-1}$, $b_2 = 0$: $b_3 = 6$, $b_4 = 6$, $b_5 = 18$.
`),
      dene: ["ay-u20-bit6", "ay-u20-uclu3"],
    },
    {
      baslik: "Doğrular, çemberler ve Hanoi",
      metin: md(r`
**Doğrular düzlemi en çok kaç bölgeye ayırır?** En çok bölge için her yeni doğru, öncekilerin hepsini farklı noktalarda kesmelidir.

[[G-H20-01]]

$n$. doğru önceki $n-1$ doğruyu $n-1$ noktada keser ve kendisi $n$ parçaya bölünür. Her parça bir bölgeyi ikiye ayırır, yani $n$ **yeni** bölge açılır:

$$d_n = d_{n-1} + n, \quad d_1 = 2 \quad\Rightarrow\quad d_n = \frac{n^2 + n + 2}{2}$$

İlk değerler 2, 4, 7, 11, 16.

**Çemberler.** İki çember en çok 2 noktada kesişir. $n$. çember öncekilerle $2(n-1)$ noktada kesişir ve o kadar yaya bölünür. Kapalı eğri olduğu için parça sayısı nokta sayısına **eşittir**, bir fazlası değildir.

$$c_n = c_{n-1} + 2(n-1), \quad c_1 = 2 \quad\Rightarrow\quad c_n = n^2 - n + 2$$

İlk değerler 2, 4, 8, 14. Dördüncü çemberde 16 değil **14** çıkar; örüntüyü $2^n$ sanma.

**Hanoi kuleleri.** $n$ disk bir direkten ötekine taşınacak; her hamlede bir disk oynar ve büyük disk küçüğün üstüne konmaz.

[[G-H20-02]]

En büyük diskin oynaması için üstündeki $n-1$ disk kenara alınmalı ($h_{n-1}$). Büyük disk taşınır (1 hamle). Sonra $n-1$ disk onun üstüne taşınır ($h_{n-1}$):

$$h_n = 2h_{n-1} + 1, \quad h_1 = 1 \quad\Rightarrow\quad h_n = 2^n - 1$$

1, 3, 7, 15, … Her yeni disk, işi iki katından bir fazla yapar.

**Çember üzerindeki noktalar.** $n$ noktanın bütün kirişleri çizilsin, üçü bir noktada kesişmesin. Her kiriş ve her iç kesişme birer bölge ekler; her 4 nokta bir kesişme verir:

$$1 + \binom{n}{2} + \binom{n}{4}$$

1, 2, 4, 8, 16 diye başlar ama altı noktada 32 değil **31** çıkar.

**Paralel doğrular** kesişmediği için bölge kaybettirir: yeni doğrunun açtığı bölge, kestiği doğru sayısının bir fazlasıdır.
`),
      dene: ["ay-u20-hanoi7", "ay-u20-dogru6"],
    },
  ],
  test: ["ay-u20-terim4", "ay-u20-faiz", "ay-u20-bir-uc", "ay-u20-bir-uc7", "ay-u20-domino6", "ay-u20-arit", "ay-u20-kare", "ay-u20-topla10", "ay-u20-uclu-bag", "ay-u20-cift-sifir", "ay-u20-uc-bir", "ay-u20-cember6", "ay-u20-hanoi-bag", "ay-u20-fidan", "ay-u20-uc-adim", "ay-u20-tumevarim", "ay-u20-bas-son-ayni", "ay-u20-kiris7"],
};
