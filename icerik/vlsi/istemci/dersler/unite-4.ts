import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_4: Ders = {
  hafta: 4,
  baslik: "Ardışıl Tasarım: Sayıcılar, Yazmaçlar, Bellek",
  ozet: "D flip-flop, = ve <= farkı, senkron ve asenkron reset, sayıcılar, 50-100 sayıcısındaki gecikme, kaydırmalı yazmaç ve bellek dizileri.",
  bolumler: [
    {
      baslik: "D flip-flop",
      metin: md(`
**Neden önemli?** Sayıcı, kaydırmalı yazmaç, durum makinesi ve FIFO'nun hepsi flip-flop ile önündeki mantıktan ibarettir.

~always @(posedge clk)~ bloğu yalnızca saatin **yükselen kenarında** çalışır. Orada atanan her bit bir flip-flop'tur: kenarda girişi örnekler, sonraki kenara kadar tutar.
${kod(`
module dff_en (input clk, en, d, output reg q);
    always @(posedge clk)
        if (en) q <= d;      // en = 0 iken q değişmez
endmodule
`)}
~en~ (yazma izni) flip-flop'un önüne bir çoklayıcı koyar: izin yoksa q kendini yeniden yükler. Saati bir kapıdan geçirip kesmek (~clk & en~) doğru görünse de kısa darbeler üretebilir; izin girişi güvenli yoldur.

Saat kavramı, periyot ve kenar üzerine daha fazlası: [FPGA, 6. hafta](/fpga/ders/6).

**Q ve Q' birlikte istenirse** iki seçenek vardır: ikinci bir yazmaç tutmak ya da ~assign qn = ¬q;~ yazmak. İkincisi bir flip-flop yerine bir DEĞİL harcar ve iki çıkışın birbirini tutmaması olanaksızdır.

> **Sık hata:** Resetsiz bir flip-flop'un 0'dan başlayacağını varsaymak. Benzetimde ilk saate kadar **x**, gerçek yongada rastgele 0 ya da 1'dir.
`),
      dene: ["vl-4-qn"],
    },
    {
      baslik: "= ve <= farkı",
      metin: md(`
**Neden önemli?** İki karakterlik fark, iki flip-flop yerine bir flip-flop demektir. Sınavda "bu kodun devresi nedir?" sorusunun klasik tuzağıdır.

- **Blok atama** ~=~: satır biter, değer hemen değişir, sonraki satır **yeni** değeri görür.
- **Blok olmayan atama** ~<=~: bütün sağ taraflar kenar anındaki **eski** değerlerle hesaplanır, sol taraflar zaman adımının sonunda birlikte güncellenir.
${kod(`
module atama_farki (input clk, d, output reg a1, a2, b1, b2);
    always @(posedge clk) begin
        a1 <= d;
        a2 <= a1;      // a1'in eski değeri: iki kademeli gecikme
    end
    always @(posedge clk) begin
        b1 = d;
        b2 = b1;       // b1'in yeni değeri, yani d: tek kademe
    end
endmodule
`)}
[[G-H4-01]]

~<=~ ile iki yazmacın değerini geçici değişken olmadan değiş tokuş edersin: ~a <= b; b <= a;~. Aynısı ~=~ ile yazılsa ikisi de b olurdu.

**Üç kural** hataların neredeyse tamamını önler:

1. Saatli blokta (~posedge~) yalnızca ~<=~.
2. Kombinasyonel blokta (~@(*)~) yalnızca ~=~.
3. Bir sinyale yalnızca **tek** ~always~ bloğundan ata.

Aynı blokta aynı sinyale iki ~<=~ yapılırsa **sonuncusu kazanır**. Bu, "varsayılan ver, sonra koşulla değiştir" kalıbında işe yarar; 7. ünitede ise bir FIFO hatasının kaynağı olarak karşına çıkacak.

> **Sık hata:** ~<=~ atamasından hemen sonraki satırda yeni değeri beklemek. ~say <= say + 1; if (say == 9)~ yazıldığında karşılaştırma eski ~say~ iledir.
`),
      dene: ["vl-4-degis-tokus"],
    },
    {
      baslik: "Senkron ve asenkron reset",
      metin: md(`
**Neden önemli?** Fark tek bir yerdedir: duyarlılık listesi. Yine de iki kod farklı anda sıfırlanır.
${kod(`
module reset_farki (input clk, rst, d, output reg qs, qa);
    always @(posedge clk)                  // senkron: saat kenarını bekler
        if (rst) qs <= 1'b0;
        else     qs <= d;

    always @(posedge clk or posedge rst)   // asenkron: rst gelir gelmez
        if (rst) qa <= 1'b0;
        else     qa <= d;
endmodule
`)}
[[G-H4-02]]

**Etkin düşük reset** (adı genellikle rstn ya da rst_n) 0 iken sıfırlar. İki yerin **birlikte** değişmesi gerekir:
${kod(`
module dff_rstn (input clk, rstn, d, output reg q);
    always @(posedge clk or negedge rstn)
        if (!rstn) q <= 1'b0;
        else       q <= d;
endmodule
`)}
| | Senkron | Asenkron |
| --- | --- | --- |
| Duyarlılık listesinde | yalnız saat | saat ve reset |
| Saat dururken | sıfırlamaz | sıfırlar |
| Kısa reset darbesi | kenara denk gelmezse kaçar | yakalanır |
| Zayıf yanı | veri yoluna mantık ekler | bırakılma anı saat kenarına yakınsa yarı kararlılık |

Uygulamada sık kullanılan çözüm ikisini birleştirir: reset asenkron gelir, **senkron bırakılır**.

> **Sık hata:** ~negedge rstn~ yazıp içeride ~if (rstn)~ diye sormak. Çalışma notlarında geçen "negedge tam tersi" sözü yalnız kenarı değil **koşulu da** ters çevirmek demektir: ~if (!rstn)~.
`),
      dene: ["vl-4-negedge"],
    },
    {
      baslik: "Sayıcılar",
      metin: md(`
**Neden önemli?** 2024 vizesinde yüklenebilir sayıcı 30 puanlık sorunun parçasıydı. Zaman ölçen, adres üreten, bit sayan her devrede bir sayıcı vardır.

Bütün sayıcılar aynı iskelettir: yazmaç, toplayıcı ve önce hangi koşulun geleceğini söyleyen ~if~ zinciri. Öncelik sırası sorudaki cümleden çıkarılır:
${kod(`
module sayici #(parameter N = 8, parameter SON = 59) (
    input              clk, rst, en,
    output reg [N-1:0] say
);
    always @(posedge clk)
        if (rst)             say <= 0;
        else if (en) begin
            if (say == SON)  say <= 0;        // mod-(SON+1)
            else             say <= say + 1'b1;
        end
endmodule
`)}
- n bitlik sayıcı 0'dan 2ⁿ − 1'e sayar, sonra kendiliğinden 0'a döner.
- **Mod-M** sayıcı 0'dan M − 1'e sayar. Son değer M değil **M − 1**'dir; 0-59 sayıcısı mod-60'tır.
- ~SON~ gibi ~parameter~ değerleri örnek kurulurken değiştirilir: ~sayici #(.N(4), .SON(9)) onlar (...);~

Mod-N saymanın ayrıntısı ve saat bölme: [FPGA, 6. hafta](/fpga/ders/6).

**Senkron mu asenkron mu?** Ad, resete değil **saate** göre verilir:

- **Senkron sayıcı:** bütün flip-flop'lar aynı saate bağlıdır. ~always @(posedge clk) say <= say + 1;~ böyledir.
- **Asenkron (dalgalı) sayıcı:** her flip-flop'un saati bir öncekinin çıkışından gelir. Bitler sırayla, gecikmeyle değişir.
${kod(`
module dalgali2 (input clk, rst, output reg [1:0] q);
    always @(posedge clk or posedge rst)
        if (rst) q[0] <= 1'b0;
        else     q[0] <= ~q[0];
    always @(negedge q[0] or posedge rst)     // saati clk değil, q[0]
        if (rst) q[1] <= 1'b0;
        else     q[1] <= ~q[1];
endmodule
`)}
> **Sık hata:** Reseti ve başlangıç değeri olmayan sayıcı yazmak. ~reg [3:0] count~ x ile başlar, x + 1 yine x'tir; benzetimde sayıcı **hiç saymaz**.
`),
      dene: ["vl-c24-s4a", "vl-4-dalgali-saat"],
    },
    {
      baslik: "50-100 sayıcısı: bir saatlik gecikmenin bedeli",
      metin: md(`
**Neden önemli?** 2024 vizesinin son şıkkı, iki yazmaçlı modülü birbirine bağlatıyor. Çalışma notundaki çözüm derlenir ve sayar, ama 100'de değil **101**'de döner. Aynı hatayı her geri beslemeli devrede yapabilirsin.

Karşılaştırıcının ~clk~ ve ~rst~ girişi olduğuna göre çıkışları **yazmaçlıdır**: "sayıcı 100 oldu" bilgisi bir saat sonra gelir. O arada sayıcı bir adım daha atmıştır.

[[G-H4-03]]

Dalgada üç sorun görünür:

1. Sayıcı 101'e taşar.
2. ~load~ iki saat 1 kalır (önce ~esit~, sonra ~buyuk~), bu yüzden 50 iki saat sürer.
3. Reset sayıcıyı 0'a götürür ve ~load~ 0'dır: ilk tur 50'den değil **0'dan** başlar.

**Genel kural:** Koşulu bir saat sonra gören denetim, koşulu bir saat **önceden** aramalıdır. 100 yerine 99 ile karşılaştırılırsa ~esit~, sayıcı tam 100 iken gelir ve yükleme bir sonraki kenarda olur.

Reset sorunu için karşılaştırıcının reset sonrası hâli işe yarar: üç çıkış da 0'dır. "Büyük değil ve küçük değil" koşulu hem bu anı hem eşitliği yakalar: ~load = ¬(buyuk | kucuk)~. Tam kod sorunun çözümünde.

> **Çözümlü örnek:** Karşılaştırıcı **iki** kademe yazmaçlı olsaydı, 20'den 60'a sayan sayıcıda hangi değer aranmalıydı?
>
> 1. Bilgi iki saat geç geliyor; o sürede sayıcı iki artar.
> 2. ~load~, sayıcı 60 iken 1 olmalı, öyleyse 60 − 2 = 58 aranır.

> **Sık hata:** Sayıcının içine ~if (out == 100)~ yazıp soruyu geçmek. Soru **iki modülü kullanmayı** istiyor; modülleri değiştirmek değil, doğru bağlamak gerekir.
`),
      dene: ["vl-c24-s4c", "vl-4-kac-saat"],
    },
    {
      baslik: "Kaydırmalı yazmaç",
      metin: md(`
**Neden önemli?** Seri veriyi paralele çevirmenin yolu budur; UART, SPI ve tarama zinciri (8. ünite) hep kaydırmalı yazmaç kullanır.
${kod(`
module kaydir8 (input clk, rst, seri_in, output reg [7:0] q, output seri_out);
    always @(posedge clk or posedge rst)
        if (rst) q <= 8'b0;
        else     q <= {q[6:0], seri_in};   // sola kaydır, sağdan yeni bit
    assign seri_out = q[7];
endmodule
`)}
[[G-H4-04]]

Sağa kaydırmak için yeni bit öbür uçtan girer: ~{seri_in, q[7:1]}~.

| Tür | Giriş | Çıkış | Kullanım |
| --- | --- | --- | --- |
| SISO | seri | seri | gecikme hattı |
| SIPO | seri | paralel | alıcı |
| PISO | paralel | seri | verici |
| PIPO | paralel | paralel | düz yazmaç |

**Gecikme analizi:** n bitlik kaydırmalı yazmaçta giren bit seri çıkışa **n saat kenarı** sonra ulaşır. 8 bit ve 100 MHz saatte bu 8 × 10 ns = 80 ns'dir. Dikkat: yazmacın 8 bitle **dolması** 8 kenar sürer; dolu yazmacın son bitinin seri çıkışa gelmesi 7 kenar daha ister. İlk bitin girişinden son bitin seri çıkışta görünmesine 15 kenar geçer.

Yazmaçlar arasında mantık olmadığı için en yüksek saat frekansını yalnızca flip-flop'un kendi süreleri sınırlar: en kısa periyot ≈ saat-çıkış gecikmesi + kurulum süresi. Aynı nedenle asıl risk **tutma süresidir** (8. ünite).

Sola bir bit kaydırmak işaretsiz sayıyı 2 ile çarpar, sağa kaydırmak 2'ye böler (atılan bit kalandır).

> **Sık hata:** Çalışma notundaki kod ~input [7:0] data_in~ alıp yalnızca ~data_in[7]~'yi kullanıyordu. Derlenir, ama kalan 7 giriş biti boşa bağlanır. Seri giriş 1 bittir; 8 bitin hepsi yüklenecekse ayrı bir ~load~ girişi gerekir.
`),
      dene: ["vl-4-saga-kaydir"],
    },
    {
      baslik: "Bellek dizileri",
      metin: md(`
**Neden önemli?** İki sınavda da soruldu: "16 bit genişliğinde 1K derinliğinde", "20 bit genişliğinde 2K derinliğinde". İki köşeli parantezin yerini karıştıran puanı kaybeder.

Bellek, yazmaçlardan oluşan bir dizidir. **Genişlik addan önce, derinlik addan sonra** yazılır.

[[G-H4-05]]

- Derinlik n ise dizinler 0'dan n − 1'e gider. 1K = 1024, 2K = 2048.
- Adres bit sayısı: 2^k ≥ derinlik olan en küçük k. 1024 için 10, 2048 için 11.
- Toplam kapasite: genişlik × derinlik. 16 × 1024 = 16.384 bit = 2 KB.
${kod(`
module dizi_ornek;
    reg [7:0] tampon [0:255];         // 256 satır, her satır 8 bit
    reg [7:0] satir;
    reg       bit3;
    initial begin
        tampon[255] = 8'h7e;          // son eleman
        satir = tampon[255];          // tek satır okunur
        bit3  = tampon[255][3];       // o satırın 3. biti
        $display("%h %b", satir, bit3);
    end
endmodule
`)}
Bu kod ~7e 1~ yazar (7e = 0111_1110, 3. bit 1).

Atama tek başına modül gövdesinde duramaz: ya ~initial~ (benzetim ve ilk değer) ya ~always @(posedge clk)~ (çalışırken yazma) içinde olmalıdır. Dizi bir bütün olarak atanamaz ya da okunamaz; her seferinde bir satıra erişilir.

> **Sık hata:** ~reg [0:1023] dizi [15:0]~ yazmak. Bu, 16 satırlık ve her satırı 1024 bit olan bir bellektir; tam tersi.
`),
      dene: ["vl-c24-s3b", "vl-4-adres-bit"],
    },
  ],
  test: ["vl-4-kenar", "vl-4-atama-devre", "vl-4-senkron", "vl-4-mod", "vl-4-sayac-x", "vl-4-onceki-deger", "vl-4-kaydir-sonuc", "vl-4-kapasite"],
};
