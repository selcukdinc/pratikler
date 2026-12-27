import { calisma, cikmis, FINAL23, kod, turet } from "./yardimci.ts";

export const unite3 = [
  ...turet(3, "u3-assign", [
    {
      id: "vl-3-mux-ifade", tip: "mcq", zorluk: 1,
      soru: "sel = 0 iken a'yı, sel = 1 iken b'yi seçen satır hangisidir?",
      secenekler: ["~assign y = sel ? a : b;~", "~assign y = sel ? b : a;~", "~assign y = a ? sel : b;~", "~assign y = sel : b ? a;~"], dogru: 1,
      aciklama: "Koşul doğruysa soru işaretinden hemen sonraki değer seçilir: sel = 1 → b.",
    },
    {
      id: "vl-3-secme-biti", tip: "num", zorluk: 1,
      soru: "16:1 çoklayıcının kaç seçme biti vardır?\n\n____ bit",
      bosluklar: [["4"]],
      aciklama: "2⁴ = 16, yani **4** seçme biti.",
    },
    {
      id: "vl-3-mux-islev", tip: "mcq", zorluk: 3,
      soru: "4:1 çoklayıcının seçme girişleri {A, B}, veri girişleri sırayla d0 = 0, d1 = 1, d2 = 1, d3 = 0. Çıkış hangi işlevdir?",
      secenekler: ["VE", "VEYA", "XOR", "XNOR"], dogru: 2,
      aciklama: "Çoklayıcı doğruluk tablosu gibi okunur: AB = 01 ve 10 iken 1, 00 ve 11 iken 0. Bu **XOR**'dur.",
    },
    {
      id: "vl-3-assign-sira", tip: "tf", zorluk: 2, dogru: true,
      soru: "Bir modüldeki iki ~assign~ satırının yeri değiştirilirse devre değişmez.",
      aciklama: "Her ~assign~ sürekli var olan bir devredir, sırayla çalıştırılan bir komut değildir.",
    },
  ]),
  ...turet(3, "u3-always", [
    {
      id: "vl-3-yildiz", tip: "mcq", zorluk: 1,
      soru: "~always @(*)~ içindeki yıldız ne işe yarar?",
      secenekler: ["Bloğu her saat kenarında çalıştırır", "Bloğu yalnız bir kez çalıştırır", "Blokta okunan her sinyali listeye ekler", "Bloktaki regleri flip-flop yapar"], dogru: 2,
      aciklama: "Okunan sinyallerden biri değişince blok yeniden çalışır. Listeyi elle yazıp birini unutma tehlikesi kalkar.",
    },
    {
      id: "vl-3-case-10", tip: "mcq", zorluk: 2,
      soru: `sel iki bitlidir ve 2'b10 değerini alır. y ne olur?${kod(`
case (sel)
    00:      y = a;
    01:      y = b;
    10:      y = c;
    11:      y = d;
    default: y = 1'b0;
endcase
`)}`,
      secenekler: ["0 olur", "a olur", "c olur", "b olur"], dogru: 0,
      aciklama: "Tabansız ~10~ onluk ondur; sel = 2 hiçbir dalla eşleşmez ve ~default~ çalışır. Doğrusu ~2'b10~.",
    },
    {
      id: "vl-3-oncelik", tip: "num", zorluk: 2,
      soru: `istek = 4'b0110 iken no kaçtır?${kod(`
if      (istek[3]) no = 3;
else if (istek[2]) no = 2;
else if (istek[1]) no = 1;
else               no = 0;
`)}____`,
      bosluklar: [["2"]],
      aciklama: "İlk doğru koşul kazanır. istek[3] = 0, istek[2] = 1: no = **2**. istek[1] de 1'dir ama sırası gelmez.",
    },
  ]),
  ...calisma(3, "u3-always", [
    {
      id: "vl-n-mux4", tip: "yaz", zorluk: 2,
      soru: "4 bitlik dört girişi (d0, d1, d2, d3) ve 2 bitlik seçme girişi olan 4:1 çoklayıcıyı ~case~ ile yaz.",
      aciklama: `${kod(`
module mux4_4bit (
    input      [3:0] d0, d1, d2, d3,
    input      [1:0] sel,
    output reg [3:0] y
);
    always @(*)
        case (sel)
            2'b00:   y = d0;
            2'b01:   y = d1;
            2'b10:   y = d2;
            2'b11:   y = d3;
            default: y = 4'b0000;
        endcase
endmodule
`)}
Denetle: y ~reg~ mi, atama ~=~ mi, seçenekler ~2'b~ ile mi yazıldı, ~endcase~ var mı?`,
    },
  ]),
  ...turet(3, "u3-latch", [
    {
      id: "vl-3-latch-tanim", tip: "mcq", zorluk: 1,
      soru: "Kombinasyonel bir always bloğunda bir çıkışa bazı yollarda değer verilmezse sentezde ne oluşur?",
      secenekler: ["Bir flip-flop", "Bir latch", "Bir çoklayıcı daha", "Derleme hatası"], dogru: 1,
      aciklama: "reg eski değerini korumak zorundadır; saat olmadığı için bunu yapan eleman seviye tetiklemeli **latch**'tir. Araç yalnızca uyarı verir.",
    },
    {
      id: "vl-3-latch-default", tip: "mcq", zorluk: 3,
      soru: `Bu blokta hangi çıkış için latch oluşur?${kod(`
always @(*)
    case (s)
        2'b00:   begin p = 1; r = 0; end
        2'b01:   begin p = 0; r = 1; end
        default: p = 0;
    endcase
`)}`,
      secenekler: ["Yalnız p", "Hem p hem r", "Hiçbiri, default var", "Yalnız r"], dogru: 3,
      aciklama: "p her dalda değer alıyor. r, ~default~ dalında atanmıyor: **r** için latch oluşur. ~default~ yazmak tek başına yetmez.",
    },
    {
      id: "vl-3-else-saatli", tip: "tf", zorluk: 2, dogru: false,
      soru: "~always @(posedge clk) if (en) q <= d;~ satırında else yazılmadığı için latch oluşur.",
      aciklama: "Blok saatlidir; değeri tutan eleman flip-flop'tur. Eksik else burada yazma izni anlamına gelir ve doğrudur.",
    },
    {
      id: "vl-3-latch-duzelt", tip: "yaz", zorluk: 2,
      soru: `Bu bloktaki latch'i, case dallarına dokunmadan gider.${kod(`
always @(*)
    case (kod)
        2'd1: y = a;
        2'd2: y = b;
    endcase
`)}`,
      aciklama: `case'den önce varsayılan değer ver:${kod(`
always @(*) begin
    y = 1'b0;
    case (kod)
        2'd1: y = a;
        2'd2: y = b;
    endcase
end
`)}
İki satır olduğu için ~begin~ ve ~end~ gerekir. kod 0 ya da 3 iken y artık eski değeri değil 0'ı alır. Hangi varsayılanın doğru olduğu tasarıma bağlıdır.`,
    },
  ]),
  ...cikmis(3, [
    {
      id: "vl-c23-s1a", tip: "yaz", zorluk: 2, kavram: "u3-toplayici", sinav: `${FINAL23}, soru 1a`,
      soru: "4-bit'lik iki sayıyı (A ve B) toplayan ve elde oluşursa C çıkışını 1 yapan bir toplayıcı devreyi (topla4) verilog dilinde yazınız.",
      aciklama: `${kod(`
module topla4 (
    input  [3:0] A, B,
    input        cin,        // b şıkkında gerekecek
    output [3:0] S,
    output       C
);
    assign {C, S} = A + B + cin;
endmodule
`)}
Sol taraf 5 bit olduğu için toplama 5 bitte yapılır ve elde C'ye düşer. ~assign S = A + B;~ yazılsaydı elde kaybolurdu.

Soru a şıkkında elde girişi istemiyor. Yine de baştan eklemek b şıkkını kolaylaştırır; yalnız a yazılacaksa ~cin~ çıkarılıp ~assign {C, S} = A + B;~ yeterlidir.

Sınama: A = 9, B = 8 → toplam 17 = 1 0001, yani C = 1, S = 0001.`,
    },
    {
      id: "vl-c23-s1b", tip: "yaz", zorluk: 3, kavram: "u3-toplayici", sinav: `${FINAL23}, soru 1b (a ile birlikte 25 puan)`,
      soru: "topla4 modülünü kullanarak 8-bit tam toplayıcı devreyi (topla8) verilog dilinde yazınız.",
      aciklama: `topla4 (elde girişli):${kod(`
module topla4 (input [3:0] A, B, input cin, output [3:0] S, output C);
    assign {C, S} = A + B + cin;
endmodule
`)}
topla8, iki topla4 örneğidir; düşük parçanın eldesi yüksek parçaya girer:${kod(`
module topla8 (input [7:0] A, B, input cin, output [7:0] S, output C);
    wire ara;
    topla4 u0 (.A(A[3:0]), .B(B[3:0]), .cin(cin), .S(S[3:0]), .C(ara));
    topla4 u1 (.A(A[7:4]), .B(B[7:4]), .cin(ara), .S(S[7:4]), .C(C));
endmodule
`)}

"Tam toplayıcı" dendiği için elde girişi vardır. Üç yerde puan kaybedilir: ~ara~ telini bildirmemek, bit dilimlerini ters yazmak ve ~+~ kullanıp topla4'ü hiç örneklememek.

Sınama: A = 8'hFF, B = 8'h01, cin = 0 → S = 00, C = 1. Elde iki parçadan da geçer.`,
    },
  ]),
  ...turet(3, "u3-toplayici", [
    {
      id: "vl-3-elde-bit", tip: "num", zorluk: 1,
      soru: "8 bitlik iki işaretsiz sayının toplamını hiç kaybetmeden tutmak için kaç bit gerekir?\n\n____ bit",
      bosluklar: [["9"]],
      aciklama: "255 + 255 = 510 < 512 = 2⁹. n bitlik toplam n + 1 bit ister.",
    },
    {
      id: "vl-3-dalgali", tip: "mcq", zorluk: 2,
      soru: "Elde dalgalı toplayıcının bit sayısı iki katına çıkarılırsa en uzun gecikmesi yaklaşık nasıl değişir?",
      secenekler: ["Değişmez", "Yarıya iner", "Karesi kadar artar", "İki katına çıkar"], dogru: 3,
      aciklama: "Elde bütün bitlerden sırayla geçer; gecikme bit sayısıyla doğru orantılıdır. Elde öngörülü toplayıcı bunu alan harcayarak kısaltır.",
    },
    {
      id: "vl-3-isaretli-tasma", tip: "mcq", zorluk: 3,
      soru: "4 bitlik işaretli sayılarla 0111 + 0001 toplanıyor. Elde biti ve taşma için ne söylenir?",
      secenekler: ["Elde 1, taşma var", "Elde 0, taşma var", "Elde 1, taşma yok", "Elde 0, taşma yok"], dogru: 1,
      aciklama: "7 + 1 = 8, ama 1000 işaretli okunursa −8'dir. İki artı sayının toplamı eksi çıktı: **taşma var**, elde ise 0. İşaretli toplamada elde taşmayı göstermez.",
    },
  ]),
  ...calisma(3, "u3-toplayici", [
    {
      id: "vl-n-topla-cikar", tip: "yaz", zorluk: 2,
      soru: "4 bitlik a ve b alıp ~mod~ = 0 iken a + b, ~mod~ = 1 iken a − b üreten tek modül yaz. Sonuç 5 bit olsun.",
      aciklama: `${kod(`
module topla_cikar (input [3:0] a, b, input mod, output [4:0] s);
    assign s = mod ? a - b : a + b;
endmodule
`)}
a = 3, b = 5, mod = 1 için s = 11110. Alt dört bit 1110 = −2'nin ikinin tümleyeni, en üst bit borçtur.

Donanımı tek toplayıcıya indirmek için b'nin tümleyenini alıp 1 ekle:${kod(`
module topla_cikar_tek (input [3:0] a, b, input mod, output [3:0] s, output c);
    assign {c, s} = a + (b ^ {4{mod}}) + mod;
endmodule
`)}
XOR, mod = 1 iken b'yi tersler; elde girişinden gelen 1 ikinin tümleyenini tamamlar. Burada c çıkarmada **borç yok** anlamına gelir (tersidir).`,
    },
  ]),
  ...calisma(3, "u3-karsilastirici", [
    {
      id: "vl-n-kars2", tip: "yaz", zorluk: 1,
      soru: "2 bitlik bir karşılaştırıcı devresi tasarla. Devre iki adet 2 bitlik giriş (A ve B) alsın; A büyükse, küçükse ya da eşitse uygun çıkışı versin.",
      aciklama: `${kod(`
module kars2 (input [1:0] A, B, output buyuk, kucuk, esit);
    assign buyuk = (A > B);
    assign kucuk = (A < B);
    assign esit  = (A == B);
endmodule
`)}
Çalışma notundaki çözüm aynı işi ~always @(*)~ içinde ~if~, ~else if~, ~else~ ile yapar; her dalda üç çıkışa da değer verdiği için latch oluşmaz. ~assign~ yazımında bu tehlike hiç yoktur.

Kapı düzeyinde istenirse eşitlik bit bit XNOR'dur: ~esit = (A[1] ¬^ B[1]) & (A[0] ¬^ B[0])~. Büyüklükte önce üst bite bakılır: ~buyuk = (A[1] & ¬B[1]) | ((A[1] ¬^ B[1]) & A[0] & ¬B[0])~.`,
    },
  ]),
  ...turet(3, "u3-karsilastirici", [
    {
      id: "vl-3-isaretsiz", tip: "mcq", zorluk: 2,
      soru: "~input [7:0] a, b~ bildiriminde a = 8'hF0 ve b = 8'h10 iken ~a > b~ kaçtır?",
      secenekler: ["1, çünkü 240 > 16", "0, çünkü −16 < 16", "x, çünkü işaret belirsiz", "0, çünkü ilk bit işarettir"], dogru: 0,
      aciklama: "~signed~ yazılmadıkça sayılar işaretsizdir. İki taraf da ~signed~ olsaydı F0 = −16 olur ve sonuç 0 çıkardı.",
    },
    {
      id: "vl-3-kodcozucu", tip: "mcq", zorluk: 2,
      soru: "~assign y = 8'b1 << n;~ satırında n = 6 iken y kaçtır?",
      secenekler: ["8'b0000_0110", "8'b0010_0000", "8'b1000_0000", "8'b0100_0000"], dogru: 3,
      aciklama: "1, altı basamak sola kayar ve 6 numaralı bite oturur. Bitler 0'dan sayılır. Bu satır 3'ten 8'e kod çözücüdür.",
    },
  ]),
];
