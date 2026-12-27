import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_5: Ders = {
  hafta: 5,
  baslik: "Testbench, Benzetim ve Araçlar",
  ozet: "Testbench'in kurulması, gecikmelerin toplanması ve dalga formu çizme, sistem görevleri, saat üretimi, kendini sınayan testbench ve derleme-sentez araçları.",
  bolumler: [
    {
      baslik: "Testbench'in yapısı",
      metin: md(`
**Neden önemli?** Tasarımın doğru olduğunu yongaya gitmeden göstermenin tek yolu budur. "Aşağıdaki modülün testbench'ini yazınız" çalışma notlarında da yer alan bir soru kalıbıdır.

[[G-H5-01]]

Testbench de bir modüldür, ama iki farkı vardır: **portu yoktur** ve sentezlenmez. Beş adımda yazılır:

1. ~module ad_tb;~ (port listesi yok).
2. Sınanan modülün her **girişi** için ~reg~, her **çıkışı** için ~wire~ bildir. Girişe ~initial~ içinde değer vereceğin için reg'dir.
3. Modülü örnekle ve adla bağla.
4. ~initial~ bloğunda girişleri zamanla değiştir.
5. Sonucu yazdır ya da denetle, ~$finish~ ile bitir.
${kod(`
module cikar (input [3:0] a, b, output [3:0] fark, output borc);
    assign {borc, fark} = a - b;
endmodule

module cikar_tb;
    reg  [3:0] a, b;
    wire [3:0] fark;
    wire       borc;
    cikar uut (.a(a), .b(b), .fark(fark), .borc(borc));
    initial begin
        a = 9; b = 4;  #10 $display("%0d %b", fark, borc);
        a = 3; b = 5;  #10 $display("%0d %b", fark, borc);
        $finish;
    end
endmodule
`)}
Çıktı ~5 0~ ve ~14 1~ olur. 3 − 5 = −2, dört bitte 14 olarak görünür ve borç biti 1'dir.

VHDL testbench'iyle karşılaştırmak istersen: [FPGA, 8. hafta](/fpga/ders/8).

> **Sık hata:** Değeri verip gecikme koymadan hemen yazdırmak. Kombinasyonel çıkış aynı zaman adımında ama sonra güncellenir; ~#1~ bile olsa bir gecikme bırak.
`),
      dene: ["vl-5-abc-tb"],
    },
    {
      baslik: "Gecikmeler ve dalga formu çizme",
      metin: md(`
**Neden önemli?** 2024 vizesinde 20 puanlık soru: testbench'e bakıp A, B ve C'nin dalga formunu çiz. Bütün iş, gecikmelerin **toplandığını** bilmektir.

~#n~ "n birim bekle, sonra devam et" demektir. ~begin~ ve ~end~ arasındaki satırlar sırayla yürür, bu yüzden her gecikme bir öncekinin **üstüne eklenir**.
${kod(`
module ozel (input a, b, output y);
    assign y = a ^ b;
endmodule

module ozel_tb;
    reg a, b;
    wire y;
    ozel uut (.a(a), .b(b), .y(y));
    initial begin
           a = 0; b = 0;
        #3 a = 1;
        #3 a = 0;
        #1 b = 1;
        #5 $finish;
    end
endmodule
`)}
**Yöntem:** önce bir zaman tablosu yap, sonra çiz.

| Satır | Toplam zaman | a | b | y |
| --- | --- | --- | --- | --- |
| başta | 0 | 0 | 0 | 0 |
| #3 | 0 + 3 = 3 | 1 | 0 | 1 |
| #3 | 3 + 3 = 6 | 0 | 0 | 0 |
| #1 | 6 + 1 = 7 | 0 | 1 | 1 |
| #5 | 7 + 5 = 12 | 0 | 1 | bitti |

[[G-H5-02]]

Bir satırda yalnızca a değişiyorsa b eski değerini **korur**; tabloda boş bırakma, yukarıdakini yaz.

~#5~'in kaç saniye olduğunu dosyanın başındaki **timescale** yönergesi söyler: ~1ns/1ps~ yazılmışsa birim 1 ns, çözünürlük 1 ps'dir; ~#5~ 5 ns, ~#0.5~ 500 ps eder.

Birden çok ~initial~ bloğu varsa hepsi 0 anında **birlikte** başlar ve kendi zamanını ayrı sayar.

> **Sık hata:** ~#3~ satırını "t = 3 anında" diye okumak. İkinci ~#3~, t = 6'dadır.
`),
      dene: ["vl-c24-s2"],
    },
    {
      baslik: "Sistem görevleri",
      metin: md(`
**Neden önemli?** Dolar işaretiyle başlayan bu komutlar yalnızca benzetimde vardır. ~$display~ ile ~$monitor~ farkı kısa cevaplı soruların gözdesidir.

| Görev | Ne yapar? |
| --- | --- |
| $display | çağrıldığı anda **bir kez** yazar, satır atlar |
| $write | satır atlamadan yazar |
| $monitor | bir kez kurulur, listesindeki sinyal **her değiştiğinde** yazar |
| $strobe | zaman adımının **sonunda**, her şey yerleşince yazar |
| $time | o anki benzetim zamanı |
| $finish | benzetimi **bitirir** |
| $stop | benzetimi **duraklatır**, etkileşimli kipte sürdürülebilir |
| $dumpfile, $dumpvars | dalga formunu VCD dosyasına kaydeder |
| $readmemh | onaltılık dosyadan belleği doldurur |

Biçim harfleri: ~%b~ ikilik, ~%h~ onaltılık, ~%d~ onluk, ~%0d~ baştaki boşluksuz onluk, ~%t~ zaman.

Biçim dizgesinden sonra ne kadar ~%~ varsa o kadar değer gelir: ~$monitor("%0t a=%b y=%b", $time, a, y);~

~$display~ ile ~<=~ birlikte tuzak kurar: saat kenarında ~q <= d;~ hemen ardından ~$display("%b", q);~ **eski** q'yu yazar, çünkü q henüz güncellenmemiştir. ~$strobe~ aynı yerde yenisini yazar.

> **Sık hata:** ~$monitor~'ü döngü içinde tekrar tekrar çağırmak. Aynı anda yalnızca bir monitor etkindir; son çağrılan öncekinin yerini alır.
`),
      dene: ["vl-5-strobe"],
    },
    {
      baslik: "Saat üretimi ve kendini sınayan testbench",
      metin: md(`
**Neden önemli?** Çalışma notlarındaki şifre makinesi testbench'inde ~clk = 0~ yazılmış ama saati **çeviren satır unutulmuştu**. Saat hiç yükselmediği için makine hiç adım atmaz ve test her zaman "başarısız" der.

Saat iki satırdır:
${kod(`
module saat_tb;
    reg clk = 0;
    always #5 clk = ~clk;      // yarım periyot 5, periyot 10
    initial #42 $finish;
endmodule
`)}
~initial~ bir kez çalışır, ~always~ sonsuza kadar tekrarlar. ~$finish~ yoksa saat yüzünden benzetim **hiç bitmez**.

**Girişi ne zaman değiştirmeli?** Tasarım yükselen kenarda örnekliyorsa girişleri **düşen kenarda** değiştir. Aynı anda değiştirirsen flip-flop'un eskiyi mi yeniyi mi alacağı benzeticinin sırasına kalır (yarış durumu).

**Kendini sınama:** dalgaya gözle bakmak yerine beklenen değerle karşılaştır, hataları say.
${kod(`
module mod3 (input clk, rst, output reg [1:0] q);
    always @(posedge clk)
        if (rst || q == 2) q <= 0;
        else               q <= q + 1;
endmodule

module mod3_tb;
    reg clk = 0, rst = 1;
    wire [1:0] q;
    integer i, hata = 0;
    mod3 uut (.clk(clk), .rst(rst), .q(q));
    always #5 clk = ~clk;
    initial begin
        @(negedge clk) rst = 0;                 // bir kenar reset ile geçti
        for (i = 1; i <= 7; i = i + 1) begin
            @(negedge clk);
            if (q !== i % 3) hata = hata + 1;   // !== : x de hata sayılır
        end
        if (hata == 0) $display("GECTI");
        else           $display("KALDI: %0d hata", hata);
        $finish;
    end
endmodule
`)}
~@(negedge clk);~ "sıradaki düşen kenarı bekle" demektir; ~#10~ saymaktan güvenlidir.

> **Sık hata:** Beklenenle ~!=~ kullanarak karşılaştırmak. Çıkış x ise ~x != 1~ sonucu x'tir, ~if~ bunu yanlış sayar ve **hata kaçar**. Testbench'te ~!==~ kullan.
`),
      dene: ["vl-5-saat-yok"],
    },
    {
      baslik: "Derleme, benzetim ve sentez araçları",
      metin: md(`
**Neden önemli?** "Verilog ile hazırlanan programların derlenmesi ve test edilmesi için gerekli yazılım araçlarını örnek vererek açıklayınız" sorusu eski vizelerde soruldu ve çalışma notlarında da var. Cevap üç sınıf ve her sınıfa bir örnektir.

[[G-H5-03]]

| Sınıf | Görevi | Örnekler |
| --- | --- | --- |
| Benzetici (derleyici ile) | tasarımı ve testbench'i derler, zamanla çalıştırır | Icarus Verilog, Verilator, ModelSim, QuestaSim, VCS |
| Dalga görüntüleyici | kaydedilen 0, 1, x, z değişimlerini çizer | GTKWave, ModelSim'in dalga penceresi |
| Sentez ve yerleştirme | RTL kodu hedefin kapılarına çevirir, yerleştirir | Vivado, Quartus Prime (FPGA); Design Compiler, Yosys (ASIC) |

Açık kaynaklı araçlarla üç komut yeter:
${kod(`
iverilog -o sim tasarim.v tasarim_tb.v
vvp sim
gtkwave dalga.vcd
`)}
İlk komut derler, ikincisi benzetimi çalıştırır, üçüncüsü testbench'te ~$dumpfile("dalga.vcd"); $dumpvars;~ ile kaydedilen dalgayı açar.

GTKWave **benzetim yapmaz**, yalnızca hazır kaydı gösterir. Vivado gibi ortamlar üç sınıfı tek çatıda toplar.

> **Sık hata:** Derleyicinin hata vermemesini "kod doğru" diye yorumlamak. Derleyici yalnızca yazım ve bağlantı hatalarını bulur; davranışı testbench sınar.
`),
      dene: ["vl-ce-arac"],
    },
    {
      baslik: "Hangi kod sentezlenir?",
      metin: md(`
**Neden önemli?** Benzetimde kusursuz çalışan bir kodun donanımı olmayabilir. Araç sessizce yok sayarsa yonga ile benzetim ayrılır.

| Sentezlenir | Sentezlenmez |
| --- | --- |
| assign, always @(*), always @(posedge clk) | gecikmeler: #5 |
| if, case, sınırı sabit for döngüsü | $display, $monitor, $finish |
| module örnekleri, parameter | initial (ASIC'te; FPGA'da yazmaç ilk değeri olarak kabul edilir) |
| reg dizileri | === ve !== |

Sentezlenen ~for~ döngüsü yazılımdaki gibi zamana yayılmaz, **donanımı kopyalar**: 8 kez dönen döngü 8 parça mantık demektir ve hepsi aynı anda çalışır.
${kod(`
module say1 (input [7:0] d, output reg [3:0] adet);
    integer i;
    always @(*) begin
        adet = 0;
        for (i = 0; i < 8; i = i + 1)
            adet = adet + d[i];       // 8 toplayıcı arka arkaya
    end
endmodule
`)}
d = 8'b1011_0110 için adet = 5 olur.

> **Sık hata:** 100'e kadar saymak için ~for~ kullanmak. ~for~ tek bir anda biter; zaman içinde sayan devre için saatli bir **sayıcı** gerekir.
`),
      dene: ["vl-5-for"],
    },
  ],
  test: ["vl-5-port-yok", "vl-5-reg-wire", "vl-5-toplam", "vl-5-timescale", "vl-5-monitor", "vl-5-finish", "vl-5-periyot", "vl-5-gtkwave", "vl-5-sentezlenmez"],
};
