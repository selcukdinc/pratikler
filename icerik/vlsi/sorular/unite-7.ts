import { kod, turet } from "./yardimci.ts";

export const unite7 = [
  ...turet(7, "u7-ram", [
    {
      id: "vl-7-senkron-okuma", tip: "mcq", zorluk: 1,
      soru: "~always @(posedge clk) dout <= bellek[adres];~ yazımında veri ne zaman çıkar?",
      secenekler: ["Adres değişir değişmez", "Adresin görüldüğü kenardan sonra", "Yazma izni gelince", "İki kenar sonra"], dogru: 1,
      aciklama: "Okuma senkrondur: kenar adresi örnekler, veri o kenardan sonra ~dout~'tadır. Adres verildiği anda çıkışta önceki okumanın sonucu durur.",
    },
    {
      id: "vl-7-ram-ayni", tip: "mcq", zorluk: 3,
      soru: `bellek[3] = 8. Aynı kenarda we = 1, waddr = 3, din = 5 ve raddr = 3. Kenardan sonra dout ve bellek[3] kaçtır?${kod(`
always @(posedge clk) begin
    if (we) bellek[waddr] <= din;
    dout <= bellek[raddr];
end
`)}`,
      secenekler: ["dout = 5, bellek[3] = 5", "dout = 5, bellek[3] = 8", "dout = x, bellek[3] = 5", "dout = 8, bellek[3] = 5"], dogru: 3,
      aciklama: "~<=~ sağ tarafı kenar anındaki değerle okur: **eski** 8 çıkar, yeni 5 yazılır.",
    },
    {
      id: "vl-7-ram-reset", tip: "tf", zorluk: 2, dogru: true,
      soru: "FIFO'yu resetlemek için bellek içeriğini silmek gerekmez, işaretçileri sıfırlamak yeter.",
      aciklama: "İşaretçiler eşitlenince FIFO boş sayılır; eski veriler okunamaz ve üzerlerine yazılır.",
    },
  ]),
  ...turet(7, "u7-fifo", [
    {
      id: "vl-7-fifo-sira", tip: "mcq", zorluk: 1,
      soru: "Boş bir FIFO'ya 4, 9, 2 yazılıyor, iki kez okunuyor, 7 yazılıyor, bir kez daha okunuyor. Son okunan nedir?",
      secenekler: ["7", "9", "2", "4"], dogru: 2,
      aciklama: "Okuma sırası yazma sırasıdır: 4, 9, sonra **2**. 7 hâlâ içeridedir.",
    },
    {
      id: "vl-7-isaretci-son", tip: "num", zorluk: 2,
      soru: "8 gözlü FIFO resetten sonra 11 yazma ve 6 okuma yapıyor (hiçbiri reddedilmedi). 3 bitlik yazma ve okuma adresleri kaçtır, içeride kaç eleman vardır?\n\nyazma: ____, okuma: ____, eleman: ____",
      bosluklar: [["3"], ["6"], ["5"]],
      aciklama: "11 mod 8 = **3**, 6 mod 8 = **6**, 11 − 6 = **5** eleman. Yazma adresi başa dönmüştür.",
    },
    {
      id: "vl-7-isaretci-anlam", tip: "mcq", zorluk: 2,
      soru: "~wptr~ sıradaki boş gözü gösteriyorsa yazma işleminde sıra nasıldır?",
      secenekler: ["Gösterdiği göze yazılır, sonra bir artar", "Önce bir artar, sonra yazılır", "Yalnız artar, veri kayar", "Bir azalır, sonra yazılır"], dogru: 0,
      aciklama: "~bellek[wptr] <= din; wptr <= wptr + 1;~. Aynı kenarda olurlar ve bellek eski ~wptr~ ile adreslenir.",
    },
  ]),
  ...turet(7, "u7-bayrak", [
    {
      id: "vl-7-bos-dolu", tip: "mcq", zorluk: 2,
      soru: "İşaretçiler yalnız adres kadar bit içeriyorsa ~wptr == rptr~ ne anlama gelir?",
      secenekler: ["Kesinlikle boş", "Kesinlikle dolu", "Boş ya da dolu, ayırt edilemez", "Yalnız bir eleman var"], dogru: 2,
      aciklama: "Yazma işaretçisi tam tur atınca okumaya yetişir. Ayırmak için eleman sayacı ya da fazladan bir işaretçi biti gerekir.",
    },
    {
      id: "vl-7-sayac-bit", tip: "num", zorluk: 2,
      soru: "32 gözlü FIFO'da adres ve eleman sayacı en az kaçar bit olmalıdır?\n\nAdres: ____, sayaç: ____",
      bosluklar: [["5"], ["6"]],
      aciklama: "Adres 0-31: **5** bit. Sayaç 0-32, yani 33 değer: **6** bit. 5 bitlik sayaç 32'yi 0 görür ve dolu FIFO boş sanılır.",
    },
    {
      id: "vl-7-fazla-bit", tip: "mcq", zorluk: 3,
      soru: "8 gözlü FIFO 4 bitlik işaretçi kullanıyor. wptr = 1010, rptr = 0010. FIFO ne durumdadır?",
      secenekler: ["Boş", "Dolu", "2 eleman var", "Hatalı durum"], dogru: 1,
      aciklama: "Alt üç bit aynı (010), üst bit farklı: **dolu**. Fark da bunu söyler: 10 − 2 = 8.",
    },
    {
      id: "vl-7-fark", tip: "num", zorluk: 3,
      soru: "8 gözlü FIFO'da 4 bitlik işaretçiler wptr = 4'b0001, rptr = 4'b1110. Kaç eleman var?\n\n____",
      bosluklar: [["3"]],
      aciklama: "Fark 4 bitte alınır: 1 − 14 = −13, 16 eklenince **3**. İkili çıkarma bunu kendiliğinden yapar.",
    },
    {
      id: "vl-7-fifo-yaz", tip: "yaz", zorluk: 3,
      soru: "8 bit genişliğinde 16 gözlü senkron FIFO yaz. clk, rst, wr_en, rd_en, din girişleri; dout, full, empty çıkışları olsun. Dolu ve boş için **eleman sayacı** kullan.",
      aciklama: `${kod(`
module fifo16 (
    input            clk, rst, wr_en, rd_en,
    input      [7:0] din,
    output reg [7:0] dout,
    output           full, empty
);
    reg [7:0] bellek [0:15];
    reg [3:0] wptr, rptr;
    reg [4:0] adet;                       // 0'dan 16'ya

    assign full  = (adet == 5'd16);
    assign empty = (adet == 5'd0);
    wire yaz = wr_en && !full;            // kabul edilen işlemler
    wire oku = rd_en && !empty;

    always @(posedge clk)
        if (rst) begin
            wptr <= 0; rptr <= 0; adet <= 0;
        end else begin
            if (yaz) begin
                bellek[wptr] <= din;
                wptr <= wptr + 1'b1;
            end
            if (oku) begin
                dout <= bellek[rptr];
                rptr <= rptr + 1'b1;
            end
            case ({yaz, oku})
                2'b10:   adet <= adet + 1'b1;
                2'b01:   adet <= adet - 1'b1;
                default: adet <= adet;
            endcase
        end
endmodule
`)}

Puan getiren üç yer:

- Sayaç 5 bittir; 4 bit 16'yı tutamaz.
- Yazma ve okuma ~full~ ve ~empty~ ile korunur.
- Aynı anda yazma ve okumada sayaç **değişmez**. İki ayrı ~if~ içinde artırıp azaltmak hatalıdır, son atama kazanır.`,
    },
    {
      id: "vl-7-fifo-fazla-bit-yaz", tip: "yaz", zorluk: 3,
      soru: "16 bit genişliğinde, 8 gözlü senkron bir FIFO (~fifo8_ptr~) yaz. Girişler ~clk, rst, wr_en, rd_en, [15:0] din~; çıkışlar ~[15:0] dout, full, empty, [3:0] adet~ olsun. Ayrı eleman sayacı tutmadan dolu ve boş bayraklarını **fazladan bir işaretçi biti** ile üret; ~adet~ çıkışını işaretçi farkından hesapla. Senkron yüksek reset kullan.",
      aciklama: `${kod(`
module fifo8_ptr (
    input             clk, rst, wr_en, rd_en,
    input      [15:0] din,
    output reg [15:0] dout,
    output            full, empty,
    output     [3:0]  adet
);
    reg [15:0] bellek [0:7];
    reg [3:0]  wptr, rptr;                  // 3 adres biti + 1 tur biti

    assign empty = (wptr == rptr);
    assign full  = (wptr[2:0] == rptr[2:0]) && (wptr[3] != rptr[3]);
    assign adet  = wptr - rptr;

    wire yaz = wr_en && !full;
    wire oku = rd_en && !empty;

    always @(posedge clk)
        if (rst) begin
            wptr <= 4'd0;
            rptr <= 4'd0;
            dout <= 16'd0;
        end else begin
            if (yaz) begin
                bellek[wptr[2:0]] <= din;
                wptr <= wptr + 4'd1;
            end
            if (oku) begin
                dout <= bellek[rptr[2:0]];
                rptr <= rptr + 4'd1;
            end
        end
endmodule
`)}

Önemli noktalar:

- 8 göz için 3 adres biti gerekir; fazladan tur bitiyle ~wptr~ ve ~rptr~ 4 bittir, bellek yalnız alt 3 bitle (~[2:0]~) adreslenir.
- Alt 3 bit eşitken üst bitler aynıysa **boş**, farklıysa **dolu**dur.
- ~wptr - rptr~ 4 bitlik modüler çıkarma olduğu için işaretçiler başa döndüğünde de 0–8 arası doğru eleman sayısını verir.
- İki ~if~ ayrı yazmaçları (~wptr~ ve ~rptr~) güncellediği için aynı kenarda yazma ve okuma birbirini bozmaz.`,
    },
  ]),
  ...turet(7, "u7-es", [
    {
      id: "vl-7-ayni-anda", tip: "num", zorluk: 1,
      soru: "Ne dolu ne boş olan bir FIFO'da 5 eleman var. Aynı kenarda hem yazma hem okuma kabul edilirse eleman sayısı kaç olur?\n\n____",
      bosluklar: [["5"]],
      aciklama: "Bir girer, bir çıkar: değişmez. İki işaretçi de birer artar.",
    },
    {
      id: "vl-7-hatali-izle", tip: "num", zorluk: 3,
      soru: `adet = 4 iken iki kenar boyunca hem yaz hem oku 1, sonra bir kenar yalnız yaz 1 oluyor. Sayaç kaç gösterir, içeride gerçekte kaç eleman vardır?${kod(`
if (yaz) adet <= adet + 1;
if (oku) adet <= adet - 1;
`)}Sayaç: ____, gerçek: ____`,
      bosluklar: [["3"], ["5"]],
      aciklama: "İkisi birden gelince son satır kazanır: 4 → 3 → 2. Sonra yazma: **3**. Gerçekte iki kenarda sayı 4 kalmış, sonra **5** olmuştur. Sayaç 0'a inince 2 eleman içeride mahsur kalır.",
    },
    {
      id: "vl-7-dolu-ikisi", tip: "mcq", zorluk: 3,
      soru: "~yaz = wr_en && !full~, ~oku = rd_en && !empty~ kullanan FIFO **doluyken** iki istek birden geliyor. Ne olur?",
      secenekler: ["İkisi de yapılır, sayı değişmez", "Yalnız yazma yapılır", "Hiçbiri yapılmaz", "Yalnız okuma yapılır, sayı bir azalır"], dogru: 3,
      aciklama: "full = 1 olduğu için yazma reddedilir. Yazan taraf isteğini bir sonraki saatte yinelemelidir, yoksa veri kaybolur.",
    },
  ]),
  ...turet(7, "u7-gecikme", [
    {
      id: "vl-7-derinlik", tip: "num", zorluk: 3,
      soru: "Yazan taraf 80 MHz'de her saatte bir sözcük, okuyan taraf 50 MHz'de her saatte bir sözcük işliyor. 160 sözcüklük aralıksız öbek için en az kaç göz gerekir? 2'nin kuvveti olarak kaç seçilir?\n\nen az: ____, seçilen: ____",
      bosluklar: [["60"], ["64"]],
      aciklama: "Öbek 160 / 80 MHz = 2 µs sürer. Bu sürede 2 µs × 50 MHz = 100 sözcük okunur. 160 − 100 = **60**, seçilen **64**.",
    },
    {
      id: "vl-7-tasma", tip: "mcq", zorluk: 2,
      soru: "Yazma sürekli saatte 1, okuma sürekli saatte 0,8 sözcük. Taşmayı önlemek için hangisi doğrudur?",
      secenekler: ["8 göz yeter", "Hiçbir derinlik yetmez", "64 göz yeter", "1024 göz yeter"], dogru: 1,
      aciklama: "Fark sonsuza kadar birikir. FIFO geçici dalgalanmayı emer; ortalama hızlar eşitlenmeli ya da yazan bekletilmelidir.",
    },
    {
      id: "vl-7-erken-oku", tip: "mcq", zorluk: 3,
      soru: "Yazmaçlı çıkışlı FIFO'da okuyan modül, isteğin verildiği saatte ~dout~'u saklıyor. Ne saklar?",
      secenekler: ["Bir önceki okumanın verisini", "Doğru veriyi", "Bir sonraki elemanı", "Her zaman 0"], dogru: 0,
      aciklama: "Veri, isteğin görüldüğü kenardan sonra çıkar. Eski dönem projesindeki hata buydu; çare ~gecerli <= rd_en && !empty;~ işaretini beklemektir.",
    },
  ]),
  ...turet(7, "u7-saat", [
    {
      id: "vl-7-iki-ff", tip: "mcq", zorluk: 2,
      soru: "Başka saat alanından gelen tek bitlik sinyal neden iki flip-flop'tan geçirilir?",
      secenekler: ["Sinyali iki saat hızlandırmak için", "Sinyalin tersini almak için", "Yarı kararlı değer otursun diye", "Asenkron reseti kaldırmak için"], dogru: 2,
      aciklama: "Birinci flip-flop titreyebilir; ikincinin kenarına kadar geçen bir saat, olasılığı çok küçültür. Sıfırlamaz.",
    },
    {
      id: "vl-7-gray", tip: "mcq", zorluk: 2,
      soru: "Asenkron FIFO'da işaretçiler öteki saat alanına neden Gray kodla geçirilir?",
      secenekler: ["Daha az bit tuttuğu için", "Toplaması daha hızlı olduğu için", "Boş bayrağı gerekmediği için", "Ardışık kodlar tek bit farklı olduğu için"], dogru: 3,
      aciklama: "Geçiş anında örneklenirse ya eski ya yeni değer okunur. İkili kodda 0111 → 1000 geçişinde dört bit birden değişir ve saçma bir değer okunabilir.",
    },
    {
      id: "vl-7-gray-hesap", tip: "mcq", zorluk: 2,
      soru: "~gray = ikili ^ (ikili >> 1)~ ile 4'b0110 hangi Gray koda dönüşür?",
      secenekler: ["4'b0101", "4'b0111", "4'b1010", "4'b0011"], dogru: 0,
      aciklama: "0110 XOR 0011 = **0101**.",
    },
    {
      id: "vl-7-sekiz-esleyici", tip: "tf", zorluk: 3, dogru: false,
      soru: "8 bitlik bir sayıyı başka saat alanına geçirmek için her bite ayrı iki flip-flop koymak yeterlidir.",
      aciklama: "Bitler farklı saatlerde oturabilir, karşı taraf hiç var olmamış bir sayı okur. Çok bitli veri için asenkron FIFO ya da el sıkışma kullanılır.",
    },
  ]),
];
