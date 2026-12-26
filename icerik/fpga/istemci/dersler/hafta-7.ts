import { UST, md, type Ders } from "../../../../src/dersler/tipler";

export const HAFTA_7: Ders = {
  hafta: 7,
  baslik: "Component, saat bölücü ve IP core ile ROM",
  ozet: "Bir tasarımı başka tasarımların içinde kullanmak, ayarlanabilir saat bölücü ve hazır bellek çekirdeğiyle sinüs üreteci.",
  bolumler: [
    {
      baslik: "Component: tasarımı parça olarak kullanmak",
      metin: md(`
**Neden önemli?** Büyük tasarımlar tek bir dosyada yazılmaz. Bir kez yazıp denediğin tam toplayıcıyı, sayacı ya da saat bölücüyü başka tasarımların içine **parça** olarak takarsın.

Alt devreyi kullanmanın iki adımı vardır:

1. **Bildirim:** ~component~, ana kodun mimarisinde ~architecture ... is~ ile ~begin~ arasına yazılır. Portları alt devrenin ~entity~'siyle aynıdır. Çok kullanılan bileşenlerin bildirimi bir ~package~ içine de konabilir.
2. **Örnekleme:** ~begin~'den sonra ~etiket : bilesen_adi port map (...)~ ile devrenin bir kopyası kurulur. Her örneğin etiketi farklıdır.

~~~
architecture yapi of ust_devre is
  component tam_toplayici
    port (CI, A, B : in std_logic; Q, CO : out std_logic);
  end component;
  signal ara : std_logic;
begin
  adim_0 : tam_toplayici port map (CI => c_in, A => x(0), B => y(0), Q => s(0), CO => ara);
end architecture;
~~~

~port map~ içinde ~=>~ işaretinin **solu alt devrenin port adı, sağı ana koddaki sinyaldir**. Port adları yazılmazsa sinyaller bildirimdeki sırayla eşleşir (konumsal bağlama); kısa ama hataya açıktır. Kullanmadığın çıkışı ~CO => open~ ile boş bırakırsın. Bileşenin ~generic~'i varsa önce ~generic map~ yazılır.

Dört tam toplayıcıyı ucuca ekleyince 4 bitlik toplayıcı olur. Birinin ~CO~ çıkışı bir sonrakinin ~CI~ girişidir; aradaki üç bağlantı için üç elemanlı bir sinyal gerekir:

[[G-H7-01]]

> **Çözümlü örnek:** ~A = "0110"~ (6), ~B = "0111"~ (7), giriş eldesi 0. Eldeler ve sonuç nedir?
>
> 1. Bit 0: 0 + 1 = 1, elde 0.
> 2. Bit 1: 1 + 1 = 0, elde 1.
> 3. Bit 2: 1 + 1 + 1 = 1, elde 1.
> 4. Bit 3: 0 + 0 + 1 = 1, elde 0.
> 5. Sonuç "1101" = 13, çıkış eldesi 0.

> **Sık hata:** ~port map~'i bir ~process~ ya da ~if~ içine yazmak. Bileşen, çağrılınca çalışan bir fonksiyon değildir; yongada sürekli duran bir devredir. Bu yüzden ~port map~ yalnızca mimarinin gövdesine yazılır.

Aşağıda 4 bitlik toplayıcı dört bileşenle kuruluyor. İlk üç örnek konumsal, sonuncusu adlı bağlanmış.
`),
      sim: {
        top: "tb",
        sure: "60ns",
        gorev: "adim_0 örneğini de adlı bağlamayla yaz ve port sırasını karıştır. Sonucun değişmediğini gör.",
        kod: `${UST}
entity tam_toplayici is
  port (CI, A, B : in std_logic; Q, CO : out std_logic);
end entity;

architecture rtl of tam_toplayici is
begin
  Q  <= A xor B xor CI;
  CO <= (A and B) or (A and CI) or (B and CI);
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity toplayici4 is
  port (
    c_in  : in  std_logic;
    x, y  : in  std_logic_vector(3 downto 0);
    s     : out std_logic_vector(3 downto 0);
    c_out : out std_logic
  );
end entity;

architecture yapi of toplayici4 is
  component tam_toplayici
    port (CI, A, B : in std_logic; Q, CO : out std_logic);
  end component;
  signal elde : std_logic_vector(1 to 3);
begin
  adim_0 : tam_toplayici port map (c_in,    x(0), y(0), s(0), elde(1));
  adim_1 : tam_toplayici port map (elde(1), x(1), y(1), s(1), elde(2));
  adim_2 : tam_toplayici port map (elde(2), x(2), y(2), s(2), elde(3));
  adim_3 : tam_toplayici
    port map (A => x(3), B => y(3), CI => elde(3), CO => c_out, Q => s(3));
end architecture;

library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb is
end entity;

architecture sim of tb is
  signal c_in, c_out : std_logic := '0';
  signal x, y, s : std_logic_vector(3 downto 0) := "0000";
begin
  uut : entity work.toplayici4 port map (c_in, x, y, s, c_out);

  process
  begin
    x <= "0110"; y <= "0111"; wait for 20 ns;
    report "6 + 7 = " & integer'image(to_integer(unsigned(s)));
    x <= "1111"; y <= "0001"; wait for 20 ns;
    report "15 + 1 -> elde " & std_logic'image(c_out);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h7-port-map-yon", "h7-open"],
    },
    {
      baslik: "Ayarlanabilir saat bölücü",
      metin: md(`
**Neden önemli?** Kartın üstündeki saat sabittir (Nexys 4'te 100 MHz). Daha yavaş çalışması gereken devrelere ondan türetilmiş, ayarlanabilir bir saat gerekir.

Saat bölücü bir sayaç ve terslenen bir çıkıştan oluşur. Sayaç sınıra gelince sıfırlanır ve çıkış terslenir:

~~~
if rising_edge(clk_in) then
  if count = freq_word - 1 then
    count     <= (others => '0');
    s_clk_out <= not s_clk_out;
  else
    count <= count + 1;
  end if;
end if;
~~~

Sayaç 0'dan ~freq_word - 1~'e kadar saydığı için çıkış her ~freq_word~ giriş saatinde bir terslenir. Bir periyotta **iki** terslenme vardır:

- T_çıkış = 2 · freq_word · T_giriş
- Frekans biliniyorsa sınır: ~in_clk_freq / (2 * out_clk_freq)~

[[G-H7-02]]

> **Çözümlü örnek:** 100 MHz girişten 10 MHz üretilecek. Sayaç sınırı kaçtır?
>
> 1. 100 / (2 · 10) = 5: çıkış 5 giriş saatinde bir terslenir.
> 2. Sayaç 0, 1, 2, 3, 4 sayar; karşılaştırma 5 - 1 = 4 ile yapılır.
> 3. Denetim: 2 · 5 · 10 ns = 100 ns = 10 MHz.

> **Sık hata:** 2'yi unutup sınırı 100 / 10 = 10 almak. O zaman çıkış 10 saatte bir terslenir ve frekans istenenin yarısı (5 MHz) olur.

> **Dikkat:** Sayaçla üretilen saat, yonganın özel saat hatlarına kendiliğinden bağlanmaz. Gerçek tasarımlarda büyük devreler ana saatle çalıştırılır, yavaşlatmak için bir saatlik **izin darbesi** (clock enable) kullanılır; yeni bir saat gerekiyorsa Clocking Wizard IP'si tercih edilir.

Benzetimde ~freq_word = 3~ ile 10 ns'lik saat 60 ns'ye bölünüyor.
`),
      sim: {
        top: "tb",
        sure: "300ns",
        gorev: "freq_word değerini x\"05\" yap. Çıkışın periyodunu önce hesapla, sonra dalgadan ölç.",
        kod: `${UST}

entity clock_divider is
  port (
    clk_in    : in  std_logic;
    freq_word : in  std_logic_vector(7 downto 0);
    clk_out   : out std_logic
  );
end entity;

architecture rtl of clock_divider is
  signal count     : unsigned(7 downto 0) := (others => '0');
  signal s_clk_out : std_logic := '0';
begin
  process (clk_in)
  begin
    if rising_edge(clk_in) then
      if count = unsigned(freq_word) - 1 then
        count     <= (others => '0');
        s_clk_out <= not s_clk_out;
      else
        count <= count + 1;
      end if;
    end if;
  end process;
  clk_out <= s_clk_out;
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal clk_in, clk_out : std_logic := '0';
  signal freq_word : std_logic_vector(7 downto 0) := x"03";
begin
  uut : entity work.clock_divider port map (clk_in, freq_word, clk_out);
  clk_in <= not clk_in after 5 ns when now < 290 ns;

  process
    variable t1 : time;
  begin
    wait until rising_edge(clk_out);
    t1 := now;
    wait until rising_edge(clk_out);
    report "cikis periyodu: " & time'image(now - t1);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h7-saat-max"],
    },
    {
      baslik: "Sinüs üreteci: üç bileşeni birleştirmek",
      metin: md(`
**Neden önemli?** FPGA'da sinüs hesaplanmaz, **tablodan okunur**. Bir periyodun örnekleri belleğe yazılır, bir sayaç adresleri sırayla dolaşır. Sinyal üreteçlerinin ve haberleşme devrelerinin temeli budur.

Üretecin üç parçası var ve her biri ayrı bir bileşendir:

[[G-H7-03]]

- **clock_divider:** Örneklerin hangi hızla okunacağını belirler (~freq_word~).
- **sayici:** 10 bitlik adres üretir. Her yükselen kenarda ~adim~ kadar artar; ~reset = '1'~ iken 0'da durur. 1023'ü aşınca kendiliğinden başa sarar.
- **rom:** 1024 örneklik tablo. Adresteki 12 bitlik işaretli değeri verir.

Frekansı iki ayar belirler: yavaşlatmak için ~freq_word~ büyütülür, hızlandırmak için ~adim~ büyütülür. Adım 2 olunca tablonun her ikinci örneği okunur ve bir tur yarı sürede biter; karşılığında bir periyottaki örnek sayısı yarıya iner.

> **Çözümlü örnek:** ~clk~ 10 ns, ~freq_word = x"ff"~, ~adim = 2~. Sinüsün periyodu nedir?
>
> 1. Bölünmüş saat: 2 · 255 · 10 ns = 5100 ns.
> 2. Tabloda bir tur: 1024 / 2 = 512 adım.
> 3. Periyot: 512 · 5100 ns = 2 611 200 ns ≈ 2,61 ms, yani yaklaşık 383 Hz.

> **Sık hata:** Benzetimde ~reset~'i ~'1'~ bırakıp çıkışın neden hep 0 olduğunu aramak. Sayaç reset etkinken adres 0'da kalır, ROM hep ilk örneği (sin 0 = 0) verir.

Aşağıda aynı yapının küçük bir örneği var: 16 örneklik, 8 bitlik bir tablo. Dalga ekranında ~sinus~ sinyalinin değerlerini izle.
`),
      sim: {
        top: "tb",
        sure: "1400ns",
        gorev: "adim değerini 2 yap ve bir sinüs periyodunun kaç ns'ye indiğini mesajlardan oku.",
        kod: `${UST}

entity sinus_ureteci is
  generic (freq_word : positive := 2);
  port (
    clk, reset : in  std_logic;
    adim       : in  unsigned(3 downto 0);
    sinus      : out signed(7 downto 0)
  );
end entity;

architecture rtl of sinus_ureteci is
  type tablo_t is array (0 to 15) of integer range -128 to 127;
  constant TABLO : tablo_t := (0, 49, 90, 117, 127, 117, 90, 49,
                               0, -49, -90, -117, -127, -117, -90, -49);
  signal bolum : integer range 0 to freq_word := 0;
  signal yavas : std_logic := '0';
  signal adres : unsigned(3 downto 0) := (others => '0');
begin
  -- 1) saat bolucu
  process (clk)
  begin
    if rising_edge(clk) then
      if bolum = freq_word - 1 then
        bolum <= 0;
        yavas <= not yavas;
      else
        bolum <= bolum + 1;
      end if;
    end if;
  end process;

  -- 2) adres sayaci
  process (yavas, reset)
  begin
    if reset = '1' then
      adres <= (others => '0');
    elsif rising_edge(yavas) then
      adres <= adres + adim;
    end if;
  end process;

  -- 3) tablo: adres clk kenarinda alinir
  process (clk)
  begin
    if rising_edge(clk) then
      sinus <= to_signed(TABLO(to_integer(adres)), 8);
    end if;
  end process;
end architecture;

library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb is
end entity;

architecture sim of tb is
  signal clk   : std_logic := '0';
  signal reset : std_logic := '1';
  signal adim  : unsigned(3 downto 0) := x"1";
  signal sinus : signed(7 downto 0);
begin
  uut : entity work.sinus_ureteci port map (clk, reset, adim, sinus);
  clk   <= not clk after 5 ns when now < 1390 ns;
  reset <= '0' after 12 ns;

  process
    variable t1 : time;
  begin
    wait until sinus = 127;
    t1 := now;
    wait until sinus = 127;
    report "sinus periyodu: " & time'image(now - t1);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h7-sayici-adim", "h7-rom-tur"],
    },
    {
      baslik: "IP core ile ROM oluşturmak",
      metin: md(`
**Neden önemli?** Bellek, saat üreteci, çarpıcı gibi bloklar yongada hazır durur. **IP core**, bu blokları bir pencereden ayarlayıp kullanıma hazır bir bileşen olarak almanı sağlar.

Vivado'da ROM oluşturma adımları:

1. **IP Catalog**'u aç, "BRAM" ara, **Block Memory Generator**'ı seç.
2. Bileşene ad ver (~rom~), arayüzü **Native**, bellek tipini **Single Port ROM** yap.
3. Port ayarlarında genişliği (12) ve derinliği (1024) gir. Adres genişliği derinlikten çıkar: 2¹⁰ = 1024 için 10 bit.
4. **Other Options** sekmesinde ilk değer dosyasını (~.coe~) yükle.
5. Özeti kontrol et, **OK** ve **Generate** de. Artık ~rom~ bir ~component~ gibi örneklenir.

İlk değer dosyası düz metindir. İlk satır sayı tabanını, ikincisi adres sırasıyla değerleri verir:

~~~
memory_initialization_radix=10;
memory_initialization_vector=0 12 25 37 50 62;
~~~

ROM'un portları: ~clka~ (saat), ~ena~ (izin), ~addra~ (adres), ~douta~ (veri). Veri girişi ve yazma izni yoktur; içerik çalışırken değişmez.

**Okuma saatlidir.** Blok bellek adresi ~clka~'nın yükselen kenarında alır, veri kenardan **sonra** gelir. Çıkış, adresin en az bir saat gerisindedir:

[[G-H7-04]]

> **Çözümlü örnek:** 4096 örneklik, 8 bitlik bir ses tablosu için adres kaç bit, kapasite ne kadar?
>
> 1. 4096 = 2¹²: 12 adres biti.
> 2. 4096 · 8 = 32 768 bit = 32 Kb. 7 serisinde bir blok bellek 36 Kb'dir (iki 18 Kb'lik yarı), yani bir tanesi yeter.

> **Sık hata:** Adresi değiştirip veriyi aynı saat kenarında kullanmak. O kenarda çıkışta hâlâ **eski** adresin verisi vardır; veriyi bir sonraki kenarda oku.

IP kullanmadan da ROM yazılabilir: sabit bir dizi ve saatli okuma yazarsan sentez aracı bunu kendisi blok belleğe yerleştirebilir. Aşağıdaki kod böyle; çıkışın bir saat geriden geldiğini izle.
`),
      sim: {
        top: "tb",
        sure: "100ns",
        gorev: "ena sinyalini 45 ns'de '0' yap. Adres ilerlerken çıkışın son değerde kaldığını gör.",
        kod: `${UST}

entity rom is
  port (
    clka  : in  std_logic;
    ena   : in  std_logic;
    addra : in  std_logic_vector(2 downto 0);
    douta : out std_logic_vector(7 downto 0)
  );
end entity;

architecture rtl of rom is
  type bellek_t is array (0 to 7) of std_logic_vector(7 downto 0);
  constant BELLEK : bellek_t := (x"10", x"21", x"32", x"43", x"54", x"65", x"76", x"87");
begin
  process (clka)
  begin
    if rising_edge(clka) then
      if ena = '1' then
        douta <= BELLEK(to_integer(unsigned(addra)));
      end if;
    end if;
  end process;
end architecture;

library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb is
end entity;

architecture sim of tb is
  signal clka  : std_logic := '0';
  signal ena   : std_logic := '1';
  signal addra : std_logic_vector(2 downto 0) := "000";
  signal douta : std_logic_vector(7 downto 0);
begin
  uut : entity work.rom port map (clka, ena, addra, douta);
  clka <= not clka after 5 ns when now < 90 ns;

  process (clka)
  begin
    if rising_edge(clka) then
      addra <= std_logic_vector(unsigned(addra) + 1);
    end if;
  end process;
end architecture;
`,
      },
      dene: ["h7-coe", "h7-rom-yazma"],
    },
  ],
  test: ["h7-component-yer", "h7-konumsal", "h7-ornek-sayisi", "h7-process-port-map", "h7-freqword-ff", "h7-freqword-0a", "h7-sayici-reset", "h7-rom-boyut", "h7-sinus-frekans", "h7-rom-gecikme"],
};
