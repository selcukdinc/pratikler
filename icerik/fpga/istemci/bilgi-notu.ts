// FPGA bilgi notu (cheat sheet): bir A4'ün önü ve arkası. İlk dizi ön yüz, ikincisi arka
// yüzdür; yazı boyutunu src/pages/BilgiNotu.tsx iki yüze sığacak kadar seçer.
import { md } from "../../../src/dersler/tipler";
import type { BilgiNotuIcerigi } from "../../../src/lib/icerik";

const b = (baslik: string, metin: string) => ({ baslik, metin: md(metin) });

export const BILGI_NOTU: BilgiNotuIcerigi = {
  baslik: "FPGA ve VHDL bilgi notu",
  yuzler: [
    [
      b("H1 FPGA, ASIC, CPU", `
**FPGA:** sahada programlanan kapı dizisi. **Bitstream** bağlantı ve LUT bitlerini yazar; SRAM tabanlıdır, güç kesilince silinir (kartta flash'ta durur).

- **CLB:** LUT + D-FF + MUX. **IOB:** pin bağlantısı. **Anahtar kutusu:** yolları bağlar.
- **k girişli LUT = 2^k bit**, k girişli her fonksiyonu kurar (4 → 16, 6 → 64).
- Hazır bloklar: BRAM, DSP, PLL.

| | FPGA | ASIC |
|---|---|---|
| NRE | yaklaşık 0 | çok yüksek |
| Birim fiyat | yüksek | çok adette düşük |
| Hız, güç | iyi | en iyi |
| Değişiklik | yeniden yükle | yeni üretim |

Başabaş adet = NRE farkı / birim fiyat farkı. Esneklik: CPU > GPU > FPGA > ASIC; verim ters sırada.

SSI 1-20, MSI 20-100, LSI 100-5000, VLSI 5000+ kapı.
`),
      b("H2 PROM, PAL, PLA, CPLD", `
| | VE | VEYA |
|---|---|---|
| PROM (1966) | sabit, 2^n minterim | **prog.** |
| PLA (1975) | **prog.** | **prog.** |
| PAL (1980) | **prog.** | sabit |

PLA'da terim paylaşılır; esnek ama yavaş. CPLD (1982): PAL benzeri bloklar + bağlantı matrisi. FPGA: 1985.
`),
      b("H2 Tasarım akışı", `
Tasarım → **benzetim** → **sentez** (netlist) → eşleme → yerleştirme → yönlendirme → **bitstream**. Eşleme + yerleştirme + yönlendirme = implementation.

**Yapısal:** port map. **Veri akışı:** process'siz ~<=~. **Davranışsal:** process içinde if/case.
`),
      b("H3 Dosya iskeleti", `
~~~
library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;
entity sayac is
  generic (N : positive := 4);
  port (clk, rst : in std_logic;
    q : out std_logic_vector(N-1 downto 0));
end entity;
architecture rtl of sayac is
  signal s : unsigned(N-1 downto 0)
           := (others => '0');
begin
  process (clk, rst) begin
    if rst = '1' then s <= (others => '0');
    elsif rising_edge(clk) then
      s <= s + 1;
    end if;
  end process;
  q <= std_logic_vector(s);
end architecture;
~~~

Son porttan sonra ~;~ yok. ~std~ ve ~work~ hazır görünür. ~in~ okunur; ~out~ içeriden **okunmaz** (VHDL-93), iç sinyal kullan; ~inout~ çift yönlü; ~buffer~ yazılır ve okunur.

İsim: harfle başlar; ~_~ ile bitmez, ~__~ olmaz; ayrılmış sözcük olmaz; büyük/küçük harf aynı.
`),
      b("H3 Toplayıcılar", `
Yarım: ~s = a xor b~, ~c = a and b~

Tam: ~s = a xor b xor ci~

~co = (a and b) or (ci and (a xor b))~

n bit dalgalı elde: n tam toplayıcı, elde bit 0'dan ilerler, gecikme n ile artar.
`),
      b("H3 Operatörler", `
Öncelik (yüksekten): ~** abs not~ | ~* / mod rem~ | işaret ~+ -~ | ~+ - &~ | ~sll srl sla sra rol ror~ | ~= /= < <= > >=~ | ~and or nand nor xor xnor~

- ~a and b or c~ **hata**: parantez şart. ~a nand b nand c~ hata.
- ~/~ sıfıra yuvarlar: -7/2 = -3.
- **rem** işareti bölünenden, **mod** bölenden: -7 rem 3 = -1, -7 mod 3 = 2.
- ~"1011" sll 1~ = 0110, ~"1001" rol 1~ = 0011 (~bit_vector~, ~unsigned~, ~signed~ için).
- Sola kaydır: ~x(2 downto 0) & '0'~
`),
      b("H3 Öznitelikler", `
~d : std_logic_vector(7 downto 0)~

~'left~ 7, ~'right~ 0, ~'high~ 7, ~'low~ 0, ~'length~ 8, ~'range~ 7 downto 0. ~0 to 7~'de ~'left~ = 0.

~(1 => '1', others => '0')~: ~3 downto 0~ → "0010", ~0 to 3~ → "0100".

Sinyal: ~'event~, ~'stable~ sentezlenir; ~'last_value~, ~'last_event~ yalnızca benzetim. Kenar: ~clk'event and clk='1'~ = ~rising_edge(clk)~.

Sayım tipi (0'dan): ~t'pos(x)~ → sıra, ~t'val(n)~ → değer. İlk değer = ~t'left~ (std_logic'te 'U').

~attribute ad : tip;~ → ~attribute ad of x : signal is 3;~
`),
      b("H3 Çözümlü: ikilik ve taşma", `
- **-6 (4 bit):** 6 = 0110, tersle 1001, +1 = **1010**. Kontrol: -8 + 2 = -6.
- **"1101" kaç?** unsigned 8+4+1 = 13; signed -8+4+1 = -3.
- **unsigned 9 + 9:** 18 - 16 = 2, elde 1. **3 - 5:** -2 + 16 = 14.
- **signed 5 + 4:** 9 - 16 = -7 (taşma: iki artının toplamı eksi).
- **X"3C":** 0011 1100 = 60. **O"17":** 001 111 = 15.
- **resize "1010" → 8:** unsigned 00001010, signed 11111010.
- **0..99 sayaç kaç bit?** 2^6 = 64 < 100 ≤ 128 → 7 bit.
- **Çarpım genişliği:** n bit · m bit = n + m bit.
`),
      b("H4 signal ve variable", `
| | signal | variable |
|---|---|---|
| Atama | ~<=~ | ~:=~ |
| Güncelleme | process beklemeye geçince | hemen |
| Yeri | mimari | process, function |

- Aynı process'te birden çok sinyal ataması: **sonuncusu** geçerli.
- ~a <= b; b <= a;~ takas eder; değişkenle etmez.
- Döngüde biriktirmek için **variable**.
- Değişken, process uyanışları arasında değerini korur.
- **Delta:** süresi 0 olan adım; zincirde her atama 1 delta. ~wait for 0 ns~ bir delta bekletir.
`),
      b("H4 Çözümlü: delta ve sıra", `
Başta s = 0, v = 0; process bir kez çalışır:

~~~
v := v + 1;   -- v = 1
s <= v;       -- plan: 1
v := v + 5;   -- v = 6
s <= s + v;   -- s hâlâ 0, plan: 6 (son)
x <= s;       -- plan: 0 (eski s)
~~~

Process bitince s = 6, x = 0.

~a → b <= not a; → c <= b and en;~: a'dan 1 delta sonra b, 2 delta sonra c değişir; zaman ilerlemez.
`),
      b("H4 std_logic: 9 değer", `
~U~ atanmamış, ~X~ çakışma, ~0 1~ güçlü, ~Z~ yüksek empedans, ~W L H~ zayıf, ~-~ önemsiz.

0+1 → X; Z+1 → 1; 0+H → 0; L+H → W; Z+H → H.

~std_ulogic~ ve ~bit~ çözümlenmez: iki sürücü **hata**. Her eşzamanlı atama ayrı sürücüdür.
`),
      b("H4 numeric_std", `
| Dönüşüm | Yazım |
|---|---|
| slv → sayı | ~unsigned(v)~, ~signed(v)~ |
| sayı → slv | ~std_logic_vector(u)~ |
| slv → integer | ~to_integer(unsigned(v))~ |
| integer → sayı | ~to_unsigned(n, 8)~, ~to_signed(n, 8)~ |
| genişlet | ~resize(u, 8)~ |

- n bit unsigned: 0..2^n-1. signed: -2^(n-1)..2^(n-1)-1.
- Negatif: tersle, 1 ekle. -3 (4 bit) = 1101.
- Taşma sessizce **sarar**: 4 bit 12+5 = 1; signed -7-6 = 3.
- Eldeyi tut: ~('0' & a) + ('0' & b)~ (unsigned).
- slv ile ~+~ yok. "1000" signed -8, unsigned 8.
`),
      b("H4 Dizi, taban, aralık", `
~X"A5"~ 8 bit, ~O"17"~ 6 bit, ~B"1010_0101"~; ~16#FF#~ = 255 (integer).

~type ram_t is array (0 to 15) of std_logic_vector(7 downto 0);~ → ~ram(3)(0)~ bir bit. 2B dizi: ~w(2,1)~.

~subtype~ aynı tip, dar aralık; ~type~ yeni tip. ~0 to 100~ 7 bit, ~-8 to 7~ 4 bit, aralıksız integer 32 bit. Aralık aşımı benzetimi durdurur.

Dilim yönü bildirimle aynı: ~a(7 downto 4)~.
`),
      b("H5 Eşzamanlı kod", `
~~~
y <= a when s = "00" else   -- öncelikli
     b when s = "01" else c;
with s select          -- önceliksiz
  y <= a when "00" | "11",
       b when "01",
       c when others;
~~~

Satır sırası önemsiz. Son ~else~ yoksa **latch**. ~std_logic~'te ~when others~ şart (2 bit = 81 değer). VHDL-93'te ikisi de process **dışında**.
`),
      b("H5 Kalıp: mux, kod çözücü", `
~~~
entity mux4 is
  port (d : in std_logic_vector(3 downto 0);
    s : in std_logic_vector(1 downto 0);
    y : out std_logic);
end entity;
architecture a of mux4 is
begin
  with s select y <=
    d(0) when "00", d(1) when "01",
    d(2) when "10", d(3) when others;
end architecture;

entity kodcoz is
  port (a : in std_logic_vector(1 downto 0);
    en : in std_logic;
    y : out std_logic_vector(3 downto 0));
end entity;
architecture a of kodcoz is
begin
  process (a, en) begin
    y <= "0000";
    if en = '1' then
      y(to_integer(unsigned(a))) <= '1';
    end if;
  end process;
end architecture;
~~~

Kısa mux: ~y <= d(to_integer(unsigned(s)));~
`),
      b("H5 Kalıp: öncelikli kodlayıcı, ALU", `
~~~
entity oncelik is
  port (r : in std_logic_vector(3 downto 0);
    k : out std_logic_vector(1 downto 0);
    var : out std_logic);
end entity;
architecture a of oncelik is
begin
  k <= "11" when r(3) = '1' else
       "10" when r(2) = '1' else
       "01" when r(1) = '1' else "00";
  var <= '0' when r = "0000" else '1';
end architecture;

entity alu is
  port (
    a, b : in std_logic_vector(3 downto 0);
    op : in std_logic_vector(1 downto 0);
    y : out std_logic_vector(3 downto 0);
    sifir : out std_logic);
end entity;
architecture a of alu is
  signal t : unsigned(3 downto 0);
begin
  process (a, b, op) begin
    case op is
      when "00" =>
        t <= unsigned(a) + unsigned(b);
      when "01" =>
        t <= unsigned(a) - unsigned(b);
      when "10" => t <= unsigned(a and b);
      when others => t <= unsigned(a xor b);
    end case;
  end process;
  y <= std_logic_vector(t);
  sifir <= '1' when t = 0 else '0';
end architecture;
~~~

~r = "0110"~ → ~r(2)~ kazanır, k = "10".
`),
      b("H5 Kalıp: eldeli toplama, karşılaştırma", `
~~~
entity topla is
  port (
    a, b : in std_logic_vector(3 downto 0);
    ci : in std_logic;
    s : out std_logic_vector(3 downto 0);
    co, kucuk_s, kucuk_u : out std_logic);
end entity;
architecture a of topla is
  signal t : unsigned(4 downto 0);
begin
  t <= ('0' & unsigned(a)) + unsigned(b)
       + unsigned'(0 => ci);
  s <= std_logic_vector(t(3 downto 0));
  co <= t(4);
  kucuk_s <= '1' when
    signed(a) < signed(b) else '0';
  kucuk_u <= '1' when
    unsigned(a) < unsigned(b) else '0';
end architecture;
~~~

a = 1000, b = 0111: signed'da a küçük (-8 < 7), unsigned'da b küçük.
`),
      b("H5 process, if, case", `
- Kombinasyonel: okunan **bütün** sinyaller hassasiyet listesinde. Eksikse benzetim ≠ donanım.
- Liste ile ~wait~ birlikte olmaz. Her process başlangıçta bir kez çalışır.
- **if:** öncelikli. **case:** önceliksiz, bütün değerler, sabit seçenek, ~when others =>~; ~'-'~ joker değil; boş dal ~null;~.

**Latch önleme:** her yolda atama ya da başta varsayılan:

~~~
process (en, d) begin
  y <= '0';              -- varsayılan
  if en = '1' then y <= d; end if;
end process;
~~~

Saatli process'te eksik atama latch değil, FF'nin değer tutmasıdır.
`),
      b("H5 Döngüler", `
~for~ donanımda **açılır**, sınırı sabit olmalı; ~i~ bildirilmez, değiştirilmez. ~exit~ döngüden çıkar, ~next~ sonraki tura geçer. ~while~ çoğunlukla testbench'te.

~~~
process (d)
  variable n : integer range 0 to 8;
begin
  n := 0;
  for i in d'range loop
    if d(i) = '1' then n := n + 1; end if;
  end loop;
  say <= n;
end process;
~~~
`),
      b("H5 Flip-flop, reset, kaydırma", `
~~~
-- asenkron: listede rst, önce denetlenir
process (clk, rst) begin
  if rst = '1' then q <= '0';
  elsif rising_edge(clk) then q <= d;
  end if;
end process;
-- senkron: listede yalnızca clk
process (clk) begin
  if rising_edge(clk) then
    if rst = '1' then q <= '0';
    else q <= d; end if;
  end if;
end process;
~~~

Sola kaydıran kayıtçı: ~q <= q(2 downto 0) & din;~
Latch ~en=1~ iken saydam; FF yalnızca kenarda.
`),
      b("H6 Saat ve sayaç", `
T = 1/f: 100 MHz → 10 ns, 50 MHz → 20 ns.

**Mod-N:** 0..N-1 sayar, karşılaştırma **N-1** ile:

~~~
if s = N-1 then s <= (others => '0');
else s <= s + 1; end if;
~~~

- Bit sayısı: 2^b ≥ N. 4 bit sayaç 18 kenar sonra 18 mod 16 = 2.
- Sayacın k. biti saati 2^(k+1)'e böler.
- Sinyal kenardan **sonra** değişir: o kenarda eski değer okunur.
- Üçgen (0..9): yön tepe ve dipten bir adım önce çevrilir (8 ve 1). Periyot 2·9 = 18 saat.
- Tek/çift: ~x(0)~. İşaretli küçük: ~signed(a) < signed(b)~.
`),
      b("H6 Kalıp: yazmaç, kaydırma, sayaç", `
~~~
entity yazmac is
  port (clk, rst, en : in std_logic;
    yukle, din : in std_logic;
    d : in std_logic_vector(3 downto 0);
    q : out std_logic_vector(3 downto 0));
end entity;
architecture a of yazmac is
  signal r : std_logic_vector(3 downto 0);
begin
  process (clk) begin
    if rising_edge(clk) then
      if rst = '1' then r <= "0000";
      elsif yukle = '1' then r <= d;
      elsif en = '1' then
        r <= r(2 downto 0) & din;
      end if;
    end if;
  end process;
  q <= r;
end architecture;

entity yukari_asagi is
  port (clk, rst, yon : in std_logic;
    q : out std_logic_vector(3 downto 0));
end entity;
architecture a of yukari_asagi is
  signal s : unsigned(3 downto 0);
begin
  process (clk, rst) begin
    if rst = '1' then s <= (others => '0');
    elsif rising_edge(clk) then
      if yon = '1' then s <= s + 1;
      else s <= s - 1; end if;
    end if;
  end process;
  q <= std_logic_vector(s);
end architecture;
~~~

din = 1, 0, 1, 1 → 0001, 0010, 0101, 1011. Sağa kaydır: ~r <= din & r(3 downto 1)~. Döndür: ~r(2 downto 0) & r(3)~.
`),
      b("H6 Kalıp: BCD 00-99, izin darbesi", `
~~~
entity bcd is
  port (clk, rst : in std_logic;
    onlar : out unsigned(3 downto 0);
    birler : out unsigned(3 downto 0));
end entity;
architecture a of bcd is
  signal o, r : unsigned(3 downto 0);
  signal say : integer range 0 to 9 := 0;
  signal izin : std_logic;
begin
  izin <= '1' when say = 9 else '0';
  process (clk) begin
    if rising_edge(clk) then
      if rst = '1' then
        o <= x"0"; r <= x"0"; say <= 0;
      else
        if izin = '1' then say <= 0;
        else say <= say + 1; end if;
        if izin = '1' then
          if r = 9 then
            r <= x"0";
            if o = 9 then o <= x"0";
            else o <= o + 1; end if;
          else r <= r + 1; end if;
        end if;
      end if;
    end if;
  end process;
  onlar <= o; birler <= r;
end architecture;
~~~

Yavaşlatmanın sağlıklı yolu: tek saat + **izin darbesi** (burada 10 saatte bir). 100 MHz'den 1 Hz için sınır 99 999 999.
`),
      b("H6 Kalıp: üçgen dalga (0..9..0)", `
~~~
entity ucgen is
  port (clk, rst : in std_logic;
    q : out std_logic_vector(3 downto 0));
end entity;
architecture a of ucgen is
  signal s : unsigned(3 downto 0) := x"0";
  signal yukari : std_logic := '1';
begin
  process (clk) begin
    if rising_edge(clk) then
      if rst = '1' then
        s <= x"0"; yukari <= '1';
      elsif yukari = '1' then
        if s = 8 then yukari <= '0'; end if;
        s <= s + 1;
      else
        if s = 1 then yukari <= '1'; end if;
        s <= s - 1;
      end if;
    end if;
  end process;
  q <= std_logic_vector(s);
end architecture;
~~~
`),
      b("Hata avı", `
| Belirti | Neden |
|---|---|
| Çıkış hep U | başlangıç değeri ya da reset yok |
| Çıkış X | iki sürücü çakışıyor |
| Benzetim ≠ kart | hassasiyet listesi eksik |
| Latch uyarısı | bir yolda atama yok |
| Sayaç bir fazla | N-1 yerine N ile karşılaştırma |
| Değer 1 saat geç | sinyal kenardan sonra güncellenir |
| "multiple drivers" | aynı sinyale iki process |
| Tip uyuşmazlığı | slv, unsigned, integer karıştı |
| Döngü toplamıyor | biriktirici variable değil |
| Pin hatası | XDC'de ad ya da pin eksik |
| "out" okunamıyor | iç sinyal kullan |
`),
    ],
    [
      b("H7 Component", `
~~~
architecture yapi of ust is
  component tam_toplayici
    port (CI, A, B : in std_logic;
          Q, CO : out std_logic);
  end component;
  signal e : std_logic;
begin
  u0 : tam_toplayici port map (  -- adlı
    CI => c0, A => x(0), B => y(0),
    Q => s(0), CO => e);
  u1 : tam_toplayici port map (  -- sırayla
    e, x(1), y(1), s(1), open);
end architecture;
~~~

~=>~ **solu alt devrenin portu**, sağı üstteki sinyal. Kısa yol: ~u : entity work.ad port map (...)~. Generic: ~generic map (N => 8)~, sonra ~port map~. Process içine yazılmaz. n bit toplayıcı: n örnek, n-1 ara elde.
`),
      b("H7 Saat bölücü", `
~~~
if rising_edge(clk) then
  if say = M-1 then
    say <= (others => '0'); c <= not c;
  else say <= say + 1; end if;
end if;
~~~

**M = f_giriş / (2·f_çıkış)**, T_çıkış = 2·M·T_giriş.
100 → 10 MHz: M = 5. M = x"ff", 10 ns: 5100 ns. 8 bitte M = 0 → 256 gibi.
`),
      b("H7 Tam kod: saat bölücü, adres sayacı", `
~~~
entity clock_divider is
  port (clk_in : in std_logic;
    freq_word :
      in std_logic_vector(7 downto 0);
    clk_out : out std_logic);
end entity;
architecture a of clock_divider is
  signal say : unsigned(7 downto 0) := x"00";
  signal c : std_logic := '0';
begin
  process (clk_in) begin
    if rising_edge(clk_in) then
      if say = unsigned(freq_word) - 1 then
        say <= x"00"; c <= not c;
      else say <= say + 1; end if;
    end if;
  end process;
  clk_out <= c;
end architecture;

entity sayici is
  port (clk, reset : in std_logic;
    adim : in std_logic_vector(3 downto 0);
    count :
      out std_logic_vector(9 downto 0));
end entity;
architecture a of sayici is
  signal s : unsigned(9 downto 0);
begin
  process (clk, reset) begin
    if reset = '1' then s <= (others => '0');
    elsif rising_edge(clk) then
      s <= s + unsigned(adim);
    end if;
  end process;
  count <= std_logic_vector(s);
end architecture;
~~~
`),
      b("H7 Sinüs üreteci, ROM", `
clock_divider → sayıcı (adres += adım) → ROM.

**T_sinüs = (derinlik / adım) · 2 · M · T_clk.** 1024, adım 2, M 255, 10 ns: 2,61 ms ≈ 383 Hz.

IP Catalog → Block Memory Generator → Native, **Single Port ROM** → genişlik, derinlik → ~.coe~ → Generate. Portlar: ~clka ena addra douta~. Adres biti = log2(derinlik); kapasite = derinlik · genişlik. Okuma **saatli**: veri en az 1 saat geriden.

~~~
memory_initialization_radix=10;
memory_initialization_vector=0 12 25;
~~~
`),
      b("H7 Tam kod: ROM ve sinüs üreteci", `
~~~
entity rom is
  port (clka, ena : in std_logic;
    addra : in std_logic_vector(9 downto 0);
    douta :
      out std_logic_vector(11 downto 0));
end entity;
architecture a of rom is
  type t is array (0 to 1023)
    of std_logic_vector(11 downto 0);
  constant TABLO : t := (1 => x"00C",
    2 => x"019", others => x"000");
begin
  process (clka) begin
    if rising_edge(clka) then
      if ena = '1' then douta <=
        TABLO(to_integer(unsigned(addra)));
      end if;
    end if;
  end process;
end architecture;

entity sine_generator is
  port (clk, reset : in std_logic;
    freq_word :
      in std_logic_vector(7 downto 0);
    adim : in std_logic_vector(3 downto 0);
    sinus :
      out std_logic_vector(11 downto 0));
end entity;
architecture yapi of sine_generator is
  signal yavas : std_logic;
  signal adres :
    std_logic_vector(9 downto 0);
begin
  u1 : entity work.clock_divider
    port map (clk, freq_word, yavas);
  u2 : entity work.sayici
    port map (yavas, reset, adim, adres);
  u3 : entity work.rom
    port map (clk, '1', adres, sinus);
end architecture;
~~~

~reset = '1'~ kalırsa adres 0'da durur, sinüs hep 0. Hız: ~adim~ büyür → frekans artar; ~freq_word~ büyür → azalır.
`),
      b("H8 Nexys 4 DDR, XDC", `
Yonga ~xc7a100tcsg324-1~, saat 100 MHz (~E3~).

~~~
set_property -dict { PACKAGE_PIN J15
  IOSTANDARD LVCMOS33 }
  [get_ports { sw[0] }];
create_clock -period 10.00 [get_ports {clk}];
~~~

(~set_property~ tek satırda yazılır.) Port adı VHDL ile **aynı**; indis ~[ ]~ ile; yorum ~#~.

sw0-7: J15 L16 M13 R15 R17 T18 U18 R13

led0-7: H17 K15 J13 N14 R18 V17 U17 U16
`),
      b("H8 Testbench", `
Boş entity → DUT → sinyaller → uyaran. Sentezlenmez.

~~~
entity tb is end entity;
architecture sim of tb is
  signal clk, y : std_logic := '0';
  signal rst : std_logic;
  signal x : std_logic_vector(3 downto 0);
begin
  uut : entity work.dut
    port map (clk, rst, x, y);
  clk <= not clk after 5 ns; -- T = 10 ns
  rst <= '1', '0' after 25 ns;
  process begin
    for i in 0 to 15 loop
      x <= std_logic_vector(
        to_unsigned(i, 4));
      wait for 10 ns;
      assert y = '1' report "hata"
        severity error;
    end loop;
    wait;  -- dur
  end process;
end architecture;
~~~

- ~after~ süreleri atama anından ölçülür, toplanmaz. Saatin ilk değeri şart.
- ~wait for t~ | ~wait until k~ | ~wait until k for t~ (zaman aşımı) | ~wait on a, b~ | ~wait~
- ~wait until a='1'~: a zaten 1 ise **yeni değişim** bekler.
- ~assert~ koşul **yanlışsa** mesaj basar.
- n bit giriş = 2^n durum. fs < ps < ns < us < ms < sec.
`),
      b("H8 Tam kod: D latch ve testbench'i", `
~~~
entity d_latch is
  port (in_en, in_giris : in std_logic;
    out_cikis : out std_logic);
end entity;
architecture a of d_latch is
begin
  process (in_en, in_giris) begin
    if in_en = '1' then
      out_cikis <= in_giris;
    end if;
  end process;
end architecture;

entity tb_latch is end entity;
architecture sim of tb_latch is
  signal en, d, q : std_logic := '0';
begin
  uut : entity work.d_latch
    port map (en, d, q);
  process begin
    en <= '1'; wait for 100 ns;
    en <= '0'; wait for 120 ns;
    en <= '1'; wait;
  end process;
  d <= '0', '1' after 101 ns;
end architecture;
~~~

q: 0-220 ns arası 0 (100'den sonra kilitli), 220'den sonra 1.

**wait çözümlü:** ~wait for 20 ns; wait until x='1' for 50 ns; wait for 10 ns;~ x 30'da 1 olur → 40 ns. Hiç olmazsa 20+50+10 = 80 ns.

**after çözümlü:** ~x <= '0', '1' after 30 ns, '0' after 50 ns;~ darbe 20 ns sürer.
`),
      b("H10 for generate", `
~~~
e(0) <= c_in;      -- e: n+1 eleman
g : for i in 0 to n-1 generate
  u : entity work.tam_toplayici
    port map (e(i), a(i), b(i),
              s(i), e(i+1));
end generate g;
c_out <= e(n);
~~~

| | loop | generate |
|---|---|---|
| Yeri | process, function | mimari gövdesi |
| Deyim | sıralı | eşzamanlı |
| port map | hayır | **evet** |
| Etiket | isteğe bağlı | **zorunlu** |

İki n bitlik girişi tarama: 2^(2n) çift (n=4: 256).
`),
      b("H10 Tam kod: n bit toplayıcı ve tarama", `
~~~
entity tt is
  port (ci, a, b : in std_logic;
    s, co : out std_logic);
end entity;
architecture a of tt is
begin
  s <= a xor b xor ci;
  co <= (a and b) or (ci and (a xor b));
end architecture;

entity nbit is
  generic (n : integer := 8);
  port (ci : in std_logic;
    a, b : in std_logic_vector(n-1 downto 0);
    s : out std_logic_vector(n-1 downto 0);
    co : out std_logic);
end entity;
architecture yapi of nbit is
  signal e : std_logic_vector(n downto 0);
begin
  e(0) <= ci; co <= e(n);
  g : for i in 0 to n-1 generate
    u : entity work.tt port map
      (e(i), a(i), b(i), s(i), e(i+1));
  end generate;
end architecture;

entity tb_nbit is end entity;
architecture sim of tb_nbit is
  constant N : integer := 4;
  signal a, b, s :
    std_logic_vector(N-1 downto 0);
  signal co : std_logic;
begin
  uut : entity work.nbit generic map (n => N)
    port map ('0', a, b, s, co);
  process
    variable t :
      std_logic_vector(2*N-1 downto 0);
  begin
    for i in 0 to 2**(2*N) - 1 loop
      t := std_logic_vector(
        to_unsigned(i, 2*N));
      a <= t(2*N-1 downto N);
      b <= t(N-1 downto 0);
      wait for 10 ns;
      assert unsigned(co & s) =
        resize(unsigned(a), N+1)
        + unsigned(b)
        report "hata" severity error;
    end loop;
    wait;
  end process;
end architecture;
~~~

1101 + 0011 = 0000, elde 1. 1111 + 1000 = 0111, elde 1. 1100 + 0100 = 0000, elde 1.

**XOR zinciri:** ~v(0)='1'; v(i+1) <= v(i) xor s(i)~; s = 0001 → v = 00001; s = 0110 → v = 11011.
`),
      b("H10 function, record", `
~~~
function tek_mi(v : std_logic_vector)
  return std_logic is
  variable p : std_logic := '0';
begin
  for i in v'range loop
    p := p xor v(i);
  end loop;
  return p;       -- 1'ler tekse '1'
end function;
~~~

Tek değer döndürür, parametreleri yalnızca giriş, ~wait~ yok. Çok sonuç: ~type r_t is record a, b : integer; end record;~ → ~r.a~. Çıkış parametresi: ~procedure~.

**Çift eşlik:** eşlik biti = verinin XOR'u; hata = bütün bitlerin XOR'u. İki bit hatasını görmez.
`),
      b("H10 Tam kod: eşlik ve record", `
~~~
entity parity_check is
  port (
    data : in std_logic_vector(7 downto 0);
    hata : out std_logic);
end entity;
architecture a of parity_check is
  function ParityCheck
    (d : std_logic_vector(7 downto 0))
    return std_logic is
    variable p : std_logic := '0';
  begin
    for i in 1 to 7 loop
      p := p xor d(i);
    end loop;
    if p = d(0) then return '0';
    else return '1'; end if;
  end function;
  type sonuc_t is record
    toplam, fark : integer;
  end record;
  function f (a, b : integer)
    return sonuc_t is
    variable r : sonuc_t;
  begin
    r.toplam := a + b;
    r.fark := a - b;
    return r;
  end function;
begin
  hata <= ParityCheck(data);
end architecture;
~~~

01101010 → dört 1, hata 0. 01101011 → beş 1, hata 1. f(7, 10) = (17, -3).
`),
      b("H11 Durum makineleri", `
Gelecek durum mantığı → durum yazmacı → çıkış mantığı.

| | Moore | Mealy |
|---|---|---|
| Çıkış | durum | durum + giriş |
| Değişim | saat kenarında | giriş değişince |
| Durum sayısı | çok | az |

~~~
type t is (zero, edge, one);
signal d, ds : t;
...
process (clk, rst) begin
  if rst = '1' then d <= zero;
  elsif rising_edge(clk) then d <= ds;
  end if;
end process;
process (d, x) begin
  ds <= d; tick <= '0';  -- latch önler
  case d is
    when zero =>
      if x='1' then ds <= edge; end if;
    when edge => tick <= '1';
      if x='1' then ds <= one;
      else ds <= zero; end if;
    when one =>
      if x='0' then ds <= zero; end if;
  end case;
end process;
~~~

**Kenar:** Moore 3 durum, tick tam 1 saat. Mealy 2 durum (~zero~'da x=1 → tick), hemen başlar, ilk kenarda biter.

**1101 (Moore, 5 durum):**

| Durum | 0 | 1 |
|---|---|---|
| - | - | 1 |
| 1 | - | 11 |
| 11 | 110 | **11** |
| 110 | - | 1101 |
| 1101 (z=1) | - | **11** |

FF sayısı: ikili ⌈log2 n⌉, one-hot n.

**Çamaşır:** BSL 00→YK, 01→DRL, 10→SKM; YK 01→DRL; DRL 10→SKM; SKM 11→SON (f=1, Mealy); SON→BSL.
`),
      b("H11 Tam kod: Mealy kenar yakalayıcı", `
~~~
entity kenar_mealy is
  port (clk, rst, level : in std_logic;
    tick : out std_logic);
end entity;
architecture a of kenar_mealy is
  type t is (zero, one);
  signal d, ds : t;
begin
  process (clk, rst) begin
    if rst = '1' then d <= zero;
    elsif rising_edge(clk) then d <= ds;
    end if;
  end process;
  process (d, level) begin
    ds <= d; tick <= '0';
    case d is
      when zero =>
        if level = '1' then
          ds <= one; tick <= '1';
        end if;
      when one =>
        if level='0' then ds <= zero; end if;
    end case;
  end process;
end architecture;
~~~

**Zaman:** kenarlar 1025, 1035 ns; level 1020'de 1 → Mealy tick 1020-1025, Moore tick 1025-1035. İki kenar arasındaki kısa darbeyi Moore görmez, Mealy gösterir.
Düğme: 2 FF ile eşzamanla → sıçramayı süz → kenar ara.
`),
      b("H11 Tam kod: 1101 yakalayıcı (Moore)", `
~~~
entity dizi1101 is
  port (clk, rst, x : in std_logic;
    z : out std_logic);
end entity;
architecture a of dizi1101 is
  type t is (Zero, One, OneOne, OneOneZero,
             OneOneZeroOne);
  signal d, ds : t;
begin
  process (clk, rst) begin
    if rst = '1' then d <= Zero;
    elsif rising_edge(clk) then d <= ds;
    end if;
  end process;
  process (d, x) begin
    ds <= Zero;
    case d is
      when Zero =>
        if x='1' then ds <= One; end if;
      when One =>
        if x='1' then ds <= OneOne; end if;
      when OneOne =>
        if x='1' then ds <= OneOne;
        else ds <= OneOneZero; end if;
      when OneOneZero => if x='1' then
        ds <= OneOneZeroOne; end if;
      when OneOneZeroOne =>
        if x='1' then ds <= OneOne; end if;
    end case;
  end process;
  z <= '1' when d = OneOneZeroOne else '0';
end architecture;
~~~

0101100111101 → 13. bitte 1 kez. 1101101 → 2 kez (örtüşen). Ok kuralı: "gelenlerin sonu, aranan dizinin hangi başına uyuyor?"
`),
      b("H11 Tam kod: çamaşır makinesi", `
~~~
entity camasir is
  port (clk, rst : in std_logic;
    A : in std_logic_vector(1 downto 0);
    f : out std_logic);
end entity;
architecture a of camasir is
  type t is (BSL, YK, DRL, SKM, SON);
  signal d, ds : t;
begin
  process (clk, rst) begin
    if rst = '1' then d <= BSL;
    elsif rising_edge(clk) then d <= ds;
    end if;
  end process;
  process (d, A) begin
    ds <= d; f <= '0';
    case d is
      when BSL => case A is
          when "00" => ds <= YK;
          when "01" => ds <= DRL;
          when "10" => ds <= SKM;
          when others => null;
        end case;
      when YK =>
        if A = "01" then ds <= DRL; end if;
      when DRL =>
        if A = "10" then ds <= SKM; end if;
      when SKM => if A = "11" then
          ds <= SON; f <= '1'; end if;
      when SON => ds <= BSL;
    end case;
  end process;
end architecture;
~~~
`),
      b("Çözümlü hesaplar", `
- **100 MHz → 1 kHz:** M = 10^8 / (2·10^3) = 50 000; sayaç 0..49 999, 16 bit.
- **freq_word = x"0A", T = 20 ns:** 2·10·20 = 400 ns = 2,5 MHz.
- **Sinüs, adım 4:** bir tur 1024/4 = 256 saat.
- **Sayaç adım 3, 5 kenar:** 3, 6, 9, 12, 15.
- **ROM 4096 × 8:** 12 adres biti, 32 768 bit.
- **3 bit giriş, 20 ns arayla:** 8 · 20 = 160 ns.
- **8 bit toplayıcı taraması:** 2^16 = 65 536 çift.
- **Sayaç 37 → a, b (4+4 bit):** 0010 0101, a = 2, b = 5.
- **5 durum:** ikili 3 FF, one-hot 5 FF.
- **Moore tick:** level 20 ns, kenarlar 5, 15, 25, 35 → tick 25-35. Mealy: 20-25.
`),
      b("Durum makinesi yazarken", `
1. Durumları çiz: her biri "şimdiye kadar ne görüldü?" sorusunun cevabı.
2. ~type~ ile sayım tipi, iki sinyal: şimdiki ve sonraki.
3. Yazmaç process'i: reset, sonra kenar.
4. Mantık process'i: listede durum + girişler, başta varsayılanlar, her durum bir ~when~.
5. Çıkış yalnız duruma bağlıysa Moore, ~if giriş~ içindeyse Mealy.
6. Testbench: her oktan en az bir kez geç.
`),
    ],
  ],
};
