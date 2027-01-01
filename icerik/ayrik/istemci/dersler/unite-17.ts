import type { Ders } from "../../../../src/dersler/tipler";
import { md } from "./yardimci";

const r = String.raw;

export const UNITE_17: Ders = {
  hafta: 17,
  donem: "final",
  baslik: "Kombinatorik 5. bölüm: Güvercin Yuvası İlkesi",
  ozet: "İlke ve genel hâli, garanti sorularında en kötü durum, yuvaları seçerek ispat.",
  bolumler: [
    {
      baslik: "İlke ve genel hâli",
      metin: md(r`
Yuvadan çok güvercin varsa, **en az bir yuvada en az iki** güvercin bulunur.

[[G-H17-01]]

Şekilde 10 güvercin 4 yuvaya dağılıyor. Her yuvada en çok 2 olsaydı en çok 8 güvercin sığardı; öyleyse bir yuvada en az 3 vardır.

**Genel hâl:** $N$ güvercin $n$ yuvaya girerse en az bir yuvada en az

$$\left\lceil \frac{N}{n} \right\rceil$$

güvercin bulunur. $\lceil \; \rceil$ tavan işaretidir, yukarı yuvarlar: $\lceil 2{,}1 \rceil = 3$, $\lceil 4 \rceil = 4$.

> **Çözümlü örnek:** 50 kişinin en az kaçı haftanın aynı gününde doğmuştur? Yuva 7 gün: $\lceil 50/7 \rceil = \lceil 7{,}14\ldots \rceil = 8$.

**Ters soru:** "Bir yuvada en az $k$ güvercin olsun; en az kaç güvercin gerekir?" Bütün yuvaları $k - 1$ ile doldur, bir tane daha ekle:

$$n(k-1) + 1$$

Aynı ayda doğmuş 4 kişi için $12 \cdot 3 + 1 = 37$ kişi gerekir.

> **Sık hata:** İlkeden fazlasını çıkarmak. İlke **hangi** yuvanın dolu olduğunu söylemez, **her** yuvanın dolu olduğunu da söylemez. Bütün güvercinler tek yuvada olabilir.

**Uçtaki kişiyi ayır.** 20 kişiden Can 5 kitap okumuş, ötekiler daha az. Kalan 19 kişinin sayıları 0–4 arasında, 5 yuva: aynı sayıda kitap okuyan en az $\lceil 19/5 \rceil = 4$ kişi vardır.
`),
      dene: ["ay-u17-ay30", "ay-u17-her-ay"],
    },
    {
      baslik: "Garanti soruları: en kötü durum",
      metin: md(r`
"Garanti olması için en az kaç tane?" sorusunda şanssız birini düşün. İstediğin şey olmadan **en çok** kaç çekiliş yapabilir? Cevap, bunun **bir fazlasıdır**.

[[G-H17-03]]

İki soru çok benzer ama cevapları ayrıdır. Kutuda 5 siyah, 4 beyaz ve 2 gri çorap olsun.

| İstenen | En kötü durum | Cevap |
|---|---|---|
| **Aynı renkten** 2 çorap | Her renkten birer: 3 | 4 |
| En az bir **gri** çorap | Bütün siyah ve beyazlar: 9 | 10 |

İlkinde rengin ne olduğu önemsizdir. İkincide belirli bir renk istenir ve o renk sona kalabilir.

**Renk sayısı az ise dikkat.** Aynı renkten 4 çorap garanti etmek istersen en kötü durumda griden 3 alamazsın, çünkü 2 tane var: $3 + 3 + 2 = 8$, cevap 9. Formül ($3 \cdot 3 + 1 = 10$) her renkten yeterince olduğunu varsayar.

**Çiftlerde** (ayakkabı, eldiven) yuva çifttir. 8 farklı çiftte en kötü durum her çiftten bir tek: 8. Cevap 9.

**"Hem … hem …" istenirse** her şartın ne zaman bozulacağını ayrı ayrı bul, büyük olan cevabı al. En az 1 siyah ve en az 1 beyaz için: siyahsız en çok 6, beyazsız en çok 7 çorap çekilir; cevap $7 + 1 = 8$.
`),
      dene: ["ay-u17-renk5", "ay-u17-bir-yesil"],
    },
    {
      baslik: "Yuvaları seçerek ispat",
      metin: md(r`
İspat sorularında asıl iş **yuvayı bulmaktır**. Yuvayı öyle seç ki aynı yuvadaki iki güvercin istenen özelliği kendiliğinden taşısın. Yazarken üç cümle yeter: yuvalar ne, güvercinler ne, aynı yuvaya düşen ikili neden istenen şeyi sağlıyor?

| İstenen | Yuvalar |
|---|---|
| Farkı $n$'ye bölünen iki sayı | $n$'ye bölümünden **kalanlar** ($n$ yuva) |
| Toplamı $S$ olan iki sayı | Toplamı $S$ olan **çiftler** |
| Birbirine yakın iki nokta | Şeklin küçük, eşit **parçaları** |
| Biri ötekini bölen iki sayı | Sayının **tek kısmı** |

**Kalanlar.** 6 tam sayı arasında farkı 5'e bölünen iki sayı vardır: 5 kalan, 6 sayı. İkisinin kalanı aynıdır: $a = 5p + r$, $b = 5q + r$, $a - b = 5(p - q)$.

**Toplam çiftleri.** $\{1, \dots, 12\}$'den, toplamı 13 olan iki sayı garanti etmek için çiftler $\{1,12\}, \{2,11\}, \dots, \{6,7\}$: 6 yuva, 7 sayı gerekir. Küme çiftlere tam bölünmüyorsa, **eşi olmayan** sayıların hepsi alınabilir; onları ayrıca say.

**Noktalar.** Kenarı 2 birim olan eşkenar üçgende 5 nokta alınsın. Üçgen, kenarı 1 birim olan 4 küçük üçgene bölünür.

[[G-H17-02]]

Aynı küçük üçgene düşen iki nokta arasındaki uzaklık en çok 1 birimdir. Kenarı 2 olan karede de aynı yol izlenir; orada küçük karenin en uzun uzaklığı **köşegenidir**, $\sqrt{2}$.

**Tek kısım.** Her sayı $2^k \cdot m$ biçiminde yazılır ve $m$ tektir: $24 = 2^3 \cdot 3$. Tek kısmı aynı olan 6 ile 24'ten biri ötekini böler. 1–10 arasında 5 tek sayı vardır; öyleyse seçilen 6 sayıdan ikisinin tek kısmı aynıdır.

**Yuvayı bulmak zor olduğunda** şu dört fikir işe yarar:

- **Birlikte olamayan iki değer.** $n$ kişilik grupta bir kişinin arkadaş sayısı $0$ ile $n-1$ arasındadır: $n$ değer. Ama "hiç arkadaşı yok" ile "herkesle arkadaş" aynı grupta bulunamaz; gerçekte en çok $n-1$ yuva vardır.
- **Ardışık çiftler.** $\{1,2\}, \{3,4\}, \dots$ yuvalarında aynı yuvadaki iki sayının farkı 1'dir; ortak bölenleri de yalnız 1 olur.
- **Önce birini seç, bağlarını ayır.** Bir kişinin 5 kişiyle bağı iki türdense en az $\lceil 5/2 \rceil = 3$'ü aynı türdendir. Sonra o üç kişinin kendi aralarındaki bağlara bakılır.
- **Biriken toplamlar.** Aşağıdaki örnek.

> **Çözümlü örnek:** 10 gün boyunca her gün en az bir, toplam en çok 15 sayfa okunuyor. Art arda bazı günlerde tam 4 sayfa okunmuştur.
>
> 1. $b_i$: ilk $i$ günün toplamı. $1 \le b_1 < \dots < b_{10} \le 15$.
> 2. $b_i$'ler ve $b_i + 4$'ler: 20 sayı, hepsi 1 ile 19 arasında.
> 3. İkisi eşittir ve bu ancak $b_j = b_i + 4$ olabilir. $i+1$. günden $j$. güne kadar tam 4 sayfa okunmuştur.

Toplamın bölünmesi istendiğinde de yuva kalanlardır, ama **bütün kalanlar görülüyor mu** diye iki duruma ayırmak gerekebilir.
`),
      dene: ["ay-u17-fark8", "ay-u17-ispat6"],
    },
  ],
  test: ["ay-u17-mektup100", "ay-u17-dort-guv", "ay-u17-gun5", "ay-u17-iki-sart", "ay-u17-eldiven", "ay-u17-az-renk", "ay-u17-toplam61", "ay-u17-toplam21", "ay-u17-yuva-secimi", "ay-u17-ispat-kare", "ay-u17-yanlis-sayisi", "ay-u17-tokalasma", "ay-u17-alti-sehir", "ay-u17-aralarinda-asal", "ay-u17-uc-toplam", "ay-u17-art-arda-gun"],
};
