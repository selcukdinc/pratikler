import { turet } from "./yardimci.ts";

export const unite1 = [
  ...turet(1, "u1-temel", [
    {
      id: "vl-1-moore", tip: "mcq", zorluk: 1,
      soru: "Moore yasası neyin yaklaşık iki yılda bir ikiye katlandığını söyler?",
      secenekler: ["İşlemcinin saat frekansının", "Yongaya sığan transistör sayısının", "Silisyum pulun çapının", "Besleme geriliminin"], dogru: 1,
      aciklama: "Yasa bir gözlemdir ve transistör **sayısı** içindir. Saat hızı 2000'lerin ortasından beri güç sınırı yüzünden yavaş artıyor.",
    },
    {
      id: "vl-1-moore-hesap", tip: "num", zorluk: 2,
      soru: "Bir yonga ailesinde transistör sayısı iki yılda bir ikiye katlanıyor. Bugün 3 milyon transistör varsa 8 yıl sonra kaç milyon transistör olur?\n\n____ milyon",
      bosluklar: [["48"]],
      aciklama: "8 yılda 8 / 2 = 4 katlanma olur: 3 × 2⁴ = 3 × 16 = **48 milyon**.",
    },
    {
      id: "vl-1-dennard", tip: "mcq", zorluk: 2,
      soru: "İşlemcilerde saat hızını yükseltmek yerine çok çekirdeğe geçilmesinin temel nedeni hangisidir?",
      secenekler: ["Transistör sayısının artık hiç artmaması", "Tek çekirdekli yongaların üretilememesi", "Gerilim düşürülemeyince güç yoğunluğunun artması", "Verilog'un yüksek frekansı desteklememesi"], dogru: 2,
      aciklama: "Dennard ölçeklemesinde transistör küçülürken gerilim de düşer, güç yoğunluğu değişmezdi. Gerilim daha fazla düşürülemeyince frekansı artırmak yongayı aşırı ısıtmaya başladı.",
    },
    {
      id: "vl-1-ppa", tip: "mcq", zorluk: 2,
      soru: "32 bitlik paralel toplayıcı yerine, tek bit toplayıcıyla 32 saatte toplayan seri devre kullanılıyor. PPA açısından ne olur?",
      secenekler: ["Alan büyür, sonuç erken çıkar", "Alan küçülür, sonuç geç çıkar", "Alan küçülür, sonuç erken çıkar", "Alan da gecikme de değişmez"], dogru: 1,
      aciklama: "Aynı donanım 32 kez kullanıldığı için alan ve anlık güç azalır; karşılığında sonuç 32 saat sonra hazır olur. Güç, başarım ve alan birlikte en iyi yapılamaz.",
    },
  ]),
  ...turet(1, "u1-cmos", [
    {
      id: "vl-1-pmos", tip: "tf", zorluk: 1, dogru: true,
      soru: "PMOS transistör, geçidine 0 verildiğinde iletir ve çıkışı beslemeye çeker.",
      aciklama: "NMOS bunun tersidir: geçidi 1 iken iletir ve çıkışı toprağa çeker.",
    },
    {
      id: "vl-1-ve-transistor", tip: "num", zorluk: 2,
      soru: "Statik CMOS'ta 2 girişli bir VE kapısı en az kaç transistörle kurulur?\n\n____ transistör",
      bosluklar: [["6"]],
      aciklama: "CMOS doğal olarak tersleyen kapı üretir. VE DEĞİL 4 transistör, ardındaki DEĞİL 2 transistör: toplam **6**.",
    },
    {
      id: "vl-1-nor-yapi", tip: "mcq", zorluk: 2,
      soru: "2 girişli statik CMOS VEYA DEĞİL (NOR) kapısının transistörleri nasıl bağlıdır?",
      secenekler: ["NMOS'lar paralel, PMOS'lar seri", "NMOS'lar seri, PMOS'lar paralel", "Hem NMOS'lar hem PMOS'lar seri", "Hem NMOS'lar hem PMOS'lar paralel"], dogru: 0,
      aciklama: "Girişlerden **biri** 1 olunca çıkış 0'a inmelidir, bu yüzden NMOS'lar paraleldir. Yukarı çekme ağı bunun eşleniğidir: PMOS'lar seri.",
    },
    {
      id: "vl-1-aoi", tip: "num", zorluk: 3,
      soru: "Y = DEĞİL(A·B + C·D) işlevi tek katlı bir statik CMOS kapısıyla (AOI22) kurulursa kaç transistör gerekir?\n\n____ transistör",
      bosluklar: [["8"]],
      aciklama: "Birleşik kapıda her giriş bir NMOS ve bir PMOS ister: 4 giriş × 2 = **8**. Aşağıda A-B seri, C-D seri ve bu iki kol paraleldir; yukarıda tam tersi.",
    },
    {
      id: "vl-1-guc", tip: "num", zorluk: 2,
      soru: "Bir CMOS devrede besleme gerilimi yarıya indirilip saat frekansı iki katına çıkarılıyor. Yeni dinamik güç eskisinin kaç katıdır?\n\n____",
      bosluklar: [["0.5"]],
      aciklama: "P = α · C · V² · f. Gerilim karesiyle girer: (1/2)² × 2 = 1/4 × 2 = **0,5**. Frekans iki katına çıktığı halde güç yarıya iner.",
    },
    {
      id: "vl-1-iletim", tip: "tf", zorluk: 2, dogru: true,
      soru: "İletim kapısında NMOS ile PMOS paralel bağlanır, çünkü biri 0'ı, öbürü 1'i kayıpsız geçirir.",
      aciklama: "NMOS 0'ı güçlü, PMOS 1'i güçlü geçirir. İkisi birlikte açılınca her iki değer de tam gerilimle ulaşır.",
    },
  ]),
  ...turet(1, "u1-uretim", [
    {
      id: "vl-1-litografi", tip: "mcq", zorluk: 1,
      soru: "Üretimde maskedeki desenin ışıkla pul yüzeyindeki fotoreziste aktarılmasına ne denir?",
      secenekler: ["Oksitleme", "Katkılama", "Paketleme", "Fotolitografi"], dogru: 3,
      aciklama: "Işığa duyarlı rezist maskeden geçen ışıkla pozlanır, banyo edilir ve desen yüzeyde kalır. Aynı döngü her katman için tekrarlanır.",
    },
    {
      id: "vl-1-maske", tip: "tf", zorluk: 1, dogru: false,
      soru: "Bir yongadaki transistör sayısı iki katına çıkarsa gereken maske sayısı da iki katına çıkar.",
      aciklama: "Maske sayısı **katman** sayısına bağlıdır. Bir maske, o katmandaki bütün şekilleri bir kerede desenler.",
    },
    {
      id: "vl-1-kesisim", tip: "mcq", zorluk: 2,
      soru: "Maske çiziminde polisilikon şeridi difüzyon şeridini kestiği yerde ne oluşur?",
      secenekler: ["Bağlantı deliği", "MOS transistör", "Kısa devre", "Metal tel"], dogru: 1,
      aciklama: "Polisilikon geçit, kestiği difüzyonun iki yanı kaynak ve savak olur. Bağlantı için ayrıca bağlantı deliği çizilmesi gerekir.",
    },
    {
      id: "vl-1-hizali", tip: "mcq", zorluk: 3,
      soru: "Kendinden hizalı geçit yönteminde kaynak ve savağın geçidin tam kenarında başlamasını ne sağlar?",
      secenekler: ["Kanalın iki ayrı maskeyle çizilmesi", "Oksidin katkılamadan sonra büyütülmesi", "Katkılama yapılırken kanalı geçidin örtmesi", "Metal katmanın en önce kaplanması"], dogru: 2,
      aciklama: "Önce geçit oluşturulur, sonra katkılanır. Geçit altındaki kanalı kapattığı için ayrı bir hizalama gerekmez.",
    },
  ]),
  ...turet(1, "u1-gosterim", [
    {
      id: "vl-1-sentez-yon", tip: "mcq", zorluk: 2,
      soru: "Y diyagramında mantık sentezi hangi gösterimden hangisine geçiştir?",
      secenekler: ["Davranışsaldan yapısala", "Yapısaldan fiziksele", "Fizikselden yapısala", "Fizikselden davranışsala"], dogru: 0,
      aciklama: "RTL kod davranıştır, sentezin çıktısı olan bağlantı listesi yapıdır. Yapıdan fiziksele geçişi yerleştirme ve yönlendirme yapar.",
    },
    {
      id: "vl-1-netlist-gosterim", tip: "tf", zorluk: 1, dogru: false,
      soru: "Kapıların bağlantı listesi (netlist), devrenin fiziksel gösterimidir.",
      aciklama: "Bağlantı listesi hangi kapının hangisine bağlı olduğunu söyler, yongada nerede durduğunu söylemez: **yapısal** gösterimdir.",
    },
    {
      id: "vl-1-fiziksel-degil", tip: "mcq", zorluk: 2,
      soru: "Hangisi davranışsal gösterime örnektir?",
      secenekler: ["Metal katmanın çokgenleri", "Standart hücrelerin yerleşimi", "Kapıların bağlantı listesi", "Bir Boole denklemi"], dogru: 3,
      aciklama: "Boole denklemi ne hesaplandığını söyler, hangi kapıların nasıl bağlandığını söylemez. Çokgenler ve yerleşim fiziksel, bağlantı listesi yapısaldır.",
    },
  ]),
  ...turet(1, "u1-hiyerarsi", [
    {
      id: "vl-1-duzenlilik", tip: "mcq", zorluk: 2,
      soru: "Az sayıda farklı parça tasarlayıp aynı parçayı defalarca kullanmak hangi ilkedir?",
      secenekler: ["Yerellik", "Düzenlilik", "Modülerlik", "Gözlenebilirlik"], dogru: 1,
      aciklama: "**Düzenlilik** tasarım ve sınama emeğini azaltır. Modülerlik arayüzün açık olması, yerellik ayrıntının ve bağlantıların parça içinde kalmasıdır.",
    },
    {
      id: "vl-1-kopya", tip: "tf", zorluk: 2, dogru: false,
      soru: "Bir modül iki kez örneklenirse yongada tek kopyası bulunur ve iki örnek onu sırayla kullanır.",
      aciklama: "Her örnek silisyumda ayrı bir donanımdır ve hepsi aynı anda çalışır. Yazılımdaki işlev çağrısından farkı budur.",
    },
    {
      id: "vl-1-asagidan", tip: "fill", zorluk: 1,
      soru: "Hazır ve sınanmış küçük blokları birleştirerek büyüğünü kurmaya ____ yukarı tasarım denir.",
      bosluklar: [["aşağıdan"]],
      aciklama: "Tersi yukarıdan aşağı tasarımdır: önce sistem bölünür, en son küçük bloklar yazılır. Gerçek projede ikisi birlikte kullanılır.",
    },
  ]),
  ...turet(1, "u1-akis", [
    {
      id: "vl-1-akis-sira", tip: "mcq", zorluk: 2,
      soru: "ASIC akışında doğru sıra hangisidir?",
      secenekler: ["Sentez, RTL, benzetim, yönlendirme", "RTL, yönlendirme, sentez, benzetim", "RTL, benzetim, sentez, yönlendirme", "Benzetim, yönlendirme, RTL, sentez"], dogru: 2,
      aciklama: "Önce kod yazılır, işlevi benzetimle sınanır, sentezle kapılara çevrilir, sonra yerleştirilip yönlendirilir. En sonda çizim fabrikaya gönderilir.",
    },
    {
      id: "vl-1-arka-uc", tip: "mcq", zorluk: 2,
      soru: "Hangisi arka uç (back end) işidir?",
      secenekler: ["Saat ağacının kurulması", "RTL kodun yazılması", "Testbench'in yazılması", "Mimarinin belirlenmesi"], dogru: 0,
      aciklama: "Ön uç sentezle biter ve devrenin ne yaptığıyla ilgilenir. Yerleşim planı, saat ağacı ve yönlendirme gibi fiziksel işler arka uçtur.",
    },
    {
      id: "vl-1-tapeout", tip: "fill", zorluk: 1,
      soru: "Bitmiş çizimin GDSII dosyası olarak fabrikaya gönderilmesine İngilizce ____ denir.",
      bosluklar: [["tape-out", "tapeout", "tape out"]],
      aciklama: "**Tape-out** sonrası hatanın düzeltilmesi yeni maske demektir; bütün denetimler bundan önce bitirilir.",
    },
    {
      id: "vl-1-esleme", tip: "mcq", zorluk: 3,
      soru: "Sentezin hangi adımında sadeleştirilmiş Boole ifadeleri kitaplıktaki gerçek hücrelerle karşılanır?",
      secenekler: ["Çeviri", "Eniyileme", "Kural denetimi", "Teknoloji eşleme"], dogru: 3,
      aciklama: "Sıra: RTL genel kapılara çevrilir, ifadeler sadeleştirilir, sonra **teknoloji eşleme** ile standart hücreler seçilir.",
    },
    {
      id: "vl-1-benzetim-turu", tip: "mcq", zorluk: 2,
      soru: "Tellerin direnç ve sığasından gelen gecikmeleri de hesaba katan benzetim hangisidir?",
      secenekler: ["RTL benzetimi", "Kapı düzeyi benzetim", "Yerleşim sonrası benzetim", "Davranışsal benzetim"], dogru: 2,
      aciklama: "Tel uzunlukları ancak yönlendirmeden sonra bellidir. RTL benzetiminde gecikme yoktur, kapı düzeyinde yalnız hücre gecikmeleri vardır.",
    },
  ]),
];
