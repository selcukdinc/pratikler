// 11. hafta: sonlu durum makineleri (Moore, Mealy), kenar tespiti, 1101 yakalama, çamaşır makinesi.
import type { Soru } from "./tipler.ts";
import { ortak, tb } from "./sinama.ts";

const o = ortak(11);

// Aynı giriş için Moore ve Mealy kenar yakalayıcı; saat T = 10 ns, kenarlar 5, 15, 25 ns...
const kenar = (level: string, govde: string, degisken = "") => tb(
  `  type mo_t is (zero, edge, one);\n  type me_t is (zero, one);\n  signal mo : mo_t := zero;\n  signal me : me_t := zero;\n  signal clk, level, mo_tick, me_tick : std_logic := '0';`,
  `  clk <= not clk after 5 ns when now < 200 ns;\n  level <= ${level};
  process (clk) begin
    if rising_edge(clk) then
      case mo is
        when zero => if level = '1' then mo <= edge; end if;
        when edge => if level = '1' then mo <= one; else mo <= zero; end if;
        when one => if level = '0' then mo <= zero; end if;
      end case;
      if level = '1' then me <= one; else me <= zero; end if;
    end if;
  end process;
  mo_tick <= '1' when mo = edge else '0';
  me_tick <= '1' when me = zero and level = '1' else '0';`,
  govde, degisken,
);

// 1101 yakalayıcı: diziyi okur, bulunan sayısını ve son bulunan yeri denetler
const dizi = (bitler: string, adet: number, son: number) => tb(
  `  type d_t is (Zero, One, OneOne, OneOneZero, OneOneZeroOne);\n  signal d : d_t := Zero;\n  signal clk, x : std_logic := '0';`,
  `  process (clk) begin
    if rising_edge(clk) then
      case d is
        when Zero => if x = '1' then d <= One; else d <= Zero; end if;
        when One => if x = '1' then d <= OneOne; else d <= Zero; end if;
        when OneOne => if x = '0' then d <= OneOneZero; else d <= OneOne; end if;
        when OneOneZero => if x = '1' then d <= OneOneZeroOne; else d <= Zero; end if;
        when OneOneZeroOne => if x = '1' then d <= OneOne; else d <= Zero; end if;
      end case;
    end if;
  end process;`,
  `    for i in g'range loop
      x <= g(i); wait for 5 ns; clk <= '1'; wait for 5 ns; clk <= '0';
      if d = OneOneZeroOne then n := n + 1; yer := i; end if;
    end loop;
    assert n = ${adet} and yer = ${son} severity failure;`,
  `    constant g : std_logic_vector(1 to ${bitler.length}) := "${bitler}";\n    variable n, yer : integer := 0;`,
);

const CAMASIR = "Çamaşır makinesinin durumları: ~BSL~ (başla), ~YK~ (yıka), ~DRL~ (durula), ~SKM~ (sık), ~SON~. 2 bitlik ~A~ girişine göre geçişler:\n\n- ~BSL~: ~\"00\"~ ile ~YK~, ~\"01\"~ ile ~DRL~, ~\"10\"~ ile ~SKM~\n- ~YK~: ~\"01\"~ ile ~DRL~\n- ~DRL~: ~\"10\"~ ile ~SKM~\n- ~SKM~: ~\"11\"~ ile ~SON~\n- ~SON~: her durumda ~BSL~";

export const hafta11: Soru[] = [
  {
    ...o("h11-moore-cikis", "fsm-temel", "moore-mealy", 1, "Sonlu durum makinesi"), tip: "mcq",
    soru: "Moore tipi bir durum makinesinde çıkış neye bağlıdır?",
    secenekler: ["Yalnızca girişlere", "Yalnızca o anki duruma", "Duruma ve girişlere birlikte", "Yalnızca bir sonraki duruma"],
    dogru: 1,
    aciklama: "Moore makinesinde çıkış durumun fonksiyonudur, bu yüzden ancak saat kenarında durum değişince değişir. Mealy makinesinde çıkış hem duruma hem girişe bağlıdır.",
  },
  {
    ...o("h11-mealy-cikis", "fsm-temel", "moore-mealy", 1, "Sonlu durum makinesi"), tip: "tf",
    soru: "Mealy tipi bir durum makinesinde çıkış, saat kenarı beklenmeden giriş değiştiği anda değişebilir.",
    dogru: true,
    aciklama: "Çıkış mantığı girişi doğrudan görür. Bu, tepkiyi hızlandırır ama girişteki kısa bir kıpırtı da çıkışa yansır.",
  },
  {
    ...o("h11-durum-sayisi", "fsm-temel", "moore-mealy", 1, "Kenar tespiti"), tip: "fill",
    soru: "Yükselen kenarı yakalayan devre dersteki gibi kuruluyor. (1) Moore sürümünde ve (2) Mealy sürümünde kaç durum vardır?",
    bosluklar: [["3"], ["2"]],
    aciklama: "Moore: ~zero~, ~edge~, ~one~; tick = 1 için ayrı bir durum gerekir. Mealy: ~zero~, ~one~; tick, ~zero~ durumunda ~level = '1'~ iken geçiş üzerinde üretilir.",
  },
  {
    ...o("h11-durum-biti", "fsm-temel", "fsm-yazim", 2, "Sonlu durum makinesi", "derived"), tip: "fill",
    soru: "Beş durumlu bir makinenin durumları ikili (binary) kodlanıyor. Durum yazmacı en az kaç flip-flop içerir?",
    bosluklar: [["3"]],
    aciklama: "n flip-flop 2ⁿ durum ayırt eder. 2² = 4 yetmez, 2³ = 8 yeter: 3. One-hot kodlamada ise her duruma bir flip-flop düşer: 5.",
  },
  {
    ...o("h11-yazmac", "fsm-temel", "fsm-yazim", 1, "Kenar tespiti, Moore devre"), tip: "mcq",
    soru: "Üç process'li bir durum makinesinde saat kenarını hangi process kullanır?",
    secenekler: ["Gelecek durumu hesaplayan", "Çıkışı üreten", "Şimdiki durumu güncelleyen", "Üçü de"],
    dogru: 2,
    aciklama: "Durum yazmacı ~if rising_edge(clk) then durum <= sonraki; end if;~ ile güncellenir. Gelecek durum ve çıkış mantığı kombinasyoneldir; hassasiyet listelerinde durum ve gerekiyorsa girişler bulunur.",
  },
  {
    ...o("h11-varsayilan", "fsm-temel", "fsm-yazim", 2, "Kenar tespiti", "derived"), tip: "mcq",
    soru: "Gelecek durum process'inin başında ~case~'den önce ~sonraki <= simdiki;~ yazılıyor. Ne işe yarar?",
    secenekler: ["Makineyi başlangıçta sıfırlar", "Durum yazmacını saatten bağımsız yapar", "Durumların kodlamasını seçer", "Koşul sağlanmayan dallarda latch oluşmasını önler"],
    dogru: 3,
    aciklama: "Bir ~if~'in ~else~'i yazılmamışsa ~sonraki~'ye atama yapılmayan yollar kalır ve sentez latch üretir. Baştaki varsayılan atama her yolda bir değer verir: koşul yoksa durum korunur.",
  },
  {
    ...o("h11-moore-zaman", "fsm-uygulama", "kenar-tespiti", 2, "Kenar tespiti, Moore devre"), tip: "fill",
    soru: "Saat kenarları 5, 15, 25, 35 ns...'de yükseliyor. ~level~ 20 ns'de 1 oluyor ve 1 kalıyor. **Moore** kenar yakalayıcıda ~tick~ (1) kaçıncı ns'de 1 olur, (2) kaçıncı ns'de 0'a döner?",
    bosluklar: [["25", "25 ns", "25ns"], ["35", "35 ns", "35ns"]],
    aciklama: "Durum ancak kenarda değişir: 25 ns'de ~edge~ (tick = 1), 35 ns'de ~one~ (tick = 0). Darbe tam bir saat periyodu sürer.",
    dogrulama: kenar("'0', '1' after 20 ns", "    wait until mo_tick = '1'; assert now = 25 ns severity failure;\n    wait until mo_tick = '0'; assert now = 35 ns severity failure;"),
  },
  {
    ...o("h11-mealy-zaman", "fsm-uygulama", "kenar-tespiti", 2, "Kenar tespiti, Mealy devre"), tip: "fill",
    soru: "Saat kenarları 5, 15, 25, 35 ns...'de yükseliyor. ~level~ 20 ns'de 1 oluyor ve 1 kalıyor. **Mealy** kenar yakalayıcıda ~tick~ (1) kaçıncı ns'de 1 olur, (2) kaçıncı ns'de 0'a döner?",
    bosluklar: [["20", "20 ns", "20ns"], ["25", "25 ns", "25ns"]],
    aciklama: "~zero~ durumunda ~level~ 1 olunca tick hemen, 20 ns'de yükselir. 25 ns'deki kenarda durum ~one~ olur ve tick iner. Moore'dan erken gelir, ama süresi girişin ne zaman değiştiğine bağlıdır.",
    dogrulama: kenar("'0', '1' after 20 ns", "    wait until me_tick = '1'; assert now = 20 ns severity failure;\n    wait until me_tick = '0'; assert now = 25 ns severity failure;"),
  },
  {
    ...o("h11-kisa-darbe", "fsm-uygulama", "kenar-tespiti", 3, "Kenar tespiti", "derived"), tip: "mcq",
    soru: "Saat kenarları 5, 15, 25 ns...'de. ~level~ yalnızca 17-22 ns arasında 1 oluyor. Kenar yakalayıcıların ~tick~ çıkışları ne yapar?",
    secenekler: ["Moore darbe verir, Mealy hiç değişmez", "Mealy 5 ns'lik darbe verir, Moore hiç değişmez", "İkisi de bir saat periyodu boyunca 1 olur", "İkisi de hiç değişmez"],
    dogru: 1,
    aciklama: "Darbe iki kenarın arasında başlayıp bitiyor; durum yazmacı onu görmez, Moore çıkışı 0 kalır. Mealy çıkışı girişi doğrudan izlediği için aynı kısa darbeyi gösterir.",
    dogrulama: kenar("'0', '1' after 17 ns, '0' after 22 ns", "    wait until me_tick = '1'; assert now = 17 ns severity failure;\n    wait until me_tick = '0'; assert now = 22 ns severity failure;\n    wait for 60 ns; assert mo_tick'last_event >= 80 ns and mo_tick = '0' severity failure;"),
  },
  {
    ...o("h11-edge-sifir", "fsm-uygulama", "kenar-tespiti", 1, "Kenar tespiti, Moore devre"), tip: "mcq",
    soru: "Moore kenar yakalayıcı ~edge~ durumunda ve saat kenarında ~level = '0'~. Bir sonraki durum hangisidir?",
    secenekler: ["~edge~", "~one~", "~zero~", "Tanımsız"],
    dogru: 2,
    aciklama: "~edge~'den ~level = '1'~ ile ~one~'a, ~level = '0'~ ile ~zero~'ya gidilir. ~edge~'de kalınmaz; bu yüzden tick en çok bir saat sürer.",
  },
  {
    ...o("h11-1101-slayt", "fsm-uygulama", "dizi-yakalama", 2, "Dizi yakalama (1101), Moore"), tip: "fill",
    soru: "1101 yakalayan Moore makinesi ~Zero~ durumundan başlayıp sırayla şu bitleri okuyor:\n\n~0 1 0 1 1 0 0 1 1 1 1 0 1~\n\n(1) Çıkış kaç kez 1 olur, (2) ilk kez kaçıncı bitten sonra?",
    bosluklar: [["1"], ["13"]],
    aciklama: "4-7. bitler \"1100\" olduğu için ilk deneme başarısız olur. 8-11. bitler \"1111\" boyunca makine ~OneOne~'da bekler, 12. bit 0 ile ~OneOneZero~, 13. bit 1 ile ~OneOneZeroOne~: çıkış 1.",
    dogrulama: dizi("0101100111101", 1, 13),
  },
  {
    ...o("h11-1101-ortusme", "fsm-uygulama", "dizi-yakalama", 3, "Dizi yakalama (1101), Moore", "derived"), tip: "fill",
    soru: "Aynı makinede ~OneOneZeroOne~ durumundan 1 gelince ~OneOne~'a, 0 gelince ~Zero~'ya gidiliyor. ~1 1 0 1 1 0 1~ dizisinde çıkış kaç kez 1 olur?",
    bosluklar: [["2"]],
    aciklama: "İlk 1101 dördüncü bitte biter. O son 1, beşinci bitteki 1 ile birlikte yeni bir \"11\" oluşturur; 0 ve 1 gelince yedinci bitte ikinci kez bulunur. Makine örtüşen dizileri de yakalar.",
    dogrulama: dizi("1101101", 2, 7),
  },
  {
    ...o("h11-1101-oneone", "fsm-uygulama", "dizi-yakalama", 2, "Dizi yakalama (1101), Moore"), tip: "mcq",
    soru: "1101 yakalayan makine ~OneOne~ durumunda (son iki bit \"11\") ve yeni bit 1. Bir sonraki durum hangisi olmalıdır?",
    secenekler: ["~OneOne~", "~One~", "~Zero~", "~OneOneZero~"],
    dogru: 0,
    aciklama: "Son iki bit yine \"11\"dir; aranan dizinin ilk iki biti hâlâ eldedir. ~Zero~'ya dönülseydi \"11101\" içindeki 1101 kaçırılırdı.",
  },
  {
    ...o("h11-camasir-yol", "fsm-uygulama", "camasir-makinesi", 1, "Çamaşır makinesi", "derived"), tip: "mcq",
    soru: `${CAMASIR}\n\nMakine ~BSL~'den başlıyor ve art arda dört kenarda ~A~ sırasıyla ~"01"~, ~"01"~, ~"10"~, ~"11"~. Son durum hangisidir?`,
    secenekler: ["~DRL~", "~SKM~", "~SON~", "~BSL~"],
    dogru: 2,
    aciklama: "BSL → DRL (\"01\"). DRL \"01\" ile değişmez, DRL'de kalır. \"10\" ile SKM, \"11\" ile SON. Yıkama adımı atlanmış olur.",
  },
  {
    ...o("h11-camasir-f", "fsm-uygulama", "camasir-makinesi", 2, "Çamaşır makinesi"), tip: "mcq",
    soru: "Çamaşır makinesi kodunda ~f <= '1';~ yalnızca ~SKM~ dalındaki ~if A = \"11\" then~ bloğunda yazıyor. ~f~ çıkışı hangi türdendir?",
    secenekler: ["Mealy, çünkü hem duruma hem girişe bağlı", "Moore, çünkü yalnızca duruma bağlı", "Mealy, çünkü saat kenarında güncelleniyor", "Moore, çünkü tek bir durumda 1 oluyor"],
    dogru: 0,
    aciklama: "f'nin 1 olması için durumun SKM **ve** A'nın \"11\" olması gerekir. Moore olması istenseydi ~f~, yalnızca ~SON~ durumunda 1 yapılırdı.",
  },
  {
    ...o("h11-camasir-latch", "fsm-uygulama", "camasir-makinesi", 3, "Çamaşır makinesi", "derived"), tip: "mcq",
    soru: "Çamaşır makinesinin kombinasyonel process'inde bir dal:\n\n~~~vhdl\nwhen YK =>\n  if A = \"01\" then\n    f <= '0';\n    dSonra <= DRL;\n  end if;\n~~~\n\nProcess'in başında varsayılan atama yok. Sentezde ne olur?",
    secenekler: ["Kod derlenmez, ~else~ zorunludur", "~A~ \"01\" değilken makine ~BSL~'ye döner", "~f~ ve ~dSonra~ için latch oluşur", "Durum yazmacı iki kat büyür"],
    dogru: 2,
    aciklama: "~A~ \"01\" değilken iki sinyale de atama yapılmaz; eski değeri tutmak için latch gerekir. Process'in başına ~f <= '0'; dSonra <= dSimdi;~ yazmak sorunu çözer.",
  },
];
