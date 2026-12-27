import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_6: Ders = {
  hafta: 6,
  baslik: "Sonlu Durum Makineleri (FSM)",
  ozet: "Finalin ana konusu: durum bulma, Moore ve Mealy zamanlaması, durum kodlama, üç yazım biçimi, diyagramdan koda geçiş, dizi yakalayıcılar, şifre makinesi, süreli makineler ve UART alıcı.",
  bolumler: [
    {
      baslik: "FSM'nin parçaları ve durum tablosu",
      metin: md(`
**Neden önemli?** Finalin merkezindeki konu budur. Çözümün zor kısmı Verilog değil, **durumları bulmaktır**; durumlar doğruysa kod neredeyse kendiliğinden yazılır.

Sonlu durum makinesi (FSM), geçmişi sınırlı sayıda **durumla** özetleyen saatli bir devredir. Üç parçası vardır: sonraki durum mantığı, durum yazmacı ve çıkış mantığı.

**Durum nedir?** Şu sorunun cevabıdır: "Bundan sonra doğru karar vermek için geçmişten **neyi hatırlamam** gerekiyor?" Farklı davranış gerektiren her geçmiş bir durumdur, aynı davranışı gerektiren geçmişler tek durumda birleşir.

> **Çözümlü örnek:** Seri gelen bitlerde o ana kadar **tek sayıda** 1 geldiyse çıkışı 1 yapan devre.
>
> 1. Neyi hatırlamalıyım? Kaç tane 1 geldiğini değil, yalnızca tek mi çift mi olduğunu.
> 2. İki durum yeter: CIFT (başlangıç, y = 0) ve TEK (y = 1).
> 3. 0 gelince durum değişmez, 1 gelince öbür duruma geçilir.

Bu bilgi bir **durum tablosuna** yazılır. Her satır bir durum, her giriş değeri için bir sütun:

| Şimdiki durum | x = 0 | x = 1 | y |
| --- | --- | --- | --- |
| CIFT | CIFT | TEK | 0 |
| TEK | TEK | CIFT | 1 |

Tabloyu bitirince iki denetim yap:

1. Her durumda **her giriş değeri** için bir geçiş var mı? n giriş biti varsa her durumdan 2ⁿ koşul çıkar.
2. Reset hangi duruma götürüyor?

> **Sık hata:** Sayıyı duruma yazmak: "bir tane 1 geldi", "iki tane 1 geldi"... Böyle bir makine sonsuz durum ister. Yalnızca karar için gerekli özeti tut.
`),
      dene: ["vl-6-uce-bolunme"],
    },
    {
      baslik: "Moore ve Mealy zamanlaması",
      metin: md(`
**Neden önemli?** "Çıkış ne zaman 1 olur?" sorusunun cevabı makinenin türüne göre bir saat kayar. Dalga formu çizerken en çok burada puan gider.

- **Moore:** çıkış yalnızca **duruma** bağlıdır. Diyagramda çıkış dairenin **içine** yazılır.
- **Mealy:** çıkış **duruma ve girişe** bağlıdır. Diyagramda çıkış okun **üstüne**, giriş/çıkış biçiminde yazılır: ~1/0~.

İki türün genel karşılaştırma tablosu [FPGA, 11. haftada](/fpga/ders/11). Burada aynı işi yapan iki makinenin dalgasına bakalım. Aranan dizi 101:

[[G-H6-01]]

- Mealy, üçüncü bit **gelirken** 1 olur ve kenarda söner; darbe girişin ne zaman değiştiğine bağlıdır.
- Moore o biti kenarda örnekler, yeni duruma geçer ve çıkışı **tam bir saat** 1 tutar.
- Mealy bir durum azdır: "dizi tamamlandı" bilgisini duruma değil, geçişe yazar.

Mealy çıkışı bir yazmaçtan geçirilirse zamanlaması Moore ile aynı olur ve girişteki kısa kıpırtılar çıkışa ulaşmaz.

Kendin dene. Dizi seç, bitleri tek tek gir; iki satırın hangi kenarda 1 olduğunu karşılaştır. "Örtüşen" kapalıyken bulunan dizinin bitleri yeniden kullanılmaz:

[[G-H6-02]]

> **Sık hata:** Koda bakıp türü durum sayısından çıkarmaya çalışmak. Tek bakılacak yer çıkışın ifadesidir: içinde **giriş** geçiyorsa Mealy, yalnız durum geçiyorsa Moore.
`),
      dene: ["vl-6-ifade-mealy"],
    },
    {
      baslik: "Durum kodlama",
      metin: md(`
**Neden önemli?** Kâğıtta S0, S1, S2 yazarsın ama donanımda her durum bir bit dizisidir. Kaç flip-flop gerektiği sınavın klasik hesap sorusudur.

| Kodlama | N durum için bit | 4 durum | Ne zaman? |
| --- | --- | --- | --- |
| İkili (binary) | log₂N, yukarı yuvarlanır | 00, 01, 10, 11 | flip-flop az olsun |
| Gray | ikiliyle aynı | 00, 01, 11, 10 | sıralı ilerleyen makine, tek bit değişsin |
| Bir sıcak (one-hot) | N | 0001, 0010, 0100, 1000 | hız öncelikli, flip-flop bol |

Bir sıcak kodlamada "hangi durumdayım?" sorusu tek bite bakarak cevaplanır; sonraki durum mantığı sığlaşır ve makine hızlanır.

Verilog'da durum adları **localparam** ile verilir. ~parameter~ dışarıdan değiştirilebilir, ~localparam~ değiştirilemez; durum kodunun değişmesi istenmediği için ikincisi doğrudur:
${kod(`
module kodlama_ornek (input clk, rst, git, output reg [1:0] durum);
    localparam BEKLE = 2'b00, CALIS = 2'b01, BITTI = 2'b10;
    always @(posedge clk)
        if (rst) durum <= BEKLE;
        else case (durum)
            BEKLE:   durum <= git ? CALIS : BEKLE;
            CALIS:   durum <= BITTI;
            BITTI:   durum <= BEKLE;
            default: durum <= BEKLE;     // 11: kullanılmayan kod
        endcase
endmodule
`)}
3 durum iki bitle kodlanınca 11 boşta kalır. Bir parazit makineyi oraya götürürse ~default~ satırı onu bilinen bir duruma döndürür. Bu satır olmasaydı makine 11'de **kilitlenirdi**.

> **Çözümlü örnek:** 9 durumlu makine ikili ve bir sıcak kodlamada kaç flip-flop ister, ikilide kaç kod boşta kalır?
>
> 1. 2³ = 8 < 9 ≤ 2⁴ = 16, ikili için 4 flip-flop.
> 2. Bir sıcak için 9 flip-flop.
> 3. İkilide 16 − 9 = 7 kod boştadır.

> **Sık hata:** ~reg durum;~ bildirip üç durum atamak. Tek bitlik reg'e 2'b10 yazılırsa üst bit atılır ve durum 0 olur; makine sessizce yanlış çalışır.
`),
      dene: ["vl-6-ff-6"],
    },
    {
      baslik: "Üç yazım biçimi",
      metin: md(`
**Neden önemli?** Sınavda hangisini yazdığın önemli değildir, **karıştırmaman** önemlidir. Birini seç, kalıbını ezberle ve hep onu kullan. Önerimiz iki ~always~ ve bir ~assign~.

Hepsi aynı tek-çift makinesi (1. bölümdeki eşlik).

**İki always (önerilen):** durum yazmacı saatli, sonraki durum kombinasyonel, çıkış ayrı.
${kod(`
module eslik2 (input clk, rst, x, output y);
    localparam CIFT = 1'b0, TEK = 1'b1;
    reg durum, sonraki;

    always @(posedge clk or posedge rst)    // 1. durum yazmacı
        if (rst) durum <= CIFT;
        else     durum <= sonraki;

    always @(*) begin                       // 2. sonraki durum
        sonraki = durum;                    // varsayılan: yerinde kal
        case (durum)
            CIFT: if (x) sonraki = TEK;
            TEK:  if (x) sonraki = CIFT;
        endcase
    end

    assign y = (durum == TEK);              // 3. çıkış (Moore)
endmodule
`)}
**Üç always:** üçüncü parça da ~always~ olur. Çıkış ~@(*)~ içinde yazılırsa yukarıdakiyle aynıdır; ~@(posedge clk)~ içinde yazılırsa çıkış **yazmaçlı** olur, kıpırtısızdır.

**Tek always:** her şey saatli blokta.
${kod(`
module eslik1 (input clk, rst, x, output reg y);
    localparam CIFT = 1'b0, TEK = 1'b1;
    reg durum;
    always @(posedge clk or posedge rst)
        if (rst) begin
            durum <= CIFT;
            y     <= 1'b0;
        end else case (durum)
            CIFT: if (x) begin durum <= TEK;  y <= 1'b1; end
            TEK:  if (x) begin durum <= CIFT; y <= 1'b0; end
        endcase
endmodule
`)}
Tek ~always~ kısadır ve latch üretmez, ama çıkış **geçişte** atanmalıdır. ~TEK: y <= 1;~ diye **duruma** yazılırsa çıkış bir saat gecikir, çünkü durum TEK olduktan sonraki kenarda 1 olur.

**Kontrol listesi:**

1. Saatli blokta ~<=~, kombinasyonel blokta ~=~.
2. ~case~'den önce ~sonraki = durum;~.
3. ~reg~ genişliği durum koduna yetiyor.
4. Reset bir duruma götürüyor.
5. Çıkış, soruda istenen türe (Moore ya da Mealy) uyuyor.

> **Sık hata:** ~durum~'a hem saatli hem kombinasyonel bloktan atamak. Kombinasyonel blok yalnızca ~sonraki~'yi, saatli blok yalnızca ~durum~'u yazar.
`),
      dene: ["vl-6-tek-always-gecikme"],
    },
    {
      baslik: "Diyagramdan koda",
      metin: md(`
**Neden önemli?** Ocak 2023 finalinin üçüncü sorusu (30 puan) tam olarak budur: "Aşağıda verilen FSM diyagramına ait verilog kodunu yazınız."

Diyagramı mekanik biçimde koda çevirirsin:

1. **Say:** kaç daire var? Bit sayısını bul, ~localparam~ satırını yaz.
2. **Türü belirle:** çıkış dairenin içindeyse Moore, okun üstündeyse Mealy.
3. **Başlangıç:** "Start State" ya da dışarıdan gelen ok reset durumudur.
4. **Her daire bir case dalı,** o daireden **çıkan** her ok bir koşuldur. Gelen oklara bakma.
5. **Çıkış satırı:** çıkışı 1 olan durumları yaz.
6. **Denetle:** her daireden çıkan okların koşulları bütün girişleri kapsıyor mu?

Örnek: örtüşen 11 yakalayıcı, yani son iki bit 11 ise y = 1.

[[G-H6-04]]
${kod(`
module yakala11 (input clk, rst, x, output y);
    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0:      sonraki = x ? S1 : S0;
            S1:      sonraki = x ? S2 : S0;
            S2:      sonraki = x ? S2 : S0;
            default: sonraki = S0;
        endcase

    assign y = (durum == S2);
endmodule
`)}
Girişi 0, 1, 1, 1, 0 olsun. Durumlar sırayla S0, S1, S2, S2, S0; çıkış 0, 0, 1, 1, 0.

Sınavdaki diyagram bununla **neredeyse** aynıdır, tek fark S2'den çıkan ~in=1~ okudur: S2'de kalmaz, S1'e döner. Bu küçük fark makineyi **örtüşmeyen** yapar: 1111 gelince örtüşen makinenin çıkışı üç saat (2., 3. ve 4. bitten sonra) 1 olur; sınavdaki makinede ise iki **ayrı** çift için birer saat, toplam iki saat 1 olur. Diyagramı ezberden değil, oklarından oku.

> **Sık hata:** Oku tersinden okumak. S1'den S0'a giden ~in=0~ oku **S1** dalına yazılır, S0 dalına değil.
`),
      dene: ["vl-c23-s3"],
    },
    {
      baslik: "Dizi yakalayıcılar",
      metin: md(`
**Neden önemli?** Diyagram verilmezse onu senin çizmen gerekir. En sık istenen makine "şu diziyi gördüğünde 1 ver"dir ve durumlarını bulmanın kesin bir yöntemi vardır.

**Yöntem:** n bitlik dizi için Moore'da n + 1 durum açılır. **Sₖ, "aranan dizinin ilk k biti az önce geldi" demektir.** Geçişi bulmak için:

1. Şimdiye kadar gelenlerin sonuna yeni biti ekle.
2. Oluşan parçanın **sonuna** bak: aranan dizinin başıyla eşleşen **en uzun** parça kaç bit?
3. O sayı yeni durumun numarasıdır.

101 için bütün geçişler:

| Durum | Elde olan | x = 0 gelirse | x = 1 gelirse |
| --- | --- | --- | --- |
| S0 | (boş) | 0 → S0 | 1 → S1 |
| S1 | 1 | 10 → S2 | 11, sonu 1 → **S1** |
| S2 | 10 | 100 → S0 | 101 → S3 |
| S3 | 101 | 1010, sonu 10 → **S2** | 1011, sonu 1 → S1 |

[[G-H6-03]]

İki kalın geçiş en çok yanlış yapılanlardır: S1'de 1 gelince S0'a dönülmez, çünkü yeni gelen 1 de bir başlangıç olabilir.

**Örtüşme:** 10101 girişinde 101 iki kez vardır ve ortadaki 1 ortaktır.

- **Örtüşen** yakalayıcı ikisini de bulur: S3'ten 0 ile S2'ye gider.
- **Örtüşmeyen** yakalayıcı bulduktan sonra sıfırdan başlar: S3'ün satırı S0'ın satırıyla **aynıdır**, 0 ile S0'a gider.

Mealy sürümü bir durum azdır ve çıkışı geçişe yazar:
${kod(`
module yakala101_mealy (input clk, rst, x, output y);
    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2;
    reg [1:0] durum, sonraki;
    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;
    always @(*)
        case (durum)
            S0:      sonraki = x ? S1 : S0;
            S1:      sonraki = x ? S1 : S2;
            S2:      sonraki = x ? S1 : S0;   // 1 gelirse bulundu; o 1 yeni başlangıç
            default: sonraki = S0;
        endcase
    assign y = (durum == S2) && x;            // giriş de var: Mealy
endmodule
`)}
Daha uzun bir dizinin (1101) VHDL çözümü [FPGA, 11. haftada](/fpga/ders/11) var.

> **Sık hata:** Yanlış bit gelince hep S0'a dönmek. Önce "gelenlerin sonu, aranan dizinin başına benziyor mu?" diye sor.
`),
      dene: ["vl-6-gecis-1011", "vl-6-101-moore-yaz"],
    },
    {
      baslik: "Düğme ve şifre makineleri",
      metin: md(`
**Neden önemli?** Bu iki makine çalışma notlarındaki FSM sorularıdır. İkincisinde şartnameyi (sorunun cümlesini) dikkatli okumak gerekir, çünkü notlardaki kodda üç ayrı pürüz vardır.

**Aç-kapa düğmesi.** İki durum, iki düğme. İki düğmeye birden basılırsa ne olacağı soruda söylenmez; durum makinesi bunu kendiliğinden çözer, çünkü her durumda yalnız ilgili düğmeye bakılır:
${kod(`
module ac_kapa (input clk, rst, ac, kapa, output acik);
    localparam KAPALI = 1'b0, ACIK = 1'b1;
    reg durum;
    always @(posedge clk or posedge rst)
        if (rst) durum <= KAPALI;
        else case (durum)
            KAPALI: if (ac)   durum <= ACIK;
            ACIK:   if (kapa) durum <= KAPALI;
        endcase
    assign acik = (durum == ACIK);
endmodule
`)}
**Şifre makinesi (101).** Doğru sırayla girilirse kilit açılır ve reset gelene kadar açık kalır; yanlış bit girilirse baştan başlanır. Notlardaki çözümü okurken şunları gör:

1. S1'de yanlış bit (1) gelince S0'a gidiliyordu. Cümle "yanlış girilirse sıfırlansın" dediği için bu **doğrudur**; ama sonuç olarak 1-1-0-1 girişi kilidi açmaz. Dizi yakalayıcı istenseydi S1'de kalınırdı. **Aynı 101, iki farklı makine.**
2. S3 dalında ~if (reset) unlocked <= 0;~ yazıyordu. Bu satır hiç çalışmaz: reset zaten yukarıdaki ~if~'te yakalanır, ~else~ dalında reset her zaman 0'dır. Silinebilir.
3. Testbench'te saat üretilmemişti (5. ünite).

Şifre ile dizi yakalayıcının farkı bir durumda daha görünür: kilit **yutucu** bir durumdadır. Açıldıktan sonra ne girilirse girilsin S3'te kalır, dizi yakalayıcı ise aramayı sürdürür.

> **Sık hata:** Düğmeyi durum makinesine doğrudan bağlamak. 100 MHz saatte 0,1 saniyelik bir basış on milyon kez okunur; aç-kapa makinesinde sorun olmaz ama "her basışta değiştir" makinesinde olur. Çare [kenar yakalayıcıdır](/fpga/ders/11).
`),
      dene: ["vl-6-sifre-yaz", "vl-6-sifre-1101"],
    },
    {
      baslik: "Sayıcılı durum makinesi",
      metin: md(`
**Neden önemli?** Gerçek makinelerin çoğu "şu kadar bekle" der: trafik ışığı, UART, bellek denetleyici. Bekleme için yeni durum açmak yerine **bir sayıcı** eklenir.

[[G-H6-05]]
${kod(`
module trafik (input clk, rst, output kirmizi, yesil, sari);
    localparam KIRMIZI = 2'd0, YESIL = 2'd1, SARI = 2'd2;
    reg [1:0] durum;
    reg [2:0] say;
    reg       bitti;

    always @(*)                              // bu durumun süresi doldu mu?
        case (durum)
            KIRMIZI: bitti = (say == 3'd4);  // 5 saat
            YESIL:   bitti = (say == 3'd3);  // 4 saat
            default: bitti = (say == 3'd1);  // 2 saat
        endcase

    always @(posedge clk)
        if (rst) begin
            durum <= KIRMIZI;
            say   <= 0;
        end else if (bitti) begin
            say   <= 0;                      // geçişte sayıcı sıfırlanır
            durum <= (durum == KIRMIZI) ? YESIL :
                     (durum == YESIL)   ? SARI  : KIRMIZI;
        end else
            say <= say + 1'b1;

    assign kirmizi = (durum == KIRMIZI);
    assign yesil   = (durum == YESIL);
    assign sari    = (durum == SARI);
endmodule
`)}
- N saat beklemek için sayıcı 0'dan başlar ve **N − 1**'de geçilir.
- Geçişte sayıcıyı sıfırlamayı unutma; unutulursa sonraki durumun süresi yanlış olur.
- Tam tur 5 + 4 + 2 = 11 saattir.

Aynı makine sayıcısız yazılsaydı 11 durum gerekirdi. Denetimi (durum makinesi) ve sayma işini (veri yolu) ayırmak büyük tasarımların temel kalıbıdır.

> **Sık hata:** ~say == 5~ yazıp 5 saat beklediğini sanmak. 0, 1, 2, 3, 4, 5 altı değerdir: ışık bir saat fazla yanar.
`),
      dene: ["vl-6-trafik-tur"],
    },
    {
      baslik: "Uygulama: UART alıcı",
      metin: md(`
**Neden önemli?** Durum, sayıcı ve kaydırmalı yazmaç tek devrede buluşur. Dersin eski dönem projesi de seri gelen baytı alıp FIFO'ya yazan bu devreydi.

UART'ta saat hattı yoktur. Hat boşta **1**'dir. Gönderici önce 0 olan **başlangıç bitini**, sonra **düşük bitten başlayarak** 8 veri bitini, sonra 1 olan **dur bitini** yollar. İki taraf hızı (baud) önceden bilir.

[[G-H6-06]]

**Bir bit kaç saat sürer?** Saat frekansı / baud. 10 MHz saat ve 115200 baud için 10.000.000 / 115.200 ≈ 87. Alıcı her biti **ortasında** okumalıdır: kenarlarda hat henüz oturmamış olabilir ve iki tarafın saati tam eşit değildir.

[[G-H6-07]]
${kod(`
module uart_al #(parameter BIT = 87) (
    input clk, rst, rx,
    output reg [7:0] veri,
    output reg hazir                          // tek saatlik darbe
);
    localparam BOSTA = 2'd0, BASLA = 2'd1, VERI = 2'd2, DUR = 2'd3;
    reg [1:0]  durum;
    reg [15:0] say;
    reg [2:0]  no;
    reg        rx1, rx2;                      // iki kademeli eşleyici

    always @(posedge clk) begin
        rx1 <= rx;
        rx2 <= rx1;
        hazir <= 1'b0;                        // varsayılan
        if (rst) begin
            durum <= BOSTA; say <= 0; no <= 0; rx1 <= 1'b1; rx2 <= 1'b1;
        end else case (durum)
            BOSTA: begin
                say <= 0; no <= 0;
                if (!rx2) durum <= BASLA;
            end
            BASLA: if (say == (BIT - 1) / 2) begin
                say   <= 0;
                durum <= rx2 ? BOSTA : VERI;  // ortada hâlâ 0 değilse parazitti
            end else say <= say + 1'b1;
            VERI: if (say == BIT - 1) begin
                say  <= 0;
                veri <= {rx2, veri[7:1]};     // önce gelen bit en sona iner
                no   <= no + 1'b1;
                if (no == 3'd7) durum <= DUR;
            end else say <= say + 1'b1;
            DUR: if (say == BIT - 1) begin
                hazir <= rx2;                 // dur biti 1 değilse çerçeve bozuk
                durum <= BOSTA;
            end else say <= say + 1'b1;
        endcase
    end
endmodule
`)}
Dört noktaya dikkat et:

- **Eşleyici:** rx dışarıdan, saatten habersiz gelir. İki flip-flop'tan geçirilmezse yarı kararlılık durum yazmacını bozabilir. Eski projedeki alıcıda bu eksikti.
- **BASLA** yarım bit bekler; böylece VERI durumundaki tam bit bekleyişleri hep bitlerin **ortasına** denk gelir.
- **Kaydırma yönü:** ilk gelen bit düşük bittir. Üstten girip aşağı kayarsa sekizinci bitten sonra ~veri[0]~'a oturur.
- **hazir** yalnız bir saat 1'dir; FIFO'nun yazma izni olarak doğrudan kullanılabilir.

> **Sık hata:** Başlangıç bitinin kenarından sonra tam bit süresi bekleyip örneklemek. O zaman her örnek bit **sınırına** denk gelir ve en küçük hız farkında yanlış okunur.
`),
      dene: ["vl-6-uart-bit"],
    },
  ],
  test: [
    "vl-6-durum-nedir", "vl-6-moore-cikis", "vl-6-mealy-durum", "vl-6-onehot", "vl-6-localparam", "vl-6-varsayilan",
    "vl-6-cikan-ok", "vl-6-ortusen-say", "vl-6-101-s1", "vl-6-bekleme", "vl-6-uart-sira", "vl-6-ab-fsm",
  ],
};
