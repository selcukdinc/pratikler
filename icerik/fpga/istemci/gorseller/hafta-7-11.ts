// 7-11. hafta ders şekilleri. Hepsi bizim çizimimizdir.
import type { Gorsel } from "../../../../src/gorseller/tip";
import { cizgi, dalga, kutu, nokta, ok, ozelVeya, satirlar, yazi, yol, type Nokta } from "./cizim";

const A = "g-dalga g-renk-a-cizgi";
const B = "g-dalga g-renk-b-cizgi";
const daire = (x: number, y: number, r: number, cls = "g-kutu") => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;

// Kontrol noktası c olan eğri ok; ucu eğrinin geliş yönüne bakar
function egri(p1: Nokta, c: Nokta, p2: Nokta): string {
  const u = Math.hypot(p2[0] - c[0], p2[1] - c[1]);
  const once: Nokta = [p2[0] - ((p2[0] - c[0]) / u) * 2, p2[1] - ((p2[1] - c[1]) / u) * 2];
  return yol(`M${p1} Q${c} ${p2}`, "g-cizgi") + ok([once, p2]);
}
// Durumun üstünde kendine dönen ok
const kendine = (x: number, y: number, r: number, etiket: string) =>
  yol(`M${x - 10},${y - r + 2} C${x - 26},${y - r - 34} ${x + 26},${y - r - 34} ${x + 11},${y - r}`, "g-cizgi") +
  ok([[x + 12, y - r - 3], [x + 10, y - r + 2]]) + yazi(x, y - r - 34, etiket, "g-kod g-mini");
const durum = (x: number, y: number, r: number, ad: string, cikis?: string, secili = false) =>
  daire(x, y, r, secili ? "g-dolu g-secili" : "g-kutu") +
  yazi(x, cikis ? y - 7 : y, ad, "g-kod g-mini g-kalin") + (cikis ? yazi(x, y + 9, cikis, `g-kod g-mini${secili ? " g-renk-c" : " g-soluk"}`) : "");

function toplayiciZinciri(): string {
  let s = "";
  for (let i = 0; i < 4; i++) {
    const x = 500 - i * 135;
    s += kutu(x, 80, 84, 60, "g-dolu") + yazi(x + 42, 100, `adim_${i}`, "g-kod g-mini g-kalin") + yazi(x + 42, 120, "tam toplayıcı", "g-mini");
    s += ok([[x + 24, 46], [x + 24, 79]]) + yazi(x + 24, 34, `A(${i})`, "g-kod g-mini");
    s += ok([[x + 62, 46], [x + 62, 79]]) + yazi(x + 62, 34, `B(${i})`, "g-kod g-mini");
    s += ok([[x + 42, 140], [x + 42, 174]]) + yazi(x + 42, 186, `Q(${i})`, "g-kod g-mini");
    if (i < 3) s += ok([[x, 110], [x - 50, 110]]) + yazi(x - 25, 98, `elde(${i + 1})`, "g-kod g-mini g-renk-a");
  }
  return s + ok([[622, 110], [585, 110]]) + yazi(606, 98, "CI", "g-kod g-mini") + ok([[95, 110], [50, 110]]) + yazi(66, 98, "CO", "g-kod g-mini");
}

const bolucuDalga = () =>
  dalga(20, 44, [
    { ad: "clk_in", dalga: "10".repeat(12) },
    { ad: "count", dalga: "=.=.=.=.=.=.=.=.=.=.=.=.", veri: ["1", "2", "0", "1", "2", "0", "1", "2", "0", "1", "2", "0"] },
    { ad: "clk_out", dalga: "0000111111000000111111000000".slice(0, 24), cls: A },
  ], { etiketEn: 80, adim: 21.5, isaretler: [{ t: 4 }, { t: 10 }, { t: 16 }] }) +
  yazi(250, 160, "freq_word saat", "g-mini g-soluk") + yazi(379, 160, "freq_word saat", "g-mini g-soluk") +
  yazi(315, 182, "T_çıkış = 2 · 3 · T_giriş", "g-kucuk g-kalin");

function sinusBloklari(): string {
  const k = (x: number, w: number, ad: string, alt: string) => kutu(x, 70, w, 76, "g-dolu") + yazi(x + w / 2, 94, ad, "g-kod g-kucuk g-kalin") + yazi(x + w / 2, 118, alt, "g-mini");
  let s = k(90, 126, "clock_divider", "hızı ayarlar") + k(286, 100, "sayici", "adresi üretir") + k(466, 90, "rom", "1024 × 12 bit");
  s += ok([[30, 90], [89, 90]]) + yazi(28, 78, "clk", "g-kod g-mini", "start") + ok([[30, 126], [89, 126]]) + yazi(20, 114, "freq_word", "g-kod g-mini", "start");
  s += ok([[216, 108], [285, 108]]) + yazi(250, 96, "clk_out", "g-kod g-mini");
  s += ok([[386, 108], [465, 108]]) + yazi(425, 96, "count", "g-kod g-mini") + yazi(425, 122, "10 bit", "g-mini g-soluk");
  s += ok([[556, 108], [620, 108]]) + yazi(590, 96, "douta", "g-kod g-mini") + yazi(590, 122, "12 bit", "g-mini g-soluk");
  s += ok([[310, 186], [310, 147]]) + yazi(310, 198, "reset", "g-kod g-mini") + ok([[362, 186], [362, 147]]) + yazi(362, 198, "adim", "g-kod g-mini");
  s += cizgi([[56, 90], [56, 40], [511, 40], [511, 60]]) + ok([[511, 60], [511, 69]]) + nokta(56, 90) + yazi(526, 54, "clka", "g-kod g-mini", "start");
  return s;
}

const romDalga = () =>
  dalga(20, 44, [
    { ad: "clka", dalga: "0101010101" },
    { ad: "addra", dalga: "=.=.=.=.=.", veri: ["0", "1", "2", "3", "4"] },
    { ad: "douta", dalga: "x=.=.=.=.=", veri: ["veri 0", "veri 1", "veri 2", "veri 3", ""], cls: A },
  ], { etiketEn: 80, adim: 52 }) +
  yazi(320, 168, "Adres yükselen kenarda alınır, veri kenardan sonra değişir.", "g-mini g-soluk");

function xdcYolu(): string {
  const k = (x: number, w: number, b: string, ss: string[], cls = "g-kutu") =>
    kutu(x, 46, w, 84, cls) + yazi(x + w / 2, 30, b, "g-kucuk g-kalin") + satirlar(x + w / 2, 74, ss, "g-kod g-mini", "middle", 26);
  return k(20, 150, "VHDL portu", ["sw(0) : in", "led(0) : out"]) + k(245, 150, "XDC satırı", ["J15 -> sw[0]", "H17 -> led[0]"], "g-dolu") +
    k(470, 150, "Kart", ["1. anahtar", "1. LED"]) +
    ok([[395, 74], [469, 74]], "g-kesik") + ok([[395, 100], [469, 100]], "g-kesik") + ok([[170, 74], [244, 74]], "g-kesik") + ok([[170, 100], [244, 100]], "g-kesik") +
    yazi(207, 150, "ad aynı olmalı", "g-mini g-soluk") + yazi(432, 150, "yonganın pini", "g-mini g-soluk");
}

function testbenchYapisi(): string {
  const k = (x: number, w: number, b: string, alt: string, cls: string) => kutu(x, 74, w, 66, cls) + yazi(x + w / 2, 98, b, "g-kucuk g-kalin") + yazi(x + w / 2, 120, alt, "g-mini g-soluk");
  return kutu(20, 24, 600, 146, "g-cerceve") + yazi(34, 44, "testbench (entity'si boş)", "g-mini g-soluk", "start") +
    k(44, 140, "Uyaran", "girişleri üretir", "g-kutu") + k(250, 140, "DUT", "sınanan tasarım", "g-dolu g-secili") + k(456, 140, "Denetleyici", "sonuca bakar", "g-kutu") +
    ok([[184, 107], [249, 107]]) + yazi(217, 94, "sinyal", "g-mini") + ok([[390, 107], [455, 107]]) + yazi(422, 94, "sinyal", "g-mini");
}

const afterDalga = () =>
  dalga(20, 50, [
    { ad: "clock", dalga: "010101010101" },
    { ad: "reset", dalga: "111100000000", cls: B },
  ], { etiketEn: 70, adim: 42, isaretler: [{ t: 0, etiket: "0" }, { t: 1, etiket: "10 ns" }, { t: 3, etiket: "30 ns" }, { t: 4, etiket: "40 ns" }] }) +
  yazi(320, 136, "clock <= not clock after 10 ns;   T = 20 ns", "g-kod g-mini") + yazi(320, 156, "reset <= '1', '0' after 40 ns;", "g-kod g-mini g-renk-b");

const waitDalga = () =>
  dalga(20, 50, [{ ad: "a", dalga: "01111111001111", cls: A }], {
    etiketEn: 60, adim: 38, isaretler: [{ t: 5, etiket: "50 ns" }, { t: 8, etiket: "80 ns" }, { t: 10, etiket: "100 ns" }],
  }) + yazi(270, 98, "wait until a = '1';", "g-kod g-mini", "middle") + yazi(270, 116, "burada başlar (a zaten 1)", "g-mini g-soluk", "middle") +
  yazi(460, 98, "process devam eder", "g-mini g-kalin g-renk-c", "middle");

function xorZinciri(): string {
  const s1 = [1, 0, 1, 0];
  let v = 1;
  let s = yazi(28, 96, "'1'", "g-kod g-kucuk");
  for (let i = 0; i < 4; i++) {
    const x = 90 + i * 138;
    s += cizgi([[i ? x - 82 : 44, 96], [x + 2, 96]]) + yazi(x - 34, 82, `v(${i})=${v}`, "g-kod g-mini g-renk-a");
    s += ozelVeya(x, 88, 54, 40) + cizgi([[x - 24, 160], [x - 24, 120], [x + 2, 120]]) + yazi(x - 24, 174, `s1(${i})=${s1[i]}`, "g-kod g-mini");
    s += yazi(x + 26, 146, `halka(${i})`, "g-kod g-mini g-soluk");
    v ^= s1[i]!;
    s += i < 3 ? cizgi([[x + 54, 108], [x + 56, 108], [x + 56, 96]]) : ok([[x + 54, 108], [x + 92, 108]]);
  }
  return `<g transform="translate(0,-54)">${s}${yazi(604, 90, `v(4)=${v}`, "g-kod g-mini g-renk-a")}</g>`;
}

function genericToplayici(): string {
  const satir = (y: number, n: number, w: number) => {
    let s = yazi(20, y + 18, `n_bit = ${n}`, "g-kod g-kucuk g-kalin", "start");
    for (let i = 0; i < n; i++) s += kutu(580 - i * w - w + 12, y, w - 14, 36, "g-dolu") + yazi(580 - i * w - w / 2 + 5, y + 18, `${i}`, "g-kod g-mini") + ok([[626 - i * w - (i ? 32 : 0), y + 18], [580 - i * w, y + 18]]);
    return s;
  };
  return satir(40, 4, 56) + satir(106, 8, 56) + yazi(320, 170, "Aynı kod; yalnızca generic map (n_bit => ...) değişir.", "g-mini g-soluk");
}

function eslik(): string {
  const bit = (x: number, y: number, bitler: string, bozuk = -1) =>
    [...bitler].map((b, i) => kutu(x + i * 26, y, 24, 26, i === bozuk ? "g-hata" : i === 7 ? "g-dolu g-secili" : "g-kutu") + yazi(x + i * 26 + 12, y + 13, b, "g-kod g-kucuk")).join("");
  return yazi(124, 28, "Gönderilen", "g-kucuk g-kalin") + bit(20, 44, "01101010") + yazi(108, 86, "7 veri biti", "g-mini g-soluk") + yazi(214, 86, "eşlik", "g-mini g-soluk") +
    ok([[240, 57], [386, 57]]) + yazi(313, 44, "bir bit bozuldu", "g-mini g-renk-b") +
    yazi(500, 28, "Alınan", "g-kucuk g-kalin") + bit(396, 44, "01001010", 2) +
    yazi(124, 118, "dört tane 1: çift", "g-mini") + yazi(500, 118, "üç tane 1: tek, hata = 1", "g-mini g-renk-b");
}

function mooreMealy(): string {
  const biri = (y: number, ad: string, mealy: boolean) => {
    let s = yazi(20, y - 16, ad, "g-kucuk g-kalin", "start");
    const k = (x: number, w: number, a: string, b: string, cls = "g-dolu") => kutu(x, y, w, 50, cls) + yazi(x + w / 2, y + 17, a, "g-mini g-kalin") + yazi(x + w / 2, y + 34, b, "g-mini");
    s += k(110, 120, "Gelecek durum", "mantığı") + k(290, 110, "Durum", "yazmacı", "g-kutu") + k(460, 100, "Çıkış", "mantığı");
    s += ok([[30, y + 18], [109, y + 18]]) + yazi(28, y + 6, "giriş", "g-mini", "start") + ok([[230, y + 25], [289, y + 25]]) + ok([[400, y + 25], [459, y + 25]]) + ok([[560, y + 25], [616, y + 25]]) + yazi(590, y + 13, "çıkış", "g-mini");
    s += cizgi([[430, y + 25], [430, y + 72], [90, y + 72], [90, y + 36]]) + ok([[90, y + 36], [109, y + 36]]) + nokta(430, y + 25) + yazi(260, y + 82, "şimdiki durum", "g-mini g-soluk");
    if (mealy) s += cizgi([[70, y + 18], [70, y - 12], [510, y - 12]], "g-seri-b") + ok([[510, y - 12], [510, y - 1]], "g-seri-b", "g-renk-b") + yazi(330, y - 24, "Mealy: giriş çıkışa da gider", "g-mini g-renk-b");
    return s;
  };
  return biri(44, "Moore", false) + biri(190, "Mealy", true);
}

function kenarDiyagramlari(): string {
  let s = yazi(170, 22, "Moore (3 durum)", "g-kucuk g-kalin") + yazi(500, 22, "Mealy (2 durum)", "g-kucuk g-kalin");
  s += durum(50, 130, 32, "zero", "tick=0") + durum(170, 130, 32, "edge", "tick=1", true) + durum(290, 130, 32, "one", "tick=0");
  s += kendine(50, 130, 32, "0") + kendine(290, 130, 32, "1") + ok([[82, 124], [137, 124]]) + yazi(110, 112, "1", "g-kod g-mini") + ok([[202, 124], [257, 124]]) + yazi(230, 112, "1", "g-kod g-mini");
  s += egri([146, 152], [110, 176], [74, 153]) + yazi(110, 178, "0", "g-kod g-mini") + egri([276, 160], [170, 240], [62, 161]) + yazi(170, 212, "0", "g-kod g-mini");
  s += durum(420, 130, 32, "zero") + durum(580, 130, 32, "one") + kendine(420, 130, 32, "0 / tick=0") + kendine(580, 130, 32, "1 / tick=0");
  s += egri([448, 114], [500, 86], [552, 113]) + yazi(500, 84, "1 / tick=1", "g-kod g-mini g-renk-c") + egri([552, 146], [500, 176], [448, 147]) + yazi(500, 178, "0 / tick=0", "g-kod g-mini");
  return s + cizgi([[348, 16], [348, 224]], "g-kesik");
}

const kenarDalga = () =>
  dalga(20, 50, [
    { ad: "clk", dalga: "0" + "1100".repeat(5) + "1" },
    { ad: "level", dalga: "0001111111111100000000" },
    { ad: "tick (Moore)", dalga: "0000011110000000000000", cls: A },
    { ad: "tick (Mealy)", dalga: "0001100000000000000000", cls: B },
  ], { etiketEn: 110, adim: 22, isaretler: [{ t: 3, etiket: "giriş" }, { t: 5, etiket: "kenar" }, { t: 9, etiket: "kenar" }] });

function dizi1101(): string {
  const x = [55, 185, 315, 445, 575];
  const ad = ["Zero", "One", "OneOne", "OneOneZero"];
  const y = 130;
  const r = 40;
  let s = x.slice(0, 4).map((xx, i) => durum(xx, y, r, ad[i]!, "çıkış=0")).join("");
  s += daire(x[4]!, y, r, "g-dolu g-secili") + satirlar(x[4]!, y - 14, ["OneOne", "ZeroOne"], "g-kod g-mini g-kalin", "middle", 13) + yazi(x[4]!, y + 16, "çıkış=1", "g-kod g-mini g-renk-c");
  ["1", "1", "0", "1"].forEach((e, i) => (s += ok([[x[i]! + r, y], [x[i + 1]! - r - 1, y]]) + yazi(x[i]! + 65, y - 12, e, "g-kod g-kucuk g-renk-a")));
  s += kendine(x[0]!, y, r, "0") + kendine(x[2]!, y, r, "1");
  s += egri([550, 98], [445, 20], [342, 99]) + yazi(445, 46, "1", "g-kod g-kucuk g-renk-a");
  s += egri([165, 165], [120, 196], [78, 164]) + yazi(120, 168, "0", "g-kod g-kucuk");
  s += egri([425, 165], [250, 250], [66, 169]) + yazi(270, 196, "0", "g-kod g-kucuk") + egri([560, 168], [300, 320], [55, 171]) + yazi(330, 232, "0", "g-kod g-kucuk");
  return s;
}

function camasir(): string {
  const n: Record<string, Nokta> = { BSL: [60, 120], YK: [200, 120], DRL: [330, 120], SKM: [460, 120], SON: [590, 120] };
  let s = Object.entries(n).map(([a, [x, y]]) => durum(x, y, 30, a, undefined, a === "SON")).join("");
  const duz = (a: string, b: string, e: string) => ok([[n[a]![0] + 30, 120], [n[b]![0] - 31, 120]]) + yazi((n[a]![0] + n[b]![0]) / 2, 107, e, "g-kod g-mini");
  s += duz("BSL", "YK", "00") + duz("YK", "DRL", "01") + duz("DRL", "SKM", "10") + duz("SKM", "SON", "11/f=1");
  s += egri([80, 97], [195, 20], [312, 95]) + yazi(195, 50, "01", "g-kod g-mini") + egri([66, 90], [260, -40], [448, 92]) + yazi(258, 16, "10", "g-kod g-mini");
  s += egri([572, 145], [325, 250], [76, 146]) + yazi(325, 186, "her durumda", "g-mini g-soluk");
  return s + yazi(325, 212, "Yazılmayan girişlerde durum korunur.", "g-mini g-soluk");
}

const g = (kod: string, baslik: string, aciklama: string, boy: number, icerik: string): Gorsel => ({ kod, baslik, aciklama, en: 640, boy, icerik });

export const HAFTA_7_11_GORSELLERI: Gorsel[] = [
  g("G-H7-01", "Dört bileşenle 4 bitlik toplayıcı", "Sağdan sola dört tam_toplayici örneği: adim_0, adim_1, adim_2, adim_3. Her birine A ve B'nin kendi biti girer, Q'nun kendi biti çıkar. Birinin elde çıkışı bir sonrakinin elde girişidir; ara bağlantılar elde(1), elde(2), elde(3).", 200, toplayiciZinciri()),
  g("G-H7-02", "Saat bölücü, freq_word = 3", "clk_in, count ve clk_out dalgaları. count 0, 1, 2 sayar; 2'den 0'a dönerken clk_out terslenir. clk_out her 3 giriş saatinde bir terslendiği için periyodu 6 giriş saatidir.", 196, bolucuDalga()),
  g("G-H7-03", "Sinüs üretecinin üç bileşeni", "clk ve freq_word saat bölücüye girer; bölünmüş saat sayıcıyı ilerletir; sayıcının 10 bitlik adresi ROM'a, ROM'un 12 bitlik verisi çıkışa gider. reset ve adim sayıcının girişleridir. ROM'un clka girişi ana saate bağlıdır.", 212, sinusBloklari()),
  g("G-H7-04", "Blok bellek bir saat geriden okunur", "clka, addra ve douta dalgaları. Adres 0, 1, 2, 3, 4 diye ilerler; her adresin verisi, adresin alındığı yükselen kenardan sonra çıkışta görülür.", 184, romDalga()),
  g("G-H8-01", "Port, XDC satırı ve karttaki parça", "VHDL'deki sw(0) ve led(0) portları, XDC'deki aynı adlı satırlarla J15 ve H17 pinlerine, oradan karttaki ilk anahtara ve ilk LED'e bağlanır.", 166, xdcYolu()),
  g("G-H8-02", "Testbench'in üç bloğu", "Boş entity'li testbench'in içinde uyaran bloğu sinyallerle sınanan tasarıma (DUT), DUT da çıkış sinyalleriyle denetleyiciye bağlıdır.", 184, testbenchYapisi()),
  g("G-H8-03", "after ile saat ve reset", "clock 10 ns'de bir terslenir, periyodu 20 ns'dir. reset 0'da 1'dir ve 40 ns'de 0'a iner.", 172, afterDalga()),
  g("G-H8-04", "wait until değişim bekler", "a sinyali 10 ns'den beri 1. wait until a = '1' 50 ns'de başlar ama geçmez. a 80 ns'de 0'a iner, 100 ns'de yeniden 1 olur; process o anda devam eder.", 132, waitDalga()),
  g("G-H10-01", "for generate ile XOR zinciri", "halka(0)'dan halka(3)'e dört XOR kapısı. Her kapı v(i) ile s1(i)'yi alır, v(i+1)'i üretir. s1 = 0101 ve v(0) = 1 için v(1) = 0, v(2) = 0, v(3) = 1, v(4) = 1.", 136, xorZinciri()),
  g("G-H10-02", "Aynı kod, iki genişlik", "n_bit = 4 iken dört, n_bit = 8 iken sekiz tam toplayıcı kopyası; eldeler sağdan sola ilerler.", 186, genericToplayici()),
  g("G-H10-03", "Eşlik biti tek bitlik hatayı yakalar", "Gönderilen 01101010'da dört tane 1 var. Yolda 5 numaralı bit bozulunca 01001010 gelir, üç tane 1 kalır; sayı tek olduğu için hata 1 olur.", 134, eslik()),
  g("G-H11-01", "Moore ve Mealy makinelerinin yapısı", "İkisinde de giriş ve şimdiki durum gelecek durum mantığına, oradan durum yazmacına, oradan çıkış mantığına gider. Mealy'de giriş ayrıca doğrudan çıkış mantığına bağlıdır.", 284, mooreMealy()),
  g("G-H11-02", "Kenar yakalayıcının durum diyagramları", "Moore: zero 0 ile kalır, 1 ile edge; edge (tick=1) 1 ile one, 0 ile zero; one 1 ile kalır, 0 ile zero. Mealy: zero 0 ile kalır, 1 ile one'a geçerken tick=1; one 1 ile kalır, 0 ile zero.", 232, kenarDiyagramlari()),
  g("G-H11-03", "Aynı girişte Moore ve Mealy darbesi", "Giriş iki kenar arasında 1 olur. Mealy darbesi hemen başlar ve ilk kenarda biter. Moore darbesi ilk kenarda başlar ve tam bir saat periyodu sürer.", 186, kenarDalga()),
  g("G-H11-04", "1101 yakalayan Moore makinesi", "Zero, One, OneOne, OneOneZero ve OneOneZeroOne. Doğru bitler (1, 1, 0, 1) sağa götürür. OneOne 1 ile yerinde kalır. OneOneZeroOne 1 ile OneOne'a, 0 ile Zero'ya; One ve OneOneZero 0 ile Zero'ya döner. Çıkış yalnızca son durumda 1'dir.", 270, dizi1101()),
  g("G-H11-05", "Çamaşır makinesinin durumları", "BSL'den 00 ile YK, 01 ile DRL, 10 ile SKM. YK'den 01 ile DRL, DRL'den 10 ile SKM, SKM'den 11 ile SON (f = 1). SON'dan her durumda BSL.", 226, camasir()),
];
