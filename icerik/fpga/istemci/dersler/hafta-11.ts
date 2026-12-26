import { UST, md, type Ders } from "../../../../src/dersler/tipler";

export const HAFTA_11: Ders = {
  hafta: 11,
  baslik: "Sonlu durum makineleri",
  ozet: "Moore ve Mealy farkı, durum makinesinin güvenli yazımı ve üç uygulama: kenar tespiti, 1101 yakalama, çamaşır makinesi.",
  bolumler: [
    {
      baslik: "Moore ve Mealy",
      metin: md(`
**Neden önemli?** 5. haftada bir durum makinesi kurmuştun. Şimdi aynı işi yapan iki farklı mimariyi karşılaştırıyoruz; seçim, çıkışın **ne zaman** değiştiğini belirler.

Her sonlu durum makinesi (FSM) üç parçadan oluşur:

1. **Gelecek durum mantığı:** şimdiki duruma ve girişe bakıp sıradaki durumu bulur (kombinasyonel).
2. **Durum yazmacı:** saat kenarında yeni duruma geçer (flip-flop'lar).
3. **Çıkış mantığı:** çıkışı üretir (kombinasyonel).

Tek fark üçüncü parçanın neye baktığıdır:

[[G-H11-01]]

| | Moore | Mealy |
|---|---|---|
| Çıkış neye bağlı? | yalnızca duruma | duruma ve girişe |
| Çıkış ne zaman değişir? | saat kenarından sonra | giriş değişince hemen |
| Durum sayısı | genellikle daha çok | genellikle daha az |
| Girişteki kıpırtı | çıkışa yansımaz | çıkışa yansır |

> **Çözümlü örnek:** Beş durumlu bir makine için kaç flip-flop gerekir?
>
> 1. İkili (binary) kodlama: 2² = 4 < 5 ≤ 2³ = 8. Üç flip-flop.
> 2. One-hot kodlama: her duruma bir tane, beş flip-flop. Daha çok flip-flop, daha basit mantık; FPGA'da flip-flop bol olduğu için araçlar bunu sık seçer.

> **Sık hata:** "Mealy daha hızlı, öyleyse daha iyi" demek. Mealy çıkışının süresi girişin zamanlamasına bağlıdır; çok kısa bir darbe olabilir. Çıkış başka bir saatli devreye temiz gitmeliyse Moore daha güvenlidir.
`),
      dene: ["h11-moore-cikis", "h11-durum-biti"],
    },
    {
      baslik: "Durum makinesini güvenli yazmak",
      metin: md(`
**Neden önemli?** Durum makinelerinde en sık görülen hata istenmeden oluşan latch'tir. Tek satırlık bir alışkanlıkla önlenir.

Yaygın yazım iki process'tir: biri durum yazmacı, öbürü gelecek durum ve çıkış.

~~~
type durum_t is (zero, edge, one);
signal simdiki, sonraki : durum_t;
...
yazmac : process (clk, reset)
begin
  if reset = '1' then
    simdiki <= zero;
  elsif rising_edge(clk) then
    simdiki <= sonraki;
  end if;
end process;

mantik : process (simdiki, level)
begin
  sonraki <= simdiki;   -- varsayılan: yerinde kal
  tick    <= '0';       -- varsayılan: çıkış 0
  case simdiki is
    when zero =>
      if level = '1' then sonraki <= edge; end if;
    ...
  end case;
end process;
~~~

**Baştaki iki varsayılan atama** önemlidir. Kombinasyonel process'te bir yolda atama yapılmazsa sinyal eski değerini tutmak zorunda kalır ve sentez **latch** üretir. Varsayılan atama her yola bir değer verir; ~case~ içinde yalnızca değişenleri yazarsın.

Yazarken dört denetim:

1. Kombinasyonel process'in hassasiyet listesinde **durum ve bütün girişler** var mı?
2. ~case~'den önce varsayılanlar yazıldı mı?
3. Reset bilinen bir duruma götürüyor mu?
4. Diyagramdaki her durum bir ~when~ dalı mı? Sayım tipinde bütün değerler yazıldıysa ~when others~ gerekmez.

> **Çözümlü örnek:** ~when A => if x = '1' then sonraki <= B; end if;~ yazılmış, varsayılan atama yok. x = 0 iken ne olur?
>
> 1. x = 0 yolunda ~sonraki~'ye atama yok.
> 2. ~sonraki~ önceki değerini tutar: latch. O değer A olmayabilir.
> 3. Başa ~sonraki <= simdiki;~ eklenince x = 0'da A'da kalınır.

> **Dikkat:** Her şeyi tek bir **saatli** process'te yazarsan (5. haftadaki gibi) latch sorunu çıkmaz, çünkü değer tutma işini flip-flop yapar. Ama o process'te atanan çıkışlar da yazmaçlı olur ve bir saat geç gelir.

Benzetimde iki sürüm yan yana: ~s_hatali~ varsayılansız, ~s_dogru~ varsayılanlı. İkisinin ayrıldığı yeri bul.
`),
      sim: {
        top: "tb",
        sure: "120ns",
        gorev: "Hatalı process'e varsayılan atamayı ekle ve iki durumun hep aynı kaldığını doğrula.",
        kod: `${UST}
entity tb is
end entity;

architecture sim of tb is
  type durum_t is (A, B, C);
  signal s_hatali, n_hatali : durum_t := A;
  signal s_dogru, n_dogru   : durum_t := A;
  signal clk, x : std_logic := '0';
begin
  clk <= not clk after 5 ns when now < 110 ns;
  -- 32 ns'de iki kenar arasinda kisa bir darbe var
  x <= '0', '1' after 32 ns, '0' after 33 ns, '1' after 62 ns;

  process (clk)
  begin
    if rising_edge(clk) then
      s_hatali <= n_hatali;
      s_dogru  <= n_dogru;
    end if;
  end process;

  -- varsayilan yok: x = 0 iken n_hatali eski degerini tutar (latch)
  hatali : process (s_hatali, x)
  begin
    case s_hatali is
      when A => if x = '1' then n_hatali <= B; end if;
      when B => if x = '1' then n_hatali <= C; end if;
      when C => null;
    end case;
  end process;

  dogru : process (s_dogru, x)
  begin
    n_dogru <= s_dogru;
    case s_dogru is
      when A => if x = '1' then n_dogru <= B; end if;
      when B => if x = '1' then n_dogru <= C; end if;
      when C => null;
    end case;
  end process;

  process (s_hatali, s_dogru)
  begin
    if s_hatali /= s_dogru then
      report "durumlar ayrildi: hatali " & durum_t'image(s_hatali)
        & ", dogru " & durum_t'image(s_dogru);
    end if;
  end process;
end architecture;
`,
      },
      dene: ["h11-yazmac"],
    },
    {
      baslik: "Uygulama: kenar tespiti",
      metin: md(`
**Neden önemli?** Bir düğmeye basınca sayaç **bir** artmalıdır. Düğme saniyelerce basılı kalsa da devrenin tek bir darbe görmesi gerekir. Kenar yakalayıcı, 0'dan 1'e geçişi tek darbeye (~tick~) çevirir.

[[G-H11-02]]

- **Moore, 3 durum:** ~zero~ (giriş 0), ~edge~ (kenar yakalandı, tick = 1), ~one~ (giriş 1'de bekliyor). ~edge~'de kalınmaz: giriş 1 ise ~one~'a, 0 ise ~zero~'ya gidilir. Darbe tam **bir saat periyodu** sürer.
- **Mealy, 2 durum:** ~zero~ durumunda giriş 1 olduğu an tick = 1. Sonraki kenarda ~one~'a geçilir ve tick 0 olur. Darbe hemen başlar ama **bir periyottan kısadır**.

Aynı giriş için iki çıkış:

[[G-H11-03]]

> **Çözümlü örnek:** Saat kenarları 1025, 1035, 1045 ns'de. Giriş 1020 ns'de 1 oluyor. İki tick ne zaman 1'dir?
>
> 1. Mealy: 1020 ns'de başlar, 1025 ns'deki kenarda biter: 5 ns.
> 2. Moore: 1025 ns'de ~edge~'e geçer, 1035 ns'de çıkar: 10 ns.

> **Sık hata:** Düğmeyi doğrudan bu devreye bağlamak. Düğmenin sinyali saatle eşzamanlı değildir ve basılırken sıçrar. Önce iki flip-flop'la eşzamanlanır, ardından sıçrama süzülür (debounce), en son kenar aranır.
`),
      sim: {
        top: "tb",
        sure: "150ns",
        gorev: "level'a iki saat kenarı arasında kalan 3 ns'lik bir darbe ekle. Hangi tick bunu görüyor?",
        kod: `${UST}
entity kenar is
  port (
    clk, reset, level        : in  std_logic;
    moore_tick, mealy_tick   : out std_logic
  );
end entity;

architecture rtl of kenar is
  type moore_t is (zero, edge, one);
  type mealy_t is (zero, one);
  signal mo, mo_sonraki : moore_t;
  signal me, me_sonraki : mealy_t;
begin
  process (clk, reset)
  begin
    if reset = '1' then
      mo <= zero;
      me <= zero;
    elsif rising_edge(clk) then
      mo <= mo_sonraki;
      me <= me_sonraki;
    end if;
  end process;

  moore : process (mo, level)
  begin
    mo_sonraki <= mo;
    moore_tick <= '0';
    case mo is
      when zero =>
        if level = '1' then mo_sonraki <= edge; end if;
      when edge =>
        moore_tick <= '1';
        if level = '1' then mo_sonraki <= one; else mo_sonraki <= zero; end if;
      when one =>
        if level = '0' then mo_sonraki <= zero; end if;
    end case;
  end process;

  mealy : process (me, level)
  begin
    me_sonraki <= me;
    mealy_tick <= '0';
    case me is
      when zero =>
        if level = '1' then
          me_sonraki <= one;
          mealy_tick <= '1';
        end if;
      when one =>
        if level = '0' then me_sonraki <= zero; end if;
    end case;
  end process;
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal clk, level : std_logic := '0';
  signal reset : std_logic := '1';
  signal moore_tick, mealy_tick : std_logic;
begin
  uut : entity work.kenar port map (clk, reset, level, moore_tick, mealy_tick);
  clk   <= not clk after 5 ns when now < 140 ns;
  reset <= '0' after 12 ns;
  level <= '0', '1' after 30 ns, '0' after 70 ns, '1' after 100 ns;
end architecture;
`,
      },
      dene: ["h11-mealy-cikis", "h11-edge-sifir"],
    },
    {
      baslik: "Uygulama: 1101 dizisini yakalamak",
      metin: md(`
**Neden önemli?** Seri haberleşmede alıcı, paketin nerede başladığını belirli bir bit dizisini görerek anlar. Bu iş bir durum makinesidir.

Beşinci haftadaki "101" makinesinin yöntemi aynen geçerli: **her durum, dizinin ne kadarının görüldüğünü söyler.** 1101 için beş durum gerekir ve çıkış yalnızca sonuncuda 1'dir (Moore):

[[G-H11-04]]

| Durum | Görülen | 0 gelirse | 1 gelirse |
|---|---|---|---|
| ~Zero~ | hiç | ~Zero~ | ~One~ |
| ~One~ | 1 | ~Zero~ | ~OneOne~ |
| ~OneOne~ | 11 | ~OneOneZero~ | ~OneOne~ |
| ~OneOneZero~ | 110 | ~Zero~ | ~OneOneZeroOne~ |
| ~OneOneZeroOne~ | 1101 (çıkış 1) | ~Zero~ | ~OneOne~ |

İki ok üzerinde dur:

- ~OneOne~'da **1 gelirse yerinde kalınır.** "111"in son iki biti yine "11"dir.
- ~OneOneZeroOne~'dan **1 gelirse ~OneOne~'a gidilir.** Dizinin son 1'i ile yeni 1, sonraki dizinin başı olabilir. Örtüşen diziler böyle yakalanır.

> **Çözümlü örnek:** 1, 1, 1, 0, 1, 0 geliyor. Durumlar nasıl ilerler?
>
> 1. One, OneOne, OneOne (üçüncü 1'de beklenir).
> 2. 0: OneOneZero. 1: OneOneZeroOne, çıkış 1.
> 3. 0: "11010"un sonu "10", işe yarar bir baş değil: Zero.

> **Sık hata:** Yanlış bit gelince her zaman başa dönmek. ~OneOne~'da 1 gelince ~Zero~'ya dönen makine "11101" içindeki 1101'i kaçırır.
`),
      sim: {
        top: "tb",
        sure: "180ns",
        gorev: "OneOneZeroOne durumundan 1 gelince One'a gidecek şekilde değiştir. dizi'yi \"1101101\" ile başlatıp kaç tane bulunduğunu karşılaştır.",
        kod: `${UST}
entity dizi1101 is
  port (clk, reset, s_in : in std_logic; s_out : out std_logic);
end entity;

architecture rtl of dizi1101 is
  type durum_t is (Zero, One, OneOne, OneOneZero, OneOneZeroOne);
  signal simdiki, sonraki : durum_t := Zero;
begin
  process (clk, reset)
  begin
    if reset = '1' then
      simdiki <= Zero;
    elsif rising_edge(clk) then
      simdiki <= sonraki;
    end if;
  end process;

  process (simdiki, s_in)
  begin
    sonraki <= Zero;
    case simdiki is
      when Zero          => if s_in = '1' then sonraki <= One; end if;
      when One           => if s_in = '1' then sonraki <= OneOne; end if;
      when OneOne        =>
        if s_in = '1' then sonraki <= OneOne; else sonraki <= OneOneZero; end if;
      when OneOneZero    => if s_in = '1' then sonraki <= OneOneZeroOne; end if;
      when OneOneZeroOne => if s_in = '1' then sonraki <= OneOne; end if;
    end case;
  end process;

  s_out <= '1' when simdiki = OneOneZeroOne else '0';
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal clk, s_in, s_out : std_logic := '0';
  signal reset : std_logic := '1';
begin
  uut : entity work.dizi1101 port map (clk, reset, s_in, s_out);
  clk <= not clk after 5 ns when now < 170 ns;

  process
    constant dizi : std_logic_vector(1 to 13) := "0101100111101";
  begin
    wait until falling_edge(clk);
    reset <= '0';
    for i in dizi'range loop
      s_in <= dizi(i);
      wait until falling_edge(clk);
      if s_out = '1' then
        report "1101 bulundu, bit " & integer'image(i);
      end if;
    end loop;
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h11-1101-oneone"],
    },
    {
      baslik: "Uygulama: çamaşır makinesi",
      metin: md(`
**Neden önemli?** Gerçek cihazların kumandası da böyle yazılır: her aşama bir durum, her düğme ya da algılayıcı bir geçiş koşuludur.

Makinenin beş durumu var: ~BSL~ (başla), ~YK~ (yıka), ~DRL~ (durula), ~SKM~ (sık), ~SON~. 2 bitlik ~A~ girişi hangi adıma geçileceğini söyler:

[[G-H11-05]]

| Durum | Geçiş koşulu | Yeni durum |
|---|---|---|
| ~BSL~ | "00" / "01" / "10" | ~YK~ / ~DRL~ / ~SKM~ |
| ~YK~ | "01" | ~DRL~ |
| ~DRL~ | "10" | ~SKM~ |
| ~SKM~ | "11" | ~SON~, geçişte f = 1 |
| ~SON~ | koşulsuz | ~BSL~ |

Başlangıçtan doğrudan durulamaya ya da sıkmaya geçilebilir; kısa programlar böyle çalışır.

**f çıkışı Mealy'dir:** hem durumun ~SKM~ hem de girişin "11" olması gerekir. ~SON~ durumunda 1 olsaydı Moore olurdu ve bir saat sonra gelirdi.

> **Çözümlü örnek:** BSL'de A = "10", sonra "10", "11", "00" geliyor. Durumlar?
>
> 1. "10": SKM (yıkama ve durulama atlandı).
> 2. "10": koşul "11" değil, SKM'de kalır.
> 3. "11": f = 1, SON.
> 4. "00": SON'dan koşulsuz BSL.

> **Sık hata:** ~if A = "01" then f <= '0'; dSonra <= DRL; end if;~ yazıp öbür durumları boş bırakmak. ~f~ ve ~dSonra~ için latch oluşur. Çözüm yine baştaki varsayılanlardır.
`),
      sim: {
        top: "tb",
        sure: "120ns",
        gorev: "f'yi Moore yap: yalnızca SON durumunda 1 olsun. Darbenin ne kadar kaydığını dalgadan ölç.",
        kod: `${UST}
entity camasir is
  port (
    clk, rst : in  std_logic;
    A        : in  std_logic_vector(1 downto 0);
    f        : out std_logic
  );
end entity;

architecture rtl of camasir is
  type durum_t is (BSL, YK, DRL, SKM, SON);
  signal dSimdi, dSonra : durum_t := BSL;
begin
  process (clk, rst)
  begin
    if rst = '1' then
      dSimdi <= BSL;
    elsif rising_edge(clk) then
      dSimdi <= dSonra;
    end if;
  end process;

  process (dSimdi, A)
  begin
    dSonra <= dSimdi;
    f <= '0';
    case dSimdi is
      when BSL =>
        case A is
          when "00"   => dSonra <= YK;
          when "01"   => dSonra <= DRL;
          when "10"   => dSonra <= SKM;
          when others => null;
        end case;
      when YK  => if A = "01" then dSonra <= DRL; end if;
      when DRL => if A = "10" then dSonra <= SKM; end if;
      when SKM =>
        if A = "11" then
          dSonra <= SON;
          f <= '1';
        end if;
      when SON => dSonra <= BSL;
    end case;
  end process;
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal clk : std_logic := '0';
  signal rst : std_logic := '1';
  signal A   : std_logic_vector(1 downto 0) := "11";
  signal f   : std_logic;
begin
  uut : entity work.camasir port map (clk, rst, A, f);
  clk <= not clk after 5 ns when now < 110 ns;
  rst <= '0' after 12 ns;
  -- tam program: yika, durula, sik, son
  A <= "11", "00" after 20 ns, "01" after 40 ns, "10" after 60 ns, "11" after 80 ns;
end architecture;
`,
      },
      dene: ["h11-camasir-yol"],
    },
  ],
  test: ["h11-durum-sayisi", "h11-varsayilan", "h11-moore-zaman", "h11-mealy-zaman", "h11-kisa-darbe", "h11-1101-slayt", "h11-1101-ortusme", "h11-camasir-f", "h11-camasir-latch"],
};
