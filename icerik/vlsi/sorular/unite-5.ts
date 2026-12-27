import { calisma, cikmis, ESKI_VIZE, kod, turet, VIZE24 } from "./yardimci.ts";

export const unite5 = [
  ...turet(5, "u5-yapi", [
    {
      id: "vl-5-port-yok", tip: "tf", zorluk: 1, dogru: true,
      soru: "Testbench modülünün port listesi boştur.",
      aciklama: "Testbench en üsttedir, dışarıyla bağlantısı yoktur: ~module sayici_tb;~.",
    },
    {
      id: "vl-5-reg-wire", tip: "mcq", zorluk: 1,
      soru: "Testbench'te sınanan modülün girişlerine ve çıkışlarına bağlanan sinyaller nasıl bildirilir?",
      secenekler: ["Girişler wire, çıkışlar reg", "Girişler reg, çıkışlar wire", "İkisi de reg", "İkisi de wire"], dogru: 1,
      aciklama: "Girişlere ~initial~ içinde değer verirsin: **reg**. Çıkışı modül sürer: **wire**.",
    },
  ]),
  ...calisma(5, "u5-yapi", [
    {
      id: "vl-5-abc-tb", tip: "yaz", zorluk: 2,
      soru: `Bu modül için testbench yaz. Toplama, eksi çıkan bir çıkarma ve 4 biti aşan bir toplama dene, sonuçları yazdır.${kod(`
module abc (input [3:0] a, b, output [3:0] sum, diff);
    assign sum  = a + b;
    assign diff = a - b;
endmodule
`)}`,
      aciklama: `${kod(`
module abc_tb;
    reg  [3:0] a, b;
    wire [3:0] sum, diff;
    abc uut (.a(a), .b(b), .sum(sum), .diff(diff));

    initial begin
        $monitor("t=%0t a=%0d b=%0d sum=%0d diff=%0d", $time, a, b, sum, diff);
            a = 4'd6;  b = 4'd2;
        #10 a = 4'd2;  b = 4'd5;
        #10 a = 4'd12; b = 4'd7;
        #10 $finish;
    end
endmodule
`)}
Beklenen: 6, 2 → sum 8, diff 4. Sonra 2, 5 → sum 7, diff **13** (−3'ün dört bitlik hâli). Sonra 12, 7 → sum **3** (19 dört bite sığmaz), diff 5.

Kontrol: port yok, girişler reg, çıkışlar wire, her vektörden sonra gecikme var, sonunda ~$finish~ var.`,
    },
  ]),
  ...cikmis(5, [
    {
      id: "vl-c24-s2", tip: "yaz", zorluk: 3, kavram: "u5-gecikme", sinav: `${VIZE24}, soru 2 (20 puan)`,
      soru: `Aşağıdaki verilog kodlarına göre f1_tb modülündeki A, B ve C sinyallerinin birim zamana göre değişimini çiziniz.${kod(`
module f1(A,B,C);
  input A, input B,
output C;
  wire t1, t2, C;
  and A1(t1, A, B);
  and O1(t2, A, B);
  or O2(Y, t1, t2);
end module;
`)}${kod(`
module f1_tb(A,B,C)
reg A, B;
wire C;
f1 UUT(A,B,C);
initial
  begin
    #0 A=0; B= 1;
    #2 A=1; B= 0;
    #3 A=0; B=0;
    #4 A=1; B=1;
    #5 $finish;
  end
end module
`)}`,
      aciklama: `Gecikmeleri topla:

| Satır | Zaman | A | B | C |
| --- | --- | --- | --- | --- |
| #0 | 0 | 0 | 1 | 0 |
| #2 | 2 | 1 | 0 | 0 |
| #3 | 5 | 0 | 0 | 0 |
| #4 | 9 | 1 | 1 | 1 |
| #5 | 14 | 1 | 1 | bitti |

A: 0-2 arası 0, 2-5 arası 1, 5-9 arası 0, 9-14 arası 1. B: 0-2 arası 1, 2-9 arası 0, 9-14 arası 1.

İki kapı da VE olduğu için t1 = t2 = A·B ve C = A·B + A·B = **A·B**. C yalnız 9-14 arasında 1'dir.

Kâğıttaki kod olduğu gibi derlenmez (~end module~, eksik noktalı virgüller, karışık port listesi). Asıl önemlisi son kapıdır: çıkışı Y yazılmış, C'ye bağlı değildir. Bu hâliyle C'yi süren olmaz ve benzetimde hep **z** görünür. Çözüm, niyetin ~or O2(C, t1, t2)~ olduğunu varsayar; kâğıda bu varsayımı tek cümleyle yaz.`,
    },
    {
      id: "vl-ce-f1", tip: "yaz", zorluk: 2, kavram: "u5-gecikme", sinav: ESKI_VIZE,
      soru: `f1_tb'nin yazdıracağı satırları ve A, B, C'nin zamanla değişimini bul. (Defterde yalnız kod var, soru cümlesi yok; yazım hataları düzeltildi.)${kod(`
module f1 (A, B, C);
  input A, B;
  output C;
  wire t1, t2;
  and A1 (t1, A, B);
  or  O1 (t2, A, B);
  or  O2 (C, t1, t2);
endmodule

module f1_tb;
  reg A, B;
  wire C;
  f1 UUT (A, B, C);
  initial begin
    $monitor("%0d A=%b B=%b C=%b", $time, A, B, C);
    #0  A = 0; B = 1;
    #5  A = 1; B = 0;
    #10 A = 0; B = 0;
    #15 A = 1; B = 1;
    #5  $finish;
  end
endmodule
`)}`,
      aciklama: `Zamanlar 0, 5, 15, 30; bitiş 35.
${kod(`
0 A=0 B=1 C=1
5 A=1 B=0 C=1
15 A=0 B=0 C=0
30 A=1 B=1 C=1
`)}
C = A·B + (A + B) = **A + B**: A·B = 1 olan her durumda A + B zaten 1'dir. C yalnız 15-30 arasında 0'dır.

2024 vizesindeki soruyla tek fark ikinci kapıdır: orada ~and~, burada ~or~. Sonuç tamamen değişir, kapı türünü dikkatle oku.`,
    },
  ]),
  ...turet(5, "u5-gecikme", [
    {
      id: "vl-5-toplam", tip: "num", zorluk: 1,
      soru: `k hangi anda 1 olur ve benzetim hangi anda biter?${kod(`
initial begin
    k = 0;
    #4 m = 1;
    #6 k = 1;
    #10 $finish;
end
`)}t = ____ ve t = ____`,
      bosluklar: [["10"], ["20"]],
      aciklama: "Gecikmeler toplanır: 4, 4 + 6 = **10**, 10 + 10 = **20**.",
    },
    {
      id: "vl-5-timescale", tip: "num", zorluk: 2,
      soru: "Dosyanın timescale yönergesi 10ns/1ns ise ~#2.5~ kaç ns bekler?\n\n____ ns",
      bosluklar: [["25"]],
      aciklama: "Birim 10 ns: 2,5 × 10 = **25 ns**. Çözünürlük 1 ns olduğu için yuvarlama gerekmez.",
    },
    {
      id: "vl-5-iki-initial", tip: "num", zorluk: 2,
      soru: `s hangi anda 1 olur?${kod(`
initial begin
    #10 r = 1;
    #10 r = 0;
end
initial begin
    #5 s = 0;
    #7 s = 1;
end
`)}t = ____`,
      bosluklar: [["12"]],
      aciklama: "İki ~initial~ bloğu 0'da birlikte başlar, ikincisi birinciyi beklemez: 5 + 7 = **12**.",
    },
    {
      id: "vl-5-dalga-xor", tip: "mcq", zorluk: 2,
      soru: `y = p XOR q. y hangi aralıklarda 1'dir?${kod(`
initial begin
       p = 1; q = 0;
    #4 q = 1;
    #4 p = 0;
    #4 q = 0;
    #4 $finish;
end
`)}`,
      secenekler: ["4-8 ve 12-16", "Yalnız 0-4", "0-4 ve 8-12", "0-8"], dogru: 2,
      aciklama: "0-4: 1,0 → 1. 4-8: 1,1 → 0. 8-12: 0,1 → 1. 12-16: 0,0 → 0. Değişmeyen sinyal eski değerini korur.",
    },
  ]),
  ...turet(5, "u5-gorev", [
    {
      id: "vl-5-monitor", tip: "mcq", zorluk: 1,
      soru: "Bir kez çağrılıp listesindeki sinyallerden biri değiştikçe kendiliğinden yazan görev hangisidir?",
      secenekler: ["~$display~", "~$write~", "~$dumpvars~", "~$monitor~"], dogru: 3,
      aciklama: "~$display~ ve ~$write~ yalnız çağrıldıkları anda yazar. ~$dumpvars~ ekrana değil dalga dosyasına kaydeder.",
    },
    {
      id: "vl-5-finish", tip: "mcq", zorluk: 1,
      soru: "~$stop~ ile ~$finish~ arasındaki fark nedir?",
      secenekler: ["$stop duraklatır, $finish bitirir", "$stop bitirir, $finish duraklatır", "$stop saati, $finish reseti durdurur", "Fark yoktur, aynı görevdir"], dogru: 0,
      aciklama: "~$stop~ sonrası etkileşimli kipte sürdürülebilir. Komut satırında kendiliğinden kapanan bir test için ~$finish~ kullanılır.",
    },
    {
      id: "vl-5-strobe", tip: "mcq", zorluk: 3,
      soru: `Kenardan önce q = 0, d = 1. Kenarda ekrana ne yazılır?${kod(`
always @(posedge clk) begin
    q <= d;
    $display("D:%b", q);
    $strobe("S:%b", q);
end
`)}`,
      secenekler: ["D:1 ve S:1", "D:0 ve S:1", "D:0 ve S:0", "D:1 ve S:0"], dogru: 1,
      aciklama: "~$display~ hemen çalışır, q daha güncellenmemiştir: 0. ~$strobe~ zaman adımının sonunu bekler: 1.",
    },
  ]),
  ...turet(5, "u5-saat", [
    {
      id: "vl-5-periyot", tip: "num", zorluk: 1,
      soru: "Zaman birimi 1 ns iken ~always #4 clk = ¬clk;~ satırının ürettiği saatin frekansı kaç MHz'dir?\n\n____ MHz",
      bosluklar: [["125"]],
      aciklama: "4 ns yarım periyottur; T = 8 ns, f = 1 / 8 ns = **125 MHz**.",
    },
    {
      id: "vl-5-saat-yok", tip: "mcq", zorluk: 2,
      soru: `Bu testbench'te sınanan sayıcı neden hiç saymaz?${kod(`
initial begin
    clk = 0; rst = 1;
    #10 rst = 0;
    #100 $finish;
end
`)}`,
      secenekler: ["Reset çok kısa sürdüğü için", "$finish erken geldiği için", "clk'yi değiştiren satır olmadığı için", "clk reg bildirildiği için"], dogru: 2,
      aciklama: "clk hep 0'dır, yükselen kenar oluşmaz. ~always #5 clk = ¬clk;~ eklenmelidir. Çalışma notundaki şifre makinesi testinde de aynı eksik vardı.",
    },
    {
      id: "vl-5-clk-x", tip: "mcq", zorluk: 2,
      soru: "~reg clk;~ ve ~always #5 clk = ¬clk;~ yazıldı ama clk'ye ilk değer verilmedi. Saat nasıl görünür?",
      secenekler: ["Hep x kalır", "0'dan başlar", "1'den başlar", "Hep z kalır"], dogru: 0,
      aciklama: "x'in değili yine x'tir. ~reg clk = 0;~ ya da ~initial clk = 0;~ gerekir.",
    },
    {
      id: "vl-5-hata-kacar", tip: "tf", zorluk: 3, dogru: false,
      soru: "Çıkış x iken ~if (cikis != beklenen) hata = hata + 1;~ satırı hatayı sayar.",
      aciklama: "~x != 1~ sonucu x'tir ve ~if~ bunu yanlış sayar; hata **kaçar**. ~!==~ kullanılmalıdır.",
    },
  ]),
  ...cikmis(5, [
    {
      id: "vl-ce-arac", tip: "yaz", zorluk: 1, kavram: "u5-arac", sinav: ESKI_VIZE,
      soru: "Verilog programlama dili ile hazırlanan programların derlenmesi ve test edilmesi için gerekli yazılım araçlarını örnek vererek açıklayınız.",
      aciklama: `Üç sınıf, her birine bir iki örnek:

1. **Derleyici ve benzetici:** tasarımı testbench ile birlikte derler ve zaman içinde çalıştırır. Icarus Verilog, ModelSim / QuestaSim, Verilator, VCS.
2. **Dalga görüntüleyici:** benzetimin kaydettiği VCD dosyasındaki sinyalleri çizer. GTKWave.
3. **Sentez ve yerleştirme aracı:** RTL kodu hedefin kapılarına çevirir. FPGA için Vivado, Quartus Prime; ASIC için Design Compiler, Yosys.

Akışı da yaz, puan getirir: kod ve testbench yazılır → ~iverilog -o sim tasarim.v tb.v~ ile derlenir → ~vvp sim~ ile çalıştırılır → ~gtkwave dalga.vcd~ ile incelenir → doğruysa sentezlenir.

Eski notlarda geçen VCS, Verilog-XL, Synplify, Leonardo Spectrum ve Apollo da bu sınıflara girer; bir bölümü artık satılmıyor, güncel örnek vermek daha iyidir.`,
    },
  ]),
  ...turet(5, "u5-arac", [
    {
      id: "vl-5-gtkwave", tip: "mcq", zorluk: 1,
      soru: "GTKWave ne yapar?",
      secenekler: ["Verilog kodunu derler", "Kaydedilmiş dalga formunu gösterir", "RTL kodu sentezler", "Hücreleri yerleştirir"], dogru: 1,
      aciklama: "Benzetim yapmaz; ~$dumpfile~ ve ~$dumpvars~ ile kaydedilen dosyayı açar.",
    },
    {
      id: "vl-5-vvp", tip: "mcq", zorluk: 2,
      soru: "Icarus Verilog'da ~iverilog -o sim a.v a_tb.v~ komutundan sonra benzetimi çalıştıran komut hangisidir?",
      secenekler: ["~gtkwave sim~", "~iverilog sim~", "~vvp sim~", "~yosys sim~"], dogru: 2,
      aciklama: "~iverilog~ yalnız derler; çıkan dosyayı ~vvp~ çalıştırır.",
    },
  ]),
  ...turet(5, "u5-sentez", [
    {
      id: "vl-5-sentezlenmez", tip: "mcq", zorluk: 1,
      soru: "Hangisi sentezlenmez?",
      secenekler: ["~assign y = a & b;~", "~always @(posedge clk) q <= d;~", "~case (s) ... endcase~", "~#5 y = a;~"], dogru: 3,
      aciklama: "Gecikme yalnız benzetimde anlamlıdır; kapının gecikmesini üretim belirler, kod değil.",
    },
    {
      id: "vl-5-for", tip: "mcq", zorluk: 2,
      soru: "Sentezlenen bir ~always @(*)~ bloğunda 8 kez dönen for döngüsü donanımda ne olur?",
      secenekler: ["8 saat süren tek devre", "Aynı anda çalışan 8 kopya devre", "8 bitlik bir sayıcı", "Sentez hatası"], dogru: 1,
      aciklama: "Döngü derleme sırasında açılır, **donanım kopyalanır**. Zamana yaymak için saatli sayıcı gerekir.",
    },
    {
      id: "vl-5-initial", tip: "tf", zorluk: 2, dogru: true,
      soru: "~initial~ bloğu ASIC'te donanıma dönüşmez, birçok FPGA aracında ise yazmacın ilk değeri olarak kullanılır.",
      aciklama: "ASIC'te flip-flop'un açılış değeri belirsizdir, bu yüzden **reset** gerekir.",
    },
  ]),
];
