import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_2: Ders = {
  hafta: 2,
  baslik: "İletkenler, Kablolar ve Direkler",
  ozet: "Bakır ve alüminyum iletkenlerin karşılaştırılması, masif ve örgülü yapı, direk türleri ve yer altı kablosu döşenmesi.",
  bolumler: [
    {
      baslik: "Bakır ve alüminyum iletkenler",
      metin: md(`
**Neden önemli?** Havai hatlarda hangi metalin seçileceği hem direnci hem de direklere binen mekanik yükü doğrudan belirler.

**Özgül iletkenlik ($\\kappa$)**, bir malzemenin akımı ne kadar kolay ilettiğini gösterir. Uzunluğu $l$ (m) ve kesiti $q$ (mm²) olan bir iletkenin direnci şu formülle bulunur:

$$R = \\frac{l}{\\kappa \\cdot q}$$

Dağıtım hesaplarında bakır için $\\kappa = 56\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$, alüminyum için yaklaşık $\\kappa = 35\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$ alınır.

| Özellik | Bakır | Alüminyum |
| --- | --- | --- |
| Özgül iletkenlik $\\kappa$ | $56\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$ | yakl. $35\\ \\text{m}/(\\Omega\\cdot\\text{mm}^2)$ |
| Yoğunluk | $8{,}9\\ \\text{g/cm}^3$ | $2{,}7\\ \\text{g/cm}^3$ |
| Çekme dayanımı | Yüksek | Düşük |
| Fiyat | Pahalı | Ucuz |

**Neden havai hatlarda alüminyum yaygın?** Aynı direnç için $\\kappa \\cdot q$ çarpımı eşit olmalıdır; bu yüzden alüminyumun kesiti bakırın $56 / 35 = 1{,}6$ katı olmalıdır. Ancak yoğunluğu bakırın üçte birinden az olduğu için aynı dirençteki alüminyum iletken yine de bakırın yaklaşık **yarısı kadar ağırdır**. Direklere daha az yük biner, ayrıca büyük çap yüksek gerilimde korona kaybını azaltır.

**Alüminyumun zayıf yanları ve St-Al.** Alüminyumun çekme dayanımı düşüktür; bu eksikliği gidermek için **çelik özlü alüminyum (St-Al)** iletken kullanılır. Burada akımın hemen tamamını dıştaki alüminyum teller, mekanik çekme yükünü ise ortadaki çelik öz taşır. Ayrıca alüminyum yüzeyindeki oksit tabakası yalıtkan olduğundan ek yerleri özel klemens ister. Bakır daha dayanıklı ve ek yeri daha güvenilirdir ama pahalı ve ağırdır.

> **Çözümlü örnek:** $140\\ \\text{m}$ uzunluğunda, $25\\ \\text{mm}^2$ bakır iletkenin direnci kaç ohm'dur ve aynı direnç için kaç $\\text{mm}^2$ alüminyum gerekir?
>
> 1. $R = \\frac{140}{56 \\cdot 25} = 0{,}1\\ \\Omega$
> 2. $\\kappa_{\\text{Cu}} q_{\\text{Cu}} = \\kappa_{\\text{Al}} q_{\\text{Al}} \\implies q_{\\text{Al}} = \\frac{56 \\cdot 25}{35} = 40\\ \\text{mm}^2$

> **Sık hata:** St-Al iletkendeki çelik özün iletkenliği artırmak için konduğunu sanmak. Çeliğin iletkenliği düşüktür; tek görevi çekme dayanımını artırmaktır.
`),
      dene: ["ed-t2-direnc", "ed-t2-stal"],
    },
    {
      baslik: "Masif ve örgülü iletkenler",
      metin: md(`
**Neden önemli?** Kesit büyüdükçe tek parça kalın tel sahada çekilemez ve rüzgârda kırılır; bu yüzden iletkenin iç yapısı değişir.

**Masif iletken**, tek bir telden oluşan iletkendir. Küçük kesitlerde (ör. bina içi tesisatlarda) kullanılır; kesit büyüdükçe sertleşir ve bükülmesi zorlaşır.

**Örgülü iletken**, tek kalın tel yerine birçok ince telin merkezdeki bir telin etrafına katlar hâlinde, helis biçiminde sarılmasıyla yapılır. Katların dağılmaması için komşu katlar birbirine ters yönde sarılır.

**Neden havai hatlarda örgülü seçilir?** Malzeme aynı olduğundan özgül iletkenlik değişmez; kazanç tamamen mekaniktir:

- Daha esnektir; makaraya sarılması, taşınması ve direklere çekilmesi kolaydır.
- Rüzgâr titreşimlerinde metal yorulmasına ve kırılmaya daha dayanıklıdır.
- İnce tellerden birinin kopması bütün hattın kopmasına yol açmaz.

> **Çözümlü örnek:** $50\\ \\text{mm}^2$ kesitli bir havai dağıtım hattında masif yerine örgülü bakır iletken seçildiğinde direnç azalır mı?
>
> - Hayır; kesit ve malzeme ($\\kappa = 56$) aynıdır. Örgülü yapı direnci düşürmek için değil, esneklik ve titreşim dayanımı için seçilir.

> **Sık hata:** Örgülü iletkenin özgül iletkenliğinin masif iletkenden daha yüksek olduğunu düşünmek. Özgül iletkenlik yalnız malzemeye bağlıdır.
`),
      dene: ["ed-t2-masif", "ed-t2-orgulu-neden"],
    },
    {
      baslik: "Direk türleri",
      metin: md(`
**Neden önemli?** Direkler hatta gördükleri kuvvetlere göre tasarlanır; yanlış direk seçimi rüzgârda ya da iletken kopmasında tüm hattın devrilmesine yol açabilir.

Havai hat direkleri, iletkenlerin uyguladığı çekme kuvvetini nasıl karşıladığına göre ayrılır:

- **Taşıyıcı direk:** Düz giden hatta en çok kullanılan ve en hafif direk türüdür. İki yanındaki çekme kuvvetleri birbirini dengelediği için görevi yalnızca iletkenlerin ağırlığını ve rüzgâr yükünü taşımaktır.
- **Durdurucu direk:** Uzun hattın arasına belirli aralıklarla konur. İletkenler bu direkte sabitlenir ve hat bölümlere ayrılır. Normal durumda iki yandaki çekme kuvvetleri dengelidir; ancak bir bölümde iletken koptuğunda iki yan arasındaki fark kuvvetini taşır ve kopmanın hattın tamamına yayılmasını önler.
- **Nihayet (nihai) direği:** Hattın başında ve sonunda bulunur. İletkenler yalnızca tek tarafındadır; bu yüzden iletkenlerin çekme kuvvetinin tamamını **sürekli ve tek taraflı** olarak taşıyan en sağlam direktir.
- **Branşman / köşe direği:** Hattan kol ayrılan ya da hattın yön değiştirdiği noktalarda kullanılır.

> **Çözümlü örnek:** $2\\ \\text{km}$'lik düz bir havai hattın başında, sonunda ve ortasında hangi direkler bulunur?
>
> - Başında ve sonunda **nihayet direği** (sürekli tek taraflı çekme).
> - Ortada hattı bölümlere ayıran **durdurucu direk** (kopmayı sınırlar).
> - Aradaki düz açıklıklarda ise **taşıyıcı direkler**.

> **Sık hata:** Nihayet direği ile durdurucu direği karıştırmak. Nihayet direği hattın ucundadır ve sürekli tek taraflı kuvvet taşır; durdurucu direk hattın arasındadır ve yalnız iki yandaki kuvvet dengesizleştiğinde (ör. kopmada) fark kuvvetini taşır.
`),
      dene: ["ed-t2-tek-tarafli", "ed-t2-durdurucu"],
    },
    {
      baslik: "Yer altı kabloları ve döşenmesi",
      metin: md(`
**Neden önemli?** Şehir merkezlerinde güvenlik ve görünüm nedeniyle yer altı kabloları seçilir; ancak kablo yanlış döşenirse taş baskısı ve ısınma yüzünden kısa sürede arızalanır.

**Havai hata göre üstünlük ve dezavantajları.** Yer altı kablosu rüzgâr, buz yükü ve yıldırımdan korunur, şehir içinde görüntüyü bozmaz. Buna karşılık kuruluş maliyeti yüksektir ve **arıza yerinin bulunması ile onarımı zordur** (kazı gerekir).

**Kablonun altına ve üstüne neden kum serilir?** Kablo doğrudan kazılan toprağa bırakılmaz; altına ve üstüne elenmiş kum serilir:

- **Mekanik koruma:** Taş ve sert toprak parçalarının kablonun dış kılıfını ezmesini ve çizmesini önler; üstteki toprağın yükünü kabloya eşit dağıtır.
- **Isı iletimi:** Kabloyu hava boşluğu bırakmadan sarar; iletkende oluşan ısının toprağa düzgün yayılmasına yardım eder.
- **Esneklik:** Toprak zamanla oturduğunda kablonun zarar görmeden küçük hareketler yapmasına izin verir.

Kum katmanının üstüne ayrıca kazı sırasında kabloyu korumak için tuğla ya da koruyucu plaka ve uyarı amaçlı ikaz bandı konur.

> **Çözümlü örnek:** Kablo kanalı kazıldıktan sonra taşlı dolgu toprağı doğrudan kablonun üstüne kapatılırsa ne risk doğar?
>
> - Taşlar dış kılıfı zedeleyerek yalıtım delinmesine yol açar; ayrıca taşlar arasındaki hava boşlukları ısıyı hapsederek kablonun aşırı ısınmasına neden olur.

> **Sık hata:** Kumun yalnızca mekanik koruma için serildiğini yazıp ısı iletimini unutmak. Sınav cevaplarında iki neden (mekanik koruma + ısı iletimi) birlikte belirtilmelidir.
`),
      dene: ["ed-t2-yeralti"],
    },
  ],
  test: ["ed-c-al-cu", "ed-t2-al-kesit", "ed-c-orgulu", "ed-c-direk", "ed-t2-tasiyici", "ed-c-kum"],
};
