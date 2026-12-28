import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_3: Ders = {
  hafta: 3,
  baslik: "Kaçak Akım Rölesi",
  ozet: "Kaçak akım koruma rölesinin (KAKR) yapısı, çalışma ilkesi, 30 mA / 300 mA seçimi, bağlantı kuralları ve korumadığı durumlar.",
  bolumler: [
    {
      baslik: "Kaçak akım rölesinin yapısı ve çalışması",
      metin: md(`
**Neden önemli?** Sigorta yalnızca büyük aşırı akımlarda atar; insanı öldürebilen onlarca miliamperlik toprak kaçağını ancak kaçak akım rölesi yakalar.

**Nedir?** **Kaçak akım koruma rölesi (KAKR)**, devreye giden akımla devreden dönen akım arasındaki farkı sürekli izleyen ve bu fark anma kaçak akımını aştığında devreyi çok kısa sürede açan koruma düzenidir.

**Yapısı.** Röle şu parçalardan oluşur:

- Faz ve nötr iletkenlerinin (üç fazda üç faz + nötrün) birlikte içinden geçtiği **toroidal akım trafosu**
- Trafonun **sekonder sargısı**
- **Açma bobini** ve **kontaklar**
- Düzenli kontrol için **test düğmesi**

**Çalışma ilkesi.** Sağlam bir devrede fazdan giden akım ile nötrden dönen akım birbirine eşittir ($I_{\\text{faz}} = I_{\\text{nötr}}$). Eşit ve zıt yönlü bu akımların toroidal çekirdekte oluşturduğu manyetik alanlar birbirini yok eder; bu yüzden sekonder sargıda gerilim oluşmaz ve devre kapalı kalır.

Bir yalıtım hatası olduğunda ya da bir kişi toprağa basarken faza dokunduğunda akımın bir kısmı toprağa akar ve nötrden dönen akım azalır. Ortaya çıkan fark akımı ($I_{\\text{kaçak}} = I_{\\text{faz}} - I_{\\text{nötr}}$) çekirdekte net bir manyetik alan yaratır, sekonderde gerilim indüklenir ve açma bobini kontakları açar.

> **Çözümlü örnek:** Bir devrede fazdan $5{,}000\\ \\text{A}$ gidiyor, nötrden $4{,}965\\ \\text{A}$ dönüyor. Kaçak akım kaç miliamperdir?
>
> - $I_{\\text{kaçak}} = 5{,}000 - 4{,}965 = 0{,}035\\ \\text{A} = 35\\ \\text{mA}$. (Bu değer $30\\ \\text{mA}$'lik röleyi açtırır, $300\\ \\text{mA}$'lik röleyi açtırmaz.)

> **Sık hata:** Rölenin faz ile nötr arasındaki gerilimi ölçtüğünü sanmak. Röle gerilimi değil, **giden ve dönen akım arasındaki farkı** karşılaştırır.
`),
      dene: ["at-t3-fark", "at-t3-ornek"],
    },
    {
      baslik: "Anma kaçak akımı, çeşitleri ve bağlantı",
      metin: md(`
**Neden önemli?** Yanlış eşik değer seçilirse ya insan hayatı korunamaz ya da tesisat gereksiz yere sürekli kesilir.

**Çeşitleri ve eşik değerleri.** Kaçak akım röleleri tek fazlı (**2 kutuplu**: faz + nötr) ve üç fazlı (**4 kutuplu**: üç faz + nötr) olarak üretilir. Anma kaçak akımına göre iki temel kullanım vardır:

| Anma kaçak akımı | Koruma amacı | Kullanıldığı yer |
| --- | --- | --- |
| **30 mA** | **Hayat koruma** (insan) | Priz devreleri, banyo ve mutfak gibi ıslak yerler |
| **300 mA** | **Yangın koruma** (tesisat) | Ana pano ve dağıtım tablosu girişi |

$300\\ \\text{mA}$'lik röle insan için tehlikeli akımların çoğunda açmadığı için hayat korumada tek başına yeterli değildir; mutlaka priz ve ıslak hacim devrelerinde $30\\ \\text{mA}$ kullanılır. Ayrıca cihazların gövdeleri topraklanmış olmalı ve rölenin çalıştığı **test düğmesine** düzenli basılarak denenmelidir.

**Nötr bağlantı kuralı.** Rölenin çıkışındaki nötr iletkeni, başka bir devrenin ya da başka bir rölenin nötrüyle **asla birleştirilmemelidir**. Birleştirilirse dönen akımın bir bölümü röleden geçmeden öbür yoldan döner; röle bunu toprak kaçağı sanarak kaçak olmadığı hâlde açar.

> **Çözümlü örnek:** Bir dairede ana pano girişine ve banyo prizine hangi anma kaçak akımlı röleler takılır?
>
> - Ana pano girişine **300 mA** (yangın koruma), banyo prizine **30 mA** (hayat koruma).

> **Sık hata:** $300\\ \\text{mA}$'in daha büyük sayı olduğu için "daha güçlü insan koruması" yaptığını düşünmek. Eşik ne kadar küçükse röle o kadar duyarlıdır; insan hayatı için eşik $30\\ \\text{mA}$'dir.
`),
      dene: ["at-t3-hayat"],
    },
    {
      baslik: "Kaçak akım rölesinin korumadığı durumlar",
      metin: md(`
**Neden önemli?** KAKR'nin sınırlarını bilmemek "röle var, sigortaya gerek yok" gibi ölümcül bir yanılgıya yol açar.

Kaçak akım rölesi yalnızca **toprağa kaçan akım farkını** algılar; şu iki durumda **koruma sağlamaz**:

1. **Aşırı yük ve kısa devre:** Faz ile nötr arasında kısa devre olduğunda ya da devreye çok fazla cihaz takıldığında akım çok büyür, ama fazdan giden akımın tamamı nötrden döner. Fark sıfır olduğu için KAKR bunu algılamaz. Bu nedenle kaçak akım rölesi her zaman **sigorta (otomatik)** ile birlikte kullanılır.
2. **Yalıtılmış zeminde faz ve nötre aynı anda dokunma:** Kişi toprakla temassız (yalıtılmış) bir zemindeyken bir eliyle faza, öbür eliyle nötre dokunursa akım kişinin vücudundan geçip nötrden geri döner. Giden ve dönen akım eşit kaldığı için röle kişiyi bir lamba gibi görür ve **açmaz**.

> **Çözümlü örnek:** Kuru ahşap merdiven üstünde duran bir kişi çıplak elle hem faz hem nötr ucuna aynı anda dokunursa $30\\ \\text{mA}$'lik KAKR devreyi açar mı?
>
> - **Hayır.** Toprağa kaçan akım yoktur; fazdan giren akımın tamamı nötrden döndüğü için rölede fark oluşmaz.

> **Sık hata:** Kaçak akım rölesi takılınca sigortanın kaldırılabileceğini düşünmek. Sigorta aşırı yük ve kısa devreyi, KAKR ise toprak kaçağını korur; biri diğerinin yerini tutmaz.
`),
      dene: ["at-t3-asiri"],
    },
  ],
  test: ["at-t3-sagla", "at-t3-notr", "at-t3-iki-iletken", "at-c-kakr"],
};
