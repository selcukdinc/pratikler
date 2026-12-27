import { md, type Ders } from "../../../../src/dersler/tipler";
import { kod } from "../../kod";

export const UNITE_2: Ders = {
  hafta: 2,
  baslik: "Verilog Temelleri ve Yapısal Tasarım",
  ozet: "Modül ve portlar, wire ile reg, dört mantık değeri, sayı sabitleri, operatörler, kapı düzeyinde yazım ve yapısal koddan şema çizme.",
  bolumler: [
    {
      baslik: "Modül, port ve soyutlama düzeyi",
      metin: md(`
**Neden önemli?** Her Verilog sorusunun cevabı ~module~ ile başlar, ~endmodule~ ile biter. Portları doğru yazmak, içi yanlış olsa bile sorunun yarısını kurar.

[[G-H2-01]]
${kod(`
module fark (
    input  wire [3:0] a, b,    // iki tane 4 bitlik giriş
    output wire       esit     // tek bit
);
    assign esit = (a == b);
endmodule
`)}
- Port listesi parantezle kapanır ve ardından **noktalı virgül** gelir. ~endmodule~ bitişik yazılır ve sonunda noktalı virgül yoktur.
- ~[3:0]~ genişliktir, addan **önce** yazılır: en yüksek bit 3, en düşük bit 0.
- Yön üç türlüdür: ~input~, ~output~, ~inout~.

VHDL biliyorsan karşılıkları şöyle. Kavramlar aynı olduğu için ayrıntıyı [FPGA dersine](/fpga/ders/3) bırakıyoruz:

| VHDL | Verilog |
| --- | --- |
| entity ve architecture | tek bir module |
| std_logic_vector(3 downto 0) | [3:0] |
| port map (a => x) | .a(x) |
| process (clk) | always @(posedge clk) |
| büyük küçük harf fark etmez | **fark eder**: Clk ile clk iki ayrı ad |

Aynı devre üç düzeyde yazılabilir: **kapı düzeyi** (hazır kapıları bağlama), **veri akışı** (~assign~) ve **davranışsal** (~always~). Üçünün karşılaştırması da [FPGA dersinde](/fpga/ders/2) var; bu ünite ilk ikisini, 3. ünite üçüncüsünü işler.

> **Sık hata:** ~end module~ diye ayrı yazmak. Çıkmış sınav kâğıtlarında bile böyle basılmıştır ama derleyici kabul etmez; doğrusu tek sözcük ~endmodule~.
`),
      dene: ["vl-2-endmodule"],
    },
    {
      baslik: "wire, reg ve dört değer",
      metin: md(`
**Neden önemli?** "Bu sinyal wire mı reg mi?" sorusunun tek bir kuralı var ve kuralı bilmeyen en çok puanı burada kaybeder.

**Kural:** Sinyale bir ~always~ ya da ~initial~ bloğunun **içinde** değer veriyorsan ~reg~, ~assign~ ile ya da bir modülün çıkışından geliyorsa ~wire~ olur.

- ~wire~ bir teldir; kendisi değer tutmaz, onu süren ne diyorsa odur.
- ~reg~ bir değişkendir. Adına rağmen her zaman flip-flop **değildir**: ~always @(*)~ içinde atanan reg, sentezde yine tellere ve kapılara dönüşür.
- Bir alt modülün **çıkışı** üst modülde her zaman wire'a bağlanır. **Girişine** reg de wire da bağlanabilir.

Bir bit dört değerden birini alır:

| Değer | Anlamı | Ne zaman görülür? |
| --- | --- | --- |
| 0 ve 1 | mantık düzeyleri | normal çalışma |
| x | bilinmiyor | resetlenmemiş reg, çakışan iki süren |
| z | yüksek empedans | hiç süren yok, kesik üç durumlu çıkış |

Bir reg başlangıçta **x**, bağlanmamış bir wire **z**'dir. x bulaşıcıdır: ~x + 1~ yine x'tir. Ama ~0 & x~ sonucu 0'dır, çünkü x ne olursa olsun sonuç değişmez.

**Gizli tel:** Bildirilmemiş bir adı kapıya bağlarsan Verilog onu sessizce **1 bitlik** wire sayar. Yanlış yazılan bir ad hata vermez, yalnızca kopuk bir tel üretir. Dosyanın başına ~default_nettype none~ yönergesi (önüne ters tırnak konarak) yazılırsa derleyici bunu hata sayar.

> **Sık hata:** ~output y;~ yazıp ~always~ içinde ~y = a;~ demek. Yön ile tür ayrı şeylerdir; doğrusu ~output reg y~.
`),
      dene: ["vl-2-output-reg"],
    },
    {
      baslik: "Sayı sabitleri",
      metin: md(`
**Neden önemli?** Ocak 2023 finalinde de Kasım 2024 vizesinde de neredeyse aynı sayılar soruldu. Kural bir kez oturunca bunlar bedava puandır.

Biçim: **genişlik ' taban değer**. Taban harfi ikilik için b, sekizlik için o, onluk için d, onaltılık için h.

[[G-H2-02]]

Beş kural bütün örnekleri çözer:

1. Genişlik her zaman onluk yazılır ve **bit** sayısıdır.
2. Alt çizgi yalnızca okumayı kolaylaştırır, değere etkisi yoktur: ~8'b1010_0011~ ile ~8'b10100011~ aynıdır.
3. Değer genişlikten kısaysa sola sıfır eklenir: ~6'b101~ = 000101.
4. Değer genişlikten uzunsa **üst bitler atılır**: ~3'd12~ = 1100'ün son üç biti = 100 = 4.
5. Genişlik yazılmazsa en az 32 bit, taban yazılmazsa onluk sayılır: ~25~ = 32 bitlik onluk 25.

> **Çözümlü örnek:** ~10'o47~ ve ~5'h3f~ onlukta kaçtır?
>
> 1. 47 sekizlik: 4·8 + 7 = 39. 10 bite sığar, sonuç 39.
> 2. 3f onaltılık: 3·16 + 15 = 63 = 111111. Beş bite sığmaz; son beş bit 11111 = 31.

> **Sık hata:** Genişliği basamak sayısı sanmak. ~8'hba~ iki onaltılık basamaktır ama 8 **bittir**; her onaltılık basamak 4, her sekizlik basamak 3 bit eder.
`),
      dene: ["vl-2-altcizgi"],
    },
    {
      baslik: "Operatörler",
      metin: md(`
**Neden önemli?** ~&~ ile ~&&~, ~==~ ile ~===~ birbirine çok benzer ama farklı devre kurar.

| Grup | İşleçler | Sonuç |
| --- | --- | --- |
| Bit düzeyi | ~¬~ DEĞİL, ~&~ VE, ~^~ XOR | işlenenler kadar geniş |
| Mantıksal | ~!~, ~&&~ | 1 bit |
| İndirgeme | ~&a~, ~^a~ (tek işlenenli) | 1 bit |
| Karşılaştırma | ~==~, ~!=~, ~<~, ~>=~ | 1 bit ya da x |
| Kaydırma | ~<<~, ~>>~ | sol taraf kadar |
| Koşullu | ~k ? a : b~ | seçilen |

Bit düzeyinde VEYA tek dikey çizgi, mantıksal VEYA iki dikey çizgidir: ~a | b~ ve ~a || b~.

**Birleştirme ve çoğaltma** süslü parantezle yapılır:

- ~{a, b}~ bitleri yan yana koyar; soldaki yüksek bitlerdir. ~{2'b10, 3'b001}~ = 10001.
- ~{4{1'b1}}~ = 1111. Dışta kaç kez, içte ne tekrarlanacak yazılır.
- Sola kaydırma birleştirmeyle de yazılır: ~{q[6:0], yeni}~.
- İşaret genişletme: ~{{4{a[3]}}, a}~, 4 biti 8 bite çıkarır.

**İndirgeme** işleci bütün bitleri tek kapıdan geçirir: ~&a~ hepsi 1 mi, ~|a~ en az biri 1 mi, ~^a~ birlerin sayısı tek mi (eşlik biti).

**x ile karşılaştırma:** ~==~ işlenenlerden birinde x ya da z varsa sonucu x verebilir ve ~if~ bunu yanlış sayar. ~===~ dört değeri birebir karşılaştırır ve hep 0 ya da 1 verir; yalnız testbench'te kullanılır; tasarımda sentez aracı ya reddeder ya da ~==~ gibi yorumlar.

> **Çözümlü örnek:** a = 4'b1010 ve b = 4'b0101 iken ~a & b~ ve ~a && b~ nedir?
>
> 1. ~a & b~ bit bit: 1010 & 0101 = 0000.
> 2. ~a && b~: a sıfırdan farklı (doğru), b sıfırdan farklı (doğru), sonuç 1.

> **Sık hata:** Çoğaltmada iç parantezi unutmak. ~{4 1'b1}~ hatalıdır; doğrusu ~{4{1'b1}}~, iki çift süslü parantez.
`),
      dene: ["vl-2-ve-farki"],
    },
    {
      baslik: "Kapı düzeyinde yazım",
      metin: md(`
**Neden önemli?** Sınav soruları kapı düzeyindeki bir kodu okutup çıkışını sordurmayı sever. İlk portun çıkış olduğunu bilmek yeter.

Verilog'un hazır kapıları: ~and~, ~or~, ~nand~, ~nor~, ~xor~, ~xnor~, ~not~, ~buf~. Port sırası değişmez: **önce çıkış, sonra girişler**. Örnek adı isteğe bağlıdır.
${kod(`
module cogunluk (input a, b, c, output y);
    wire ab, bc, ac;
    and g1 (ab, a, b);
    and g2 (bc, b, c);
    and g3 (ac, a, c);
    or  g4 (y, ab, bc, ac);   // y = ab + bc + ac
endmodule
`)}
Bu devre üç girişten en az ikisi 1 ise 1 verir. Aynı şeyin veri akışı yazımı tek satırdır: ~assign y = (a & b) | (b & c) | (a & c);~

Bir kapı kodunu okurken üç adım izle:

1. Her kapının **ilk** portunu işaretle: o tel o kapının çıkışıdır.
2. Çıkıştan geriye yürü ve her telin yerine onu üreten kapının ifadesini yaz.
3. Sadeleştir ve modülün **çıkış portunun** gerçekten bir kapıya bağlı olduğunu denetle.

> **Sık hata:** Üçüncü adımı atlamak. 2024 vizesinde basılan f1 modülünün son kapısı ~or O2(Y, t1, t2)~ idi ama modülün çıkışı C'ydi. Y bildirilmediği için gizli bir tel olur, C'yi süren kalmaz ve benzetimde C baştan sona **z** görünür. Soruyu yazanın niyeti elbette ~or O2(C, t1, t2)~ idi; çözerken bunu belirtip niyete göre devam et.
`),
      dene: ["vl-2-ilk-port"],
    },
    {
      baslik: "Yapısal kod ve şema çizme",
      metin: md(`
**Neden önemli?** 2023 finalinde 20, 2024 vizesinde 25 puanlık soru aynıydı: "Verilen modülün devre şemasını çiziniz." Yöntemi bilen için en kolay sorudur.

**Yapısal** kodda modülün içinde davranış yoktur; başka modüllerin örnekleri vardır ve teller onları bağlar.
${kod(`
module yaz1 (input clk, input d, output reg q);
    always @(posedge clk) q <= d;
endmodule

module iki_kademe (input clk, input a, output y);
    wire ara;
    yaz1 u0 (.clk(clk), .d(a),   .q(ara));
    yaz1 u1 (.clk(clk), .d(ara), .q(y));
endmodule
`)}
~.d(a)~ şöyle okunur: **nokta sonrası alt modülün portu, parantez içi bu modülün teli**. Adla bağlamada sıra önemsizdir. Sırayla bağlama, ~yaz1 u0 (clk, a, ara);~, kısa ama port sırası değişince sessizce bozulur.

[[G-H2-03]]

**Şema çizme yöntemi:**

1. Modülün giriş portlarını sola, çıkış portlarını sağa yaz.
2. Her örnek için bir kutu çiz; içine örnek adını, kenarına portlarını yaz.
3. Her tel adı için iki soru sor: **kim sürüyor** (bir çıkışa bağlı mı), **kim okuyor** (hangi girişlere bağlı)? Süren ile okuyanları birleştir.
4. Ortak saat ve reset hatlarını en son çiz.
5. Denetle: süreni olmayan tel **boştadır** (z), iki süreni olan tel **çakışır**. İkisini de şemada işaretle.

**İki süren neden yanlış?** İki çıkış aynı tele bağlıysa ve farklı değer sürerse benzetimde x görünür; gerçek yongada biri VDD'ye, öbürü GND'ye çeker ve büyük akım akar. Aynı hattı paylaşmak gerekiyorsa çıkışlar üç durumlu olmalı ve aynı anda yalnız biri sürmelidir.

> **Sık hata:** ~.q(supply)~ gibi bir ada bakıp onu besleme sanmak. Burada supply sıradan bir çıkış portunun adıdır. Verilog'un beslemeye bağlı telleri ~supply0~ ve ~supply1~ anahtar sözcükleriyle bildirilir.
`),
      dene: ["vl-c24-s1"],
    },
  ],
  test: ["vl-2-harf", "vl-2-reg-kural", "vl-2-baslangic", "vl-2-tasma", "vl-2-cogaltma", "vl-2-indirgeme", "vl-2-nokta", "vl-2-iki-suren"],
};
