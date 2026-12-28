import { md, type Ders } from "../../../../src/dersler/tipler";

export const UNITE_1: Ders = {
  hafta: 1,
  baslik: "VLSI Temelleri, Gösterimler ve Tasarım Akışı",
  ozet: "VLSI'ın ne olduğu, CMOS kapıların içi, üretim adımları, bir tasarımın üç ayrı gösterimi, hiyerarşi ilkeleri ve koddan maskeye giden ASIC akışı.",
  bolumler: [
    {
      baslik: "VLSI ve Moore yasası",
      metin: md(`
**Neden önemli?** Bugün tek bir yongada milyarlarca transistör var. Hiç kimse bu kadar elemanı tek tek çizemez; dersin geri kalanındaki her yöntem (Verilog, sentez, hiyerarşi, otomatik yerleştirme) bu sorunun cevabıdır.

**VLSI** (very large scale integration), çok sayıda transistörü tek bir silisyum kalıba yerleştirme işidir. SSI'dan VLSI'a ölçeklerin kapı sayıları [FPGA pratiğinin 1. haftasında](/fpga/ders/1) tablo halinde var.

**Moore yasası** bir fizik yasası değil, gözlemdir: bir yongaya ekonomik olarak sığan transistör sayısı yaklaşık **iki yılda bir ikiye katlanır**. Transistör küçüldükçe üç şey birlikte değişir:

- aynı alana daha çok transistör sığar, transistör başına maliyet düşer,
- geçit sığası azaldığı için anahtarlama hızlanır,
- buna karşılık teller görece yavaşlar, kaçak akım ve ısı sorunu büyür.

> **Çözümlü örnek:** 2 milyon transistörlü bir yonga ailesi iki yılda bir ikiye katlanırsa 10 yıl sonra kaç transistör içerir?
>
> 1. 10 yılda 10 / 2 = 5 katlanma olur.
> 2. 2 milyon × 2⁵ = 2 milyon × 32 = 64 milyon.

**Dennard ölçeklemesi** bunun eşiydi: transistör küçülürken gerilim de aynı oranda düşer, birim alandaki güç değişmezdi. 2005 dolaylarında gerilim daha fazla düşürülemez oldu (kaçak akım büyüdü), güç yoğunluğu artmaya başladı. Saat hızını yükseltmek yerine **çok çekirdekli** işlemcilere geçilmesinin nedeni bu ısı duvarıdır.

Bir tasarım üç ölçüyle değerlendirilir: güç, başarım ve alan, kısaca **PPA** (power, performance, area). Üçü birlikte en iyi yapılamaz. 32 bitlik toplamayı tek bir bit toplayıcıyla 32 saatte yapmak alanı ve anlık gücü azaltır, ama sonucu geciktirir. Alanın küçülmesi iki yoldan para kazandırır: puldan daha çok yonga çıkar ve bir toz tanesinin yongaya denk gelme olasılığı düşer, yani **verim** (yield, sağlam yonga oranı) artar.

> **Sık hata:** Moore yasasını "saat hızı iki yılda ikiye katlanır" diye söylemek. Yasa transistör **sayısı** içindir; saat hızı 2000'lerin ortasından beri güç sınırı yüzünden yavaş artıyor.
`),
      dene: ["vl-1-moore-hesap"],
    },
    {
      baslik: "CMOS kapılar ve güç",
      metin: md(`
**Neden önemli?** Verilog'da yazdığın her kapı sonunda birkaç transistöre dönüşür. Hangi kapının neden küçük, neden hızlı olduğunu bilmek sentez raporunu okumanı sağlar.

CMOS'ta iki tür transistör birlikte kullanılır:

- **NMOS:** geçidi 1 iken iletir, çıkışı toprağa (GND) çeker.
- **PMOS:** geçidi 0 iken iletir, çıkışı beslemeye (VDD) çeker. Çizimde geçidinde yuvarlak vardır.

NMOS 0'ı **güçlü**, 1'i zayıf (eşik gerilimi kadar eksik) geçirir; PMOS tam tersidir. PMOS'ların yukarıda, NMOS'ların aşağıda durmasının nedeni budur.

[[G-H1-01]]

Her CMOS kapısı iki ağdan oluşur. Üstteki **yukarı çekme ağı** PMOS'lardan, alttaki **aşağı çekme ağı** NMOS'lardan kurulur ve bunlar birbirinin eşleniğidir: biri seriyse öbürü paraleldir. VE DEĞİL kapısında çıkış ancak A **ve** B 1 iken 0 olmalıdır, bu yüzden NMOS'lar seridir.

Aynı kural **VEYA DEĞİL (NOR)** ve birleşik kapılarda da işler. 2 girişli NOR kapısında girişlerden biri 1 olunca çıkış 0'a inmelidir; bu yüzden aşağıda NMOS'lar paralel, yukarıda PMOS'lar seridir (4 transistör). **AOI21** kapısı Y = DEĞİL(A·B + C) işlevini tek katta yapar: aşağıda A ile B seri, C onlara paraleldir; yukarıda A ile B paralel, C onlara seridir. Her giriş iki transistör ister, toplam **6 transistör**. Aynı mantıkla 4 girişli **AOI22** kapısı Y = DEĞİL(A·B + C·D) işlevini tek katta **8 transistörle** (aşağıda A–B seri, C–D seri, iki kol paralel; yukarıda eşleniği) kurar. Aynı işlev ayrı VE ve VEYA DEĞİL kapılarıyla çok daha fazla transistör tutardı.

**İletim kapısı** (transmission gate) paralel bağlı bir NMOS ile bir PMOS'tur: NMOS geçidine 1, PMOS geçidine 0 verilince ikisi de iletir, biri 0'ı öbürü 1'i güçlü geçirdiği için sinyal kayıpsız ulaşır. Küçük çoklayıcılar ve latch'ler bununla kurulur.

Girişler 0 ya da 1'de dururken iki ağdan yalnızca biri iletir; VDD'den GND'ye doğrudan yol yoktur. Durağan güç bu yüzden çok küçüktür. Asıl güç, çıkış sığası dolup boşalırken harcanır:

P = α · C · V² · f

Burada α anahtarlama oranı, C sığa, V besleme gerilimi, f saat frekansıdır. Gerilim **karesiyle** girdiği için güç azaltmanın en etkili yolu gerilimi düşürmektir.

> **Çözümlü örnek:** Besleme 1,2 V'tan 0,6 V'a inerse, diğerleri aynı kalırken dinamik güç ne olur?
>
> 1. Gerilim yarıya indi: 0,6 / 1,2 = 1/2.
> 2. Güç karesiyle değişir: (1/2)² = 1/4. Dinamik güç dörtte birine düşer.

> **Sık hata:** CMOS'ta en basit kapının VE olduğunu sanmak. CMOS doğal olarak **tersleyen** kapı üretir: VE DEĞİL 4 transistördür, VE ise ardına bir DEĞİL eklendiği için 6 transistördür.
`),
      dene: ["vl-1-ve-transistor"],
    },
    {
      baslik: "MOS üretim adımları",
      metin: md(`
**Neden önemli?** 8. ünitedeki tasarım kuralları (en az genişlik, en az aralık) keyfî değildir; üretimdeki bu adımların ne kadar ince ve ne kadar hizalı yapılabildiğinden gelir.

Yonga, silisyum pul (wafer) üstünde katman katman kurulur. Her katman aynı döngüyle desenlenir; deseni taşıyan kalıba **maske** denir:

[[G-H1-02]]

1. **Oksitleme:** pul ısıtılır, yüzeyde yalıtkan silisyum dioksit oluşur.
2. **Fotorezist kaplama:** ışığa duyarlı bir kat sürülür.
3. **Pozlama:** maskeden geçen mor ötesi ışık belirli yerlere düşer. Bu işlemin tamamına **fotolitografi** denir.
4. **Banyo:** pozitif rezistte ışık gören yerler çözülüp açılır.
5. **Aşındırma:** açılan yerlerdeki oksit kaldırılır, sonra kalan rezist temizlenir.
6. **Katkılama:** iyon ekme ya da difüzyonla kaynak ve savak bölgeleri oluşturulur.

Bu döngü geçit katmanı, bağlantı delikleri ve metal katmanları için tekrarlanır. Metal kaplama tellerin, tellerin arasındaki oksit yalıtımın kaynağıdır.

**Transistör nerede oluşur?** Maske çiziminde **polisilikon** (geçit) şeridinin **difüzyon** (kaynak-savak) şeridini **kestiği** her yerde bir MOS transistör vardır. İki metalin kesişmesi ise bağlantı bile değildir; arada bağlantı deliği (via) gerekir.

**Kendinden hizalı geçit:** önce geçit çizilir, katkılama sonra yapılır. Geçidin kendisi altındaki kanalı örttüğü için kaynak ve savak tam geçidin kenarında başlar; maske kayması kanalı bozmaz.

> **Sık hata:** Her transistör için ayrı maske gerektiğini sanmak. Bir maske, pulun bütün yongalarındaki o katmanı bir kerede desenler. Maske sayısı transistör sayısına değil **katman** sayısına bağlıdır.
`),
      dene: ["vl-1-maske"],
    },
    {
      baslik: "Üç gösterim: Y diyagramı",
      metin: md(`
**Neden önemli?** Sınavda "davranışsal", "yapısal" ve "fiziksel" sözcükleri sık geçer. Aynı devrenin üç ayrı anlatımıdır; akıştaki her araç birinden öbürüne çevirir.

- **Davranışsal gösterim:** devre ne yapar? Algoritma, RTL kod, Boole denklemi.
- **Yapısal gösterim:** hangi parçalardan kurulu, parçalar nasıl bağlı? Blok şeması, bağlantı listesi.
- **Fiziksel gösterim:** parçalar silisyumda nerede ve hangi biçimde? Yerleşim planı, hücreler, çokgenler.

Gajski ve Kuhn bu üçünü üç kollu bir diyagramda çizer. Halkalar soyutlama düzeyleridir: dışta sistem, içte transistör.

[[G-H1-03]]

Tasarım bu diyagramda bir yürüyüştür. **Sentez** davranıştan yapıya, **yerleştirme ve yönlendirme** yapıdan fiziksele geçer. İçeri doğru her adım ayrıntı ekler.

Örnek, tek bitlik bir karşılaştırma:

- davranış: ~y = (a == b)~
- yapı: bir XOR ve ardında bir DEĞİL
- fiziksel: bu hücrelerin metal ve geçit çokgenleri

> **Sık hata:** Yapısal gösterimi fiziksel sanmak. Bağlantı listesi hangi kapının hangisine bağlı olduğunu söyler, ama yongada **nerede** durduğunu söylemez.
`),
      dene: ["vl-1-netlist-gosterim"],
    },
    {
      baslik: "Hiyerarşik tasarım",
      metin: md(`
**Neden önemli?** Çıkmış sınavlardaki "topla4'ü kullanarak topla8 yazınız" sorusu, bu bölümün tam olarak sınandığı yerdir.

Büyük bir tasarım küçük parçalara, onlar daha küçük parçalara bölünür. Dört ilke bölmenin iyi olup olmadığını söyler:

- **Hiyerarşi:** modülü alt modüllere, anlaşılır boyuta gelene kadar bölmek.
- **Düzenlilik:** az sayıda farklı parça tasarlayıp çok kez kullanmak.
- **Modülerlik:** her parçanın arayüzünün (portlarının) açık ve kesin olması; içi bilinmeden kullanılabilmesi.
- **Yerellik:** ayrıntının parçanın içinde kalması; bağlantıların kısa ve yakın olması.

[[G-H1-05]]

İki çalışma yönü vardır. **Yukarıdan aşağı** tasarımda önce sistem bölünür, en son küçük bloklar yazılır. **Aşağıdan yukarı** tasarımda hazır, sınanmış küçük bloklar birleştirilir. Gerçekte ikisi birlikte kullanılır: mimari yukarıdan, hücre kitaplığı aşağıdan gelir.

> **Çözümlü örnek:** 32 bitlik toplayıcı topla4'lerden kurulursa kaç topla4 gerekir ve kaç ayrı modül **tasarlanır**?
>
> 1. 32 / 4 = 8 örnek gerekir.
> 2. Tasarlanan modül iki tanedir: topla4 ve onları bağlayan üst modül. Aradaki fark düzenliliğin kazancıdır.

> **Sık hata:** Modülü "tek bir işlev çağrısı" gibi düşünmek. Yazılımda işlev bir kez bellekte durur ve sırayla çağrılır; donanımda her örnek silisyumda **ayrı bir kopyadır** ve hepsi aynı anda çalışır.
`),
      dene: ["vl-1-kopya"],
    },
    {
      baslik: "ASIC tasarım akışı",
      metin: md(`
**Neden önemli?** Yanlış bir satırın hangi aşamada yakalandığı, düzeltmenin dakika mı yoksa aylar mı süreceğini belirler. Akış, hataları olabildiğince erken yakalamak için bu sırayla dizilmiştir.

FPGA'nın akışı [FPGA pratiğinin 2. haftasında](/fpga/ders/2) anlatılıyor; ilk adımlar ortaktır. ASIC'te sentezden sonrası ayrılır, çünkü yongayı hazır bulmaz, sen çizersin:

[[G-H1-04]]

| Aşama | Ne üretir? | Örnek araç |
| --- | --- | --- |
| RTL kodlama | Verilog kaynak | metin düzenleyici |
| İşlevsel benzetim | dalga formu, hata raporu | Icarus Verilog, ModelSim, VCS |
| Mantık sentezi | standart hücrelerden bağlantı listesi | Design Compiler, Yosys |
| Yerleşim planı, yerleştirme, yönlendirme | çizim (layout) | Innovus, OpenROAD |
| Zamanlama analizi (STA) | yolların gecikme raporu | PrimeTime, OpenSTA |
| DRC ve LVS | kural ve eşdeğerlik raporu | Calibre, Magic |

**Sentez üç adımda** çalışır: önce RTL genel kapılara çevrilir (translation), sonra Boole ifadeleri sadeleştirilir (optimization), en son bu ifadeler kitaplıktaki gerçek hücrelerle eşlenir (**teknoloji eşleme**, technology mapping).

**Benzetim de üç ayrı noktada** yapılır ve gittikçe yavaş ama gerçeğe yakındır:

- **RTL benzetimi:** gecikme yok, yalnız işlev.
- **Kapı düzeyi benzetim:** sentezden sonra, hücre gecikmeleriyle.
- **Yerleşim sonrası benzetim:** tellerin direnç ve sığasından gelen gecikmeler de (SDF dosyasıyla) eklenir.

**Ön uç** (front end) sentezle biter ve devrenin **ne** yaptığıyla ilgilenir. **Arka uç** (back end) devrenin silisyumda **nerede** durduğuyla ilgilenir. Sonunda çizim **GDSII** dosyası olarak fabrikaya gönderilir; bu ana **tape-out** denir ve geri dönüşü pahalıdır.

Bilgisayar destekli tasarım (CAD) araçları olmadan bu akış yürümez: araç, standart hücre kitaplığını (hazır çizilmiş ve ölçülmüş kapılar) ve kısıt dosyasını (saat periyodu, giriş gecikmeleri) okuyup en iyi yerleşimi arar.

> **Sık hata:** Benzetimin geçmesini "yonga çalışır" diye okumak. İşlevsel benzetim gecikmeleri bilmez. Tellerin gerçek gecikmesi ancak yönlendirmeden sonra belli olur ve zamanlama analiziyle denetlenir.
`),
      dene: ["vl-1-tapeout"],
    },
  ],
  test: ["vl-1-moore", "vl-1-pmos", "vl-1-guc", "vl-1-litografi", "vl-1-sentez-yon", "vl-1-duzenlilik", "vl-1-akis-sira", "vl-1-arka-uc"],
};
