import { calisma, cikmis, FINAL23, kod, turet, VIZE24 } from "./yardimci.ts";

export const unite4 = [
  ...turet(4, "u4-dff", [
    {
      id: "vl-4-kenar", tip: "mcq", zorluk: 1,
      soru: "~always @(posedge clk) q <= d;~ ile kurulan elemanda q ne zaman değişebilir?",
      secenekler: ["clk 1 olduğu sürece", "Yalnız clk'nin yükselen kenarında", "d her değiştiğinde", "clk'nin iki kenarında da"], dogru: 1,
      aciklama: "Kenar tetiklemeli D flip-flop kenarda örnekler, sonraki kenara kadar tutar. clk 1 iken d'yi izleyen eleman latch'tir.",
    },
    {
      id: "vl-4-saat-kapisi", tip: "mcq", zorluk: 2,
      soru: "Yazmacın yalnız ~en~ = 1 iken yüklenmesi isteniyor. Güvenli yazım hangisidir?",
      secenekler: ["~always @(posedge (clk & en)) q <= d;~", "~always @(en) q <= d;~", "~always @(posedge clk) if (en) q <= d;~", "~assign q = en ? d : q;~"], dogru: 2,
      aciklama: "Saati kapıdan geçirmek kısa darbeler üretebilir. İzin girişi ise saate dokunmaz, flip-flop'un önüne bir çoklayıcı koyar.",
    },
  ]),
  ...calisma(4, "u4-dff", [
    {
      id: "vl-4-qn", tip: "yaz", zorluk: 2,
      soru: "Bir D flip-flop devresi tasarla. Giriş olarak clock, D ve reset alsın; çıkış olarak Q ve Q' versin.",
      aciklama: `${kod(`
module dff_qn (input clk, reset, D, output reg Q, output Qn);
    always @(posedge clk or posedge reset)
        if (reset) Q <= 1'b0;
        else       Q <= D;
    assign Qn = ~Q;
endmodule
`)}
Çalışma notundaki çözüm Qn için ikinci bir flip-flop kullanıyordu; doğrudur ama gereksizdir. Orada ~Q < 0;~ yazılmış: ~=~ unutulunca bu bir atama değil karşılaştırma olur ve derlenmez. Doğrusu ~Q <= 0;~.

Soru resetin türünü söylemiyor. Bu çözüm asenkrondur; senkron istenirse listeden ~or posedge reset~ çıkarılır.`,
    },
  ]),
  ...turet(4, "u4-atama", [
    {
      id: "vl-4-atama-devre", tip: "num", zorluk: 2,
      soru: `Bu blok sentezlenince seri_in ile z arasında kaç kademe flip-flop olur?${kod(`
always @(posedge clk) begin
    x <= seri_in;
    y <= x;
    z <= y;
end
`)}____ kademe`,
      bosluklar: [["3"]],
      aciklama: "~<=~ ile her satır eski değerleri okur: seri_in → x → y → z, **3** flip-flop. ~=~ yazılsaydı üçü de aynı kenarda seri_in'i alırdı: tek kademe.",
    },
    {
      id: "vl-4-degis-tokus", tip: "mcq", zorluk: 2,
      soru: "a = 3, b = 7. Bir saat kenarında ~a = b; b = a;~ çalışırsa sonuç nedir?",
      secenekler: ["a = 7, b = 3", "a = 3, b = 7", "a = 7, b = 7", "a = 3, b = 3"], dogru: 2,
      aciklama: "Blok atamada a hemen 7 olur, ikinci satır yeni a'yı okur: b = 7. ~a <= b; b <= a;~ değerleri gerçekten değiştirirdi.",
    },
    {
      id: "vl-4-son-atama", tip: "mcq", zorluk: 3,
      soru: `Kenardan önce q = 5. Kenarda k = 1 ise q ne olur?${kod(`
always @(posedge clk) begin
    q <= q + 1;
    if (k) q <= q + 10;
end
`)}`,
      secenekler: ["15", "16", "6", "x"], dogru: 0,
      aciklama: "İki satır da eski q = 5'i okur, son atama kazanır: 5 + 10 = **15**. Artışlar toplanmaz.",
    },
    {
      id: "vl-4-iki-always", tip: "tf", zorluk: 2, dogru: false,
      soru: "Bir reg'e iki ayrı always bloğundan atama yapmak sentezde sorun çıkarmaz.",
      aciklama: "Bu, aynı yazmacı iki devrenin sürmesi demektir. Benzetimde sonuç blokların sırasına kalır, sentez aracı çoklu süren hatası verir.",
    },
  ]),
  ...turet(4, "u4-reset", [
    {
      id: "vl-4-senkron", tip: "mcq", zorluk: 1,
      soru: "Asenkron reseti senkron resetten ayıran tek satır farkı nerededir?",
      secenekler: ["Atama işlecinde", "Duyarlılık listesinde", "reg bildiriminde", "endmodule satırında"], dogru: 1,
      aciklama: "~always @(posedge clk or posedge rst)~ asenkrondur: blok, reset gelince saati beklemeden çalışır.",
    },
    {
      id: "vl-4-negedge", tip: "mcq", zorluk: 2,
      soru: "~always @(posedge clk or negedge rst_n)~ bloğunun ilk satırı ne olmalıdır?",
      secenekler: ["~if (rst_n) q <= 0;~", "~if (posedge rst_n) q <= 0;~", "~if (clk) q <= 0;~", "~if (!rst_n) q <= 0;~"], dogru: 3,
      aciklama: "Reset etkin düşüktür: 0'a inince blok çalışır, o anda rst_n = 0'dır. Kenar ile koşul birlikte ters çevrilir.",
    },
    {
      id: "vl-4-kisa-darbe", tip: "mcq", zorluk: 2,
      soru: "Saat kenarları 5, 15, 25 ns'de. rst yalnız 17 ile 20 ns arasında 1 oluyor. Hangisi doğrudur?",
      secenekler: ["Senkron resetli yazmaç 17'de sıfırlanır", "Senkron resetli yazmaç 25'te sıfırlanır", "Asenkron resetli yazmaç 17'de sıfırlanır", "Asenkron resetli yazmaç 25'te sıfırlanır"], dogru: 2,
      aciklama: "Asenkron reset gelir gelmez etkilidir. Senkron olan 25'e bakar; o anda rst yeniden 0'dır ve darbe **kaçar**.",
    },
  ]),
  ...cikmis(4, [
    {
      id: "vl-c24-s4a", tip: "yaz", zorluk: 2, kavram: "u4-sayici", sinav: `${VIZE24}, soru 4a`,
      soru: "verilog dili ile 16bit bir sayıcı tasarlayınız. clk, rst, load ve inp girişleri ile out çıkışı olacaktır. load=1 olduğunda inp girişinden başlayarak çıkışını bir arttırmalıdır.",
      aciklama: `${kod(`
module sayici16 (
    input             clk, rst, load,
    input      [15:0] inp,
    output reg [15:0] out
);
    always @(posedge clk or posedge rst)
        if (rst)       out <= 16'd0;
        else if (load) out <= inp;
        else           out <= out + 16'd1;
endmodule
`)}
Öncelik sırası: reset, yükleme, sayma. "inp'ten başlayarak" cümlesi şöyle okunur: load = 1 iken inp yüklenir, load 0'a dönünce oradan saymaya devam edilir.

Sınama: rst sonrası 0; load = 1, inp = 500 → out = 500; load = 0 → 501, 502. ~else~ unutulup iki ayrı ~if~ yazılırsa son atama kazanır ve yükleme hiç gerçekleşmez.`,
    },
    {
      id: "vl-c24-s4b", tip: "yaz", zorluk: 2, kavram: "u4-aralik", sinav: `${VIZE24}, soru 4b`,
      soru: "Bir karşılaştırıcı tasarlayınız. clk, rst, inp1 ve inp2 girişleri ile buyuk, kucuk ve esit çıkış pinleri olacaktır. 16'şar bitlik inputları karşılaştırarak ilgili çıkışları düzenleyen modülü tasarlayınız.",
      aciklama: `${kod(`
module kars16 (
    input             clk, rst,
    input      [15:0] inp1, inp2,
    output reg        buyuk, kucuk, esit
);
    always @(posedge clk or posedge rst)
        if (rst) begin
            buyuk <= 1'b0;
            kucuk <= 1'b0;
            esit  <= 1'b0;
        end else begin
            buyuk <= (inp1 > inp2);
            kucuk <= (inp1 < inp2);
            esit  <= (inp1 == inp2);
        end
endmodule
`)}
clk ve rst istendiği için çıkışlar yazmaçlıdır: sonuç, girişlerden **bir saat sonra** görünür. c şıkkında bu gecikme hesaba katılmalıdır.

Reset altında üçü de 0'dır; reset kalktıktan sonra her an tam biri 1 olur.`,
    },
    {
      id: "vl-c24-s4c", tip: "yaz", zorluk: 3, kavram: "u4-aralik", sinav: `${VIZE24}, soru 4c (4'ün tamamı 30 puan)`,
      soru: "bu iki modülü kullanarak 8's50 ile 8'd100 arasında sayan, clk, rst girişi ile q çıkışı olan bir sayıcı tasarlayınız.\n\n(İki modül: a şıkkındaki yüklenebilir 16 bit sayıcı ve b şıkkındaki yazmaçlı karşılaştırıcı.)",
      aciklama: `${kod(`
module say50_100 (input clk, rst, output [7:0] q);
    wire [15:0] say;
    wire        buyuk, kucuk, esit;
    wire        load = ~(buyuk | kucuk);

    sayici16 u0 (.clk(clk), .rst(rst), .load(load), .inp(16'd50), .out(say));
    kars16   u1 (.clk(clk), .rst(rst), .inp1(say), .inp2(16'd99),
                 .buyuk(buyuk), .kucuk(kucuk), .esit(esit));
    assign q = say[7:0];
endmodule
`)}
Çıkış: resette 0, sonra 50, 51, …, 99, 100, 50, 51, …

**Neden 99?** Karşılaştırıcı bir saat geç bildirir. ~esit~, sayıcı 100 iken 1 olur; bir sonraki kenarda 50 yüklenir. 100 ile karşılaştırılsaydı sayıcı 101'i de gösterirdi.

**Neden ¬(buyuk | kucuk)?** Reset altında üç çıkış da 0'dır, bu ifade 1 olur ve reset kalkınca ilk kenarda 50 yüklenir. ~load = esit~ yazılsaydı ilk tur 0'dan başlardı.

Çalışma notundaki yaygın çözüm 100 ile karşılaştırıp ~load = esit | buyuk~ yazar. Benzetimde sonuç: 0'dan saymaya başlar, 101'e kadar çıkar, 50'yi iki saat gösterir. Sınavda modüllerin bağlanışı puan getirir, ama bu üç kusuru biliyorsan 99'lu çözümü yaz.

Sorudaki ~8's50~ bir dizgi hatasıdır, ~8'd50~ olmalıdır.`,
    },
  ]),
  ...turet(4, "u4-sayici", [
    {
      id: "vl-4-mod", tip: "num", zorluk: 1,
      soru: "0'dan 59'a sayan sayıcı (mod-60) için en az kaç flip-flop gerekir?\n\n____ flip-flop",
      bosluklar: [["6"]],
      aciklama: "2⁵ = 32 < 60 ≤ 64 = 2⁶: **6** flip-flop.",
    },
    {
      id: "vl-4-sayac-x", tip: "mcq", zorluk: 2,
      soru: `Bu sayıcının benzetimde çıkışı ne olur?${kod(`
module say (input clk, output reg [3:0] c);
    always @(posedge clk) c <= c + 1;
endmodule
`)}`,
      secenekler: ["0'dan 15'e sayar", "Hep 0 kalır", "Hep z kalır", "Hep x kalır"], dogru: 3,
      aciklama: "c'nin başlangıç değeri x'tir ve x + 1 = x. Reset ya da ilk değer şarttır.",
    },
    {
      id: "vl-4-dalgali-saat", tip: "mcq", zorluk: 2,
      soru: "Asenkron (dalgalı) sayıcıda ikinci flip-flop'un saat girişine ne bağlıdır?",
      secenekler: ["Ana saat", "Birinci flip-flop'un çıkışı", "Asenkron reset", "Sayma izni"], dogru: 1,
      aciklama: "Her kademe bir öncekinin çıkışıyla tetiklenir, bu yüzden bitler sırayla değişir. Bütün bitleri aynı saate bağlı sayıcı, resetinin türü ne olursa olsun **senkron** sayıcıdır.",
    },
  ]),
  ...calisma(4, "u4-sayici", [
    {
      id: "vl-n-asenkron", tip: "yaz", zorluk: 2,
      soru: "4 bitlik asenkron yukarı sayacı tasarla. Sayaç her pozitif kenar tetiklemesinde bir artacak ve 0'a döndüğünde yeniden başlayacak. (Benzetimde de saysın.)",
      aciklama: `Çalışma notundaki çözüm ~always @(posedge clk) count <= count + 1;~ yazıyor. Bu **senkron** bir sayıcıdır ve reseti olmadığı için benzetimde x'te kalır. Yalnız bunu düzeltmek istersen:${kod(`
module sayac4 (input clk, rst, output reg [3:0] count);
    always @(posedge clk or posedge rst)
        if (rst) count <= 4'd0;
        else     count <= count + 4'd1;
endmodule
`)}
Buradaki "asenkron" yalnızca **reset** içindir. 15'ten sonra 0'a dönüş kendiliğinden olur.

Gerçekten asenkron (dalgalı) sayıcı isteniyorsa her bit bir öncekinin düşen kenarıyla değişir:${kod(`
module dalgali4 (input clk, rst, output reg [3:0] q);
    always @(posedge clk  or posedge rst) if (rst) q[0] <= 0; else q[0] <= ~q[0];
    always @(negedge q[0] or posedge rst) if (rst) q[1] <= 0; else q[1] <= ~q[1];
    always @(negedge q[1] or posedge rst) if (rst) q[2] <= 0; else q[2] <= ~q[2];
    always @(negedge q[2] or posedge rst) if (rst) q[3] <= 0; else q[3] <= ~q[3];
endmodule
`)}
Sınavda soru bu cümleyle gelirse ikincisini yaz.`,
    },
    {
      id: "vl-n-say59", tip: "yaz", zorluk: 2,
      soru: "0'dan 59'a sayıp yeniden 0'a dönen, senkron resetli bir sayıcıyı Verilog ile yaz. (Çalışma notlarında VHDL'i çözülmüştü.)",
      aciklama: `${kod(`
module say59 (input clk, reset, output reg [5:0] count);
    always @(posedge clk)
        if (reset)              count <= 6'd0;
        else if (count == 6'd59) count <= 6'd0;
        else                    count <= count + 6'd1;
endmodule
`)}
59, 6 bite sığar (en çok 63). ~count == 60~ yazılsaydı sayıcı 60'ı da gösterirdi.

Notlardaki VHDL testbench'inde beklemeler üst üste ekleniyordu: 10, sonra 20 daha, sonra 30 daha… Beklenen değerler ise 10, 20, 30 yazılmıştı; doğru sayıcı bile o testten kalır.`,
    },
  ]),
  ...turet(4, "u4-aralik", [
    {
      id: "vl-4-kac-saat", tip: "num", zorluk: 3,
      soru: "Yazmaçlı (bir saat gecikmeli) karşılaştırıcı ile 10'dan 40'a sayıp 10'a dönen bir sayıcı kurulacak. Yüklemeyi başlatmak için sayıcı hangi değerle karşılaştırılmalıdır?\n\n____",
      bosluklar: [["39"]],
      aciklama: "Bilgi bir saat geç gelir: 39 görülünce eşitlik çıkışı sayıcı 40 iken 1 olur ve sonraki kenarda 10 yüklenir.",
    },
    {
      id: "vl-4-periyot-aralik", tip: "num", zorluk: 2,
      soru: "50'den 100'e (ikisi de dahil) sayıp başa dönen sayıcının bir turu kaç saat sürer?\n\n____ saat",
      bosluklar: [["51"]],
      aciklama: "100 − 50 + 1 = **51** farklı değer. Uçları saymayı unutup 50 demek yaygın hatadır.",
    },
    {
      id: "vl-4-komb-kars", tip: "mcq", zorluk: 2,
      soru: "Karşılaştırıcı yazmaçsız (~assign esit = (say == 100);~) olsaydı 50-100 sayıcısında kaç ile karşılaştırılırdı?",
      secenekler: ["98", "99", "100", "101"], dogru: 2,
      aciklama: "Kombinasyonel karşılaştırmada gecikme yoktur: sayıcı 100 iken esit hemen 1 olur ve sıradaki kenarda 50 yüklenir.",
    },
  ]),
  ...turet(4, "u4-kaydirma", [
    {
      id: "vl-4-onceki-deger", tip: "mcq", zorluk: 2,
      soru: "q = 8'b1001_0110 ve seri_in = 1 iken ~q <= {q[6:0], seri_in};~ çalışıyor. Yeni q nedir?",
      secenekler: ["8'b1100_1011", "8'b0010_1101", "8'b0010_1100", "8'b1001_0111"], dogru: 1,
      aciklama: "En soldaki 1 atılır, kalan 001_0110 sola kayar, sağdan 1 girer: **0010_1101**.",
    },
    {
      id: "vl-4-saga-kaydir", tip: "mcq", zorluk: 2,
      soru: "Sağa kaydıran ve yeni biti en üst bite alan satır hangisidir?",
      secenekler: ["~q <= {q[6:0], g};~", "~q <= {g, q[6:0]};~", "~q <= {q[7:1], g};~", "~q <= {g, q[7:1]};~"], dogru: 3,
      aciklama: "Sağa kaymada q[0] atılır, q[7:1] bir basamak iner, boşalan üst bite g girer. İkinci seçenek q[7]'yi atar ve hiç kaydırmaz.",
    },
    {
      id: "vl-4-kaydir-sonuc", tip: "num", zorluk: 2,
      soru: "8 bitlik seri girişli, seri çıkışlı yazmaç 200 MHz ile çalışıyor. Giren bir bit seri çıkışta kaç ns sonra görünür?\n\n____ ns",
      bosluklar: [["40"]],
      aciklama: "8 kenar × 5 ns = **40 ns**.",
    },
    {
      id: "vl-4-kaydir-carp", tip: "num", zorluk: 1,
      soru: "İşaretsiz 8 bitlik q = 13. ~q << 2~ kaçtır?\n\n____",
      bosluklar: [["52"]],
      aciklama: "Sola her kaydırma 2 ile çarpar: 13 × 4 = **52**. Üstten bit taşmadığı sürece geçerlidir.",
    },
  ]),
  ...calisma(4, "u4-kaydirma", [
    {
      id: "vl-n-kaydir8", tip: "yaz", zorluk: 2,
      soru: "Verilog'da 8 bitlik kaydırma yazmacı (shift register) tasarla, gecikme zamanını analiz et.",
      aciklama: `${kod(`
module kaydirma8 (input clk, reset, seri_in, output reg [7:0] data_out);
    always @(posedge clk or posedge reset)
        if (reset) data_out <= 8'b0;
        else       data_out <= {data_out[6:0], seri_in};
endmodule
`)}
Çalışma notunda giriş ~[7:0] data_in~ bildirilip yalnız ~data_in[7]~ kullanılmıştı; seri giriş tek bittir.

**Gecikme analizi:**

- Çevrim olarak: giren bit en üst bite 8 kenar sonra ulaşır; yazmaç 8 kenarda dolar.
- Süre olarak: 8 × T. 100 MHz'de 80 ns.
- En kısa periyot: flip-flop'lar arasında mantık yoktur, T ≥ t_cq + t_kurulum. Örneğin 0,3 + 0,2 = 0,5 ns.
- Asıl risk tutma süresidir: t_cq ≥ t_tutma + saat kayması sağlanmalıdır.`,
    },
  ]),
  ...cikmis(4, [
    {
      id: "vl-c23-s2b", tip: "yaz", zorluk: 2, kavram: "u4-dizi", sinav: `${FINAL23}, soru 2b (12 puan)`,
      soru: "20bit genişliğinde ve 2k derinliğinde dizi adlı bir değişkeni verilog dilinde tanımlayarak bu dizinin ilk elemanına 1 değerini atayan kod parçasını yazınız.",
      aciklama: `${kod(`
reg [19:0] dizi [0:2047];

initial begin
    dizi[0] = 20'd1;
end
`)}
Genişlik addan önce (20 bit: 19'dan 0'a), derinlik addan sonra (2K = 2048 satır: 0'dan 2047'ye). İlk eleman 0 numaralıdır.

Atama modül gövdesinde tek başına duramaz, bir ~initial~ ya da ~always~ içinde olmalıdır.`,
    },
    {
      id: "vl-c24-s3b", tip: "yaz", zorluk: 2, kavram: "u4-dizi", sinav: `${VIZE24}, soru 3b (15 puan)`,
      soru: "16bit genişliğinde ve 1k derinliğinde dizi adlı bir değişkeni verilog dilinde tanımlayarak bu dizinin son elemanına 1 değerini atayan kod parçasını yazınız.",
      aciklama: `${kod(`
reg [15:0] dizi [0:1023];

initial begin
    dizi[1023] = 16'd1;
end
`)}
1K = 1024 satır, son satır **1023**. ~dizi[1024]~ yazılırsa dizinin dışına çıkılır; benzetim yazmayı yok sayar ve uyarı bile çoğu zaman gözden kaçar.`,
    },
  ]),
  ...turet(4, "u4-dizi", [
    {
      id: "vl-4-adres-bit", tip: "num", zorluk: 1,
      soru: "~reg [11:0] m [0:4095];~ belleğinin adresi kaç bittir, toplam kaç kilobit (1 Kb = 1024 bit) veri tutar?\n\n____ bit adres, ____ Kb",
      bosluklar: [["12"], ["48"]],
      aciklama: "4096 = 2¹²: **12** adres biti. 12 × 4096 bit = 12 × 4 Kb = **48 Kb**. Adres ile veri genişliğinin ikisinin de 12 olması rastlantıdır.",
    },
    {
      id: "vl-4-kapasite", tip: "mcq", zorluk: 2,
      soru: "8 bit genişliğinde 512 satırlık bellek hangi satırla bildirilir?",
      secenekler: ["~reg [511:0] m [0:7];~", "~reg [8:0] m [0:512];~", "~reg [7:0] m [0:511];~", "~reg m [7:0][0:511];~"], dogru: 2,
      aciklama: "Genişlik addan önce (7:0), satırlar addan sonra (0:511). İlk seçenek 8 satırlık, 512 bit genişliğinde bir bellektir.",
    },
  ]),
];
