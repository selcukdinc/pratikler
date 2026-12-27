import { calisma, cikmis, FINAL23, kod, turet } from "./yardimci.ts";

export const unite6 = [
  ...turet(6, "u6-tanim", [
    {
      id: "vl-6-durum-nedir", tip: "mcq", zorluk: 1,
      soru: "Bir durum makinesinde iki farklı geçmiş ne zaman tek durumda birleştirilebilir?",
      secenekler: ["Aynı uzunlukta olduklarında", "İkisi de 1 ile bittiğinde", "Bundan sonraki davranış hep aynıysa", "İkisi de resetten başladıysa"], dogru: 2,
      aciklama: "Durum, sonraki kararlar için gereken özettir. Bundan sonraki her giriş için aynı çıkış üretilecekse iki geçmişi ayırmaya gerek yoktur.",
    },
    {
      id: "vl-6-uce-bolunme", tip: "num", zorluk: 3,
      soru: "Seri gelen bitlerde o ana kadarki 1'lerin sayısı 3'e tam bölünüyorsa çıkışı 1 yapan Moore makinesi en az kaç durumludur?\n\n____ durum",
      bosluklar: [["3"]],
      aciklama: "Gereken bilgi sayının kendisi değil **3'e bölümünden kalandır**: 0, 1, 2. Üç durum; 1 gelince sıradakine geçilir, 0 gelince kalınır. Çıkış yalnız kalan 0 durumunda 1'dir.",
    },
    {
      id: "vl-6-gecis-sayisi", tip: "num", zorluk: 2,
      soru: "4 durumlu ve 2 giriş bitli bir makinenin durum tablosunda kaç (durum, giriş) kombinasyonu tanımlanmalıdır?\n\n____",
      bosluklar: [["16"]],
      aciklama: "Her durumda 2² = 4 giriş değeri: 4 × 4 = **16**. Diyagramda aynı yere giden koşullar tek okta birleştirilebilir.",
    },
    {
      id: "vl-6-parca", tip: "fill", zorluk: 1,
      soru: "Durum makinesinin saatle çalışan tek parçası durum ____; sonraki durum mantığı kombinasyoneldir.",
      bosluklar: [["yazmacı", "yazmacıdır", "register", "kaydedicisi"]],
      aciklama: "Üç parça: sonraki durum mantığı, **durum yazmacı** ve çıkış mantığı.",
    },
  ]),
  ...turet(6, "u6-zaman", [
    {
      id: "vl-6-moore-cikis", tip: "tf", zorluk: 1, dogru: true,
      soru: "Moore makinesinde giriş, iki saat kenarı arasında değişirse çıkış değişmez.",
      aciklama: "Çıkış yalnız duruma bağlıdır, durum ise yalnız kenarda değişir. Mealy makinesinde çıkış hemen değişebilirdi.",
    },
    {
      id: "vl-6-ifade-mealy", tip: "mcq", zorluk: 2,
      soru: "x giriştir. Hangi çıkış ifadesi makineyi Mealy yapar?",
      secenekler: ["~assign y = (durum == S3);~", "~assign y = (durum == S2) && x;~", "~assign y = (durum != S0);~", "~assign y = durum[1];~"], dogru: 1,
      aciklama: "Çıkış ifadesinde **giriş** geçiyor. Diğerleri yalnız duruma bakar: Moore.",
    },
    {
      id: "vl-6-mealy-durum", tip: "num", zorluk: 2,
      soru: "1011 dizisini yakalayan makinede Moore ve Mealy çözümleri en az kaç durum ister?\n\nMoore: ____, Mealy: ____",
      bosluklar: [["5"], ["4"]],
      aciklama: "n bitlik dizide Moore n + 1 = **5** durum (sonuncusu \"bulundu\"), Mealy n = **4** durum ister; bulunma bilgisi son geçişe yazılır.",
    },
    {
      id: "vl-6-mealy-gosterim", tip: "mcq", zorluk: 1,
      soru: "Durum diyagramında bir okun üstünde ~0/1~ yazıyorsa ne anlaşılır?",
      secenekler: ["Giriş 0 ya da 1 olabilir", "S0'dan S1'e geçilir", "Çıkış 0, giriş 1", "Giriş 0, çıkış 1"], dogru: 3,
      aciklama: "Mealy gösterimi **giriş/çıkış** biçimindedir. Moore'da çıkış dairenin içine yazılır.",
    },
    {
      id: "vl-6-moore-gec", tip: "mcq", zorluk: 2,
      soru: "101 dizisinin son biti 7. saat kenarında örnekleniyor. Moore yakalayıcının çıkışı hangi aralıkta 1'dir?",
      secenekler: ["7. ile 8. kenar arasında", "6. ile 7. kenar arasında", "Yalnız 7. kenar anında", "8. ile 9. kenar arasında"], dogru: 0,
      aciklama: "Kenarda durum S3 olur ve bir sonraki kenara kadar kalır: çıkış **tam bir saat** 1'dir. 6 ile 7 arasında, giriş gelirken 1 olabilen Mealy'dir.",
    },
  ]),
  ...turet(6, "u6-kodlama", [
    {
      id: "vl-6-ff-6", tip: "num", zorluk: 1,
      soru: "6 durumlu makine ikili kodlamada ve bir sıcak kodlamada kaçar flip-flop ister?\n\nİkili: ____, bir sıcak: ____",
      bosluklar: [["3"], ["6"]],
      aciklama: "2² = 4 < 6 ≤ 8 = 2³: ikilide **3**. Bir sıcakta her duruma bir bit: **6**.",
    },
    {
      id: "vl-6-onehot", tip: "mcq", zorluk: 1,
      soru: "Hangisi 4 durumlu bir makinenin bir sıcak kodlamasıdır?",
      secenekler: ["00, 01, 10, 11", "00, 01, 11, 10", "0001, 0010, 0100, 1000", "0001, 0011, 0111, 1111"], dogru: 2,
      aciklama: "Her kodda tam bir tane 1 vardır. İlki ikili, ikincisi Gray kodlamadır.",
    },
    {
      id: "vl-6-localparam", tip: "mcq", zorluk: 2,
      soru: "Durum kodlarını ~parameter~ yerine ~localparam~ ile tanımlamanın yararı nedir?",
      secenekler: ["Daha az flip-flop kullanılır", "Modül dışından değiştirilemez", "Durum bir sıcak kodlanır", "Reset gerekmez"], dogru: 1,
      aciklama: "~parameter~ örnek kurulurken değiştirilebilir. İki durumun kodu yanlışlıkla aynı yapılırsa makine bozulur.",
    },
    {
      id: "vl-6-dar-reg", tip: "mcq", zorluk: 3,
      soru: "~localparam S0 = 0, S1 = 1, S2 = 2;~ yazılmış ama ~reg durum;~ bildirilmiş. ~durum <= S2;~ çalışınca ne olur?",
      secenekler: ["Derleme hatası verir", "durum S1 olur", "durum x olur", "durum S0 olur"], dogru: 3,
      aciklama: "2 = 10; tek bitlik reg'e yalnız son bit sığar: 0, yani **S0**. Araç en çok uyarı verir. Doğrusu ~reg [1:0] durum;~.",
    },
  ]),
  ...turet(6, "u6-yazim", [
    {
      id: "vl-6-varsayilan", tip: "mcq", zorluk: 2,
      soru: "Sonraki durum bloğunun başındaki ~sonraki = durum;~ satırı ne sağlar?",
      secenekler: ["Yazılmayan koşulda yerinde kalmayı ve latch oluşmamasını", "Çıkışın bir saat geciktirilmesini ve yazmaçlanmasını", "Resetin asenkron çalışmasını ve kısa sürmesini", "Durum kodunun bir sıcak olmasını ve hızlanmasını"], dogru: 0,
      aciklama: "Her yol için bir değer verilmiş olur. Sonraki satırlar yalnız **değişen** durumları yazar.",
    },
    {
      id: "vl-6-tek-always-gecikme", tip: "mcq", zorluk: 3,
      soru: `Tek always ile yazılan bu makinede y, durum S1 olduktan ne kadar sonra 1 olur?${kod(`
always @(posedge clk)
    if (rst) begin durum <= S0; y <= 0; end
    else case (durum)
        S0: begin y <= 0; if (x) durum <= S1; end
        S1: begin y <= 1; if (!x) durum <= S0; end
    endcase
`)}`,
      secenekler: ["Aynı anda", "Yarım saat sonra", "Bir saat sonra", "İki saat sonra"], dogru: 2,
      aciklama: "~y <= 1~, durum **zaten S1 iken** gelen kenarda çalışır. Aynı anda isteniyorsa atama geçişe yazılır: ~S0: if (x) begin durum <= S1; y <= 1; end~.",
    },
    {
      id: "vl-6-hata-bul", tip: "yaz", zorluk: 3,
      soru: `Bu makinede üç hata var. Bul ve düzelt.${kod(`
reg durum, sonraki;
localparam S0 = 0, S1 = 1, S2 = 2;
always @(posedge clk)
    if (rst) sonraki <= S0;
    else     durum <= sonraki;
always @(*)
    case (durum)
        S0: if (x) sonraki = S1;
        S1: sonraki = x ? S2 : S0;
        S2: sonraki = S0;
    endcase
`)}`,
      aciklama: `1. **Genişlik:** üç durum için 2 bit gerekir.
2. **Reset yanlış sinyale:** saatli blok ~durum~'u sıfırlamalıdır. Bu hâliyle ~sonraki~ iki bloktan sürülür, ~durum~ ise resetlenmez.
3. **Latch:** S0'da x = 0 iken ~sonraki~'ye değer verilmiyor, ~default~ da yok.
${kod(`
reg [1:0] durum, sonraki;
localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2;
always @(posedge clk)
    if (rst) durum <= S0;
    else     durum <= sonraki;
always @(*) begin
    sonraki = S0;
    case (durum)
        S0: sonraki = x ? S1 : S0;
        S1: sonraki = x ? S2 : S0;
        S2: sonraki = S0;
    endcase
end
`)}`,
    },
  ]),
  ...cikmis(6, [
    {
      id: "vl-c23-s3", tip: "yaz", zorluk: 3, kavram: "u6-diyagram", sinav: `${FINAL23}, soru 3 (30 puan)`,
      soru: "Aşağıda verilen FSM diyagramına ait verilog kodunu yazınız.\n\n[[G-S6-1]]",
      aciklama: `Önce diyagramı tabloya çevir. Çıkış dairelerin içinde yazdığı için makine **Moore**'dur, Start State reset durumudur.

| Durum | in = 0 | in = 1 | out |
| --- | --- | --- | --- |
| S0 | S0 | S1 | 0 |
| S1 | S0 | S2 | 0 |
| S2 | S0 | S1 | 1 |

${kod(`
module fsm (input clk, rst, in, output out);
    localparam S0 = 2'b00, S1 = 2'b01, S2 = 2'b10;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0:      sonraki = in ? S1 : S0;
            S1:      sonraki = in ? S2 : S0;
            S2:      sonraki = in ? S1 : S0;
            default: sonraki = S0;
        endcase

    assign out = (durum == S2);
endmodule
`)}

Sınama: in = 0 1 1 1 1 0 1 için kenarlardan sonra out = 0 0 1 0 1 0 0.

Makine **örtüşmeyen** 11 yakalayıcıdır: art arda dört 1 gelince iki kez 1 verir, üçüncü 1 yeni bir çiftin ilkidir. S2'den in = 1 oku S1'e değil S2'ye gitseydi örtüşen olurdu. Diyagramda saat ve reset görünmez; port listesine eklemeyi unutma.`,
    },
  ]),
  ...turet(6, "u6-diyagram", [
    {
      id: "vl-6-cikan-ok", tip: "tf", zorluk: 1, dogru: true,
      soru: "Diyagramı koda çevirirken bir durumun case dalına o durumdan **çıkan** oklar yazılır.",
      aciklama: "Gelen oklar, çıktıkları durumların dalında yer alır. Her dalın koşulları bütün giriş değerlerini kapsamalıdır.",
    },
    {
      id: "vl-6-koddan-iz", tip: "mcq", zorluk: 2,
      soru: `Makine P'den başlıyor. x sırayla 1, 1, 0, 1 geliyor. Son durum nedir?${kod(`
case (durum)
    P: sonraki = x ? Q : P;
    Q: sonraki = x ? R : P;
    R: sonraki = x ? R : Q;
endcase
`)}`,
      secenekler: ["P", "R", "Q", "Tanımsız"], dogru: 1,
      aciklama: "P –1→ Q –1→ R –0→ Q –1→ **R**. Her adımda yalnız o anki durumun dalını oku.",
    },
    {
      id: "vl-6-ortusen-fark", tip: "num", zorluk: 3,
      soru: "x = 1 1 1 1 1 (beş tane 1) geliyor. Örtüşen ve örtüşmeyen 11 yakalayıcıların çıkışı toplam kaçar saat 1 olur?\n\nÖrtüşen: ____, örtüşmeyen: ____",
      bosluklar: [["4"], ["2"]],
      aciklama: "Örtüşen: 2, 3, 4 ve 5. bitlerde son iki bit 11'dir, **4**. Örtüşmeyen: 2. ve 4. bitlerde, **2**; beşinci 1 eşini bekler.",
    },
  ]),
  ...calisma(6, "u6-diyagram", [
    {
      id: "vl-6-ab-fsm", tip: "yaz", zorluk: 3,
      soru: "Girişleri A, B; çıkışları X, Y olan üç durumlu Moore makinesini Verilog ile yaz: S0'da AB = 00 gelirse S1'e, S1'de AB = 10 gelirse S2'ye, S2'de AB = 01 gelirse S0'a geçilir; diğer durumlarda yerinde kalınır. S0'da XY = 00, S1'de 01, S2'de 10 olsun. Reset senkrondur.",
      aciklama: `${kod(`
module fsm_ab (input clk, reset, A, B, output reg X, Y);
    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2;
    reg [1:0] durum, sonraki;

    always @(posedge clk)
        if (reset) durum <= S0;
        else       durum <= sonraki;

    always @(*) begin
        sonraki = durum;
        case (durum)
            S0:      if ({A, B} == 2'b00) sonraki = S1;
            S1:      if ({A, B} == 2'b10) sonraki = S2;
            S2:      if ({A, B} == 2'b01) sonraki = S0;
            default: sonraki = S0;
        endcase
    end

    always @(*)
        case (durum)
            S1:      {X, Y} = 2'b01;
            S2:      {X, Y} = 2'b10;
            default: {X, Y} = 2'b00;
        endcase
endmodule
`)}
~sonraki = durum;~ satırı "diğer durumlarda yerinde kal" cümlesinin karşılığıdır.

Soru, çalışma notlarındaki bir VHDL çözümünden uyarlandı. O kodda iki hata vardı: durum yazmacı reset dışında hiç güncellenmiyordu (~current_state <= next_state~ unutulmuştu) ve S2'nin çıkışları yazılmamıştı. S1 ve S2 çıkış değerlerini burada biz belirledik.`,
    },
  ]),
  ...turet(6, "u6-dizi", [
    {
      id: "vl-6-101-s1", tip: "mcq", zorluk: 2,
      soru: "101 arayan makine S1'de (son bit 1). Bir 1 daha gelirse nereye gidilir?",
      secenekler: ["S0", "S2", "S1", "S3"], dogru: 2,
      aciklama: "Gelenlerin sonu yine 1'dir ve bu 1 yeni bir 101'in başı olabilir: **S1**'de kalınır. S0'a dönmek 1101 girişindeki 101'i kaçırır.",
    },
    {
      id: "vl-6-gecis-1011", tip: "mcq", zorluk: 3,
      soru: "1011 arayan makine, 101 gelmiş durumdayken (S3) 0 alıyor. Yeni durum hangisidir?",
      secenekler: ["S0", "S1", "S3", "S2"], dogru: 3,
      aciklama: "Gelenler 1010. Sonu 1011'in başıyla eşleşen en uzun parça **10**, iki bit: S2.",
    },
    {
      id: "vl-6-ortusen-say", tip: "num", zorluk: 2,
      soru: "x = 1 0 1 0 1 0 1 dizisinde örtüşen ve örtüşmeyen 101 yakalayıcılar kaçar kez bulur?\n\nÖrtüşen: ____, örtüşmeyen: ____",
      bosluklar: [["3"], ["2"]],
      aciklama: "Örtüşen 3, 5 ve 7. bitlerde bulur: **3**. Örtüşmeyen 3. bitte bulur ve sıfırdan başlar; 4. bit 0, sonra 5-6-7 = 101 ile ikinciyi bulur: **2**.",
    },
    {
      id: "vl-6-ortusmeyen-kural", tip: "tf", zorluk: 3, dogru: true,
      soru: "Örtüşmeyen bir Moore dizi yakalayıcıda \"bulundu\" durumundan çıkan geçişler, başlangıç durumundan çıkanlarla aynıdır.",
      aciklama: "Bulduktan sonra eski bitler unutulur: makine S0'daymış gibi davranır. 2023 finalindeki diyagramda da S2'nin okları S0'ınkilerle aynı yerlere gider.",
    },
    {
      id: "vl-6-101-moore-yaz", tip: "yaz", zorluk: 3,
      soru: "Seri x girişinde 101 dizisini **örtüşen** biçimde yakalayan Moore makinesini yaz. Asenkron reset olsun.",
      aciklama: `Durumlar: S0 (hiç), S1 (1), S2 (10), S3 (101, çıkış 1).
${kod(`
module yakala101 (input clk, rst, x, output y);
    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2, S3 = 2'd3;
    reg [1:0] durum, sonraki;

    always @(posedge clk or posedge rst)
        if (rst) durum <= S0;
        else     durum <= sonraki;

    always @(*)
        case (durum)
            S0: sonraki = x ? S1 : S0;
            S1: sonraki = x ? S1 : S2;
            S2: sonraki = x ? S3 : S0;
            S3: sonraki = x ? S1 : S2;
        endcase

    assign y = (durum == S3);
endmodule
`)}
Dört durum iki biti tam doldurduğu için ~default~ gerekmez.

Sınama: x = 1 0 1 0 1 1 0 1 → y = 0 0 1 0 1 0 0 1.

Örtüşmeyen istenirse yalnız son satır değişir: ~S3: sonraki = x ? S1 : S0;~.`,
    },
    {
      id: "vl-6-110-tablo", tip: "yaz", zorluk: 2,
      soru: "110 dizisini yakalayan Moore makinesinin durum tablosunu çıkar.",
      aciklama: `| Durum | Elde olan | x = 0 | x = 1 | y |
| --- | --- | --- | --- | --- |
| S0 | (boş) | S0 | S1 | 0 |
| S1 | 1 | S0 | S2 | 0 |
| S2 | 11 | S3 | S2 | 0 |
| S3 | 110 | S0 | S1 | 1 |

Dikkat edilecek satır S2: 11'den sonra 1 gelirse 111 olur, sonu yine 11'dir, S2'de kalınır.

110 dizisinin sonu kendi başıyla hiç eşleşmez (0 ile biter, 1 ile başlar). Bu yüzden örtüşen ve örtüşmeyen sürümler **aynıdır**.`,
    },
  ]),
  ...calisma(6, "u6-kilit", [
    {
      id: "vl-n-dugme", tip: "yaz", zorluk: 1,
      soru: "Verilog ile basit bir FSM tasarla. Açma ve kapama düğmesi ile çalışsın, ilk durumda kapalı olsun.",
      aciklama: `${kod(`
module dugme (input clk, reset, on_button, off_button, output reg state);
    localparam OFF = 1'b0, ON = 1'b1;
    always @(posedge clk or posedge reset)
        if (reset) state <= OFF;
        else case (state)
            OFF: if (on_button)  state <= ON;
            ON:  if (off_button) state <= OFF;
        endcase
endmodule
`)}
Durumun kendisi çıkış olduğu için ayrı çıkış mantığı yoktur (Moore). ~if~'lerin ~else~'i yok, ama blok saatli olduğu için latch oluşmaz; durum yerinde kalır.`,
    },
    {
      id: "vl-6-sifre-yaz", tip: "yaz", zorluk: 3,
      soru: "3 haneli bir şifre (101) ile çalışan FSM tasarla. input_pin doğru (101) girilirse unlocked çıkışı aktif olsun ve reset gelene kadar açık kalsın. Yanlış girilirse FSM sıfırlansın.",
      aciklama: `${kod(`
module sifre101 (input clk, reset, input_pin, output unlocked);
    localparam S0 = 2'd0, S1 = 2'd1, S2 = 2'd2, ACIK = 2'd3;
    reg [1:0] durum;
    always @(posedge clk or posedge reset)
        if (reset) durum <= S0;
        else case (durum)
            S0:   durum <= input_pin ? S1   : S0;
            S1:   durum <= input_pin ? S0   : S2;   // yanlış: başa dön
            S2:   durum <= input_pin ? ACIK : S0;
            ACIK: durum <= ACIK;                    // reset gelene kadar
        endcase
    assign unlocked = (durum == ACIK);
endmodule
`)}

Çalışma notundaki çözümden farkı: çıkış ayrı bir reg değil durumdan üretiliyor, açık durumdaki etkisiz ~if (reset)~ satırı yok.

S1'de 1 gelince S0'a dönmek "yanlış girilirse sıfırlansın" cümlesinin karşılığıdır. Sonucu: 1, 1, 0, 1 girişi kilidi açmaz. Bir **dizi yakalayıcı** istenseydi S1'de kalınırdı.

Testbench yazarken saati çeviren satırı (~always #5 clk = ¬clk;~) unutma ve girişi düşen kenarda değiştir.`,
    },
  ]),
  ...turet(6, "u6-kilit", [
    {
      id: "vl-6-sifre-1101", tip: "mcq", zorluk: 3,
      soru: "Yanlış bitte hep S0'a dönen 101 kilidine 1, 1, 0, 1, 0, 1 giriliyor. Kilit kaçıncı bitte açılır?",
      secenekler: ["4. bitte", "Hiç açılmaz", "6. bitte", "5. bitte"], dogru: 2,
      aciklama: "S0 –1→ S1 –1→ S0 –0→ S0 –1→ S1 –0→ S2 –1→ açık: **6. bitte**. Dizi yakalayıcı aynı girişte 4. bitte bulurdu.",
    },
    {
      id: "vl-6-yutucu", tip: "mcq", zorluk: 2,
      soru: "Kilit makinesinde \"açık\" durumundan yalnızca reset ile çıkılması nasıl kodlanır?",
      secenekler: ["O dalda durum kendisine atanır", "O dal case'den silinip default S0 yapılır", "O dala bir reset koşulu yazılır", "Çıkış tersine çevrilir"], dogru: 0,
      aciklama: "Her giriş için aynı durumda kalınır. Dalın içine ~if (reset)~ yazmak işe yaramaz; reset zaten yukarıda yakalanır ve o satıra hiç gelinmez.",
    },
  ]),
  ...turet(6, "u6-zamanli", [
    {
      id: "vl-6-bekleme", tip: "num", zorluk: 2,
      soru: "Bir durumda tam 12 saat kalınacak. 0'dan başlayan sayıcı hangi değere gelince geçiş yapılır?\n\n____",
      bosluklar: [["11"]],
      aciklama: "0'dan 11'e 12 değer vardır. N saat için **N − 1**.",
    },
    {
      id: "vl-6-trafik-tur", tip: "num", zorluk: 2,
      soru: "Saat 10 Hz. Kırmızı 6 s, yeşil 5 s, sarı 1 s sürecek. Tam tur kaç saat çevrimidir ve en uzun durum için sayıcı kaç bit olmalıdır?\n\n____ çevrim, ____ bit",
      bosluklar: [["120"], ["6"]],
      aciklama: "6 + 5 + 1 = 12 s, 12 × 10 = **120** çevrim. Kırmızı 60 çevrim: sayıcı 0'dan 59'a gider, 59 < 64 = 2⁶, **6** bit.",
    },
    {
      id: "vl-6-sayac-yarar", tip: "mcq", zorluk: 2,
      soru: "\"1000 saat bekle\" işini durum makinesine eklemenin uygun yolu hangisidir?",
      secenekler: ["1000 bekleme durumu eklemek", "Bekleme durumu ve bir sayıcı eklemek", "Saat frekansını 1000'e bölmek", "~#1000~ gecikmesi yazmak"], dogru: 1,
      aciklama: "Sayma işi 10 bitlik sayıcıya, denetim durum makinesine kalır. ~#1000~ sentezlenmez; saati bölmek bütün makineyi yavaşlatır.",
    },
  ]),
  ...turet(6, "u6-uart", [
    {
      id: "vl-6-uart-bit", tip: "num", zorluk: 2,
      soru: "Saat 50 MHz, hız 9600 baud. Bir bit yaklaşık kaç saat sürer? (En yakın tam sayı)\n\n____ saat",
      bosluklar: [["5208"]],
      aciklama: "50.000.000 / 9600 = 5208,3 → **5208**.",
    },
    {
      id: "vl-6-uart-sira", tip: "mcq", zorluk: 2,
      soru: "UART hattında başlangıç bitinden sonra sırayla 1, 1, 0, 0, 0, 0, 1, 0 geliyor. Gönderilen bayt nedir?",
      secenekler: ["8'hC2", "8'h43", "8'h3D", "8'h34"], dogru: 1,
      aciklama: "Önce düşük bit gelir. Tersten yazınca 0100_0011 = **43** (ASCII C).",
    },
    {
      id: "vl-6-uart-orta", tip: "mcq", zorluk: 2,
      soru: "UART alıcısı bitleri neden ortasında örnekler?",
      secenekler: ["Orada gerilim daha yüksek olduğu için", "Dur biti ortada geldiği için", "Kenarlara en uzak, en güvenli an olduğu için", "Sayıcı ancak orada sıfırlandığı için"], dogru: 2,
      aciklama: "İki tarafın saati biraz farklıdır, kayma her bitte birikir. Ortadan başlamak iki yöne de yarım bitlik pay bırakır.",
    },
    {
      id: "vl-6-uart-cerceve", tip: "num", zorluk: 2,
      soru: "115200 baud, 8 veri biti, 1 başlangıç ve 1 dur biti ile saniyede en çok kaç bayt gönderilir?\n\n____ bayt",
      bosluklar: [["11520"]],
      aciklama: "Her bayt hatta 10 bit tutar: 115.200 / 10 = **11.520**.",
    },
  ]),
];
