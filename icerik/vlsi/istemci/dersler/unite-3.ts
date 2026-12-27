import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_3: Ders = {
  hafta: 3,
  baslik: "Kombinasyonel Tasarım",
  ozet: "assign ile çoklayıcılar, always @(*) içinde if ve case, istenmeyen latch, toplayıcılar ve elde, karşılaştırıcı ile kod çözücü.",
  bolumler: [
    {
      baslik: "assign ve çoklayıcı",
      metin: md(`
**Neden önemli?** Çoklayıcı (mux) sayısal tasarımın en çok kullanılan parçasıdır: her ~if~, sentezde bir çoklayıcıya dönüşür.

~assign~ **sürekli atamadır**: sağ taraftaki sinyallerden biri değişince sol taraf hemen yeniden hesaplanır. Çalıştırılan bir satır değil, her an var olan bir devredir; bu yüzden ~assign~ satırlarının sırası önemsizdir.
${kod(`
module mux2 (input a, b, sel, output y);
    assign y = sel ? b : a;      // sel = 1 ise b, 0 ise a
endmodule
`)}
~k ? p : q~ okunuşu: k doğruysa p, değilse q. İç içe yazılarak daha büyük çoklayıcı kurulur:
${kod(`
module mux4_assign (input [3:0] a, b, c, d, input [1:0] sel, output [3:0] y);
    assign y = sel[1] ? (sel[0] ? d : c)
                      : (sel[0] ? b : a);
endmodule
`)}
2ⁿ girişli bir çoklayıcının **n** seçme biti vardır. Çoklayıcı aynı zamanda bir doğruluk tablosudur: n değişkenli her fonksiyon, girişlerine 0 ve 1 bağlanmış 2ⁿ:1 çoklayıcıyla kurulabilir.

> **Sık hata:** ~assign~ sol tarafını ~reg~ bildirmek. Sürekli atamanın hedefi wire'dır; derleyici reg'e ~assign~ yapılmasını Verilog'da hata sayar.
`),
      dene: ["vl-3-secme-biti"],
    },
    {
      baslik: "always @(*), if ve case",
      metin: md(`
**Neden önemli?** Durum makinelerinin "sonraki durum" bloğu tam olarak budur. Burada öğrendiğin kalıbı 6. ünitede aynen kullanacaksın.
${kod(`
module mux4 (input a, b, c, d, input [1:0] sel, output reg y);
    always @(*) begin
        case (sel)
            2'b00:   y = a;
            2'b01:   y = b;
            2'b10:   y = c;
            2'b11:   y = d;
            default: y = 1'b0;
        endcase
    end
endmodule
`)}
[[G-H3-01]]

- ~@(*)~ duyarlılık listesini derleyiciye bırakır: blokta okunan her sinyal değişince blok çalışır. Listeyi elle yazıp birini unutursan benzetim ile sentez farklı davranır.
- ~y~ always içinde atandığı için **reg** bildirilir, ama saat olmadığı için flip-flop oluşmaz.
- Kombinasyonel blokta **=** kullanılır (nedeni 4. ünitede).
- Birden çok satır ~begin~ ile ~end~ arasına alınır; ~case~, ~endcase~ ile biter.

~if~ ve ~else if~ zinciri **öncelik** kurar: ilk doğru koşul kazanır. ~case~ ise seçeneklerin eşit olduğu bir çoklayıcı anlatır. ~default~ dalı ~sel~ x olduğunda da çalışır; gerçek donanımda x olmadığı için asıl işi, yazılmamış kombinasyonları kapatmaktır.

**Öncelikli kodlayıcı** ~if~ zincirinin tipik örneğidir: birden çok istek gelirse en yüksek numaralı kazanır.
${kod(`
module oncelik4 (input [3:0] istek, output reg [1:0] no, output reg gecerli);
    always @(*) begin
        no = 2'd0;
        gecerli = 1'b1;
        if      (istek[3]) no = 2'd3;
        else if (istek[2]) no = 2'd2;
        else if (istek[1]) no = 2'd1;
        else if (istek[0]) no = 2'd0;
        else               gecerli = 1'b0;
    end
endmodule
`)}
> **Sık hata:** ~2'b01~ yerine ~01~ yazmak. ~10~ onluk on demektir; iki bitlik ~sel~ hiçbir zaman 10 olamayacağı için o dal hiç seçilmez.
`),
      dene: ["vl-3-case-10"],
    },
    {
      baslik: "İstenmeyen latch",
      metin: md(`
**Neden önemli?** Derleyici hata vermez, benzetim çoğu zaman doğru görünür, ama yongada istemediğin bir bellek elemanı vardır. Durum makinelerinde en sık yapılan hata budur.

Kombinasyonel bir blokta her yol, her çıkışa değer vermelidir. Bir yolda atama yoksa Verilog'un tanımına göre reg **eski değerini korur**; değeri koruyan devre de **latch**'tir.
${kod(`
module latchli (input en, d, output reg y);
    always @(*)
        if (en) y = d;          // en = 0 iken? y eski değerini tutar
endmodule

module latchsiz (input en, d, output reg y);
    always @(*) begin
        y = 1'b0;               // varsayılan: her yol kapandı
        if (en) y = d;
    end
endmodule
`)}
[[G-H3-02]]

Latch'ten kurtulmanın iki yolu:

1. Bloğun başında bütün çıkışlara **varsayılan değer** ver (en güvenlisi).
2. Her ~if~'e ~else~, her ~case~'e ~default~ yaz **ve** her dalda bütün çıkışlara değer ver.

İkinci yolun tuzağı şudur: ~default~ yazmak tek başına yetmez. Bir dalda iki çıkıştan yalnız birine atama yaparsan öbürü yine latch olur.

VHDL'de aynı sorunun benzetimi için: [FPGA, güvenli durum makinesi](/fpga/ders/11).

> **Sık hata:** Saatli blokta da ~else~ aramak. ~always @(posedge clk)~ içinde ~if (en) q <= d;~ yazmak doğrudur; değeri tutma işini zaten flip-flop yapar.
`),
      dene: ["vl-3-latch-default"],
    },
    {
      baslik: "Toplayıcılar ve elde",
      metin: md(`
**Neden önemli?** 2023 finalinin ilk sorusu (25 puan): 4 bitlik toplayıcı yaz, onu kullanarak 8 bitlik toplayıcı kur. İçinde iki ayrı bilgi sınanır: elde nasıl alınır, modül nasıl yeniden kullanılır.

n bitlik iki sayının toplamı **n + 1** bit tutar: 1111 + 1111 = 11110. Eldeyi kaybetmemenin yolu, sol tarafa birleştirme yazmaktır:
${kod(`
module topla_n (input [2:0] a, b, output [2:0] s, output elde);
    assign {elde, s} = a + b;    // sol taraf 4 bit, toplama 4 bitte yapılır
endmodule
`)}
Verilog'da toplama, atamanın **iki tarafındaki en geniş** ifadenin genişliğinde yapılır. Sol taraf 4 bit olduğu için 3 bitlik a ve b önce 4 bite genişler, elde kaybolmaz. ~assign s = a + b;~ yazılırsa sonuç 3 bitte kalır ve elde sessizce atılır.

**Büyüğünü kurmak** için küçük toplayıcının bir **elde girişi** (cin) olmalıdır. Alttaki parçanın elde çıkışı üsttekinin elde girişine bağlanır; buna elde dalgalı (ripple carry) toplayıcı denir:

[[G-H3-03]]

2 bitlik parçalarla 4 bit örneği, sınavdaki 4'ten 8'e geçişin aynısıdır:
${kod(`
module topla2 (input [1:0] a, b, input cin, output [1:0] s, output c);
    assign {c, s} = a + b + cin;
endmodule

module topla4_2li (input [3:0] a, b, input cin, output [3:0] s, output c);
    wire ara;
    topla2 dusuk  (.a(a[1:0]), .b(b[1:0]), .cin(cin), .s(s[1:0]), .c(ara));
    topla2 yuksek (.a(a[3:2]), .b(b[3:2]), .cin(ara), .s(s[3:2]), .c(c));
endmodule
`)}
Bu yapının zayıf yanı hızdır: en üst bit, eldenin bütün parçalardan geçmesini bekler. Gecikme bit sayısıyla **doğru orantılı** büyür. Elde öngörülü (carry lookahead) toplayıcı, eldeleri önceden hesaplayarak bunu kısaltır, karşılığında alan harcar.

**İşaretli taşma:** İkinin tümleyeniyle toplarken elde biti taşmayı göstermez. Taşma, aynı işaretli iki sayının toplamı ters işaretli çıkınca olur: ~(a[2] == b[2]) && (s[2] != a[2])~.

> **Sık hata:** topla4'e elde girişi koymayıp topla8'de yüksek parçaya bağlayacak yer bulamamak. Soruda "tam toplayıcı" deniyorsa elde girişini baştan ekle.
`),
      dene: ["vl-c23-s1a", "vl-c23-s1b"],
    },
    {
      baslik: "Karşılaştırıcı ve kod çözücü",
      metin: md(`
**Neden önemli?** Karşılaştırıcı 2024 vizesinde ayrı bir şıktı; kod çözücü ise bellek adresleme ve durum makinesi çıkışlarında sürekli karşına çıkar.

**Karşılaştırıcı** üç çıkış verir ve bunlardan **her zaman tam biri** 1'dir:
${kod(`
module karsilastir (input [7:0] a, b, output buyuk, kucuk, esit);
    assign buyuk = (a > b);
    assign kucuk = (a < b);
    assign esit  = (a == b);
endmodule
`)}
Bildirimde ~signed~ yoksa karşılaştırma **işaretsizdir**: 8'hff, 255'tir ve 1'den büyüktür. ~input signed [7:0] a, b~ yazılırsa aynı bitler −1 olur ve 1'den küçüktür. Bir ifadede tek bir işaretsiz işlenen bile varsa bütün ifade işaretsiz hesaplanır.

**Kod çözücü** (decoder) n bitlik sayıyı 2ⁿ çıkıştan birine çevirir. En kısa yazımı kaydırmadır:
${kod(`
module coz3_8 (input en, input [2:0] kod, output [7:0] y);
    assign y = en ? (8'b0000_0001 << kod) : 8'b0;
endmodule
`)}
kod = 5 iken y = 0010_0000 olur; yalnızca 5 numaralı bit 1'dir.

> **Sık hata:** ~a <= b~ yazınca atama mı karşılaştırma mı olduğunu karıştırmak. Bir ifadenin içinde (~if (a <= b)~) küçük eşittir; saatli blokta satır başında (~a <= b;~) blok olmayan atamadır.
`),
      dene: ["vl-3-isaretsiz"],
    },
  ],
  test: ["vl-3-mux-ifade", "vl-3-yildiz", "vl-3-latch-tanim", "vl-3-else-saatli", "vl-3-elde-bit", "vl-3-dalgali", "vl-3-kodcozucu"],
};
