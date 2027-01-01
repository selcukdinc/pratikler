import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_14: Ders = {
  hafta: 14,
  donem: "final",
  baslik: "Kombinatorik 2. bölüm: Permütasyon ve Kombinasyon",
  ozet: "Sıra önemli mi, tekrar var mı? Dizilişler, yan yana olma ve olmama, yuvarlak masa, kombinasyon ve koşullu seçim.",
  bolumler: [
    {
      baslik: "Önce iki soru sor",
      metin: md(r`
Her seçme sorusunda iki şeye bak: **sıra önemli mi** ve **tekrar serbest mi**? Cevaplar dört kutudan birini gösterir. $\binom{n}{k}$ ile $C(n, k)$ aynı şeyin iki yazılışıdır; şekillerde ikincisi kullanılır. Şekilde hepsi aynı örnekle, 3 nesneden 2 seçerek sayılıyor.

[[G-H14-01]]

| | Tekrar serbest | Tekrar yok |
|---|---|---|
| **Sıra önemli** | $n^k$ | $P(n, k) = \dfrac{n!}{(n-k)!}$ |
| **Sıra önemsiz** | $\dbinom{n+k-1}{k}$ (15. ünite) | $\dbinom{n}{k} = \dfrac{n!}{k!(n-k)!}$ |

Sıranın önemini sınamak için iki elemanın yerini değiştir. Yeni bir durum oluyorsa sıra önemlidir. Başkan ve yardımcıda Ali–Ece ile Ece–Ali farklıdır, iki kişilik komitede aynıdır.

**Permütasyon** sıralı seçimdir. 9 kişiden başkan, yardımcı ve sekreter: $P(9, 3) = 9 \cdot 8 \cdot 7 = 504$. Hepsi dizilecekse $n!$.

- **Belirsiz $n$:** $P(n, 2) = n(n-1)$. $P(n, 2) = 42$ ise ardışık iki sayının çarpımı 42'dir: $7 \cdot 6$, $n = 7$.
- **Yeri belli olan** elemanı yerleştir ve unut: KALEM harflerinden M ile başlayan dizilişler $4! = 24$.
- **Biri ötekinden önce:** A ile B'nin yerini değiştirmek dizilişleri eşler; yarısında A öndedir. 5 kişi için $5!/2 = 60$.

> **Çözümlü örnek:** 1, 2, 3 rakamlarıyla yazılan, rakamları farklı üç basamaklı sayıların **toplamı** kaçtır?
>
> 1. $3! = 6$ sayı vardır. Her rakam her basamakta $6/3 = 2$ kez görünür.
> 2. Her basamaktaki toplam $2 \cdot (1 + 2 + 3) = 12$.
> 3. Birler, onlar, yüzler: $12 \cdot 111 = 1332$.

> **Sık hata:** 5 soruluk, 3 şıklı testin cevap anahtarını $P(5, 3)$ ile saymak. Cevaplar tekrar edebilir: $3^5$.

**Son basamağı koşul belirler.** Bir sayı, rakamları toplamı 3'e bölünüyorsa 3'e bölünür. 0, 1, 2 ile yazılan üç basamaklılarda ilk iki basamak serbesttir ($2 \cdot 3$); son basamak için yalnız bir rakam uyar. 6 sayı.

**Raflara dizme.** 3 farklı kitap 2 rafa, sıra önemli. İlk kitap için 2 yer vardır; konan her kitap bir yer daha açar (soluna ya da sağına): $2 \cdot 3 \cdot 4 = 24$.

**Birbirini görmeyen kaleler.** $n \times n$ tahtada her satıra bir kale ve her birine ayrı sütun: $n!$. Özdeş kaleler için bu sayı değişmez, çünkü her kaleyi satırı belirler.
`),
      dene: ["ay-u14-kosu", "ay-u14-once"],
    },
    {
      baslik: "Yan yana olanlar ve olmayanlar",
      metin: md(r`
İki soru, iki ayrı yöntem:

[[G-H14-02]]

**Yan yana olsun → blok.** Grubu tek kişi say, diz; sonra bloğun **içini** diz.

**Hiçbiri yan yana olmasın → boşluk.** Kısıtsızları diz, oluşan boşluklara ötekileri yerleştir. $n$ kişi dizilince uçlarla birlikte $n + 1$ boşluk olur.

> **Çözümlü örnek:** 4 erkek ve 2 kız bir sıraya dizilecek.
>
> - **Kızlar yan yana:** 5 "kişi" $5! = 120$, blok içi $2! = 2$: 240.
> - **Kızlar ayrı:** erkekler $4! = 24$; 5 boşluktan ikisine sırayla $5 \cdot 4 = 20$: 480.
> - Kontrol: $240 + 480 = 720 = 6!$

**Birden çok blok** varsa önce bloklar, sonra her birinin içi dizilir. 2 evli çift, her çift yan yana: $2! \cdot 2! \cdot 2! = 8$.

> **Sık hata:** Üç ya da daha çok kişide "hiçbiri yan yana değil"i "hepsi − üçü birden yan yana" diye hesaplamak. O fark, yalnız ikisi yan yana olan dizilişleri içinde bırakır. Tümleyen yolu **yalnız iki kişi** için kısa ve doğrudur.
`),
      dene: ["ay-u14-blok", "ay-u14-ikisi-ayri"],
    },
    {
      baslik: "Yuvarlak masa",
      metin: md(r`
Yuvarlak masada baş yoktur. Herkes birer sandalye kaysa kimin yanında kimin oturduğu değişmez; bu oturuşlar **aynı** sayılır.

[[G-H14-03]]

$n$ kişinin her oturuşu $n$ kez sayıldığı için:

$$\frac{n!}{n} = (n-1)!$$

Aynı sonuca şöyle de varılır: bir kişiyi sabitle, kalan $n-1$ kişiyi sıraya diz.

Yan yana ve ayrı oturma soruları düz sıradakiyle aynı mantıkla çözülür. 5 kişilik masada belirli iki kişi:

- **yan yana:** blokla 4 "kişi", $3! \cdot 2 = 12$;
- **ayrı:** $4! - 12 = 12$.

> **Çözümlü örnek:** 3 kız ve 3 erkek, birer birer sıralanarak yuvarlak masaya kaç biçimde oturur?
>
> 1. Kızlar önce oturur: $2! = 2$.
> 2. Artık masa sabittir; kızların arasındaki 3 yer birbirinden farklıdır: $3! = 6$.
> 3. $2 \cdot 6 = 12$.

> **Sık hata:** İkinci gruba da $(n-1)!$ yazmak. Dönme yalnız bir kez, ilk oturan grupta giderilir.
`),
      dene: ["ay-u14-masa7", "ay-u14-masa7-blok"],
    },
    {
      baslik: "Kombinasyon: yalnız seçmek",
      metin: md(r`
Seçilen $k$ kişi $k!$ farklı sırada yazılabilir. Sıra önemsizse bu $k!$ yazılış tek seçimdir; permütasyonu $k!$'e böl.

[[G-H14-04]]

$$\binom{n}{k} = \frac{P(n, k)}{k!} = \frac{n!}{k!\,(n-k)!}$$

Pratik hesap: üstte $k$ tane azalan çarpan, altta $k!$. $\binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56$.

Birçok soru, **kılık değiştirmiş** bir seçimdir:

| Soru | Aslında ne seçiliyor? | Örnek |
|---|---|---|
| Doğru, tokalaşma, maç | 2 nokta ya da 2 kişi | 7 kişi: $\binom{7}{2} = 21$ |
| Üçgen | 3 nokta | 7 nokta: $\binom{7}{3} = 35$ |
| Köşegen | 2 köşe, kenarlar hariç | sekizgen: $\binom{8}{2} - 8 = 20$ |
| Izgarada dikdörtgen | 2 yatay ve 2 dikey **çizgi** | $2 \times 3$: $\binom{3}{2}\binom{4}{2} = 18$ |
| Artan rakamlı sayı | Yalnız rakamlar; diziliş tek | 2 basamaklı: $\binom{9}{2} = 36$ |

Son satıra dikkat: **artan** sayıda 0 kullanılamaz (başa gelirdi), **azalan** sayıda kullanılabilir (sona gelir). Azalan iki basamaklılar $\binom{10}{2} = 45$ tanedir.

> **Sık hata:** Dikdörtgen sorusunda çizgi yerine kare saymak. 2 satırda 3, 3 sütunda 4 çizgi vardır.

**Sırası önceden belli olanlarda yalnız yer seçilir.** 2 kız ve 2 erkek, her grup kendi içinde boy sırasında: kızların yerleri seçilince diziliş bellidir, $\binom{4}{2} = 6$. Aynı düşünce şu iki soruyu da çözer:

- **Ardışık sayılardan oluşan küme** iki ucuyla bellidir. $\{1, \dots, 5\}$'te en az iki elemanlılar: $\binom{5}{2} = 10$.
- **Önce azalan sonra artan diziliş:** en küçük sayı dönüm yerindedir. 1–5 için $a_1 > a_2 < a_3 < a_4 < a_5$: $a_2 = 1$, soldaki sayı 4 biçimde seçilir.

**Tabloda iki özdeş pul,** aynı satır ve sütunda değil: 2 satır ve 2 sütun seç, pulları iki köşegenden birine koy. $2 \times 3$ tabloda $\binom{2}{2}\binom{3}{2} \cdot 2 = 6$.
`),
      dene: ["ay-u14-kom11", "ay-u14-artan3"],
    },
    {
      baslik: "Koşullu seçim",
      metin: md(r`
**Gruplardan ayrı ayrı seçim** çarpılır. 6 erkek ve 4 kadından 2 erkek, 2 kadın: $\binom{6}{2}\binom{4}{2} = 15 \cdot 6 = 90$.

**"En az bir"** için tümleyen kullan. Aynı gruptan içinde en az bir kadın bulunan 3 kişi: $\binom{10}{3} - \binom{6}{3} = 120 - 20 = 100$.

> **Sık hata (en pahalısı):** "Önce bir kadın seç, sonra kalandan 2 kişi seç" demek: $4 \cdot \binom{9}{2} = 144$. Ece ile Su'nun birlikte olduğu grup, bir kez "önce Ece", bir kez "önce Su" diye iki kez sayılır.

**Birlikte olamayan iki kişi:** hepsinden, ikisinin birlikte olduğu seçimleri çıkar. 7 kişiden 3'ü, A ile B birlikte değil: $\binom{7}{3} - \binom{5}{1} = 35 - 5 = 30$.

**"A seçilirse B de seçilir":** A var ve A yok diye ikiye ayır. A varsa B de bellidir, kalanlar seçilir; A yoksa B sıradan bir adaydır.

**Toplamın tek ya da çift olması:** sayıları tekler ve çiftler diye ayır. Üç sayının toplamı, içlerindeki tek sayıların **sayısı** tekse tektir.

**Noktaların bir kısmı doğrusalsa** düzeltme gerekir:

> **Çözümlü örnek:** 8 noktanın tam 3'ü aynı doğru üzerinde.
>
> - **Doğru sayısı:** $\binom{8}{2} = 28$. Doğrusal 3 noktanın $\binom{3}{2} = 3$ çifti tek bir doğru verir: $28 - 3 + 1 = 26$.
> - **Üçgen sayısı:** $\binom{8}{3} = 56$. Doğrusal üçlü üçgen vermez: $56 - 1 = 55$. Burada $+1$ **yoktur**.

**Kart elleri:** koşulu sağlayanları ve sağlamayanları ayrı seç. 52 kartta 4 as vardır; 5 kartlık elde tam bir as: $\binom{4}{1}\binom{48}{4}$. Kalan kartlar as **olmayan** 48 karttan gelir.

**Hepsi aynı türden:** önce türü, sonra o türün kartlarını seç. 3 kart için $4 \cdot \binom{13}{3} = 1144$.
`),
      dene: ["ay-u14-en-az-bir", "ay-u14-dogru11"],
    },
  ],
  test: ["ay-u14-pn2", "ay-u14-toplam1234", "ay-u14-anahtar", "ay-u14-bosluk", "ay-u14-kitap", "ay-u14-masa-donusum", "ay-u14-dikdortgen", "ay-u14-azalan4", "ay-u14-sartli", "ay-u14-birlikte-degil", "ay-u14-iki-as", "ay-u14-raf", "ay-u14-uce-bolunen", "ay-u14-kale5", "ay-u14-pul", "ay-u14-ardisik-kume", "ay-u14-boy-sirasi", "ay-u14-vadi", "ay-u14-ayni-tur"],
};
