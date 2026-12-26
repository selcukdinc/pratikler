// 7. hafta: component ve port map, saat bölücü, sinüs üreteci, IP core ile ROM.
import { IEEE, type Soru } from "./tipler.ts";
import { ortak, tb } from "./sinama.ts";

const o = ortak(7);

const TAM = `
entity tam_toplayici is
  port (CI, A, B : in std_logic; Q, CO : out std_logic);
end tam_toplayici;
architecture rtl of tam_toplayici is
begin
  Q  <= A xor B xor CI;
  CO <= (A and B) or (A and CI) or (B and CI);
end rtl;
`;
const TAM_BILESEN = `  component tam_toplayici
    port (CI, A, B : in std_logic; Q, CO : out std_logic);
  end component;
`;

const BOLUCU = `~~~vhdl
if rising_edge(clk_in) then
  if count = freq_word - 1 then
    count     <= (others => '0');
    s_clk_out <= not s_clk_out;
  else
    count <= count + 1;
  end if;
end if;
~~~`;

// Bölücüyü çalıştırıp çıkışın periyodunu ölçer
const bolucuOlc = (kelime: string, yari: string, periyot: string) => tb(
  `  signal clk, c : std_logic := '0';\n  signal say : unsigned(7 downto 0) := (others => '0');\n  constant fw : unsigned(7 downto 0) := ${kelime};\n  signal bitti : boolean := false;`,
  `  clk <= not clk after ${yari} when not bitti;\n  process (clk) begin\n    if rising_edge(clk) then\n      if say = fw - 1 then say <= (others => '0'); c <= not c; else say <= say + 1; end if;\n    end if;\n  end process;`,
  `    wait until rising_edge(c); t1 := now;\n    wait until rising_edge(c);\n    assert now - t1 = ${periyot} severity failure;\n    bitti <= true;`,
  "    variable t1 : time;",
);

export const hafta7: Soru[] = [
  {
    ...o("h7-component-yer", "bilesen", "component", 1, "Alt devre tanımlama"), tip: "mcq",
    soru: "Bir alt devrenin ~component~ bildirimi ana kodda nereye yazılır?",
    secenekler: ["~entity~'nin ~port~ listesinin içine", "Mimaride ~is~ ile ~begin~ arasına", "Bir ~process~'in gövdesine", "~begin~'den sonra, ~port map~'in altına"],
    dogru: 1,
    aciklama: "Bileşen bildirimi, sinyaller gibi mimarinin bildirim bölümüne (~architecture ... is~ ile ~begin~ arasına) yazılır. İstenirse bir ~package~ içine de konabilir. ~begin~'den sonra ise bileşenin örneği ~port map~ ile kurulur.",
  },
  {
    ...o("h7-port-map-yon", "bilesen", "port-map", 1, "Port map kullanımı"), tip: "mcq",
    soru: "~adim_3 : tam_toplayici port map (A => in_giris_1(3), ...);~ satırında ~=>~ işaretinin solundaki ~A~ nedir?",
    secenekler: ["Ana koddaki bir sinyalin adı", "Örneğin etiketi", "Alt devrenin entity'sindeki portun adı", "Ana kodun çıkış portu"],
    dogru: 2,
    aciklama: "Solda alt devrenin kendi port adı, sağda ana kodda ona bağlanan sinyal ya da port durur: ~asıl_ad => mevcut_ad~. Etiket ise satırın başındaki ~adim_3~'tür. ~=>~ bir atama yönü göstermez, çıkış portları da aynı biçimde yazılır.",
  },
  {
    ...o("h7-konumsal", "bilesen", "port-map", 2, "Hafta_7_1: Tam toplayıcı"), tip: "mcq",
    soru: "Bileşenin portları sırasıyla ~CI, A, B, Q, CO~. Örnek adsız yazılmış:\n\n~~~vhdl\nu0 : tam_toplayici port map (e0, x(0), y(0), s(0), e1);\n~~~\n\nHangi sinyal ~Q~ portuna bağlanır?",
    secenekler: ["~e0~", "~x(0)~", "~s(0)~", "~e1~"],
    dogru: 2,
    aciklama: "Ad verilmezse sinyaller bildirimdeki port sırasıyla eşleşir (konumsal bağlama). ~Q~ dördüncü porttur, dördüncü sinyal ~s(0)~'dır. Adlı yazımda (~Q => s(0)~) sıranın önemi kalmaz.",
    dogrulama: tb(
      `${TAM_BILESEN}  signal e0, e1 : std_logic;\n  signal x, y, s : std_logic_vector(0 downto 0);`,
      "  u0 : tam_toplayici port map (e0, x(0), y(0), s(0), e1);",
      `    e0 <= '1'; x <= "1"; y <= "0"; wait for 1 ns;\n    assert s = "0" and e1 = '1' severity failure;`, "", TAM,
    ),
  },
  {
    ...o("h7-ornek-sayisi", "bilesen", "component", 1, "Hafta_7_1: Tam toplayıcı", "derived"), tip: "fill",
    soru: "4 bitlik toplayıcı, tek bitlik ~tam_toplayici~ bileşeniyle kuruluyor. Aynı yolla **6 bitlik** bir toplayıcı kurmak için (1) kaç bileşen örneği, (2) örnekler arasında kaç ara elde sinyali gerekir?",
    bosluklar: [["6"], ["5"]],
    aciklama: "Her bit için bir tam toplayıcı gerekir: 6. Eldeler komşu örnekleri bağlar; 6 örneğin arasında 5 bağlantı vardır. İlk elde girişten gelir, son elde çıkışa gider. (4 bitlik örnekte bu yüzden ~r_elde(1 to 3)~ üç elemanlıdır.)",
  },
  {
    ...o("h7-open", "bilesen", "port-map", 2, "Port map kullanımı", "derived"), tip: "mcq",
    soru: "Bir bileşenin ~CO~ çıkışını kullanmayacaksın. ~port map~ içinde bunu nasıl belirtirsin?",
    secenekler: ["~CO => open~", "~CO => 'Z'~", "~CO => null~", "~CO <= '0'~"],
    dogru: 0,
    aciklama: "Bağlanmayan çıkış ~open~ ile boş bırakılır. Çıkışa ~'Z'~ gibi bir sabit bağlanamaz, ~null~ ise bir deyimdir. ~<=~ ise ~port map~ içinde yazılmaz.",
    dogrulama: tb(
      `${TAM_BILESEN}  signal q : std_logic;`,
      "  u0 : tam_toplayici port map (CI => '0', A => '1', B => '0', Q => q, CO => open);",
      "    wait for 1 ns;\n    assert q = '1' severity failure;", "", TAM,
    ),
  },
  {
    ...o("h7-process-port-map", "bilesen", "component", 2, "Port map kullanımı", "derived"), tip: "tf",
    soru: "Bir bileşen yalnızca gerektiğinde çalışsın diye ~port map~ bir ~process~ içindeki ~if~ bloğuna yazılabilir.",
    dogru: false,
    aciklama: "~port map~ eşzamanlı bir deyimdir, process içine yazılamaz ve derlenmez. Bileşen bir fonksiyon gibi çağrılmaz; yongada sürekli duran bir devredir. Gerekiyorsa çalışması bir ~enable~ girişiyle denetlenir.",
    dogrulama: { derlenmemeli: `${IEEE}${TAM}
library ieee;
use ieee.std_logic_1164.all;
entity tb is end tb;
architecture z of tb is
${TAM_BILESEN}  signal a, q, c : std_logic;
begin
  process (a) begin
    if a = '1' then
      u0 : tam_toplayici port map ('0', a, a, q, c);
    end if;
  end process;
end z;` },
  },
  {
    ...o("h7-saat-max", "saat-bolucu", "saat-bolucu", 2, "Hafta_7_2: Saat bölücü", "derived"), tip: "fill",
    soru: "Saat üretecinde yarım periyodun uzunluğu ~s_max_value <= in_clk_freq / (2 * out_clk_freq);~ ile bulunuyor. Giriş 100 MHz, istenen çıkış 5 MHz ise ~s_max_value~ kaçtır?",
    bosluklar: [["10"]],
    aciklama: "100 000 000 / (2 · 5 000 000) = 10. Çıkış her 10 giriş saatinde bir terslenir; tam periyot 20 giriş saatidir (200 ns, yani 5 MHz). 2'ye bölünmesinin nedeni bir periyotta iki terslenme olmasıdır.",
  },
  {
    ...o("h7-freqword-ff", "saat-bolucu", "saat-bolucu", 2, "Hafta_7_3: clock_divider"), tip: "fill",
    soru: `~clock_divider~ devresinin çekirdeği:\n\n${BOLUCU}\n\n~clk_in~ 10 ns periyotlu ve ~freq_word = x"ff"~ ise çıkışın periyodu kaç ns'dir?`,
    bosluklar: [["5100", "5100 ns", "5100ns"]],
    aciklama: "x\"ff\" = 255. ~count~ 0'dan 254'e kadar sayar, yani çıkış 255 saatte bir terslenir: 255 · 10 = 2550 ns. Bir periyotta iki terslenme vardır: 2 · 2550 = 5100 ns (yaklaşık 196 kHz).",
    dogrulama: bolucuOlc("x\"ff\"", "5 ns", "5100 ns"),
  },
  {
    ...o("h7-freqword-0a", "saat-bolucu", "saat-bolucu", 2, "Hafta_7_3: clock_divider", "derived"), tip: "fill",
    soru: `Aynı ~clock_divider~:\n\n${BOLUCU}\n\n~clk_in~ 20 ns periyotlu ve ~freq_word = x"0A"~ ise çıkışın periyodu kaç ns'dir?`,
    bosluklar: [["400", "400 ns", "400ns"]],
    aciklama: "x\"0A\" = 10. T_çıkış = 2 · freq_word · T_giriş = 2 · 10 · 20 = 400 ns.",
    dogrulama: bolucuOlc("x\"0a\"", "10 ns", "400 ns"),
  },
  {
    ...o("h7-freqword-0", "saat-bolucu", "saat-bolucu", 3, "Hafta_7_3: clock_divider", "derived"), tip: "mcq",
    soru: `~count~ ve ~freq_word~ 8 bitlik işaretsiz sayılar:\n\n${BOLUCU}\n\n~freq_word = x"00"~ verilirse çıkışa ne olur?`,
    secenekler: ["Hiç terslenmez, 0'da kalır", "Her giriş saatinde terslenir", "256 giriş saatinde bir terslenir", "Benzetim taşma hatasıyla durur"],
    dogru: 2,
    aciklama: "8 bitte 0 - 1 sarar ve 255 olur. ~count~ 255'e ulaşınca, yani 256 saatte bir çıkış terslenir. 0 bu yüzden en yavaş ayardır; ~numeric_std~ sarmada hata vermez.",
    dogrulama: bolucuOlc("x\"00\"", "5 ns", "5120 ns"),
  },
  {
    ...o("h7-sayici-reset", "sinus-rom", "sinus-ureteci", 1, "Hafta_7_3: sayici"), tip: "fill",
    soru: "~sayici~ devresinde ~reset = '1'~ iken ~s_count~ sıfırlanıyor, değilse her yükselen kenarda ~s_count <= s_count + adim;~ çalışıyor. ~adim = x\"2\"~ ve ~reset~ hep ~'1'~ ise 10 ns'lik saatle 100 ns sonunda ~count~ kaçtır?",
    bosluklar: [["0"]],
    aciklama: "~reset~ etkin kaldığı sürece sayaç sıfırda tutulur; saat ve adım sonucu değiştirmez. Sayması için ~reset~'in ~'0'~ olması gerekir.",
  },
  {
    ...o("h7-sayici-adim", "sinus-rom", "sinus-ureteci", 2, "Hafta_7_3: sayici", "derived"), tip: "fill",
    soru: "10 bitlik ~s_count~ 0'dan başlıyor, ~reset = '0'~ ve her yükselen kenarda ~s_count <= s_count + adim;~ çalışıyor. ~adim = x\"3\"~ ise 5. yükselen kenardan sonra ~count~ onluk tabanda kaçtır?",
    bosluklar: [["15"]],
    aciklama: "Her kenarda 3 eklenir: 3, 6, 9, 12, 15.",
    dogrulama: tb(
      "  signal clk : std_logic := '0';\n  signal s : unsigned(9 downto 0) := (others => '0');\n  signal adim : unsigned(3 downto 0) := x\"3\";",
      "  process (clk) begin if rising_edge(clk) then s <= s + adim; end if; end process;",
      "    for i in 1 to 5 loop clk <= '1'; wait for 5 ns; clk <= '0'; wait for 5 ns; end loop;\n    assert s = 15 severity failure;",
    ),
  },
  {
    ...o("h7-rom-boyut", "sinus-rom", "ip-rom", 2, "BRAM oluşturma", "derived"), tip: "fill",
    soru: "Sinüs tablosu 1024 örnekten oluşuyor ve her örnek 12 bit. ROM'un (1) adres girişi kaç bit, (2) toplam kapasitesi kaç bittir?",
    bosluklar: [["10"], ["12288", "12 288", "12.288"]],
    aciklama: "1024 = 2¹⁰ olduğu için 10 adres biti yeter (~addra(9 downto 0)~). Kapasite 1024 · 12 = 12 288 bit; tek bir 18 Kb blok belleğe sığar.",
  },
  {
    ...o("h7-rom-tur", "sinus-rom", "sinus-ureteci", 2, "Hafta_7_3: sinüs üreteci", "derived"), tip: "fill",
    soru: "Adres sayacı 1024 örneklik sinüs tablosunu ~adim = 4~ ile dolaşıyor. Bir tam sinüs periyodu kaç sayaç saatinde tamamlanır?",
    bosluklar: [["256"]],
    aciklama: "Sayaç tablonun her dördüncü örneğini okur: 1024 / 4 = 256 adım. Adım büyüdükçe periyot kısalır, bir periyottaki örnek sayısı da azalır.",
  },
  {
    ...o("h7-sinus-frekans", "sinus-rom", "sinus-ureteci", 3, "Hafta_7_3: sinüs üreteci"), tip: "mcq",
    soru: "Sinüs üretecinde ~clk~ 10 ns, ~freq_word = x\"ff\"~, ~adim = x\"2\"~ ve ~reset = '0'~. Tabloda 1024 örnek var. Çıkıştaki sinüsün frekansı yaklaşık kaçtır?",
    secenekler: ["191 Hz", "383 Hz", "766 Hz", "196 kHz"],
    dogru: 1,
    aciklama: "Bölücünün çıkışı 2 · 255 · 10 ns = 5,1 µs. Tablo 1024 / 2 = 512 adımda dolaşılır: 512 · 5,1 µs = 2,611 ms. Frekans 1 / 2,611 ms ≈ 383 Hz. 196 kHz yalnızca bölünmüş saatin frekansıdır.",
  },
  {
    ...o("h7-rom-gecikme", "sinus-rom", "ip-rom", 2, "BRAM oluşturma", "derived"), tip: "mcq",
    soru: "Block Memory Generator ile üretilen tek portlu bir ROM'un adresi değişti. Yeni adresteki veri ~douta~'da ne zaman görülür?",
    secenekler: ["Adres değiştiği anda", "~clka~'nın yükselen kenarından sonra", "~ena~ 0'a indiğinde", "Sayaç başa döndüğünde"],
    dogru: 1,
    aciklama: "Blok bellek eşzamanlı okunur: ~ena = '1'~ iken adres ~clka~'nın yükselen kenarında alınır, veri kenardan sonra gelir. Bu yüzden ROM çıkışı adresin en az bir saat gerisindedir. Çıkış kayıtçısı açılırsa bir saat daha eklenir.",
  },
  {
    ...o("h7-coe", "sinus-rom", "ip-rom", 1, "BRAM oluşturma"), tip: "mcq",
    soru: "ROM IP'sini oluştururken yüklenen ~.coe~ dosyası ne işe yarar?",
    secenekler: ["Belleğin ilk içeriğini verir", "Port adlarını pinlere bağlar", "Saat frekansını belirler", "Benzetim süresini ayarlar"],
    dogru: 0,
    aciklama: "~.coe~ dosyası ilk değer dosyasıdır: ~memory_initialization_radix~ sayı tabanını, ~memory_initialization_vector~ adres sırasıyla değerleri verir. Pinleri ~.xdc~ dosyası bağlar.",
  },
  {
    ...o("h7-rom-yazma", "sinus-rom", "ip-rom", 1, "BRAM oluşturma", "derived"), tip: "tf",
    soru: "Bellek tipi \"tek port ROM\" seçilen IP'nin içeriği, devre çalışırken ~addra~ ve ~clka~ ile değiştirilebilir.",
    dogru: false,
    aciklama: "ROM salt okunurdur: veri girişi (~dina~) ve yazma izni (~wea~) portları yoktur. İçerik yapılandırma sırasında ~.coe~ dosyasından gelir. Çalışırken yazmak için RAM seçilmelidir.",
  },
];
