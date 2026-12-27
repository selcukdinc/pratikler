// 6-8. ünitelerin şekilleri: durum makineleri, FIFO, ASIC ve test
import type { Gorsel } from "../../../../src/gorseller/tip";
import { DERINLIK, fifoBos, fsmIzi, gecis, mooreAdim, type Fifo } from "../etkilesim/mantik";
import { bitDizisi, blok, cizgi, dalga, durumDiyagrami, kutu, nokta, ok, satirlar, ve, veya, yazi } from "./ortak";

// ---- G-H6-01: 101 için Moore ve Mealy çıkışının zamanı ----
function mooreMealy(): string {
  return dalga(20, 30, [
    { ad: "clk", dalga: "010101010101" },
    { ad: "x", dalga: "110011110000" },
    { ad: "durum (Moore)", dalga: "==.=.=.=.=.=", veri: ["S0", "S1", "S2", "S3", "S1", "S2", "S0"] },
    { ad: "y Moore", dalga: "000001100000", cls: "g-dalga g-renk-a-cizgi" },
    { ad: "y Mealy", dalga: "000010000000", cls: "g-dalga g-renk-b-cizgi" },
  ], { etiketEn: 115, adim: 44, isaretler: [{ t: 1, etiket: "1" }, { t: 3, etiket: "0" }, { t: 5, etiket: "1" }, { t: 7, etiket: "1" }, { t: 9, etiket: "0" }, { t: 11, etiket: "0" }] }) + yazi(400, 208, "Üstteki rakamlar o kenarda örneklenen x'tir.", "g-mini g-soluk");
}

// ---- G-H6-02: Dizi yakalayıcı (etkileşimli) ----
export const FSM_VARSAYILAN = { desen: "101", bitler: "1010", ortusen: true };
export function fsmCizimi(desen: string, bitler: string, ortusen: boolean): string {
  const iz = fsmIzi(desen, bitler, ortusen);
  const son = iz[iz.length - 1];
  const n = desen.length;
  const satir = (y: number, ad: string, adet: number, secili: number, cikis: number, git: (b: string) => number, alt: (k: number) => string | undefined) => {
    const x = (k: number) => 150 + k * (n === 4 ? 112 : 140);
    let s = yazi(20, y - 8, ad, "g-kucuk g-kalin", "start") + yazi(20, y + 11, `y = ${cikis}`, `g-kucuk g-kod ${cikis ? "g-renk-c g-kalin" : "g-soluk"}`, "start");
    const d = Array.from({ length: adet }, (_, k) => ({ ad: `S${k}`, alt: alt(k), x: x(k), y, cls: k === secili ? "g-dolu g-secili" : "g-kutu" }));
    // Yalnızca etkin durumdan çıkan iki ok çizilir
    const g = ["0", "1"].map((b) => {
      const h = git(b);
      if (h === secili) return { a: `S${secili}`, b: `S${h}`, etiket: b, aci: b === "1" ? -90 : 90 };
      const uzak = Math.abs(h - secili);
      return { a: `S${secili}`, b: `S${h}`, etiket: b, egim: h > secili ? 0 : uzak === 1 ? -20 : 12 + uzak * 9 };
    });
    return s + durumDiyagrami(d, g, 26);
  };
  const m = son?.moore ?? 0;
  const e = son?.mealy ?? 0;
  const mealyGit = (b: string) => {
    const izi = fsmIzi(desen, bitler + b, ortusen);
    return izi[izi.length - 1]!.mealy;
  };
  let s = satir(76, "Moore", n + 1, m, m === n ? 1 : 0, (b) => mooreAdim(desen, m, b, ortusen), (k) => (k === n ? "y=1" : "y=0"));
  s += satir(212, "Mealy", n, e, son?.mealyCikis ?? 0, mealyGit, () => undefined);
  return s;
}

// ---- G-H6-03: 101 yakalayıcının (Moore, örtüşen) tam diyagramı ----
const uclu = (desen: string) => Array.from({ length: desen.length + 1 }, (_, k) => [gecis(desen, k, "0"), gecis(desen, k, "1")] as const);
function yakala101(): string {
  const X = [90, 250, 410, 570];
  const g = uclu("101");
  let s = ok([[24, 110], [58, 110]]) + yazi(36, 96, "rst", "g-mini");
  s += durumDiyagrami(
    X.map((x, k) => ({ ad: `S${k}`, alt: k === 3 ? "y=1" : "y=0", x, y: 110, cls: k === 3 ? "g-ton1" : "g-kutu" })),
    [
      { a: "S0", b: `S${g[0]![0]}`, etiket: "0", aci: -90 },
      { a: "S0", b: `S${g[0]![1]}`, etiket: "1" },
      { a: "S1", b: `S${g[1]![1]}`, etiket: "1", aci: -90 },
      { a: "S1", b: `S${g[1]![0]}`, etiket: "0" },
      { a: "S2", b: `S${g[2]![1]}`, etiket: "1" },
      { a: "S2", b: `S${g[2]![0]}`, etiket: "0", egim: 46 },
      { a: "S3", b: `S${g[3]![0]}`, etiket: "0", egim: 20 },
      { a: "S3", b: `S${g[3]![1]}`, etiket: "1", egim: -52 },
    ],
  );
  s += satirlar(90, 228, ["S0: işe yarar bir şey yok", "S1: son bit 1", "S2: son iki bit 10", "S3: son üç bit 101"].slice(0, 2), "g-mini g-soluk", "start", 17);
  return s + satirlar(340, 228, ["S2: son iki bit 10", "S3: son üç bit 101"], "g-mini g-soluk", "start", 17);
}

// ---- G-S6-1: 2023 finali S3 diyagramı ----
function finalFsm(): string {
  let s = yazi(150, 20, "Start State", "g-mini") + yazi(300, 292, "Final State", "g-mini");
  s += durumDiyagrami(
    [
      { ad: "S0", alt: "out=0", x: 150, y: 90 },
      { ad: "S1", alt: "out=0", x: 450, y: 90 },
      { ad: "S2", alt: "out=1", x: 300, y: 230 },
    ],
    [
      { a: "S0", b: "S0", etiket: "in=0", aci: 180 },
      { a: "S0", b: "S1", etiket: "in=1", egim: 26 },
      { a: "S1", b: "S0", etiket: "in=0", egim: 14 },
      { a: "S1", b: "S2", etiket: "in=1", egim: -10 },
      { a: "S2", b: "S1", etiket: "in=1", egim: -18 },
      { a: "S2", b: "S0", etiket: "in=0", egim: 22 },
    ],
    36,
  );
  return s;
}

// ---- G-H6-04: Örtüşen 11 yakalayıcı ----
function ortusen11(): string {
  return durumDiyagrami(
    [
      { ad: "S0", alt: "y=0", x: 150, y: 90 },
      { ad: "S1", alt: "y=0", x: 330, y: 90 },
      { ad: "S2", alt: "y=1", x: 510, y: 90, cls: "g-ton1" },
    ],
    [
      { a: "S0", b: "S0", etiket: "0", aci: 180 },
      { a: "S0", b: "S1", etiket: "1", egim: 14 },
      { a: "S1", b: "S0", etiket: "0", egim: 14 },
      { a: "S1", b: "S2", etiket: "1", egim: 0 },
      { a: "S2", b: "S2", etiket: "1", aci: 0 },
      { a: "S2", b: "S0", etiket: "0", egim: 56 },
    ],
  );
}

// ---- G-H6-05: Trafik ışığı ----
function trafik(): string {
  return durumDiyagrami(
    [
      { ad: "KIRMIZI", alt: "5 saat", x: 130, y: 80, cls: "g-hata" },
      { ad: "YESIL", alt: "4 saat", x: 330, y: 80, cls: "g-ton1" },
      { ad: "SARI", alt: "2 saat", x: 530, y: 80, cls: "g-ton2" },
    ],
    [
      { a: "KIRMIZI", b: "YESIL", etiket: "say == 4", egim: 0 },
      { a: "YESIL", b: "SARI", etiket: "say == 3", egim: 0 },
      { a: "SARI", b: "KIRMIZI", etiket: "say == 1", egim: 38 },
    ],
    38,
  );
}

// ---- G-H6-06: UART çerçevesi ve örnekleme anları ----
function uartCerceve(): string {
  const x0 = 60;
  const w = 54;
  const bit = ["1", "0", "1", "0", "0", "1", "0", "1", "0", "1", "1"];
  const ad = ["boşta", "başla", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "dur"];
  let s = yazi(330, 14, "0xA5 = 1010 0101, önce b0 gelir", "g-kucuk g-kalin") + yazi(50, 60, "rx", "g-kod g-kucuk", "end");
  let once = "1";
  bit.forEach((b, i) => {
    const x = x0 + i * w;
    if (once !== b) s += cizgi([[x, 44], [x, 76]], "g-dalga");
    s += cizgi([[x, b === "1" ? 44 : 76], [x + w, b === "1" ? 44 : 76]], "g-dalga") + yazi(x + w / 2, 96, ad[i]!, "g-mini");
    if (i > 0) s += ok([[x + w / 2, 128], [x + w / 2, 108]], "g-cizgi g-renk-a-cizgi", "g-renk-a");
    once = b;
  });
  s += yazi(330, 142, "Her ok bir örnekleme anıdır: başlangıç bitinin ortasından sonra bir bit süresi arayla", "g-mini g-soluk");
  return s;
}

// ---- G-H6-07: UART alıcının durumları ----
function uartFsm(): string {
  let s = durumDiyagrami(
    [
      { ad: "BOSTA", x: 50, y: 90 },
      { ad: "BASLA", x: 220, y: 90 },
      { ad: "VERI", x: 420, y: 90 },
      { ad: "DUR", x: 600, y: 90 },
    ],
    [
      { a: "BOSTA", b: "BASLA", etiket: "rx = 0", egim: 0 },
      { a: "BASLA", b: "BOSTA", etiket: "ortada rx = 1", egim: -30 },
      { a: "BASLA", b: "VERI", etiket: "ortada rx = 0", egim: 0 },
      { a: "VERI", b: "VERI", etiket: "bit < 7", aci: -90 },
      { a: "VERI", b: "DUR", etiket: "8 bit bitti", egim: 0 },
      { a: "DUR", b: "BOSTA", etiket: "dur biti: hazir = 1", egim: 58 },
    ],
    32,
  );
  return s;
}

// ---- G-H7-01: Halka tampon ----
function halka(): string {
  let s = "";
  const ic = ["", "", "C", "D", "E", "", "", ""];
  ic.forEach((v, i) => {
    s += kutu(90 + i * 62, 60, 62, 40, v ? "g-ton1" : "g-kutu") + yazi(121 + i * 62, 80, v, "g-kucuk g-kalin") + yazi(121 + i * 62, 112, String(i), "g-mini g-soluk");
  });
  s += ok([[245, 22], [245, 58]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(252, 28, "oku = 2: sıradaki çıkacak", "g-mini g-renk-a", "start");
  s += ok([[431, 22], [431, 58]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(438, 28, "yaz = 5: ilk boş yer", "g-mini g-renk-b", "start");
  s += cizgi([[586, 80], [610, 80], [610, 136], [66, 136], [66, 80]], "g-kesik") + ok([[66, 80], [90, 80]], "g-kesik") + yazi(338, 150, "7'den sonra yeniden 0: işaretçi 3 bit olduğu için kendiliğinden döner", "g-mini g-soluk");
  return s;
}

// ---- G-H7-02: FIFO simülatörü (etkileşimli) ----
export const FIFO_VARSAYILAN: Fifo = { ...fifoBos(), bellek: [10, 11, 12, null], yaz: 3, sayac: 3, siradaki: 13 };
export function fifoCizimi(f: Fifo): string {
  const w = 90;
  const x0 = 130;
  const ya = f.yaz % DERINLIK;
  const oa = f.oku % DERINLIK;
  const dolular = new Set(Array.from({ length: (f.yaz - f.oku + 2 * DERINLIK) % (2 * DERINLIK) }, (_, i) => (f.oku + i) % DERINLIK));
  let s = "";
  f.bellek.forEach((v, i) => {
    s += kutu(x0 + i * w, 62, w, 44, dolular.has(i) ? "g-ton1" : "g-kutu") + yazi(x0 + i * w + w / 2, 84, v === null ? "" : String(v), `g-kod ${dolular.has(i) ? "g-kalin" : "g-soluk"}`) + yazi(x0 + i * w + w / 2, 118, `adres ${i}`, "g-mini g-soluk");
  });
  const mx = (a: number) => x0 + a * w + w / 2;
  s += ok([[mx(ya), 32], [mx(ya), 60]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(mx(ya), 20, `yaz = ${f.yaz.toString(2).padStart(3, "0")}`, "g-mini g-kod g-renk-b");
  s += ok([[mx(oa), 160], [mx(oa), 130]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(mx(oa), 172, `oku = ${f.oku.toString(2).padStart(3, "0")}`, "g-mini g-kod g-renk-a");
  s += satirlar(x0 + 4 * w + 24, 66, [`count = ${f.sayac}`, `dout = ${f.cikis ?? "x"}`], "g-kucuk g-kod", "start", 20);
  s += kutu(20, 60, 90, 22, f.sayac === DERINLIK ? "g-uyari" : "g-kutu") + yazi(65, 71, `full = ${f.sayac === DERINLIK ? 1 : 0}`, "g-mini g-kod");
  s += kutu(20, 88, 90, 22, f.sayac === 0 ? "g-uyari" : "g-kutu") + yazi(65, 99, `empty = ${f.sayac === 0 ? 1 : 0}`, "g-mini g-kod");
  return s;
}

// ---- G-H7-03: Fazladan bitle dolu ve boş ----
function fazlaBit(): string {
  const satir = (y: number, ad: string, yaz: string, oku: string, sonuc: string, ust: boolean) =>
    yazi(20, y + 13, ad, "g-kucuk g-kalin", "start") + yazi(150, y + 13, "yaz", "g-mini g-kod", "end") + bitDizisi(158, y, yaz, { vurgu: [0], vurguCls: ust ? "g-ton2" : "g-bant-2" }) + yazi(310, y + 13, "oku", "g-mini g-kod", "end") + bitDizisi(318, y, oku, { vurgu: [0], vurguCls: ust ? "g-ton2" : "g-bant-2" }) + yazi(430, y + 13, sonuc, "g-mini", "start");
  return satir(14, "Boş", "001", "001", "bütün bitler aynı", false) + satir(62, "Dolu", "101", "001", "adres aynı, üst bit farklı", true) + satir(110, "Arada", "010", "001", "adresler farklı: 1 eleman var", false);
}

// ---- G-H7-04: Asenkron FIFO ----
function asenkron(): string {
  let s = kutu(10, 10, 300, 210, "g-bolge-a") + kutu(350, 10, 300, 210, "g-bolge-b") + yazi(160, 26, "yazma saati: wclk", "g-kucuk g-kalin") + yazi(500, 26, "okuma saati: rclk", "g-kucuk g-kalin");
  s += blok(40, 60, 110, 50, "yaz işaretçisi", "g-kutu", "ikili → Gray") + blok(510, 60, 110, 50, "oku işaretçisi", "g-kutu", "ikili → Gray") + blok(270, 50, 120, 70, "bellek", "g-bant-2", "iki portlu");
  s += ok([[150, 75], [270, 75]], "g-yol") + ok([[510, 75], [390, 75]], "g-yol");
  s += blok(380, 150, 80, 44, "2 FF", "g-bant-3", "rclk") + blok(200, 150, 80, 44, "2 FF", "g-bant-3", "wclk");
  s += ok([[95, 110], [95, 136], [330, 136], [330, 162], [380, 162]]) + ok([[565, 110], [565, 205], [320, 205], [320, 180], [280, 180]]);
  s += ok([[460, 172], [500, 172]]) + yazi(506, 172, "empty", "g-kod g-kucuk", "start") + ok([[200, 172], [150, 172]]) + yazi(144, 172, "full", "g-kod g-kucuk", "end");
  return s;
}

// ---- G-H8-01: Yerleşim planı ----
function plan(): string {
  let s = kutu(20, 14, 300, 300, "g-yonga");
  for (let i = 0; i < 6; i++) s += kutu(66 + i * 36, 18, 22, 16, "g-io") + kutu(66 + i * 36, 294, 22, 16, "g-io") + kutu(24, 60 + i * 36, 16, 22, "g-io") + kutu(300, 60 + i * 36, 16, 22, "g-io");
  s += `<rect x="52" y="46" width="236" height="236" class="g-cizgi g-renk-b-cizgi" style="stroke-width:5"/>`;
  for (const x of [110, 170, 230]) s += cizgi([[x, 48], [x, 280]], "g-cizgi g-renk-b-cizgi");
  s += blok(66, 60, 90, 80, "RAM", "g-bant-2") + blok(66, 196, 90, 72, "PLL", "g-bant-2") + blok(182, 60, 92, 208, "standart", "g-bant-3", "hücre alanı");
  s += satirlar(350, 40, ["Dış kenar: giriş-çıkış bacakları", "Kalın çerçeve: güç halkası", "Dikey çizgiler: güç şeritleri", "Makrolar (RAM, PLL) kenara yakın", "Kalan alan: standart hücreler"], "g-kucuk", "start", 24);
  s += satirlar(350, 190, ["Kullanım oranı = hücre alanı / çekirdek alanı", "En-boy oranı = yükseklik / genişlik"], "g-kucuk g-kalin", "start", 24);
  return s;
}

// ---- G-H8-02: Kurulum ve tutma ----
function kurulum(): string {
  let s = blok(40, 40, 80, 70, "FF1") + blok(220, 45, 170, 60, "kombinasyonel mantık", "g-bant-2", "t_mantık = 6 ns") + blok(490, 40, 80, 70, "FF2");
  s += ok([[120, 60], [220, 60]], "g-yol") + ok([[390, 60], [490, 60]], "g-yol") + yazi(170, 48, "t_cq = 1 ns", "g-mini") + yazi(440, 48, "t_kurulum = 1 ns", "g-mini");
  s += cizgi([[20, 150], [530, 150], [530, 110]]) + cizgi([[80, 150], [80, 110]]) + nokta(80, 150) + yazi(20, 164, "clk", "g-kod g-kucuk", "start");
  s += yazi(330, 178, "En kısa periyot = 1 + 6 + 1 = 8 ns, en yüksek frekans 125 MHz", "g-kucuk g-kalin");
  return s;
}

// ---- G-H8-03: Tasarım kuralları ----
function kurallar(): string {
  let s = kutu(40, 50, 140, 36, "g-bant-2") + kutu(40, 118, 140, 36, "g-bant-2") + yazi(110, 68, "metal 1", "g-mini") + yazi(110, 136, "metal 1", "g-mini");
  s += cizgi([[196, 50], [196, 86]]) + cizgi([[191, 50], [201, 50]]) + cizgi([[191, 86], [201, 86]]) + yazi(206, 68, "en az genişlik", "g-mini", "start");
  s += cizgi([[196, 90], [196, 114]], "g-cizgi g-renk-b-cizgi") + cizgi([[191, 88], [201, 88]], "g-cizgi g-renk-b-cizgi") + cizgi([[191, 117], [201, 117]], "g-cizgi g-renk-b-cizgi") + yazi(206, 102, "en az aralık", "g-mini", "start");
  s += kutu(400, 60, 90, 90, "g-bant-3") + kutu(425, 85, 40, 40, "g-uc") + yazi(445, 48, "metal", "g-mini") + yazi(445, 105, "delik", "g-mini", "middle").replace('class="g-metin g-mini"', 'class="g-mini" style="fill:var(--panel)"');
  s += cizgi([[467, 138], [488, 138]], "g-cizgi g-renk-b-cizgi") + yazi(498, 138, "çevreleme payı", "g-mini", "start");
  return s;
}

// ---- G-H8-04: Takılı kalma hatası ----
function takili(): string {
  let s = ve(180, 30, 80, 54) + veya(380, 60, 80, 54);
  s += ok([[90, 42], [180, 42]]) + yazi(82, 42, "A = 1", "g-kucuk g-kod", "end") + ok([[90, 72], [180, 72]]) + yazi(82, 72, "B = 1", "g-kucuk g-kod", "end");
  s += cizgi([[260, 57], [330, 57], [330, 74], [394, 74]], "g-cizgi g-renk-b-cizgi") + yazi(296, 42, "n takılı-0", "g-mini g-kalin g-renk-b");
  s += cizgi([[90, 102], [394, 102]]) + yazi(82, 102, "C = 0", "g-kucuk g-kod", "end") + ok([[460, 87], [530, 87]]) + yazi(538, 78, "sağlam: Y = 1", "g-mini g-renk-c g-kalin", "start") + yazi(538, 96, "arızalı: Y = 0", "g-mini g-renk-b g-kalin", "start");
  s += yazi(330, 142, "A = B = 1 hatayı uyarır (n = 1 olmalı), C = 0 farkı çıkışa taşır.", "g-mini g-soluk");
  return s;
}

// ---- G-H8-05: Tarama zinciri ----
function tarama(): string {
  let s = blok(60, 16, 520, 44, "kombinasyonel mantık", "g-bant-2");
  [110, 270, 430].forEach((x, i) => {
    s += blok(x, 100, 100, 54, `FF${i + 1}`) + ok([[x + 30, 60], [x + 30, 100]]) + yazi(x + 24, 80, "D", "g-mini g-kod", "end") + ok([[x + 75, 100], [x + 75, 60]]) + yazi(x + 81, 80, "Q", "g-mini g-kod", "start");
  });
  s += ok([[50, 127], [110, 127]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + ok([[210, 127], [270, 127]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + ok([[370, 127], [430, 127]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + ok([[530, 127], [590, 127]], "g-cizgi g-renk-a-cizgi", "g-renk-a");
  s += yazi(44, 127, "SI", "g-kucuk g-kod g-renk-a", "end") + yazi(596, 127, "SO", "g-kucuk g-kod g-renk-a", "start") + yazi(320, 178, "SE = 1: alttaki yatay yol, kaydırma.  SE = 0: normal çalışma, D girişinden yakalama.", "g-mini g-soluk");
  return s;
}

const g = (kod: string, baslik: string, aciklama: string, en: number, boy: number, icerik: string, etkilesim?: string): Gorsel => ({ kod, baslik, aciklama, en, boy, icerik, ...(etkilesim ? { etkilesim } : {}) });

export const ILERI_GORSELLER: Gorsel[] = [
  g("G-H6-01", "101 yakalayıcıda Moore ve Mealy çıkışı", "x dizisi 1, 0, 1. Mealy çıkışı üçüncü bit gelirken kenardan önce, Moore çıkışı o kenardan sonra 1 olur.", 670, 220, mooreMealy()),
  g("G-H6-02", "Dizi yakalayıcıyı adım adım çalıştır", "Moore ve Mealy durumları yan yana; etkin durum ve ondan çıkan iki geçiş gösterilir.", 660, 280, fsmCizimi(FSM_VARSAYILAN.desen, FSM_VARSAYILAN.bitler, FSM_VARSAYILAN.ortusen), "fsm"),
  g("G-H6-03", "101 yakalayıcı: Moore, örtüşen", "S0 1 ile S1'e, S1 0 ile S2'ye, S2 1 ile S3'e gider. S1 1'de yerinde kalır, S2 0 ile S0'a, S3 0 ile S2'ye, 1 ile S1'e döner.", 660, 260, yakala101()),
  g("G-S6-1", "Sorudaki FSM diyagramı", "S0 (out=0) in=0 ile kendinde kalır, in=1 ile S1'e gider. S1 (out=0) in=0 ile S0'a, in=1 ile S2'ye gider. S2 (out=1) in=0 ile S0'a, in=1 ile S1'e gider.", 600, 305, finalFsm()),
  g("G-H6-04", "Örtüşen 11 yakalayıcı", "S2 durumunda 1 gelince S2'de kalınır; 0 gelince S0'a dönülür.", 660, 180, ortusen11()),
  g("G-H6-05", "Süreli trafik ışığı", "Kırmızı 5, yeşil 4, sarı 2 saat çevrimi sürer ve döngü başa döner.", 660, 200, trafik()),
  g("G-H6-06", "UART çerçevesi ve örnekleme anları", "Boşta 1, başlangıç biti 0, sonra düşük bitten başlayarak sekiz veri biti ve 1 olan dur biti. Her bit ortasında örneklenir.", 670, 155, uartCerceve()),
  g("G-H6-07", "UART alıcının durumları", "BOSTA rx 0 olunca BASLA'ya, bitin ortasında hâlâ 0 ise VERI'ye, sekiz bitten sonra DUR'a, sonra BOSTA'ya geçilir.", 660, 225, uartFsm()),
  g("G-H7-01", "Sekiz gözlü FIFO: halka tampon", "2, 3 ve 4 numaralı gözler dolu; okuma işaretçisi 2'yi, yazma işaretçisi 5'i gösterir.", 660, 162, halka()),
  g("G-H7-02", "FIFO'yu kendin çalıştır", "Dört gözlü FIFO; yazma ve okuma işaretçileri, sayaç ve bayraklar.", 660, 185, fifoCizimi(FIFO_VARSAYILAN), "fifo"),
  g("G-H7-03", "Fazladan bir bitle dolu ve boş ayrımı", "Dört gözlü FIFO'da üç bitlik işaretçiler: hepsi aynıysa boş, yalnız üst bit farklıysa dolu.", 660, 150, fazlaBit()),
  g("G-H7-04", "Asenkron FIFO", "Yazma ve okuma işaretçileri Gray koda çevrilip iki flip-flop üzerinden öteki saat alanına geçer.", 660, 230, asenkron()),
  g("G-H8-01", "Basit bir yerleşim planı", "Çevrede bacaklar, güç halkası ve şeritleri, köşelerde RAM ve PLL makroları, sağda standart hücre alanı.", 680, 325, plan()),
  g("G-H8-02", "Kurulum süresi ve en yüksek saat frekansı", "FF1'den FF2'ye yol: 1 ns saat-çıkış, 6 ns mantık, 1 ns kurulum; en kısa periyot 8 ns.", 660, 195, kurulum()),
  g("G-H8-03", "Üç temel tasarım kuralı", "En az genişlik, en az aralık ve bağlantı deliğini çevreleyen metal payı.", 640, 170, kurallar()),
  g("G-H8-04", "Takılı-0 hatasını bulan vektör", "A ve B 1, C 0 verilir; VE kapısının çıkışı 0'da takılıysa Y 1 yerine 0 olur.", 660, 158, takili()),
  g("G-H8-05", "Tarama zinciri", "Üç flip-flop test kipinde SI'dan SO'ya kaydırmalı yazmaç olarak bağlanır.", 640, 192, tarama()),
];
