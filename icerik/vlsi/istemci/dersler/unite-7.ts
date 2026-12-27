import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_7: Ders = {
  hafta: 7,
  baslik: "Bellek ve FIFO",
  ozet: "Senkron RAM, FIFO'nun halka tamponu ve işaretçileri, dolu ve boş bayrakları, aynı anda yazma ve okumada bozulan sayaç, okuma gecikmesi, derinlik hesabı ve iki saatli FIFO.",
  bolumler: [
    {
      baslik: "Senkron RAM",
      metin: md(`
**Neden önemli?** FIFO, etrafına iki işaretçi konmuş bir RAM'dir. Önce okumanın ne zaman sonuç verdiğini bilmek gerekir.
${kod(`
module ram #(parameter G = 8, parameter A = 4) (
    input              clk, we,
    input      [A-1:0] waddr, raddr,
    input      [G-1:0] din,
    output reg [G-1:0] dout
);
    reg [G-1:0] bellek [0:(1<<A)-1];
    always @(posedge clk) begin
        if (we) bellek[waddr] <= din;
        dout <= bellek[raddr];            // senkron okuma: bir saat sonra
    end
endmodule
`)}
- **Yazma** her zaman senkrondur: ~we~ (yazma izni) 1 ise kenarda yazılır.
- **Senkron okuma:** adres verilir, veri **bir sonraki kenardan sonra** çıkar. FPGA'nın blok RAM'i ve ASIC bellek makroları böyledir.
- **Asenkron okuma:** ~assign dout = bellek[raddr];~ adres değişince veri hemen değişir. Küçük bellekler için uygundur, flip-flop ya da LUT ile kurulur.

Aynı kenarda aynı adrese yazılıp okunursa bu kod **eski** değeri verir, çünkü ~<=~ sağ tarafı kenar anındaki içerikle okur. Yeni değer isteniyorsa ayrı bir yol (yönlendirme) eklenmelidir.

Bellek içeriği reset ile sıfırlanmaz: binlerce satırı tek kenarda silecek bir devre pratikte yoktur. Sıfırlanması gereken, işaretçi ve bayraklardır.

> **Sık hata:** Adresi verdiği saatte veriyi okumaya kalkmak. Senkron okumada o anda ~dout~'ta **önceki** adresin verisi durur.
`),
      dene: ["vl-7-ram-ayni"],
    },
    {
      baslik: "FIFO ve işaretçiler",
      metin: md(`
**Neden önemli?** Final için "FIFO sorulabilir" dendi. FIFO sorusu gelirse istenen şey neredeyse kesin bu bölümdeki kalıptır.

**FIFO** (first in first out), verileri yazıldıkları sırayla veren kuyruktur. Üreten ile tüketen aynı hızda çalışmadığında araya konur: UART baytları tek tek bırakır, işlemci fırsat bulunca topluca alır.

Veri yerinden **oynamaz**. Kaydırmak yerine iki işaretçi bir halka üzerinde yürür:

[[G-H7-01]]

- ~wptr~ (yazma işaretçisi): **sıradaki boş** gözü gösterir. Yazınca artar.
- ~rptr~ (okuma işaretçisi): **sıradaki okunacak** gözü gösterir. Okuyunca artar.
- Derinlik 2'nin kuvvetiyse işaretçi kendiliğinden başa döner: 3 bitte 7 + 1 = 0.

Dış arayüz:

| Port | Anlamı |
| --- | --- |
| wr_en, din | yaz isteği ve veri |
| rd_en, dout | oku isteği ve veri |
| full | dolu: yazma isteği yok sayılmalı |
| empty | boş: okuma isteği yok sayılmalı |

İşaretçileri kendin yürüt. Dört göz dolunca bir kez daha yazmayı dene, sonra boşalt ve boşken oku:

[[G-H7-02]]

> **Sık hata:** Okununca verinin bellekten silindiğini düşünmek. Yalnızca ~rptr~ ilerler; eski değer üzerine yazılana kadar orada durur.
`),
      dene: ["vl-7-isaretci-son"],
    },
    {
      baslik: "Dolu ve boş bayrakları",
      metin: md(`
**Neden önemli?** FIFO'nun tek zor yeri burasıdır: ~wptr == rptr~ **hem boşken hem doluyken** doğrudur. İkisini ayırmanın iki yolu vardır.

**1. Doluluk sayacı.** Eleman sayısını ayrıca tut: 0 ise boş, derinlik kadarsa dolu. Sayaç 0'dan D'ye kadar **D + 1** ayrı değer aldığı için işaretçiden bir bit geniştir: 16 gözlü FIFO'da işaretçi 4, sayaç 5 bittir.

**2. Fazladan bir bit.** İşaretçileri bir bit geniş yap; alt bitler adres, üst bit "kaçıncı tur"dur.

[[G-H7-03]]

- **Boş:** işaretçilerin bütün bitleri aynı.
- **Dolu:** alt bitler aynı, üst bitler farklı. Yazma tam bir tur öndedir.
- Eleman sayısı ~wptr - rptr~ farkıdır (işaretçi genişliğinde).
${kod(`
module fifo #(parameter G = 8, parameter A = 2) (
    input              clk, rst, wr_en, rd_en,
    input      [G-1:0] din,
    output reg [G-1:0] dout,
    output             full, empty
);
    reg [G-1:0] bellek [0:(1<<A)-1];
    reg [A:0]   wptr, rptr;                         // bir bit fazla

    assign empty = (wptr == rptr);
    assign full  = (wptr[A-1:0] == rptr[A-1:0]) && (wptr[A] != rptr[A]);

    always @(posedge clk)
        if (rst) begin
            wptr <= 0;
            rptr <= 0;
        end else begin
            if (wr_en && !full) begin
                bellek[wptr[A-1:0]] <= din;
                wptr <= wptr + 1'b1;
            end
            if (rd_en && !empty) begin
                dout <= bellek[rptr[A-1:0]];
                rptr <= rptr + 1'b1;
            end
        end
endmodule
`)}
Bu yazımda iki ~if~ **ayrı** işaretçilere dokunur; yazma ve okuma aynı kenarda gelse de birbirini bozmaz. Sayaçlı yazımdaki tehlike bir sonraki bölümde.

> **Sık hata:** Denetimi kullanıcıya bırakmak. ~wr_en~ tek başına yetmez; ~wr_en && !full~ yazılmazsa dolu FIFO'ya gelen veri okunmamış en eski verinin **üstüne** yazılır.
`),
      dene: ["vl-7-sayac-bit", "vl-7-fifo-yaz"],
    },
    {
      baslik: "Aynı anda yazma ve okuma",
      metin: md(`
**Neden önemli?** Dersin eski projesindeki FIFO'da gerçek bir hata vardı ve projenin kendi testi onu yakalamadı. Hata, 4. ünitedeki "son atama kazanır" kuralından doğar.

Hatalı sayaç şöyle yazılmıştı:
${kod(`
module hatali_sayac (input clk, rst, yaz, oku, output reg [4:0] adet);
    always @(posedge clk)
        if (rst) adet <= 0;
        else begin
            if (yaz) adet <= adet + 1;
            if (oku) adet <= adet - 1;    // yaz da 1 ise bu satır kazanır
        end
endmodule
`)}
~yaz~ ve ~oku~ aynı kenarda 1 ise eleman sayısı **değişmemelidir**: bir girdi, bir çıktı. Ama iki ~<=~ aynı sinyali yazar, ikincisi geçerli olur ve sayaç **1 azalır**.

Ne olur? İçeride 3 eleman varken üç kenar boyunca hem yazılıp hem okunursa sayaç 2, 1, 0 olur ve ~empty~ 1'e çıkar. İçeride hâlâ 3 eleman vardır ama kimse okuyamaz. Yukarıdaki simülatörde "Hatalı sayaç" düğmesini açıp "Yaz ve oku"ya üç kez bas.

**Düzeltme:** dört durumu tek yerde topla.
${kod(`
module dogru_sayac (input clk, rst, yaz, oku, output reg [4:0] adet);
    always @(posedge clk)
        if (rst) adet <= 0;
        else case ({yaz, oku})
            2'b10:   adet <= adet + 1;
            2'b01:   adet <= adet - 1;
            default: adet <= adet;        // 00 ya da 11: değişmez
        endcase
endmodule
`)}
Buradaki ~yaz~ ve ~oku~ ham istekler değil, **kabul edilmiş** işlemlerdir: ~yaz = wr_en && !full~, ~oku = rd_en && !empty~. Dolu FIFO'da iki istek birden gelirse yalnızca okuma kabul edilir ve sayaç bir azalır; bu doğrudur.

> **Sık hata:** Testte yazma ve okumayı hep ayrı ayrı denemek. Köşe durumlar listeye yazılmalı: dolu iken yaz, boş iken oku, **aynı anda ikisi**, işaretçinin başa dönmesi.
`),
      dene: ["vl-7-hatali-izle"],
    },
    {
      baslik: "Okuma gecikmesi ve derinlik hesabı",
      metin: md(`
**Neden önemli?** Aynı projede ikinci bir hata daha vardı: FIFO'yu okuyan modül veriyi bir saat **erken** alıyordu. Benzetimde her bayt iki kez saklandı ve beklenen 55, AA dizisi hiç yakalanamadı.

~dout~ yazmaçlıysa sıra şudur:

1. Kenar 1: okuyan ~rd_en~'i 1 yapar.
2. Kenar 2: FIFO isteği görür, veriyi ~dout~'a koyar.
3. Kenar 3: okuyan ~dout~'u örnekler.

Yani veri, isteğin **görüldüğü** kenardan sonra geçerlidir. Okuyan taraf isteği bir saat geciktirip "geçerli" işareti olarak kullanmalıdır: ~gecerli <= rd_en && !empty;~. Verinin istek beklemeden çıkışta hazır durduğu tasarımlara **ilk sözcük önde** (first word fall through) FIFO denir; orada ~rd_en~ "aldım, sıradakini göster" anlamına gelir.

**Kaç göz yeter?** Yazan, okuyandan hızlıysa aradaki fark birikir. Birikmenin en kötü hâli, yazanın aralıksız gönderdiği en uzun veri öbeğidir (burst).

derinlik ≥ öbek boyu − (öbek süresince okunan)

> **Çözümlü örnek:** Yazma 100 MHz'de her saatte bir, okuma 60 MHz'de her saatte bir. Öbek 150 sözcük. En az kaç göz gerekir?
>
> 1. Öbek süresi: 150 / 100 MHz = 1,5 µs.
> 2. Bu sürede okunan: 1,5 µs × 60 MHz = 90 sözcük.
> 3. Birikme: 150 − 90 = 60. En az 60 göz; 2'nin kuvveti istenirse 64.

Ortalama yazma hızı ortalama okuma hızından büyükse hiçbir derinlik yetmez: FIFO **dalgalanmayı** emer, sürekli fazlalığı değil.

> **Sık hata:** Dolu FIFO'ya yazmanın hata mesajı vereceğini sanmak. Donanım sessizdir: veri ya kaybolur ya da başka verinin üstüne yazılır. Üreten taraf ~full~'a bakmak zorundadır.
`),
      dene: ["vl-7-derinlik"],
    },
    {
      baslik: "Saat alanları ve asenkron FIFO",
      metin: md(`
**Neden önemli?** Yonganın iki parçası farklı saatle çalışıyorsa aralarındaki her tel tehlikelidir. Çok bitli veriyi güvenle geçirmenin standart yolu asenkron FIFO'dur.

Bir flip-flop'un girişi tam saat kenarında değişirse çıkış bir süre 0 ile 1 arasında asılı kalabilir: **yarı kararlılık**. Kaçınılmazdır, ama olasılığı küçültülür: sinyal arka arkaya **iki flip-flop'tan** geçirilir, birincisi titrese bile ikincinin kenarına kadar oturur.
${kod(`
module esleyici (input clk, d, output reg q);
    reg ara;
    always @(posedge clk) begin
        ara <= d;
        q   <= ara;
    end
endmodule
`)}
Bu yalnızca **tek bit** için doğrudur. Çok bitli bir sayıda bitler farklı saatlerde oturabilir: 0111'den 1000'e geçerken karşı taraf 1111 ya da 0000 okuyabilir.

Asenkron FIFO'da işaretçiler öteki saat alanına bu yüzden **Gray kodla** geçer. Ardışık Gray kodları yalnızca bir bit farklıdır; karşı taraf ya eski değeri ya yeni değeri okur, saçma bir ara değer okuyamaz.
${kod(`
module ikiliden_graya #(parameter N = 4) (input [N-1:0] ikili, output [N-1:0] gray);
    assign gray = ikili ^ (ikili >> 1);
endmodule
`)}
[[G-H7-04]]

~full~ yazma saatinde, ~empty~ okuma saatinde hesaplanır. Karşıdan gelen işaretçi iki saat eskidir; bu yüzden bayraklar bazen gereğinden uzun 1 kalır: yeni yazılan veri okuma tarafında birkaç saat görünmez, o sırada ~empty~ hâlâ 1'dir. Ama boş FIFO'dan okumaya ya da dolu FIFO'ya yazmaya **hiçbir zaman** izin vermezler. Hata güvenli yöndedir.

> **Sık hata:** 8 bitlik veriyi sekiz ayrı eşleyiciyle geçirmek. Her bit kendi başına güvenlidir ama bütünü tutarlı değildir.
`),
      dene: ["vl-7-gray"],
    },
  ],
  test: ["vl-7-senkron-okuma", "vl-7-fifo-sira", "vl-7-bos-dolu", "vl-7-fazla-bit", "vl-7-ayni-anda", "vl-7-tasma", "vl-7-iki-ff"],
};
