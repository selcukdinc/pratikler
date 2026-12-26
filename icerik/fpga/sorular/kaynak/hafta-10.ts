// 10. hafta: for generate, generic tasarım, function.
import { IEEE, bit, vektor, type Soru } from "./tipler.ts";
import { ortak, tb } from "./sinama.ts";

const o = ortak(10);

const ZINCIR = `~~~vhdl
sinyal_2(0) <= '1';
zincir : for n_i in 0 to 3 generate
  sinyal_2(n_i + 1) <= sinyal_2(n_i) xor sinyal_1(n_i);
end generate zincir;
~~~`;
const zincirSina = (giris: string, sonuc: string) => tb(
  `  signal s1 : std_logic_vector(3 downto 0) := "${giris}";\n  signal s2 : std_logic_vector(4 downto 0);`,
  "  s2(0) <= '1';\n  zincir : for i in 0 to 3 generate\n    s2(i + 1) <= s2(i) xor s1(i);\n  end generate zincir;",
  `    wait for 1 ns;\n    assert s2 = "${sonuc}" severity failure;`,
);

// Dalgalı elde toplayıcı: dersteki generate yapısının aynısı
const toplaSina = (a: string, b: string, s: string, c: string) => tb(
  `  signal a : std_logic_vector(3 downto 0) := "${a}";\n  signal b : std_logic_vector(3 downto 0) := "${b}";\n  signal s : std_logic_vector(3 downto 0);\n  signal e : std_logic_vector(4 downto 0);`,
  "  e(0) <= '0';\n  g : for i in 0 to 3 generate\n    s(i) <= a(i) xor b(i) xor e(i);\n    e(i + 1) <= (a(i) and b(i)) or ((a(i) xor b(i)) and e(i));\n  end generate;",
  `    wait for 1 ns;\n    assert s = "${s}" and e(4) = '${c}' severity failure;`,
);

const PARITE = `function ParityCheck(data : std_logic_vector(7 downto 0)) return std_logic is
  variable parityBit : std_logic := '0';
begin
  for i in 1 to 7 loop
    parityBit := parityBit xor data(i);
  end loop;
  if parityBit = data(0) then
    return '0';
  else
    return '1';
  end if;
end ParityCheck;`;

export const hafta10: Soru[] = [
  {
    ...o("h10-generate-yer", "generate", "loop-generate", 1, "For vs. For-generate"), tip: "mcq",
    soru: "~for ... generate~ yapısı nereye yazılır?",
    secenekler: ["Bir ~process~'in içine", "Bir ~function~'ın gövdesine", "~entity~'nin port listesine", "Mimarinin gövdesine, process dışına"],
    dogru: 3,
    aciklama: "~generate~ eşzamanlı deyimleri çoğaltır, bu yüzden doğrudan mimarinin gövdesinde durur. Process, function ve procedure içinde ~for ... loop~ kullanılır.",
  },
  {
    ...o("h10-generate-etiket", "generate", "loop-generate", 1, "For vs. For-generate"), tip: "tf",
    soru: "~for ... generate~ deyiminde etiket zorunludur, ~for ... loop~'ta ise isteğe bağlıdır.",
    dogru: true,
    aciklama: "Örneğin ~gen_etiket : for i in 0 to 3 generate~. Üretilen örneklerin adı bu etiketten oluşur (~gen_etiket(0)~, ~gen_etiket(1)~...). Etiketsiz ~generate~ derlenmez.",
    dogrulama: { derlenmemeli: `${IEEE}
entity tb is end tb;
architecture z of tb is
  signal a, b : std_logic_vector(3 downto 0);
begin
  for i in 0 to 3 generate
    b(i) <= not a(i);
  end generate;
end z;` },
  },
  {
    ...o("h10-loop-generate", "generate", "loop-generate", 2, "For vs. For-generate"), tip: "mcq",
    soru: "Aşağıdakilerden hangisi ~for ... generate~ ile yapılabilir ama ~for ... loop~ ile yapılamaz?",
    secenekler: ["Bir vektörün bitlerini tek tek dolaşmak", "Bir bileşenden birden çok örnek kurmak", "Bir değişkeni her adımda güncellemek", "Döngüden ~exit~ ile erken çıkmak"],
    dogru: 1,
    aciklama: "~port map~ eşzamanlı bir deyimdir; process içindeki ~loop~ onu tekrarlayamaz, ~generate~ tekrarlar. Değişken güncellemek ve ~exit~ ise yalnızca sıralı döngüde vardır.",
  },
  {
    ...o("h10-zincir-0001", "generate", "for-generate", 2, "For - generate yapısı"), tip: "fill",
    soru: `~sinyal_1 = "0001"~ (3 downto 0) ve ~sinyal_2~ 5 bitlik (4 downto 0):\n\n${ZINCIR}\n\n~sinyal_2~'nin değeri nedir? (bit 4 en solda)`,
    bosluklar: [vektor("00001")],
    aciklama: "sinyal_2(0) = 1. Sonra sırayla: 1 xor 1 = 0, 0 xor 0 = 0, 0 xor 0 = 0, 0 xor 0 = 0. Bitler 4'ten 0'a yazılınca \"00001\".",
    dogrulama: zincirSina("0001", "00001"),
  },
  {
    ...o("h10-zincir-0110", "generate", "for-generate", 3, "For - generate yapısı", "derived"), tip: "fill",
    soru: `~sinyal_1 = "0110"~ (3 downto 0) ve ~sinyal_2~ 5 bitlik (4 downto 0):\n\n${ZINCIR}\n\n~sinyal_2~'nin değeri nedir? (bit 4 en solda)`,
    bosluklar: [vektor("11011")],
    aciklama: "sinyal_2(0) = 1. sinyal_1(0) = 0: 1. sinyal_1(1) = 1: 0. sinyal_1(2) = 1: 1. sinyal_1(3) = 0: 1. Bit 4'ten 0'a: \"11011\".",
    dogrulama: zincirSina("0110", "11011"),
  },
  {
    ...o("h10-elde-boyut", "generate", "for-generate", 2, "Hafta 10.1: Generic kullanımı"), tip: "fill",
    soru: "n bitlik toplayıcıda ~generate~ her adımda ~c_in => eldeler(i)~ ve ~c_out => eldeler(i+1)~ bağlıyor. n = 8 için ~eldeler~ sinyali kaç bitlik olmalıdır?",
    bosluklar: [["9", "9 bit"]],
    aciklama: "i 0'dan 7'ye gider; en küçük indis 0, en büyüğü 7 + 1 = 8'dir. ~eldeler(n_bit downto 0)~ 9 bit eder. İlki giriş eldesi, sonuncusu çıkış eldesidir.",
  },
  {
    ...o("h10-topla-1101", "generate", "for-generate", 1, "Hatırlatma uygulaması"), tip: "fill",
    soru: "4 bitlik toplayıcıya ~A = \"1101\"~ ve ~B = \"0011\"~ veriliyor, giriş eldesi 0. (1) ~s_out~ ve (2) ~c_out~ nedir?",
    bosluklar: [vektor("0000"), bit("1")],
    aciklama: "13 + 3 = 16 = \"1 0000\". Alt dört bit \"0000\", beşinci bit elde olarak ~c_out~'a çıkar.",
    dogrulama: toplaSina("1101", "0011", "0000", "1"),
  },
  {
    ...o("h10-topla-1111", "generate", "for-generate", 1, "Hatırlatma uygulaması"), tip: "fill",
    soru: "4 bitlik toplayıcıya ~A = \"1111\"~ ve ~B = \"1000\"~ veriliyor, giriş eldesi 0. (1) ~s_out~ ve (2) ~c_out~ nedir?",
    bosluklar: [vektor("0111"), bit("1")],
    aciklama: "15 + 8 = 23 = 16 + 7. Alt dört bit 7 = \"0111\", elde 1.",
    dogrulama: toplaSina("1111", "1000", "0111", "1"),
  },
  {
    ...o("h10-tb-sayi", "generate", "generic-tasarim", 2, "Hatırlatma uygulaması", "derived"), tip: "fill",
    soru: "4 bitlik toplayıcının testbench'i A ve B'nin bütün değer çiftlerini deniyor, her çiftten sonra 10 ns bekliyor. (1) Kaç çift vardır, (2) tarama kaç ns sürer?",
    bosluklar: [["256"], ["2560", "2560 ns", "2560ns"]],
    aciklama: "İki giriş birlikte 8 bittir: 2⁸ = 256 çift, 256 · 10 = 2560 ns. n = 8 olsaydı 2¹⁶ = 65 536 çift, yani 655 360 ns gerekirdi.",
  },
  {
    ...o("h10-tb-bolme", "generate", "generic-tasarim", 3, "Hafta 10.1: Generic kullanımı", "derived"), tip: "fill",
    soru: "Testbench n_bit = 4 için sayacı ikiye bölüyor:\n\n~~~vhdl\ntemp <= std_logic_vector(to_unsigned(n_i, 8));\na <= temp(7 downto 4);\nb <= temp(3 downto 0);\n~~~\n\n~temp~ 37'nin karşılığı iken (1) ~a~ ve (2) ~b~ hangi bitlerdir?",
    bosluklar: [vektor("0010"), vektor("0101")],
    aciklama: "37 = 32 + 4 + 1 = \"0010 0101\". Üst yarı a = \"0010\" (2), alt yarı b = \"0101\" (5). Tek döngü böylece bütün çiftleri dolaşır.",
    dogrulama: tb("  signal t : std_logic_vector(7 downto 0);", "", "    t <= std_logic_vector(to_unsigned(37, 8)); wait for 1 ns;\n    assert t(7 downto 4) = \"0010\" and t(3 downto 0) = \"0101\" severity failure;"),
  },
  {
    ...o("h10-generic-8", "generate", "generic-tasarim", 1, "Generic kullanımı"), tip: "mcq",
    soru: "~n_bit~ generic'i ve ~for i in 0 to n_bit-1 generate~ ile yazılmış bir toplayıcıyı 4 bitten 8 bite çıkarmak için mimaride ne değişir?",
    secenekler: ["Dört yeni ~port map~ eklenir", "Döngünün üst sınırı elle 7 yapılır", "Hiçbir şey, generic'in değeri yeter", "Yeni bir ~component~ bildirilir"],
    dogru: 2,
    aciklama: "Port genişlikleri, ~eldeler~ ve döngü sınırı hep ~n_bit~'e bağlıdır. Değer ~generic map (n_bit => 8)~ ile verilince sekiz örnek kendiliğinden kurulur.",
  },
  {
    ...o("h10-function-tek", "function", "function", 1, "Function yapısının kullanımı"), tip: "tf",
    soru: "VHDL'de bir ~function~ çağrıldığında tek bir değer döndürür ve bu değerin tipi bildirimde ~return~ ile yazılır.",
    dogru: true,
    aciklama: "~function ad (girisler : tip) return donus_tipi is~. Değer gövdede ~return ifade;~ ile verilir. Birden çok sonuç gerekiyorsa bunlar tek bir ~record~ ya da dizi içinde toplanır.",
  },
  {
    ...o("h10-function-record", "function", "record-donus", 2, "Function yapısının kullanımı"), tip: "mcq",
    soru: "Bir fonksiyonun hem toplamı hem farkı döndürmesi isteniyor. En uygun yol hangisidir?",
    secenekler: ["İki alanlı bir ~record~ döndürmek", "Gövdede iki kez ~return~ yazmak", "Parametreleri ~out~ yapmak", "Fonksiyonu iki değere birden atamak"],
    dogru: 0,
    aciklama: "~record~ iki alanı tek değerde toplar; fonksiyon yine tek değer döndürür. İlk çalışan ~return~ fonksiyonu bitirdiği için ikincisine sıra gelmez. Fonksiyon parametreleri yalnızca giriştir; çıkış parametresi ~procedure~'de olur.",
  },
  {
    ...o("h10-record-sonuc", "function", "record-donus", 2, "Function yapısının kullanımı"), tip: "fill",
    soru: "~~~vhdl\nfunction MultipleResults(a, b : integer) return MyRecord is\n  variable Result : MyRecord;\nbegin\n  Result.Result1 := a + b;\n  Result.Result2 := a - b;\n  return Result;\nend function;\n~~~\n\n~MultipleResults(7, 10)~ çağrısında (1) ~Result1~ ve (2) ~Result2~ kaçtır?",
    bosluklar: [["17"], ["-3", "−3"]],
    aciklama: "Result1 = 7 + 10 = 17, Result2 = 7 - 10 = -3. ~integer~ işaretlidir, eksi sonuç sorun olmaz.",
    dogrulama: tb(
      "  type MyRecord is record\n    Result1, Result2 : integer;\n  end record;\n  function f(a, b : integer) return MyRecord is\n    variable r : MyRecord;\n  begin\n    r.Result1 := a + b; r.Result2 := a - b; return r;\n  end function;",
      "", "    r := f(7, 10);\n    assert r.Result1 = 17 and r.Result2 = -3 severity failure;", "    variable r : MyRecord;"),
  },
  {
    ...o("h10-parite-sonuc", "function", "function", 2, "Hafta_10_2: Parity_check"), tip: "fill",
    soru: `~~~vhdl\n${PARITE}\n~~~\n\nFonksiyon (1) ~"10110010"~ ve (2) ~"00000111"~ için ne döndürür?`,
    bosluklar: [bit("0"), bit("1")],
    aciklama: "Fonksiyon 7..1 bitlerinin XOR'unu 0. bitle karşılaştırır; sonuç, sekiz bitteki 1'lerin sayısı tekse 1'dir. (1) Dört tane 1: çift, 0. (2) Üç tane 1: tek, 1.",
    dogrulama: tb(`  ${PARITE}`, "", "    assert ParityCheck(\"10110010\") = '0' and ParityCheck(\"00000111\") = '1' severity failure;"),
  },
  {
    ...o("h10-parite-bit", "function", "function", 2, "Hafta_10_2: Parity_check"), tip: "mcq",
    soru: "~ParityCheck~ 7..1 bitlerinin XOR'unu ~data(0)~ ile karşılaştırıyor, farklıysa ~'1'~ (hata) döndürüyor. ~data(0)~'ın görevi nedir?",
    secenekler: ["Verinin işaret biti", "Döngünün başlangıç değeri", "Göndericinin eklediği eşlik biti", "Fonksiyonun izin girişi"],
    dogru: 2,
    aciklama: "Gönderici yedi veri bitinin XOR'unu 0. bite koyar; toplam 1 sayısı çift olur (çift eşlik). Alıcıda tek bir bit bozulursa eşitlik bozulur ve hata bayrağı kalkar. İki bit birden bozulursa hata fark edilmez.",
  },
  {
    ...o("h10-function-wait", "function", "function", 2, "Function yapısının kullanımı", "derived"), tip: "tf",
    soru: "Bir ~function~ gövdesinde ~wait for 10 ns;~ kullanılabilir.",
    dogru: false,
    aciklama: "Fonksiyon sonucu bekletmeden hesaplar; gövdesinde ~wait~ yazılamaz, derlenmez. Gövdede ~if~, ~case~, ~for loop~ gibi sıralı deyimler ve değişkenler kullanılır.",
    dogrulama: { derlenmemeli: `${IEEE}
entity tb is end tb;
architecture z of tb is
  function f(a : integer) return integer is
  begin
    wait for 10 ns;
    return a;
  end function;
begin
end z;` },
  },
];
