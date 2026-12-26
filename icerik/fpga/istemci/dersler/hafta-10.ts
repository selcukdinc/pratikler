import { UST, md, type Ders } from "../../../../src/dersler/tipler";

export const HAFTA_10: Ders = {
  hafta: 10,
  baslik: "for generate, generic ve function",
  ozet: "Tekrarlayan donanımı döngüyle kurmak, genişliği dışarıdan vermek ve hesapları fonksiyona toplamak.",
  bolumler: [
    {
      baslik: "for generate: donanımı kopyalamak",
      metin: md(`
**Neden önemli?** 4 bitlik toplayıcıda dört ~port map~ yazmak kolaydır; 64 bitlikte 64 satır olur. ~for ... generate~ aynı yapıyı istediğin sayıda kopyalar.

~~~
etiket : for i in 0 to 3 generate
  -- eşzamanlı deyimler: atama, port map, process
end generate etiket;
~~~

- **Etiket zorunludur.** Kopyaların adı ondan türer: ~etiket(0)~, ~etiket(1)~...
- Mimarinin gövdesine yazılır, process içine yazılamaz.
- Sınırlar derleme anında bilinmelidir; döngü zamanla dönmez, kopyaların **hepsi aynı anda** vardır.
- ~i~ kendiliğinden tanımlanır, ayrıca bildirilmez.

Kopyalar birbirine bir vektörle bağlanır: i. kopya ~v(i)~'yi okur, ~v(i+1)~'i yazar. n kopya için vektör **n + 1** elemanlıdır.

[[G-H10-01]]

> **Çözümlü örnek:** ~sinyal_1 = "0101"~ (3 downto 0), ~sinyal_2(0) = '1'~ ve ~sinyal_2(i+1) <= sinyal_2(i) xor sinyal_1(i)~. ~sinyal_2~ nedir?
>
> 1. i = 0: 1 xor 1 = 0.
> 2. i = 1: 0 xor 0 = 0.
> 3. i = 2: 0 xor 1 = 1.
> 4. i = 3: 1 xor 0 = 1.
> 5. Bit 4'ten 0'a: "11001".

> **Sık hata:** Zincir vektörünü de n elemanlı yapmak. Son kopya ~v(n)~'yi yazmak ister, dizi sınırı aşılır.
`),
      sim: {
        top: "tb",
        sure: "60ns",
        gorev: "Zinciri 8 bite çıkar. Kaç yeri değiştirmen gerektiğini say; sonraki bölümde bunu bire indireceğiz.",
        kod: `${UST}
entity zincir is
  port (
    sinyal_1 : in  std_logic_vector(3 downto 0);
    sinyal_2 : out std_logic_vector(4 downto 0)
  );
end entity;

architecture rtl of zincir is
  signal v : std_logic_vector(4 downto 0);
begin
  v(0) <= '1';
  halka : for i in 0 to 3 generate
    v(i + 1) <= v(i) xor sinyal_1(i);
  end generate halka;
  sinyal_2 <= v;
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal s1 : std_logic_vector(3 downto 0) := "0001";
  signal s2 : std_logic_vector(4 downto 0);
begin
  uut : entity work.zincir port map (s1, s2);
  s1 <= "0001", "0101" after 20 ns, "1111" after 40 ns;
end architecture;
`,
      },
      dene: ["h10-zincir-0001"],
    },
    {
      baslik: "for loop mu, for generate mi?",
      metin: md(`
**Neden önemli?** İkisi de benzer görünür ve ikisi de donanımda açılır, ama farklı yerlere yazılır. Yanlış seçim derlenmez.

| | for ... loop | for ... generate |
|---|---|---|
| Yeri | process, function, procedure | mimarinin gövdesi |
| İçindeki deyimler | sıralı | eşzamanlı |
| ~port map~ içerebilir mi? | hayır | evet |
| process içerebilir mi? | hayır | evet |
| ~variable~ güncelleme | evet | hayır |
| ~exit~, ~next~ | evet | hayır |
| Etiket | isteğe bağlı | zorunlu |

Seçim için tek soru yeter: **"Bir hesabı mı tekrarlıyorum, bir devreyi mi kopyalıyorum?"** Bitleri dolaşıp tek bir sonuç biriktiriyorsan ~loop~, bileşen ya da bağımsız kapı çoğaltıyorsan ~generate~.

> **Çözümlü örnek:** 8 bitin XOR'u (eşlik) ve 8 ayrı D flip-flop. Hangisi neyle?
>
> 1. Eşlik: bir değişken her adımda güncellenir. Process ya da function içinde ~for loop~.
> 2. Flip-flop'lar: her biri ayrı bir devre; bileşen olarak yazıldıysa ~for generate~. (Tek process'te ~q <= d;~ yazmak daha da kısadır.)

> **Sık hata:** ~for loop~'u yazılımdaki gibi "her turda bir saat geçer" diye düşünmek. Döngünün bütün adımları tek bir saat içinde, ardışık kapılar olarak gerçekleşir. Uzun döngü, uzun bir kapı zinciri ve düşük saat frekansı demektir.
`),
      dene: ["h10-loop-generate"],
    },
    {
      baslik: "generic ile n bitlik toplayıcı",
      metin: md(`
**Neden önemli?** ~generate~ ile ~generic~ birleşince tek bir kod her genişlikte toplayıcı olur.

Üçüncü haftada gördüğün ~generic~, port genişliğini belirliyordu. Burada kopya **sayısını** da belirler:

~~~
entity toplayici is
  generic (n_bit : integer := 8);
  port (
    c_in  : in  std_logic;
    a, b  : in  std_logic_vector(n_bit-1 downto 0);
    s_out : out std_logic_vector(n_bit-1 downto 0);
    c_out : out std_logic
  );
end entity;
~~~

İçeride elde zinciri ~eldeler(n_bit downto 0)~ olur: n_bit = 8 için 9 bit. ~eldeler(0)~ girişten gelir, ~eldeler(n_bit)~ ~c_out~'a gider.

[[G-H10-02]]

**Bütün çiftleri taramak.** Testbench tek bir döngü kullanır: sayaç 2·n_bit bitlik bir değere çevrilir, üst yarısı ~a~'ya, alt yarısı ~b~'ye verilir. 4 bit için 2⁸ = 256, 8 bit için 2¹⁶ = 65 536 çift eder.

> **Çözümlü örnek:** 4 bitlik toplayıcıda sayaç 200 iken a, b ve toplam nedir?
>
> 1. 200 = 128 + 64 + 8 = "1100 1000".
> 2. a = "1100" (12), b = "1000" (8).
> 3. 12 + 8 = 20 = 16 + 4: s_out = "0100", c_out = 1.

> **Sık hata:** Genişliği ~generic~ yapıp mimaride ~0 to 3~ ya da ~"0000"~ gibi sabitler bırakmak. Döngü sınırını ~n_bit-1~ ile, sıfırlamayı ~(others => '0')~ ile yaz.

> **Dikkat:** Elde sırayla ilerlediği için bu toplayıcının gecikmesi n ile büyür. Sentez aracı ~a + b~ yazımında yongadaki hızlı elde zincirini kullanır; bu yapı ~generate~'i öğrenmek için iyidir, gerçek tasarımda ~+~ yazılır.
`),
      sim: {
        top: "tb",
        sure: "3000ns",
        gorev: "Testbench'teki N sabitini 3 yap. Tarama kaç ns'de biter? Başka bir yeri değiştirmen gerekti mi?",
        kod: `${UST}
entity tam_toplayici is
  port (c_in, a, b : in std_logic; s_out, c_out : out std_logic);
end entity;

architecture rtl of tam_toplayici is
begin
  s_out <= a xor b xor c_in;
  c_out <= (a and b) or (a and c_in) or (b and c_in);
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity toplayici is
  generic (n_bit : integer := 8);
  port (
    c_in  : in  std_logic;
    a, b  : in  std_logic_vector(n_bit - 1 downto 0);
    s_out : out std_logic_vector(n_bit - 1 downto 0);
    c_out : out std_logic
  );
end entity;

architecture rtl of toplayici is
  signal eldeler : std_logic_vector(n_bit downto 0);
begin
  eldeler(0) <= c_in;
  bitler : for i in 0 to n_bit - 1 generate
    tt : entity work.tam_toplayici
      port map (c_in => eldeler(i), a => a(i), b => b(i),
                s_out => s_out(i), c_out => eldeler(i + 1));
  end generate bitler;
  c_out <= eldeler(n_bit);
end architecture;

library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity tb is
end entity;

architecture sim of tb is
  constant N : integer := 4;
  signal a, b, s : std_logic_vector(N - 1 downto 0) := (others => '0');
  signal c : std_logic;
begin
  uut : entity work.toplayici
    generic map (n_bit => N)
    port map (c_in => '0', a => a, b => b, s_out => s, c_out => c);

  process
    variable temp : std_logic_vector(2 * N - 1 downto 0);
  begin
    for i in 0 to 2 ** (2 * N) - 1 loop
      temp := std_logic_vector(to_unsigned(i, 2 * N));
      a <= temp(2 * N - 1 downto N);
      b <= temp(N - 1 downto 0);
      wait for 10 ns;
      assert unsigned(c & s) = resize(unsigned(a), N + 1) + unsigned(b)
        report "yanlis toplam, i = " & integer'image(i) severity error;
    end loop;
    report "tarama bitti: " & time'image(now);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h10-tb-bolme", "h10-topla-1101"],
    },
    {
      baslik: "function ve eşlik denetimi",
      metin: md(`
**Neden önemli?** Aynı hesabı birkaç yerde yapıyorsan bir kez **fonksiyona** yazarsın. Kod kısalır, hata tek yerde düzeltilir.

~~~
function ad (giris : tip) return donus_tipi is
  -- değişkenler
begin
  -- sıralı deyimler
  return sonuc;
end function;
~~~

- Tek bir değer döndürür; tipi başlıkta ~return~ ile yazılır.
- Parametreler yalnızca giriştir. Gövdede ~if~, ~case~, ~for loop~ kullanılır; ~wait~ ve sinyal atamasının yeri yoktur.
- Mimarinin bildirim bölümünde ya da bir ~package~ içinde tanımlanır. Kombinasyonel donanıma dönüşür.

**Eşlik (parity) denetimi.** Gönderici, 7 veri bitinin XOR'unu 8. bit olarak ekler; böylece toplam 1 sayısı hep çift olur. Alıcı aynı XOR'u yeniden hesaplayıp gelen eşlik bitiyle karşılaştırır. Eşit değilse yolda bir bit bozulmuştur.

[[G-H10-03]]

> **Çözümlü örnek:** Alıcıya "01101011" geldi (0. bit eşlik biti). Hata var mı?
>
> 1. 7..1 bitleri: 0110101. Dört tane 1 var, XOR = 0.
> 2. Eşlik biti 1. 0 ile 1 farklı: hata = 1.
> 3. Kestirme: sekiz bitte beş tane 1 var, tek sayı: hata.

> **Sık hata:** Eşlik bitinin her hatayı yakalayacağını sanmak. İki bit birden bozulursa 1 sayısı yine çift olur ve hata görünmez. Eşlik hatanın yerini de söylemez.
`),
      sim: {
        top: "tb",
        sure: "80ns",
        gorev: "Üçüncü veride iki biti birden boz ve hata çıkışının neden 0 kaldığını açıkla.",
        kod: `${UST}
entity esitlik_denetimi is
  port (data : in std_logic_vector(7 downto 0); hata : out std_logic);
end entity;

architecture rtl of esitlik_denetimi is
  function ParityCheck (d : std_logic_vector(7 downto 0)) return std_logic is
    variable p : std_logic := '0';
  begin
    for i in 1 to 7 loop
      p := p xor d(i);
    end loop;
    if p = d(0) then
      return '0';
    else
      return '1';
    end if;
  end function;
begin
  hata <= ParityCheck(data);
end architecture;

library ieee;
use ieee.std_logic_1164.all;

entity tb is
end entity;

architecture sim of tb is
  signal data : std_logic_vector(7 downto 0) := "01101010";
  signal hata : std_logic;
begin
  uut : entity work.esitlik_denetimi port map (data, hata);

  process
  begin
    data <= "01101010"; wait for 20 ns;
    report "saglam veri, hata = " & std_logic'image(hata);
    data <= "01101011"; wait for 20 ns;
    report "bir bit bozuk, hata = " & std_logic'image(hata);
    data <= "11101010"; wait for 20 ns;
    report "baska bir bit bozuk, hata = " & std_logic'image(hata);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h10-function-tek", "h10-parite-bit"],
    },
    {
      baslik: "record: birden çok sonuç döndürmek",
      metin: md(`
**Neden önemli?** Fonksiyon tek değer döndürür, ama bazen iki sonuca ihtiyaç duyarsın. Çözüm, sonuçları tek bir pakette toplamaktır.

~record~, farklı adlı (ve istersen farklı tipli) alanları tek tipte birleştirir:

~~~
type MyRecord is record
  Result1 : integer;
  Result2 : integer;
end record;
~~~

Fonksiyon bu tipte bir değişkenin alanlarını tek tek doldurur ve değişkeni döndürür. Çağıran taraf alana nokta ile erişir: ~sonuc.Result1~.

Sonuçların hepsi aynı tipteyse dizi de olur; ama ~sonuc.fark~, ~sonuc(1)~'den daha okunaklıdır.

> **Çözümlü örnek:** Fonksiyon ~a + b~ ve ~a - b~ döndürüyor. ~f(4, 9)~ çağrısı ne verir?
>
> 1. Result1 = 4 + 9 = 13.
> 2. Result2 = 4 - 9 = -5.

> **Sık hata:** İki ~return~ yazıp iki değer beklemek. İlk ~return~ çalışınca fonksiyon biter. Gerçekten birden çok **çıkış parametresi** istiyorsan ~procedure~ kullanılır.
`),
      sim: {
        top: "tb",
        sure: "20ns",
        gorev: "Kayda buyuk adında üçüncü bir alan ekle ve a ile b'nin büyüğünü döndür.",
        kod: `${UST}
entity tb is
end entity;

architecture sim of tb is
  type sonuc_t is record
    toplam : integer;
    fark   : integer;
  end record;

  function topla_cikar (a, b : integer) return sonuc_t is
    variable r : sonuc_t;
  begin
    r.toplam := a + b;
    r.fark   := a - b;
    return r;
  end function;
begin
  process
    variable s : sonuc_t;
  begin
    s := topla_cikar(4, 9);
    report "toplam = " & integer'image(s.toplam);
    report "fark = " & integer'image(s.fark);
    wait;
  end process;
end architecture;
`,
      },
      dene: ["h10-record-sonuc"],
    },
  ],
  test: ["h10-generate-yer", "h10-generate-etiket", "h10-zincir-0110", "h10-elde-boyut", "h10-topla-1111", "h10-tb-sayi", "h10-generic-8", "h10-function-record", "h10-parite-sonuc", "h10-function-wait"],
};
