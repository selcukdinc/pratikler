import { calisma, cikmis, FINAL23, kod, turet, VIZE24 } from "./yardimci.ts";

export const unite2 = [
  ...turet(2, "u2-modul", [
    {
      id: "vl-2-endmodule", tip: "mcq", zorluk: 1,
      soru: "Verilog'da bir modülün tanımı hangi satırla biter?",
      secenekler: ["~end module;~", "~endmodule~", "~end;~", "~end architecture;~"], dogru: 1,
      aciklama: "~endmodule~ tek sözcüktür ve noktalı virgül almaz. Sınav kâğıtlarında basılan ~end module~ derlenmez.",
    },
    {
      id: "vl-2-harf", tip: "tf", zorluk: 1, dogru: true,
      soru: "Verilog'da ~Sayac~ ile ~sayac~ iki ayrı addır.",
      aciklama: "Verilog büyük küçük harfe duyarlıdır; VHDL değildir. VHDL'den geçenlerin en sık derleme hatalarından biri budur.",
    },
    {
      id: "vl-2-port-bit", tip: "num", zorluk: 1,
      soru: `Bu modülün dışarıyla toplam kaç bitlik bağlantısı vardır?${kod(`
module m (input clk, input [7:0] a, b, output [8:0] s);
`)}____ bit`,
      bosluklar: [["26"]],
      aciklama: "~[7:0]~ hem a hem b için geçerlidir: 1 + 8 + 8 + 9 = **26**.",
    },
  ]),
  ...turet(2, "u2-net", [
    {
      id: "vl-2-reg-kural", tip: "mcq", zorluk: 1,
      soru: "Bir sinyalin ~reg~ bildirilmesi ne zaman zorunludur?",
      secenekler: ["Saatle değişiyorsa", "Birden çok bit genişliğindeyse", "always ya da initial içinde atanıyorsa", "Modülün çıkışına bağlıysa"], dogru: 2,
      aciklama: "Ölçüt atamanın **yeridir**, flip-flop olup olmaması değil. ~always @(*)~ içinde atanan reg kombinasyonel mantığa dönüşür.",
    },
    {
      id: "vl-2-output-reg", tip: "mcq", zorluk: 2,
      soru: `Bu kod neden derlenmez?${kod(`
module tut (input clk, d, output q);
    always @(posedge clk) q <= d;
endmodule
`)}`,
      secenekler: ["Port listesinde iki giriş birlikte yazılamaz", "Tek satırlık always için begin gerekir", "posedge yalnız asenkron resette kullanılır", "q, always içinde atanıyor ama reg değil"], dogru: 3,
      aciklama: "Çıkış portu yazılmazsa wire sayılır. Doğrusu ~output reg q~.",
    },
    {
      id: "vl-2-baslangic", tip: "mcq", zorluk: 2,
      soru: "Hiç değer almamış bir reg ile hiçbir yere bağlanmamış bir wire, benzetimde sırasıyla hangi değeri gösterir?",
      secenekler: ["0 ve z", "x ve z", "z ve x", "x ve 0"], dogru: 1,
      aciklama: "reg bilinmeyen (**x**) başlar. wire değer tutmaz; süreni yoksa yüksek empedans (**z**) görünür.",
    },
    {
      id: "vl-2-x-ve", tip: "mcq", zorluk: 3,
      soru: "a = 1'b0 ve b = 1'bx iken ~a & b~ ile ~a | b~ sırasıyla kaçtır?",
      secenekler: ["x ve x", "0 ve 1", "x ve 0", "0 ve x"], dogru: 3,
      aciklama: "0 ile VE her zaman 0'dır, x'in ne olduğu önemsizdir. 0 ile VEYA sonucu b'ye bağlıdır, b bilinmediği için **x**.",
    },
    {
      id: "vl-2-gizli-tel", tip: "tf", zorluk: 2, dogru: false,
      soru: "Bir kapının bağlantısına bildirilmemiş bir ad yazılırsa Verilog bunu her zaman hata sayar.",
      aciklama: "Varsayılan davranış o adı 1 bitlik gizli bir wire saymaktır. Yazım hatası sessizce kopuk bir tele dönüşür.",
    },
  ]),
  ...cikmis(2, [
    {
      id: "vl-c23-s2a", tip: "num", zorluk: 1, kavram: "u2-sabit", sinav: `${FINAL23}, soru 2a (8 puan)`,
      soru: "Aşağıdaki Sayıların 10'lu sistemdeki değerini yazınız.\n\n~12'b00_00_10_00~ = ____\n\n~8'hba~ = ____\n\n~9'o31_~ = ____\n\n~15'd15~ = ____",
      bosluklar: [["8"], ["186"], ["25"], ["15"]],
      aciklama: "Alt çizgiler atılır. 1000 ikilik = **8**. ba onaltılık = 11·16 + 10 = **186**. 31 sekizlik = 3·8 + 1 = **25**. d zaten onluktur ve 15, 15 bite sığar: **15**.",
    },
    {
      id: "vl-c24-s3a", tip: "num", zorluk: 2, kavram: "u2-sabit", sinav: `${VIZE24}, soru 3a (10 puan)`,
      soru: "Aşağıdaki Sayıların 10'lu sistemdeki değerlerini yazınız.\n\n~12'b00_00_10_01~ = ____\n\n~8'hba~ = ____\n\n~9'o31_~ = ____\n\n~15'd15~ = ____\n\n~3'b11_~ = ____\n\n~2'd15~ = ____",
      bosluklar: [["9"], ["186"], ["25"], ["15"], ["3"], ["3"]],
      aciklama: "1001 = **9**; ba = **186**; 31 sekizlik = **25**; **15**; 11 ikilik, sola sıfırla 011 = **3**.\n\nTuzak sonuncusudur: 15 = 1111 iki bite sığmaz, üst bitler atılır ve 11 = **3** kalır.",
    },
  ]),
  ...turet(2, "u2-sabit", [
    {
      id: "vl-2-tasma", tip: "num", zorluk: 2,
      soru: "~4'd20~ sabitinin onluk değeri kaçtır?\n\n____",
      bosluklar: [["4"]],
      aciklama: "20 = 10100, beş bit. Dört bite sığmaz, en üst bit atılır: 0100 = **4**. Kısa yol: 20 mod 16.",
    },
    {
      id: "vl-2-altcizgi", tip: "tf", zorluk: 1, dogru: true,
      soru: "~16'hAB_CD~ ile ~16'hABCD~ aynı değerdir.",
      aciklama: "Alt çizgi yalnızca okumayı kolaylaştırır.",
    },
    {
      id: "vl-2-isaretli-sabit", tip: "mcq", zorluk: 3,
      soru: "Kasım 2024 vizesinde basılan ~8's50~ yazımı derlenmez. Neden?",
      secenekler: ["8 bite 50 sayısı sığmadığı için", "s harfinden sonra taban harfi gelmediği için", "İşaretli sayılar Verilog'da olmadığı için", "Tırnak işaretinden önce boşluk gerektiği için"], dogru: 1,
      aciklama: "~s~ işaretli demektir, taban değildir. Ardından taban harfi gelmelidir: ~8'sd50~. Sorudaki yazım ~8'd50~ yerine yapılmış bir dizgi hatasıdır.",
    },
  ]),
  ...turet(2, "u2-islem", [
    {
      id: "vl-2-ve-farki", tip: "mcq", zorluk: 2,
      soru: "a = 4'b1100 ve b = 4'b0011 iken ~a & b~ ve ~a && b~ sırasıyla nedir?",
      secenekler: ["0000 ve 0", "1111 ve 1", "0000 ve 1", "1111 ve 0"], dogru: 2,
      aciklama: "~&~ bit bit çalışır, ortak 1 yoktur: 0000. ~&&~ her tarafı bütün olarak değerlendirir; ikisi de sıfırdan farklı olduğu için 1.",
    },
    {
      id: "vl-2-cogaltma", tip: "mcq", zorluk: 2,
      soru: "x = 2'b01 iken ~{x, {3{1'b1}}, x[0]}~ kaçtır?",
      secenekler: ["6'b011111", "6'b010111", "6'b111011", "5'b01111"], dogru: 0,
      aciklama: "Soldan sağa: x = 01, üç tane 1 = 111, x[0] = 1. Yan yana 01 111 1 = **011111**, altı bit.",
    },
    {
      id: "vl-2-indirgeme", tip: "mcq", zorluk: 2,
      soru: "8 bitlik ~d~ içindeki birlerin sayısı tek ise 1 veren en kısa ifade hangisidir?",
      secenekler: ["~&d~", "~|d~", "~!d~", "~^d~"], dogru: 3,
      aciklama: "İndirgeme XOR'u bütün bitleri birbiriyle XOR'lar: eşlik biti. ~&d~ hepsi 1 mi, ~|d~ en az biri 1 mi diye bakar.",
    },
    {
      id: "vl-2-isaret-genislet", tip: "mcq", zorluk: 3,
      soru: "İkinin tümleyeniyle yazılmış 4 bitlik ~a~ sayısını 8 bite çıkaran ifade hangisidir?",
      secenekler: ["~{4'b0000, a}~", "~{{4{a[3]}}, a}~", "~{a, 4'b0000}~", "~{4{a[3]}, a}~"], dogru: 1,
      aciklama: "İşaret biti a[3] dört kez başa eklenir. Başa sıfır eklemek eksi sayıları bozar; son seçenekte ise çoğaltmanın dış süslü parantezi eksiktir ve derlenmez.",
    },
    {
      id: "vl-2-uclu-esit", tip: "mcq", zorluk: 3,
      soru: "q = 1'bx iken ~q == 1'b1~ ve ~q === 1'b1~ sırasıyla ne verir?",
      secenekler: ["x ve 0", "0 ve 0", "0 ve x", "x ve 1"], dogru: 0,
      aciklama: "~==~ bilinmeyen değerle karşılaştırınca **x** döner. ~===~ dört değeri birebir karşılaştırır; x, 1 ile aynı değildir: **0**.",
    },
  ]),
  ...turet(2, "u2-kapi", [
    {
      id: "vl-2-ilk-port", tip: "mcq", zorluk: 1,
      soru: "~nand g1 (p, q, r);~ satırında kapının çıkışı hangisidir?",
      secenekler: ["g1", "r", "p", "q"], dogru: 2,
      aciklama: "Hazır kapılarda ilk port her zaman çıkıştır. g1 örneğin adıdır.",
    },
    {
      id: "vl-2-kapi-oku", tip: "mcq", zorluk: 2,
      soru: `Bu kapılar hangi işlevi kurar?${kod(`
not  n1 (sn, s);
and  a1 (t1, a, sn);
and  a2 (t2, b, s);
or   o1 (y, t1, t2);
`)}`,
      secenekler: ["Yarım toplayıcı", "2:1 çoklayıcı", "2'den 4'e kod çözücü", "Eşlik üreteci"], dogru: 1,
      aciklama: "y = a·s' + b·s. s = 0 iken a, s = 1 iken b geçer: kapı düzeyinde **2:1 çoklayıcı** (1 DEĞİL, 2 VE, 1 VEYA).",
    },
  ]),
  ...calisma(2, "u2-kapi", [
    {
      id: "vl-n-lojik", tip: "yaz", zorluk: 1,
      soru: "Giriş olarak A ve B sinyallerini alan, çıkış olarak Y = (A AND B) OR (NOT A) işlemini gerçekleştiren bir modül yaz.",
      aciklama: `${kod(`
module mantik (input A, B, output Y);
    assign Y = (A & B) | ~A;
endmodule
`)}
Doğruluk tablosu: A = 0 iken Y = 1; A = 1 iken Y = B. Demek ki ifade ~¬A | B~ ile aynıdır ve tek VEYA kapısıyla kurulabilir.

Kapı düzeyinde istenirse:${kod(`
module mantik_kapi (input A, B, output Y);
    wire ve, na;
    and g1 (ve, A, B);
    not g2 (na, A);
    or  g3 (Y, ve, na);
endmodule
`)}`,
    },
  ]),
  ...cikmis(2, [
    {
      id: "vl-c24-s1", tip: "yaz", zorluk: 3, kavram: "u2-yapisal", sinav: `${VIZE24}, soru 1 (25 puan)`,
      soru: `Aşağıda verilog dilinde yazılmış S1 modülüne ait devre şemasını çiziniz.${kod(`
module vlsi (input d, input clk, input rstn, output q);
end module

module S1(input d, input clk, input rstn, output q, output supply);
  wire [3:0] q_net;
  vlsi u0(.d(d),        .clk(clk), .rstn(rstn), .q(q_net[0]));
  vlsi u1(.d(q_net[0]), .clk(clk), .rstn(rstn), .q(supply));
  vlsi u2(.d(q_net[1]), .clk(clk), .rstn(rstn), .q(supply));
  vlsi u3(.d(q_net[2]), .clk(clk), .rstn(rstn), .q(q));
  vlsi u4(.d(q_net[3]), .clk(clk), .rstn(rstn), .q(q_net[1]));
end module
`)}`,
      aciklama: `[[G-S2-1]]

Yöntem: her örnek bir kutu, her tel adı için "kim sürüyor, kim okuyor?".

- d → u0 → q_net[0] → u1 → supply
- q_net[3] → u4 → q_net[1] → u2 → supply
- q_net[2] → u3 → q
- clk ve rstn beş kutuya da gider.

Şemada ayrıca belirtmen gereken iki sorun var:

- **q_net[2] ve q_net[3]'ü süren yok.** Bu teller boştadır (z); q ve q_net[1] bu yüzden reset bitince anlamlı bir değer almaz.
- **supply'ı iki çıkış birden sürüyor** (u1 ve u2). Farklı değer verirlerse benzetimde x olur, gerçek yongada kısa devre akımı akar.

Not: ~end module~ kâğıtta böyle basılmıştır, doğrusu ~endmodule~'dür. vlsi modülünün içi boş verildiği için şemaya yalnız adı ve portları çizilir.`,
    },
    {
      id: "vl-c23-s4", tip: "yaz", zorluk: 3, kavram: "u2-yapisal", sinav: `${FINAL23}, soru 4 (20 puan)`,
      soru: `Aşağıda verilog dilinde yazılmış aşağıdaki modüle ait devre şemasını çiziniz.${kod(`
module soru4 (clock, clear, result);
  input clear;  input clock;  inout [3:0] result;
  wire [3:0] last;  wire [3:0] present;
  Modul2 u1 (.data(result), .q(last), .clock(clock), .aset(clear));
  Modul2 u2 (.data(last), .q(present), .clock(clock), .aset(clear));
  Modul1 u3 (.dataa(present), .datab(last), .result(result));
endmodule
`)}`,
      aciklama: `[[G-S2-2]]

- **last**: u1'in q çıkışı sürer; u2'nin data girişi ve u3'ün datab girişi okur.
- **present**: u2'nin q çıkışı sürer; u3'ün dataa girişi okur.
- **result**: u3 sürer; hem dışarı çıkar hem u1'in data girişine **geri döner**.
- clock ve clear, u1 ile u2'ye gider; u3'e gitmez, yani u3 kombinasyoneldir.

Kodda Modul1 ve Modul2'nin içi verilmiyor. Port adlarından Modul2'nin 4 bitlik yazmaç (aset: asenkron kurma), Modul1'in toplayıcı olduğu anlaşılır. Öyleyse devre her saatte son iki değerin toplamını (mod 16) üretir. aset yazmaçlara 0001 yüklüyorsa çıkış Fibonacci dizisi gibi ilerler (2, 3, 5, 8, 13); bütün bitleri 1 yapıyorsa 14, 14, 13, 11, 8 diye gider. result kodda ~inout~ tanımlıdır; şemada iki yönlü port olarak çizilir.

Bütün veri hatları 4 bittir; şemada tellerin üstüne eğik çizgi ve 4 yazılır.`,
    },
  ]),
  ...turet(2, "u2-yapisal", [
    {
      id: "vl-2-nokta", tip: "mcq", zorluk: 1,
      soru: "~topla u5 (.a(x), .s(y));~ satırında ~x~ nedir?",
      secenekler: ["topla modülünün bir portu", "Örneğin adı", "topla modülünün iç teli", "Örneği kuran modülün bir teli"], dogru: 3,
      aciklama: "Noktadan sonraki ad alt modülün **portu**, parantez içi üst modülün **telidir**.",
    },
    {
      id: "vl-2-iki-suren", tip: "mcq", zorluk: 2,
      soru: "İki flip-flop'un çıkışı aynı wire'a bağlı; biri 0, öbürü 1 sürüyor. Benzetimde tel hangi değeri gösterir?",
      secenekler: ["0", "1", "x", "z"], dogru: 2,
      aciklama: "İki güçlü süren çakışır, sonuç bilinmez: **x**. Biri z sürseydi öbürünün değeri geçerli olurdu.",
    },
    {
      id: "vl-2-alt-cikis", tip: "tf", zorluk: 2, dogru: false,
      soru: "Bir alt modülün çıkış portu, üst modülde ~reg~ bildirilmiş bir sinyale bağlanabilir.",
      aciklama: "Alt modülün çıkışı teli sürekli sürer, bu yüzden **wire** gerekir. Alt modülün **girişine** ise reg bağlanabilir; testbench'ler bunu yapar.",
    },
    {
      id: "vl-2-zincir", tip: "num", zorluk: 2,
      soru: `~yaz1~ tek bitlik bir D flip-flop'tur. a girişindeki bir değişiklik y'ye kaç saat kenarı sonra ulaşır?${kod(`
wire p, r;
yaz1 u2 (.clk(clk), .d(r), .q(y));
yaz1 u0 (.clk(clk), .d(a), .q(p));
yaz1 u1 (.clk(clk), .d(p), .q(r));
`)}____ kenar`,
      bosluklar: [["3"]],
      aciklama: "Satırların sırası önemsizdir, telleri izle: a → u0 → p → u1 → r → u2 → y. Üç flip-flop, **3** kenar.",
    },
  ]),
];
