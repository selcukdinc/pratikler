import { UST, md, type Ders } from "../../../../src/dersler/tipler";

export const HAFTA_8: Ders = {
  hafta: 8,
  baslik: "Nexys 4 kartı ve testbench",
  ozet: "Portları kartın pinlerine bağlamak ve tasarımı karta yüklemeden önce benzetimde sınamak.",
  bolumler: [
    {
      baslik: "Karta bağlanmak: kısıt dosyası (XDC)",
      metin: md(`
**Neden önemli?** VHDL kodu ~led(0)~ adında bir çıkıştan söz eder ama bunun karttaki hangi LED olduğunu bilmez. Bu bağı **kısıt dosyası** (constraint, ~.xdc~) kurar.

Derste kullanılan kart **Nexys 4 DDR**'dir (yeni adı Nexys A7). Üstünde Artix-7 ailesinden ~xc7a100tcsg324-1~ yongası, 100 MHz saat, 16 anahtar ve 16 LED vardır.

Kart üreticisi bütün bağlantıları içeren bir **ana XDC dosyası** verir. Satırlar ~#~ ile yorum halindedir; kullanacaklarını açarsın:

~~~
set_property -dict { PACKAGE_PIN J15 IOSTANDARD LVCMOS33 } [get_ports { sw[0] }];
set_property -dict { PACKAGE_PIN H17 IOSTANDARD LVCMOS33 } [get_ports { led[0] }];
~~~

- ~PACKAGE_PIN~: yonganın fiziksel bacağı.
- ~IOSTANDARD LVCMOS33~: pinin gerilim standardı (3,3 V).
- ~get_ports~: entity'deki port. **Ad birebir aynı olmalıdır**; indis XDC'de köşeli ayraçla yazılır.

[[G-H8-01]]

İlk sekiz anahtar ve LED'in pinleri:

| Sıra | Anahtar (sw) | LED (led) |
|---|---|---|
| 0 | J15 | H17 |
| 1 | L16 | K15 |
| 2 | M13 | J13 |
| 3 | R15 | N14 |
| 4 | R17 | R18 |
| 5 | T18 | V17 |
| 6 | U18 | U17 |
| 7 | R13 | U16 |

Saat kullanan tasarımda E3 pinindeki saatin **periyodu** da yazılır; zamanlama analizi buna göre yapılır:

~~~
create_clock -add -name sys_clk_pin -period 10.00 -waveform {0 5} [get_ports {CLK100MHZ}];
~~~

> **Çözümlü örnek:** Entity'de ~giris : in std_logic_vector(1 downto 0)~ ve ~cikis : out std_logic~ var. Girişler ilk iki anahtara, çıkış ilk LED'e bağlanacak. XDC'de neler değişir?
>
> 1. J15 satırında ~sw[0]~ yerine ~giris[0]~, L16 satırında ~giris[1]~ yazılır.
> 2. H17 satırında ~led[0]~ yerine ~cikis~ yazılır; tek bitlik portun indisi yoktur.
> 3. Üç satırın başındaki ~#~ kaldırılır, kalanlar yorum kalır.

> **Sık hata:** Portu VHDL'de yeniden adlandırıp XDC'yi güncellememek. Kısıt eşleşmeyince port pinsiz kalır ve bitstream üretimi hata verir.

Karta yüklemeden önce davranışı benzetimde sınamak gerekir; sonraki bölümlerin konusu bu.
`),
      dene: ["h8-xdc-satir", "h8-xdc-yorum"],
    },
    {
      baslik: "Testbench'in yapısı",
      metin: md(`
**Neden önemli?** Sentez ve yükleme dakikalar sürer, kartta iç sinyalleri görmek zordur. **Testbench**, tasarımın girişlerini sürüp çıkışlarını izleyen bir VHDL kodudur; hatayı saniyeler içinde gösterir.

Testbench üç işi yapar:

[[G-H8-02]]

1. **Uyaran** (stimulus): girişleri üretir.
2. **Sınanan tasarım** (DUT): bileşen olarak örneklenir.
3. **Çıkış denetleyicisi** (output checker): sonucu beklenenle karşılaştırır. Küçük tasarımlarda bu iş dalga ekranına bakılarak yapılır.

Yazımı dört adımdır:

1. **Boş entity:** ~entity tb is end entity;~. Testbench en üst seviyedir, dışarıya portu yoktur.
2. DUT'un ~component~ bildirimi (ya da doğrudan ~entity work.ad~).
3. DUT'un her portu için bir ~signal~.
4. ~port map~ ve uyaranı üreten process'ler.

Testbench **sentezlenmez**. Bu yüzden donanım karşılığı olmayan ~after~, ~wait for~, ~report~ gibi deyimler burada serbesttir.

> **Çözümlü örnek:** D latch: ~in_en = '1'~ iken çıkış girişi izler, ~'0'~ iken son değeri tutar. İzin 0-50 ns arası 1, 50-110 ns arası 0, sonra 1; giriş 50 ns'den sonra 1. Çıkış ne yapar?
>
> 1. 0-50 ns: latch açık, giriş 0: çıkış 0.
> 2. 50-110 ns: latch kapalı; giriş 1 olsa da çıkış 0'da kalır.
> 3. 110 ns: latch açılır, çıkış 1 olur.

> **Sık hata:** Testbench'te DUT'un girişine başlangıç değeri vermemek. Sinyal ~'U'~ ile başlar ve çıkış da ~'U'~ olur; dalga ekranında kırmızı ya da "bilinmeyen" görünür.

Benzetim bu D latch'i sınıyor. İki uyaran ayrı process'lerde ve aynı anda çalışıyor.
`),
      sim: {
        top: "tb_d_latch",
        sure: "200ns",
        gorev: "in_giris'i 80 ns'de yeniden '0' yap. Çıkışın bundan etkilenip etkilenmeyeceğini önce tahmin et.",
        kod: `${UST}
entity d_latch is
  port (
    in_en, in_giris : in  std_logic;
    out_cikis       : out std_logic
  );
end entity;

architecture rtl of d_latch is
begin
  process (in_en, in_giris)
  begin
    if in_en = '1' then
      out_cikis <= in_giris;
    end if;
  end process;
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb_d_latch is
end entity;

architecture sim of tb_d_latch is
  component d_latch
    port (
      in_en, in_giris : in  std_logic;
      out_cikis       : out std_logic
    );
  end component;
  signal in_en, in_giris, out_cikis : std_logic := '0';
begin
  uut : d_latch port map (in_en => in_en, in_giris => in_giris, out_cikis => out_cikis);

  izin : process
  begin
    in_en <= '1'; wait for 50 ns;
    in_en <= '0'; wait for 60 ns;
    in_en <= '1'; wait;
  end process;

  veri : process
  begin
    in_giris <= '0'; wait for 51 ns;
    in_giris <= '1'; wait;
  end process;
end architecture;
`,
      },
      dene: ["h8-tb-sentez", "h8-tb-sinyal"],
    },
    {
      baslik: "Zaman üretmek: after",
      metin: md(`
**Neden önemli?** Saat ve reset hemen her testbench'te vardır. ~after~ ile ikisi birer satırdır.

Zaman ~time~ tipindedir; sayı ile birim arasında boşluk bulunur. Birimler: ~fs~ (en küçüğü), ~ps~, ~ns~, ~us~, ~ms~, ~sec~, ~min~, ~hr~. Her biri öncekinin 1000 katıdır, yalnızca ~min~ ve ~hr~ 60'ar kattır. Örneğin 1.1 ns = 1100 ps.

~after~, atamayı ileri bir zamana planlar:

~~~
reset <= '1', '0' after 1 us;
clock <= not clock after 10 ns;
~~~

- **Reset:** ~'1'~ hemen, ~'0'~ 1 µs sonra. Virgülle ayrılan bütün süreler **atamanın yapıldığı andan** ölçülür, birbirine eklenmez.
- **Saat:** 10 ns'de bir terslenir. Verilen süre **yarım** periyottur: T = 20 ns, f = 50 MHz. ~clock~ mutlaka ~'0'~ ya da ~'1'~ ile başlatılır.

[[G-H8-03]]

> **Çözümlü örnek:** 100 MHz'lik saat ve ilk 25 ns boyunca etkin bir reset yaz.
>
> 1. T = 1 / 100 MHz = 10 ns, yarım periyot 5 ns: ~clk <= not clk after 5 ns;~
> 2. ~rst <= '1', '0' after 25 ns;~

> **Sık hata:** ~signal clock : std_logic;~ yazıp başlangıç değeri vermemek. ~not 'U'~ yine ~'U'~'dur, saat hiç başlamaz.

~after~ sentezlenebilir kodda kullanılmaz; donanımda 10 ns bekleyen bir "gecikme parçası" yoktur, sentez aracı süreyi yok sayar.
`),
      sim: {
        top: "tb",
        sure: "200ns",
        gorev: "Saati 100 MHz yap ve darbe sinyalini 40 ns'de başlayıp 30 ns süren tek bir darbeye çevir.",
        kod: `${UST}
entity tb is
end entity;

architecture sim of tb is
  signal clock : std_logic := '0';
  signal reset, darbe : std_logic;
begin
  clock <= not clock after 10 ns when now < 190 ns;
  reset <= '1', '0' after 35 ns;
  darbe <= '0', '1' after 60 ns, '0' after 100 ns, '1' after 140 ns;

  process
    variable t1 : time;
  begin
    wait until rising_edge(clock);
    t1 := now;
    wait until rising_edge(clock);
    report "saat periyodu: " & time'image(now - t1);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h8-zaman-birim", "h8-after-reset"],
    },
    {
      baslik: "Beklemek: dört tür wait",
      metin: md(`
**Neden önemli?** Uyaranlar çoğu zaman "şunu ver, bekle, bunu ver" biçimindedir. ~wait~, process'i istediğin yerde durdurur.

~wait~ yalnızca **hassasiyet listesi olmayan** bir process'te kullanılır.

| Yazım | Process ne zaman devam eder? |
|---|---|
| ~wait for 100 ns;~ | Süre dolunca |
| ~wait until a = '1';~ | Bir değişimden sonra koşul doğruysa |
| ~wait until a = '1' for 100 ns;~ | Koşul sağlanınca ya da en geç 100 ns sonra |
| ~wait on a, b;~ | Listedeki sinyallerden biri değişince |
| ~wait;~ | Hiçbir zaman |

~wait until~ konusunda bir incelik var: koşula ancak içindeki bir sinyal **değiştiğinde** bakılır. ~a~ zaten 1 ise ~wait until a = '1';~ hemen geçmez; a'nın 0 olup yeniden 1 olmasını bekler.

[[G-H8-04]]

> **Çözümlü örnek:** ~x~ 30 ns'de 1 oluyor. Process: ~wait for 20 ns; wait until x = '1' for 50 ns; wait for 10 ns;~ Sonunda saat kaçtır?
>
> 1. ~wait for 20 ns~: 20 ns.
> 2. x 30 ns'de 1 olur, koşul sağlanır: 30 ns. (Olmasaydı 70 ns'de zaman aşımıyla devam ederdi.)
> 3. ~wait for 10 ns~: 40 ns.

> **Sık hata:** Uyaran process'inin sonuna ~wait;~ yazmamak. Process sona gelince **baştan başlar** ve aynı girişler durmadan tekrar eder.
`),
      sim: {
        top: "tb",
        sure: "300ns",
        gorev: "b sinyalini hiç değiştirme (atamasını sil). Hangi beklemenin zaman aşımıyla bittiğini mesajlardan bul.",
        kod: `${UST}
entity tb is
end entity;

architecture sim of tb is
  signal a, b : std_logic := '0';
begin
  a <= '1' after 10 ns, '0' after 80 ns, '1' after 95 ns;
  b <= '1' after 120 ns;

  process
  begin
    wait for 50 ns;
    report "wait for bitti: " & time'image(now);
    wait until a = '1';
    report "wait until a bitti (a zaten 1 idi): " & time'image(now);
    wait until b = '1' for 100 ns;
    report "sureli bekleme bitti: " & time'image(now);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h8-wait-tek", "h8-wait-sure"],
    },
    {
      baslik: "Bütün girişleri taramak ve otomatik denetim",
      metin: md(`
**Neden önemli?** Dalga ekranına bakarak 256 durumu denetleyemezsin. Döngü girişleri kendisi üretir, ~assert~ yanlış sonucu kendisi söyler.

n bitlik girişin 2ⁿ değeri vardır. Küçük devrelerde hepsi bir döngüyle verilir:

~~~
for i in 0 to 15 loop
  x <= std_logic_vector(to_unsigned(i, 4));
  wait for 10 ns;
  assert y = beklenen report "hata" severity error;
end loop;
~~~

- ~to_unsigned(i, 4)~ sayıyı 4 bitlik değere çevirir.
- ~wait for~ olmadan döngü sıfır sürede biter; sinyaller hiç güncellenmez.
- ~assert~ **doğru olması beklenen** koşulu yazar. Koşul sağlanmazsa mesaj basılır. ~severity~ düzeyleri: ~note~, ~warning~, ~error~, ~failure~; sonuncusu benzetimi durdurur.

> **Çözümlü örnek:** Girişleri 3'er bit olan bir karşılaştırıcının bütün durumları 5 ns arayla taranacak. Tarama ne kadar sürer?
>
> 1. İki giriş birlikte 6 bit: 2⁶ = 64 durum.
> 2. 64 · 5 ns = 320 ns.

> **Sık hata:** ~assert~'e hatanın koşulunu yazmak: ~assert y /= beklenen~ doğru sonuçlarda mesaj basar. "Şunun doğru olduğunu iddia ediyorum" diye oku.

Aşağıdaki testbench, 4 bitlik sayının 3'e bölünüp bölünmediğini bulan bir devreyi tarıyor. Devrede **bilerek bırakılmış bir hata** var; mesajlardan hangi girişte olduğunu bul.
`),
      sim: {
        top: "tb",
        sure: "200ns",
        gorev: "Mesajın gösterdiği girişi bul, devredeki seçim listesini düzelt ve hatasız çalıştır.",
        kod: `${UST}
entity uce_bolunur is
  port (x : in std_logic_vector(3 downto 0); y : out std_logic);
end entity;

architecture rtl of uce_bolunur is
begin
  with x select
    y <= '1' when "0000" | "0011" | "0110" | "1001" | "1111",
         '0' when others;
end architecture;

library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb is
end entity;

architecture sim of tb is
  signal x : std_logic_vector(3 downto 0) := "0000";
  signal y : std_logic;
begin
  uut : entity work.uce_bolunur port map (x, y);

  process
    variable beklenen : std_logic;
  begin
    for i in 0 to 15 loop
      x <= std_logic_vector(to_unsigned(i, 4));
      wait for 10 ns;
      if i mod 3 = 0 then beklenen := '1'; else beklenen := '0'; end if;
      assert y = beklenen
        report "yanlis sonuc, x = " & integer'image(i) severity error;
    end loop;
    report "tarama bitti";
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h8-latch-tb"],
    },
  ],
  test: ["h8-xdc-amac", "h8-xdc-ad", "h8-tb-entity", "h8-tb-bloklar", "h8-saat-20", "h8-after-darbe", "h8-wait-until-zaten", "h8-wait-on", "h8-tarama-sure", "h8-assert"],
};
