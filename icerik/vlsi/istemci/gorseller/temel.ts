// 1-5. ünitelerin şekilleri
import type { Gorsel } from "../../../../src/gorseller/tip";
import { bitDizisi, blok, cizgi, dalga, kutu, mux, nokta, ok, satirlar, yazi } from "./ortak";

const hat = "g-cizgi";

// ---- G-H1-01: CMOS DEĞİL ve VE DEĞİL ----
// Transistör: dikey kanal, solda geçit; PMOS'un geçidinde yuvarlak
function mos(x: number, y: number, p: boolean, giris: string): string {
  let s = cizgi([[x, y], [x, y + 12], [x - 10, y + 12], [x - 10, y + 38], [x, y + 38], [x, y + 50]]);
  s += cizgi([[x - 16, y + 12], [x - 16, y + 38]]);
  const gx = p ? x - 24 : x - 16;
  if (p) s += `<circle cx="${x - 20}" cy="${y + 25}" r="4" class="g-kutu"/>`;
  s += cizgi([[gx, y + 25], [x - 42, y + 25]]) + yazi(x - 48, y + 25, giris, "g-kucuk g-kod", "end");
  s += yazi(x + 8, y + 25, p ? "PMOS" : "NMOS", `g-mini ${p ? "g-renk-b" : "g-renk-a"}`, "start");
  return s;
}
function cmos(): string {
  let s = yazi(140, 16, "DEĞİL: Y = ~A", "g-kucuk g-kalin");
  s += cizgi([[110, 36], [170, 36]]) + yazi(178, 36, "VDD", "g-mini", "start");
  s += cizgi([[140, 36], [140, 60]]) + mos(140, 60, true, "A") + mos(140, 130, false, "A");
  s += cizgi([[140, 110], [140, 130]]) + ok([[140, 120], [215, 120]]) + yazi(222, 120, "Y", "g-kucuk g-kalin", "start");
  s += cizgi([[140, 180], [140, 246]]) + cizgi([[122, 246], [158, 246]]) + yazi(166, 246, "GND", "g-mini", "start");
  const x = 420;
  s += yazi(x + 60, 16, "VE DEĞİL: Y = ~(A & B)", "g-kucuk g-kalin");
  s += cizgi([[x - 20, 36], [x + 150, 36]]) + yazi(x + 158, 36, "VDD", "g-mini", "start");
  s += cizgi([[x, 36], [x, 50]]) + mos(x, 50, true, "A") + cizgi([[x + 130, 36], [x + 130, 50]]) + mos(x + 130, 50, true, "B");
  s += cizgi([[x, 100], [x, 116], [x + 130, 116], [x + 130, 100]]);
  s += cizgi([[x + 65, 116], [x + 65, 134]]) + nokta(x + 65, 116) + ok([[x + 130, 116], [x + 185, 116]]) + yazi(x + 192, 116, "Y", "g-kucuk g-kalin", "start");
  s += mos(x + 65, 134, false, "A") + mos(x + 65, 184, false, "B");
  s += cizgi([[x + 65, 234], [x + 65, 246]]) + cizgi([[x + 47, 246], [x + 83, 246]]) + yazi(x + 91, 246, "GND", "g-mini", "start");
  return s;
}

// ---- G-H1-02: Fotolitografi ile bir katmanın desenlenmesi ----
function litografi(): string {
  const adimlar: [string, string][] = [
    ["1. Oksitleme", "yüzeyde SiO₂"],
    ["2. Fotorezist", "ışığa duyarlı kat"],
    ["3. Pozlama", "maskeden UV ışık"],
    ["4. Banyo", "ışık gören açılır"],
    ["5. Aşındırma", "açık oksit gider"],
    ["6. Katkılama", "iyon ekilir"],
  ];
  let s = "";
  adimlar.forEach(([ad, alt], i) => {
    const x = 20 + (i % 3) * 215;
    const y = 30 + Math.floor(i / 3) * 170;
    const w = 180;
    s += yazi(x + w / 2, y - 14, ad, "g-kucuk g-kalin");
    s += kutu(x, y + 80, w, 36, "g-bant-1") + yazi(x + w / 2, y + 104, "silisyum", "g-mini");
    const pen = x + 65;
    if (i < 4) s += kutu(x, y + 66, w, 14, "g-bant-2");
    else s += kutu(x, y + 66, 65, 14, "g-bant-2") + kutu(pen + 50, y + 66, 65, 14, "g-bant-2");
    if (i === 1 || i === 2) s += kutu(x, y + 52, w, 14, "g-bant-3");
    if (i === 3 || i === 4) s += kutu(x, y + 52, 65, 14, "g-bant-3") + kutu(pen + 50, y + 52, 65, 14, "g-bant-3");
    if (i === 2) {
      s += kutu(x, y + 26, 65, 8, "g-uc") + kutu(pen + 50, y + 26, 65, 8, "g-uc");
      for (const d of [8, 25, 42]) s += ok([[pen + d, y + 4], [pen + d, y + 48]], "g-cizgi g-renk-b-cizgi", "g-renk-b");
    }
    if (i === 5) {
      for (const d of [8, 25, 42]) s += ok([[pen + d, y + 34], [pen + d, y + 76]], "g-cizgi g-renk-a-cizgi", "g-renk-a");
      s += kutu(pen, y + 80, 50, 14, "g-hata");
    }
    s += yazi(x + w / 2, y + 130, alt, "g-mini g-soluk");
  });
  return s;
}

// ---- G-H1-03: Y diyagramı ----
function yDiyagrami(): string {
  const [cx, cy] = [340, 170];
  let s = "";
  [130, 95, 60, 25].forEach((r) => (s += `<circle cx="${cx}" cy="${cy}" r="${r}" class="g-kesik"/>`));
  const uc = (aci: number, r: number): [number, number] => [cx + r * Math.cos((aci * Math.PI) / 180), cy + r * Math.sin((aci * Math.PI) / 180)];
  for (const a of [-150, -30, 90]) s += cizgi([[cx, cy], uc(a, 142)]);
  const eksen = (a: number, adlar: string[], hiza: "start" | "end", cls: string) =>
    adlar.map((ad, i) => {
      const [x, y] = uc(a, 130 - i * 35);
      return nokta(x, y, cls) + (a === 90 ? yazi(x + 9, y + 1, ad, "g-mini", "start") : yazi(x + (hiza === "end" ? -7 : 7), y + 11, ad, "g-mini", hiza));
    }).join("");
  s += eksen(-150, ["algoritma", "RTL", "Boole denklemi", "transistör denk."], "end", "g-renk-a");
  s += eksen(-30, ["işlemci, bellek", "ALU, yazmaç", "kapı, flip-flop", "transistör"], "start", "g-renk-b");
  s += eksen(90, ["kalıp planı", "blok, makro", "hücre", "çokgen"], "start", "g-renk-c");
  s += yazi(150, 60, "DAVRANIŞ", "g-kucuk g-kalin", "end") + yazi(150, 77, "ne yapar?", "g-mini g-soluk", "end");
  s += yazi(530, 60, "YAPI", "g-kucuk g-kalin", "start") + yazi(530, 77, "nelerden kurulu?", "g-mini g-soluk", "start");
  s += yazi(cx, 325, "FİZİKSEL: silisyumda nerede?", "g-kucuk g-kalin");
  s += satirlar(20, 230, ["Dıştan içe: soyuttan ayrıntıya", "Sentez: davranıştan yapıya", "Yerleşim: yapıdan fiziksele"], "g-mini", "start", 17);
  return s;
}

// ---- G-H1-04: ASIC akışı ----
function akis(): string {
  const k: [string, string][] = [
    ["Belirtim", "ne isteniyor?"],
    ["RTL kodlama", "Verilog"],
    ["İşlevsel benzetim", "testbench"],
    ["Mantık sentezi", "standart hücreler"],
    ["Yerleşim planı", "bloklar, güç hattı"],
    ["Yerleştirme", "hücrelerin yeri"],
    ["Saat ağacı, yönlendirme", "teller"],
    ["Son denetim", "STA, DRC, LVS"],
    ["Maskeye gönderme", "GDSII dosyası"],
  ];
  let s = "";
  k.forEach(([ad, alt], i) => {
    const satir = Math.floor(i / 3);
    const sutun = satir % 2 ? 2 - (i % 3) : i % 3;
    const x = 15 + sutun * 220;
    const y = 15 + satir * 90;
    s += blok(x, y, 180, 52, ad, i < 3 ? "g-bant-2" : i < 4 ? "g-bant-1" : "g-bant-3", alt);
    if (i === k.length - 1) return;
    if (i % 3 === 2) s += ok([[x + 90, y + 52], [x + 90, y + 88]]);
    else s += satir % 2 ? ok([[x, y + 26], [x - 38, y + 26]]) : ok([[x + 180, y + 26], [x + 218, y + 26]]);
  });
  s += yazi(330, 268, "Sentez dahil ilk dört adım ön uç (ne yapacağı), sonrası arka uç (nerede duracağı).", "g-mini g-soluk");
  return s;
}

// ---- G-H1-05: Hiyerarşi ağacı ----
function hiyerarsi(): string {
  let s = blok(260, 10, 140, 40, "islemci", "g-bant-2");
  const orta: [number, string][] = [[60, "denetim"], [270, "alu"], [480, "yazmaclar"]];
  for (const [x, ad] of orta) s += cizgi([[330, 50], [330, 66], [x + 60, 66], [x + 60, 82]]) + blok(x, 82, 120, 36, ad);
  const yap: [number, string][] = [[165, "topla8"], [285, "kaydirici"], [405, "mantik"]];
  for (const [x, ad] of yap) s += cizgi([[330, 118], [330, 132], [x + 50, 132], [x + 50, 148]]) + blok(x, 148, 100, 34, ad);
  s += cizgi([[215, 182], [215, 196], [155, 196], [155, 210]]) + cizgi([[215, 196], [275, 196], [275, 210]]);
  s += blok(105, 210, 100, 34, "topla4", "g-bant-3") + blok(225, 210, 100, 34, "topla4", "g-bant-3");
  s += yazi(345, 227, "aynı modülün iki örneği", "g-mini g-soluk", "start");
  return s;
}

// ---- G-H2-01: Modül ve portlar ----
function modul(): string {
  let s = kutu(220, 30, 220, 150, "g-kutu") + yazi(330, 48, "module sayac8", "g-kucuk g-kod g-kalin");
  s += kutu(275, 80, 110, 60, "g-bant-2") + yazi(330, 102, "yazmaç", "g-mini") + yazi(330, 119, "reg [7:0] q", "g-mini g-kod");
  const g: [string, string, number][] = [["input clk", "1 bit", 80], ["input rst", "1 bit", 110], ["input [7:0] d", "8 bit", 140]];
  for (const [ad, en, y] of g) s += ok([[110, y], [220, y]], en === "8 bit" ? "g-yol" : hat) + yazi(102, y - 7, ad, "g-mini g-kod", "end") + yazi(102, y + 8, en, "g-mini g-soluk", "end");
  s += ok([[440, 110], [540, 110]], "g-yol") + yazi(548, 103, "output reg [7:0] q", "g-mini g-kod", "start") + yazi(548, 118, "8 bit", "g-mini g-soluk", "start");
  return s;
}

// ---- G-H2-02: Sayı sabitinin parçaları ----
function sabit(): string {
  let s = "";
  const p: [string, number, number, string, string][] = [
    ["8", 90, 60, "genişlik", "kaç bit (onluk yazılır)"],
    ["'h", 150, 70, "taban", "b, o, d ya da h"],
    ["ba", 220, 90, "değer", "o tabandaki rakamlar"],
  ];
  p.forEach(([m, x, w, ad], i) => {
    s += kutu(x, 20, w, 46, ["g-bant-1", "g-bant-2", "g-bant-3"][i]) + `<text x="${x + w / 2}" y="43" dy="0.35em" text-anchor="middle" class="g-metin g-kod" style="font-size:24px">${m}</text>`;
    s += yazi(x + w / 2, 84, ad, "g-kucuk g-kalin");
  });
  s += satirlar(90, 112, p.map(([, , , ad, ac]) => `${ad}: ${ac}`), "g-mini g-soluk", "start", 17);
  s += yazi(350, 43, "= 1011 1010 = 186", "g-kod", "start");
  s += yazi(350, 84, "2'd15: 15 = 1111, iki bite sığmaz", "g-kucuk g-kod", "start");
  s += bitDizisi(350, 104, "1111", { vurgu: [2, 3], vurguCls: "g-ton1" });
  s += yazi(478, 111, "üst bitler atılır,", "g-mini", "start") + yazi(478, 127, "kalan 11 = 3", "g-mini g-kalin", "start");
  return s;
}

// ---- G-H2-03: Yapısal koddan şemaya ----
function yapisal(): string {
  let s = blok(180, 30, 110, 70, "u0", "g-kutu", "yaz1") + blok(390, 30, 110, 70, "u1", "g-kutu", "yaz1");
  s += ok([[70, 50], [180, 50]]) + yazi(62, 50, "a", "g-kod g-kucuk", "end") + yazi(186, 50, "d", "g-mini g-kod", "start") + yazi(284, 50, "q", "g-mini g-kod", "end");
  s += ok([[290, 50], [390, 50]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(340, 38, "ara", "g-kucuk g-kod g-renk-a");
  s += yazi(396, 50, "d", "g-mini g-kod", "start") + yazi(494, 50, "q", "g-mini g-kod", "end");
  s += ok([[500, 50], [590, 50]]) + yazi(598, 50, "y", "g-kod g-kucuk", "start");
  s += cizgi([[70, 135], [350, 135], [350, 82]]) + yazi(62, 135, "clk", "g-kod g-kucuk", "end");
  s += cizgi([[150, 135], [150, 82]]) + ok([[150, 82], [180, 82]]) + ok([[350, 82], [390, 82]]) + nokta(150, 135);
  s += yazi(186, 82, "clk", "g-mini g-kod", "start") + yazi(396, 82, "clk", "g-mini g-kod", "start");
  return s;
}

// ---- G-S2-1: 2024 vizesi S1 ----
function vizeSema(): string {
  const b = (x: number, y: number, ad: string) =>
    blok(x, y, 100, 74, ad) + yazi(x + 6, y + 16, "d", "g-mini g-kod", "start") + yazi(x + 6, y + 42, "clk", "g-mini g-kod", "start") + yazi(x + 6, y + 60, "rstn", "g-mini g-kod", "start") + yazi(x + 94, y + 16, "q", "g-mini g-kod", "end");
  let s = b(180, 20, "u0") + b(410, 20, "u1") + b(180, 125, "u4") + b(410, 125, "u2") + b(410, 230, "u3");
  s += ok([[60, 36], [180, 36]]) + yazi(54, 36, "d", "g-kod g-kucuk", "end");
  s += ok([[280, 36], [410, 36]]) + yazi(345, 26, "q_net[0]", "g-mini g-kod");
  s += ok([[280, 141], [410, 141]]) + yazi(345, 131, "q_net[1]", "g-mini g-kod");
  s += ok([[125, 141], [180, 141]], "g-kesik", "g-renk-b") + yazi(119, 141, "q_net[3]", "g-mini g-kod g-renk-b", "end");
  s += ok([[355, 246], [410, 246]], "g-kesik", "g-renk-b") + yazi(349, 246, "q_net[2]", "g-mini g-kod g-renk-b", "end");
  s += cizgi([[510, 141], [560, 141], [560, 36]], "g-cizgi g-renk-b-cizgi") + cizgi([[510, 36], [560, 36]], "g-cizgi g-renk-b-cizgi") + ok([[560, 36], [600, 36]]) + nokta(560, 36, "g-renk-b") + yazi(606, 36, "supply", "g-kod g-kucuk", "start");
  s += ok([[510, 246], [600, 246]]) + yazi(606, 246, "q", "g-kod g-kucuk", "start");
  s += satirlar(20, 262, ["clk ve rstn beş örneğe de ortaktır.", "Kesik ok: süren yok (z).", "supply: iki süren, çakışma."], "g-mini", "start", 17);
  return s;
}

// ---- G-S2-2: 2023 finali S4 ----
function finalSema(): string {
  const b = (x: number, ad: string) =>
    blok(x, 60, 110, 90, ad, "g-kutu", "Modul2") + yazi(x + 6, 78, "data", "g-mini g-kod", "start") + yazi(x + 104, 78, "q", "g-mini g-kod", "end") + yazi(x + 6, 129, "clock", "g-mini g-kod", "start") + yazi(x + 6, 143, "aset", "g-mini g-kod", "start");
  let s = b(110, "u1") + b(310, "u2") + blok(500, 60, 100, 90, "u3", "g-bant-2", "Modul1");
  s += ok([[220, 78], [310, 78]], "g-yol") + yazi(244, 66, "last", "g-mini g-kod");
  s += ok([[420, 78], [500, 78]], "g-yol") + yazi(446, 66, "present", "g-mini g-kod") + yazi(506, 78, "dataa", "g-mini g-kod", "start");
  s += cizgi([[270, 78], [270, 32], [480, 32], [480, 129]], "g-yol") + ok([[480, 129], [500, 129]], "g-yol") + nokta(270, 78) + yazi(506, 129, "datab", "g-mini g-kod", "start");
  s += ok([[600, 90], [650, 90]], "g-yol") + yazi(625, 106, "result", "g-mini g-kod", "start");
  s += cizgi([[620, 90], [620, 12], [80, 12], [80, 78]], "g-yol") + ok([[80, 78], [110, 78]], "g-yol") + nokta(620, 90);
  s += cizgi([[60, 190], [290, 190], [290, 129]]) + cizgi([[90, 190], [90, 129]]) + ok([[90, 129], [110, 129]]) + ok([[290, 129], [310, 129]]) + nokta(90, 190) + yazi(54, 190, "clock", "g-mini g-kod", "end");
  s += cizgi([[60, 212], [300, 212], [300, 143]]) + cizgi([[100, 212], [100, 143]]) + ok([[100, 143], [110, 143]]) + ok([[300, 143], [310, 143]]) + nokta(100, 212) + yazi(54, 212, "clear", "g-mini g-kod", "end");
  s += yazi(340, 212, "Kalın hatlar 4 bittir.", "g-mini g-soluk", "start");
  return s;
}

// ---- G-H3-01: 4:1 çoklayıcı ----
function mux4(): string {
  let s = mux(250, 20, 90, 150, 0.18);
  ["a", "b", "c", "d"].forEach((ad, i) => {
    const y = 42 + i * 35;
    s += ok([[150, y], [250, y]]) + yazi(142, y, ad, "g-kod g-kucuk", "end") + yazi(256, y, `2'b${i.toString(2).padStart(2, "0")}`, "g-mini g-kod", "start");
  });
  s += ok([[340, 95], [440, 95]]) + yazi(448, 95, "y", "g-kod g-kucuk", "start");
  s += ok([[295, 200], [295, 156]], "g-yol") + yazi(304, 192, "sel [1:0]", "g-kod g-kucuk", "start");
  return s;
}

// ---- G-H3-02: Latch'li ve latch'siz ----
function latch(): string {
  return dalga(20, 24, [
    { ad: "en", dalga: "110001100" },
    { ad: "d", dalga: "101100110" },
    { ad: "y (else yok)", dalga: "100000111", cls: "g-dalga g-renk-b-cizgi" },
    { ad: "y (y = 0 başta)", dalga: "100000100", cls: "g-dalga g-renk-c-cizgi" },
  ], { etiketEn: 120, adim: 52, isaretler: [{ t: 7 }] }) + yazi(504, 172, "en = 0: else yazılmayan y eski değeri tutar", "g-mini g-soluk");
}

// ---- G-H3-03: topla8 ----
function topla8(): string {
  let s = blok(350, 60, 150, 70, "t0: topla4", "g-kutu", "düşük 4 bit") + blok(130, 60, 150, 70, "t1: topla4", "g-kutu", "yüksek 4 bit");
  const ust: [number, string][] = [[385, "A[3:0]"], [465, "B[3:0]"], [165, "A[7:4]"], [245, "B[7:4]"]];
  for (const [x, ad] of ust) s += ok([[x, 26], [x, 60]], "g-yol") + yazi(x, 15, ad, "g-mini g-kod");
  s += ok([[570, 95], [500, 95]]) + yazi(578, 95, "cin", "g-kucuk g-kod", "start");
  s += ok([[350, 95], [280, 95]], "g-cizgi g-renk-a-cizgi", "g-renk-a") + yazi(315, 82, "ara", "g-mini g-kod g-renk-a");
  s += ok([[130, 95], [70, 95]]) + yazi(62, 95, "C", "g-kucuk g-kod", "end");
  s += ok([[425, 130], [425, 165]], "g-yol") + yazi(425, 178, "S[3:0]", "g-mini g-kod") + ok([[205, 130], [205, 165]], "g-yol") + yazi(205, 178, "S[7:4]", "g-mini g-kod");
  return s;
}

// ---- G-H4-01: = ve <= ----
function atamalar(): string {
  const ff = (x: number, y: number, ad: string) => blok(x, y, 60, 44, ad) + cizgi([[x, y + 28], [x + 8, y + 34], [x, y + 40]]);
  let s = yazi(160, 16, "q1 <= d;  q2 <= q1;", "g-kucuk g-kod g-kalin") + ff(80, 40, "q1") + ff(200, 40, "q2");
  s += ok([[30, 56], [80, 56]]) + yazi(24, 56, "d", "g-kod g-kucuk", "end") + ok([[140, 56], [200, 56]]) + ok([[260, 56], [300, 56]]);
  s += yazi(160, 110, "iki flip-flop: kaydırmalı yazmaç", "g-mini g-soluk");
  s += yazi(500, 16, "q1 = d;  q2 = q1;", "g-kucuk g-kod g-kalin") + ff(440, 30, "q1") + ff(560, 66, "q2");
  s += ok([[380, 46], [440, 46]]) + yazi(374, 46, "d", "g-kod g-kucuk", "end") + ok([[410, 46], [410, 82], [560, 82]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + nokta(410, 46) + ok([[500, 46], [530, 46]]) + ok([[620, 82], [650, 82]]);
  s += yazi(480, 120, "q2 de doğrudan d'yi alır: gecikme kayboldu", "g-mini g-soluk");
  return s;
}

// ---- G-H4-02: Senkron ve asenkron reset ----
function resetler(): string {
  return dalga(20, 28, [
    { ad: "clk", dalga: "0101010101" },
    { ad: "rst", dalga: "0000110000", cls: "g-dalga g-renk-a-cizgi" },
    { ad: "q senkron", dalga: "0111100111", cls: "g-dalga" },
    { ad: "q asenkron", dalga: "0111000111", cls: "g-dalga g-renk-b-cizgi" },
  ], { etiketEn: 100, adim: 50, isaretler: [{ t: 4, etiket: "rst" }, { t: 5, etiket: "kenar" }] }) + yazi(340, 176, "d = 1. Asenkron q reset gelince, senkron q ilk yükselen kenarda sıfırlanır.", "g-mini g-soluk");
}

// ---- G-H4-03: 50-100 sayıcısında taşma ----
function aralik(): string {
  return dalga(20, 28, [
    { ad: "clk", dalga: "101010101010" },
    { ad: "out", dalga: "=.=.=.=.=.=.", veri: ["98", "99", "100", "101", "50", "50"], cls: "g-dalga g-renk-b-cizgi" },
    { ad: "esit", dalga: "000000110000" },
    { ad: "buyuk", dalga: "000000001100" },
    { ad: "load", dalga: "000000111100", cls: "g-dalga g-renk-a-cizgi" },
  ], { etiketEn: 70, adim: 46, isaretler: [{ t: 4 }, { t: 6 }, { t: 8 }] }) + yazi(340, 208, "out = 100 olduğu bir sonraki kenarda fark edilir; o sırada sayıcı 101'e geçmiştir.", "g-mini g-soluk");
}

// ---- G-H4-04: Kaydırmalı yazmaç ----
function kaydirma(): string {
  let s = yazi(20, 26, "önce", "g-kucuk", "start") + bitDizisi(120, 12, "10110010", { en: 44, indisler: [7, 6, 5, 4, 3, 2, 1, 0], vurgu: [0], vurguCls: "g-hata" });
  s += yazi(20, 126, "sonra", "g-kucuk", "start") + bitDizisi(120, 112, "01100101", { en: 44, vurgu: [7], vurguCls: "g-ton1" });
  for (let i = 1; i < 8; i++) s += ok([[142 + i * 44, 56], [142 + (i - 1) * 44, 108]], "g-bag", "g-uc");
  s += ok([[142, 56], [90, 92]], "g-cizgi g-renk-b-cizgi", "g-renk-b") + yazi(84, 92, "atılan: 1", "g-mini g-renk-b", "end");
  s += ok([[520, 90], [478, 108]], "g-cizgi g-renk-c-cizgi", "g-renk-c") + yazi(526, 86, "seri_in = 1", "g-mini g-kod", "start");
  s += yazi(296, 158, "q <= {q[6:0], seri_in};", "g-kucuk g-kod g-kalin");
  return s;
}

// ---- G-H4-05: Bellek dizisi ----
function dizi(): string {
  let s = yazi(300, 14, "reg [15:0] dizi [0:1023];", "g-kucuk g-kod g-kalin");
  const satir = (y: number, ad: string, icerik: string, cls: string) => kutu(210, y, 240, 26, cls) + yazi(330, y + 13, icerik, "g-mini g-kod") + yazi(200, y + 13, ad, "g-mini g-kod", "end");
  s += satir(56, "dizi[0]", "xxxxxxxxxxxxxxxx", "g-kutu") + satir(82, "dizi[1]", "xxxxxxxxxxxxxxxx", "g-kutu");
  s += yazi(330, 122, "⋮", "g-kalin") + satir(136, "dizi[1023]", "0000000000000001", "g-ton1");
  s += cizgi([[210, 48], [450, 48]]) + cizgi([[210, 44], [210, 52]]) + cizgi([[450, 44], [450, 52]]) + yazi(330, 37, "16 bit: [15:0]", "g-mini");
  s += cizgi([[466, 56], [466, 162]]) + cizgi([[462, 56], [470, 56]]) + cizgi([[462, 162], [470, 162]]) + yazi(476, 104, "1024 satır:", "g-mini", "start") + yazi(476, 119, "adres 10 bit", "g-mini", "start");
  return s;
}

// ---- G-H5-01: Testbench'in yapısı ----
function testbench(): string {
  let s = kutu(20, 20, 620, 170, "g-cerceve") + yazi(330, 36, "module tb;  (portu yok)", "g-kucuk g-kod g-kalin");
  s += blok(50, 70, 150, 80, "initial, always", "g-bant-2", "girişleri üretir") + blok(270, 70, 130, 80, "sınanan modül", "g-kutu", "uut") + blok(470, 70, 140, 80, "$display, if", "g-bant-3", "çıkışı denetler");
  s += ok([[200, 100], [270, 100]], "g-yol") + yazi(235, 88, "reg", "g-mini g-kod g-kalin") + ok([[400, 100], [470, 100]], "g-yol") + yazi(435, 88, "wire", "g-mini g-kod g-kalin");
  return s;
}

// ---- G-H5-02: Gecikmelerin toplanması ----
function gecikme(): string {
  return dalga(20, 30, [
    { ad: "a", dalga: "000111000000" },
    { ad: "b", dalga: "000000011111" },
    { ad: "y = a ^ b", dalga: "000111011111", cls: "g-dalga g-renk-a-cizgi" },
  ], { etiketEn: 80, adim: 46, isaretler: [{ t: 0, etiket: "0" }, { t: 3, etiket: "3" }, { t: 6, etiket: "3+3 = 6" }, { t: 7, etiket: "" }, { t: 12, etiket: "7+5 = 12" }] }) + yazi(422, 148, "t = 7'de b = 1", "g-mini g-soluk");
}

// ---- G-H5-03: Araç zinciri ----
function araclar(): string {
  let s = blok(20, 30, 120, 50, "tasarim.v", "g-bant-2", "ve testbench");
  s += ok([[140, 55], [180, 55]]) + blok(180, 30, 120, 50, "Derleyici", "g-kutu", "iverilog") + ok([[300, 55], [340, 55]]) + blok(340, 30, 120, 50, "Benzetici", "g-kutu", "vvp") + ok([[460, 55], [500, 55]]) + blok(500, 30, 140, 50, "Dalga görüntüleyici", "g-kutu", "GTKWave");
  s += yazi(570, 94, "dalga.vcd", "g-mini g-kod g-soluk");
  s += ok([[80, 80], [80, 125], [180, 125]]) + blok(180, 100, 120, 50, "Sentez", "g-bant-3", "Yosys, Vivado") + ok([[300, 125], [340, 125]]) + blok(340, 100, 120, 50, "Bağlantı listesi", "g-bant-3", "kapılar");
  s += yazi(80, 142, "yalnız tasarım", "g-mini g-soluk");
  return s;
}

const g = (kod: string, baslik: string, aciklama: string, en: number, boy: number, icerik: string): Gorsel => ({ kod, baslik, aciklama, en, boy, icerik });

export const TEMEL_GORSELLER: Gorsel[] = [
  g("G-H1-01", "CMOS DEĞİL ve VE DEĞİL kapıları", "DEĞİL kapısında üstte bir PMOS, altta bir NMOS vardır. VE DEĞİL kapısında iki PMOS paralel, iki NMOS seridir.", 660, 260, cmos()),
  g("G-H1-02", "Fotolitografiyle bir bölgenin katkılanması", "Altı adım: oksitleme, fotorezist, maskeyle pozlama, banyo, aşındırma ve katkılama.", 660, 340, litografi()),
  g("G-H1-03", "Y diyagramı: davranış, yapı ve fiziksel görünüş", "Üç eksen ortada birleşir; dıştaki halkalar soyut, içteki halkalar ayrıntılı düzeydir.", 660, 340, yDiyagrami()),
  g("G-H1-04", "ASIC tasarım akışı", "Belirtim, RTL kodlama, benzetim, sentez, yerleşim planı, yerleştirme, saat ağacı ve yönlendirme, son denetim, maskeye gönderme.", 660, 280, akis()),
  g("G-H1-05", "Bir işlemcinin hiyerarşisi", "İşlemci denetim, alu ve yazmaçlara; alu toplayıcı, kaydırıcı ve mantık birimine; topla8 iki topla4 örneğine ayrılır.", 660, 255, hiyerarsi()),
  g("G-H2-01", "Bir modülün portları", "clk, rst ve 8 bitlik d girişleri; içeride 8 bitlik yazmaç; 8 bitlik q çıkışı.", 680, 195, modul()),
  g("G-H2-02", "Sayı sabitinin parçaları", "8'hba: genişlik 8 bit, taban onaltılık, değer ba, yani 186. 2'd15'in yalnızca son iki biti kalır: 3.", 660, 160, sabit()),
  g("G-H2-03", "Yapısal kodun şeması", "a girişi u0'a girer, u0'ın çıkışı ara teliyle u1'e bağlanır, u1'in çıkışı y'dir; clk ikisine de gider.", 660, 155, yapisal()),
  g("G-S2-1", "S1 modülünün şeması", "u0 u1'i, u4 u2'yi sürer. u1 ve u2 aynı supply hattını sürer. q_net[2] ve q_net[3]'ü süren yoktur.", 660, 315, vizeSema()),
  g("G-S2-2", "soru4 modülünün şeması", "u1'in çıkışı last hem u2'ye hem u3'e, u2'nin çıkışı present u3'e gider; u3'ün çıkışı result geri u1'e bağlanır.", 670, 230, finalSema()),
  g("G-H3-01", "4:1 çoklayıcı", "sel 00 iken a, 01 iken b, 10 iken c, 11 iken d çıkışa geçer.", 600, 210, mux4()),
  g("G-H3-02", "else unutulunca oluşan latch", "en 0 iken else yazılmamış çıkış eski değerini tutar, varsayılan atamalı çıkış 0 olur.", 660, 185, latch()),
  g("G-H3-03", "İki topla4 ile topla8", "Düşük dört bitin eldesi yüksek dört biti toplayan modülün elde girişine bağlanır.", 640, 190, topla8()),
  g("G-H4-01", "Saatli blokta <= ve =", "Blok olmayan atama iki ardışık flip-flop kurar; blok atamada iki flip-flop da d'yi alır.", 670, 130, atamalar()),
  g("G-H4-02", "Senkron ve asenkron resetin zamanlaması", "Asenkron çıkış reset yükselir yükselmez, senkron çıkış sonraki yükselen saat kenarında sıfırlanır.", 660, 188, resetler()),
  g("G-H4-03", "Yazmaçlı karşılaştırıcı yüzünden 101'e taşma", "out 98, 99, 100, 101, 50, 50 diye ilerler; esit ve buyuk birer saat geç gelir.", 660, 220, aralik()),
  g("G-H4-04", "Sola kaydırma", "10110010 sola kayar, en soldaki 1 atılır, sağdan seri_in = 1 girer: 01100101.", 640, 172, kaydirma()),
  g("G-H4-05", "16 bit genişliğinde 1K derinliğinde bellek dizisi", "1024 satır, her satır 16 bit; son satırın adresi 1023.", 600, 172, dizi()),
  g("G-H5-01", "Testbench'in yapısı", "Uyaranlar reg üzerinden sınanan modüle, çıkışlar wire üzerinden denetime gider.", 660, 205, testbench()),
  g("G-H5-02", "Gecikmeler üst üste toplanır", "a 3'te 1, 6'da 0; b 7'de 1 olur; benzetim 12'de biter.", 690, 160, gecikme()),
  g("G-H5-03", "Açık kaynaklı araç zinciri", "Kaynak kod derleyiciden benzeticiye, oradan dalga görüntüleyiciye gider; yalnız tasarım senteze girer.", 660, 165, araclar()),
];
