// 18. ünitenin ders şekilleri (G-H18-13 ve sonrası). Moleküller molekul.ts çizgesinden çizilir;
// zincir, numara ve dal bilgisi veridir, kimya.test.ts adla tutarlılığını denetler.
import type { Gorsel } from "../../../../src/gorseller/tip";
import { cizgi, kutu, ok, satirlar, yazi, type Nokta } from "../../../dsp/istemci/gorseller/cizim";
import { bosluk, ciz, dal, elementi, halkali, zincir, type Molekul } from "./molekul";
import { MOLEKULLER } from "./sorular";

const DX = Math.cos(Math.PI / 6);

// Adım adım adlandırılan moleküller. zincir: ana zincirin karbonları 1'den başlayarak;
// dallar: her dalın karbonları (zincire yakın olan önce)
export interface Adlandirma {
  ad: string;
  m: Molekul;
  formul: string;
  zincir: number[];
  dallar: number[][];
  adimlar: [string, string, string, string];
}

const ucOH = (n: number) => elementi(elementi(zincir(n), 0, "O"), n - 1, "O");
const uzat = (m: Molekul, i: number, dx: number, dy: number): Molekul => {
  const a = m.atomlar[i]!;
  return { atomlar: [...m.atomlar, { x: a.x + dx, y: a.y + dy }], baglar: [...m.baglar, [i, m.atomlar.length]] };
};

export const ADLANDIRMALAR: Adlandirma[] = [
  {
    ad: "2-metilpentan", m: dal(zincir(5), 1, -1), formul: "C6H14", zincir: [0, 1, 2, 3, 4], dallar: [[5]],
    adimlar: [
      "Uçları ve köşeleri say: her biri bir karbon. En uzun yol 5 karbon: **pent**. Bağların hepsi tekli: **pentan**.",
      "Dal soldan 2. karbonda, sağdan sayarsan 4. karbonda. Küçük olanı seç: soldan say.",
      "Zincirin dışında tek çizgi kaldı. Çizginin ucu 1 karbon: **metil**. Yeri 2. karbon.",
      "Dal önce, zincir sonra: **2-metilpentan**.",
    ],
  },
  {
    ad: "3-metilhekzan", m: MOLEKULLER.bukukZincir.m, formul: "C7H16", zincir: [6, 5, 1, 2, 3, 4], dallar: [[0]],
    adimlar: [
      "Düz giden yol 5 karbon. Yukarı dönen yol 6 karbon: uzun olan kazanır. 6 karbon, hepsi tekli bağ: **hekzan**.",
      "Dalın bağlandığı köşe üst uçtan 3., sağ uçtan 4. karbon. Üst uçtan say.",
      "Boyalı yolun dışında soldaki tek karbon kaldı: **metil**, yeri 3.",
      "**3-metilhekzan**. Düz yolu seçseydin yanlışlıkla \"2-etilpentan\" derdin.",
    ],
  },
  {
    ad: "4-metilpentan-2-ol", m: dal(dal(zincir(5), 1, -1, "O"), 3, -1), formul: "C6H14O", zincir: [0, 1, 2, 3, 4], dallar: [[6]],
    adimlar: [
      "OH'nin bağlı olduğu karbon zincirin içinde kalmalı. En uzun yol 5 karbon: **pentan**. OH harfinin ucu karbon değildir, sayma.",
      "OH soldan 2., sağdan 4. karbonda. **OH küçük numara alır**: soldan say. Metilin 4 olması önemli değil.",
      "Zincirin dışında 1 karbonluk dal var: **metil**, yeri 4.",
      "Dal başa, OH sona: **4-metilpentan-2-ol**.",
    ],
  },
  {
    ad: "2,3-dimetilpentan", m: dal(dal(zincir(5), 1, -1), 2, 1), formul: "C7H16", zincir: [0, 1, 2, 3, 4], dallar: [[5], [6]],
    adimlar: [
      "En uzun yol 5 karbon: **pentan**. Dallardan birine sapmak yolu uzatmıyor.",
      "Soldan sayınca dallar 2 ve 3'te, sağdan sayınca 3 ve 4'te. İlk dala önce varan yön: soldan.",
      "İki dal da 1 karbonlu: iki **metil**, yerleri 2 ve 3. Aynı daldan iki tane var: **dimetil**.",
      "Her dalın numarası yazılır: **2,3-dimetilpentan**.",
    ],
  },
  {
    ad: "4-etil-2-metilhekzan", m: uzat(dal(dal(zincir(6), 1, -1), 3, -1), 7, DX, -0.5), formul: "C9H20", zincir: [0, 1, 2, 3, 4, 5], dallar: [[7, 8], [6]],
    adimlar: [
      "En uzun yol 6 karbon: **hekzan**. Yukarıdaki iki karbonlu kola sapan yol da 6 karbon; hangisini seçersen seç aynı ad çıkar.",
      "Soldan sayınca dallar 2 ve 4'te, sağdan sayınca 3 ve 5'te. Soldan say.",
      "Bir dal 1 karbonlu (**metil**, 2), öteki 2 karbonlu (**etil**, 4).",
      "Farklı dallar **alfabeye göre** yazılır, numaraya göre değil. E, M'den önce: **4-etil-2-metilhekzan**.",
    ],
  },
  {
    ad: "3-metilpentan-2,4-diol", m: [1, 2, 3].reduce((m, i) => dal(m, i, i % 2 === 1 ? -1 : 1), ucOH(5)), formul: "C6H14O2", zincir: [5, 1, 2, 3, 7], dallar: [[6]],
    adimlar: [
      "Uçlardaki OH karbon değildir. OH taşıyan iki karbondan **yukarı bakan çizgilere** dön: 5 karbon, **pentan**.",
      "Hangi uçtan sayarsan say OH'ler 2 ve 4'te. İki yön de olur.",
      "Yukarı bakan iki çizgi zincirin parçası oldu. Dışarıda yalnız alttaki kaldı: **metil**, yeri 3.",
      "İki OH var: **-diol**. Yerleri önüne yazılır: **3-metilpentan-2,4-diol**.",
    ],
  },
];

// ---- Çizim ----
const sinir = (m: Molekul) => {
  const xs = m.atomlar.map((a) => a.x);
  const ys = m.atomlar.map((a) => a.y);
  return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
};

// Bağların altına yarı saydam kalın boya; renk: g-seri-a (zincir), g-seri-d (dal), g-seri-c (grup)
const boya = (yollar: Nokta[][], cls: string, kalinlik = 20) =>
  `<g opacity=".32" style="stroke-linecap:round">${yollar.map((y) => `<polyline points="${(y.length === 1 ? [y[0]!, y[0]!] : y).map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")}" class="${cls}" style="stroke-width:${kalinlik}"/>`).join("")}</g>`;

interface Katman {
  // Boyanan ana zincir ve üstüne yazılan numaralar (dizi sırasıyla 1, 2, 3 …)
  zincir?: number[];
  numarali?: boolean;
  dallar?: number[][];
  // Boyanan atom grubu (fonksiyonel grup)
  grup?: number[];
  cozum?: boolean;
}

const DAL_ADI = ["", "metil", "etil", "propil"];

// Molekülü (cx, cy) ortasına çizer
export function katmanliCiz(m: Molekul, cx: number, cy: number, b: number, k: Katman = {}): string {
  const s = sinir(m);
  const [ox, oy] = [cx - ((s.x0 + s.x1) / 2) * b, cy - ((s.y0 + s.y1) / 2) * b];
  const p = m.atomlar.map((a): Nokta => [ox + a.x * b, oy + a.y * b]);
  let alt = "";
  let ust = "";
  if (k.zincir) alt += boya([k.zincir.map((i) => p[i]!)], "g-seri-a");
  if (k.grup) {
    const g = k.grup;
    const baglar = m.baglar.filter(([x, y]) => g.includes(x) && g.includes(y));
    alt += boya(baglar.length ? baglar.map(([x, y]) => [p[x]!, p[y]!]) : g.map((i) => [p[i]!]), "g-seri-c", 21);
  }
  for (const d of k.dallar ?? []) {
    alt += boya([d.map((i) => p[i]!)], "g-seri-d", 22);
    const kok = m.baglar.find(([x, y]) => (x === d[0] && !d.includes(y)) || (y === d[0] && !d.includes(x)))!;
    const [ax, ay] = p[kok[0] === d[0] ? kok[1] : kok[0]]!;
    const son = p[d[d.length - 1]!]!;
    // Dalın adı, zincirden uzağa bakan yanda
    const yatay = Math.abs(p[d[0]!]![0] - ax) > 5;
    ust += yatay
      ? yazi(son[0] - 4, son[1] + 24, DAL_ADI[d.length]!, "g-kalin g-renk-d")
      : yazi(d.length > 1 ? (son[0] + p[d[0]!]![0]) / 2 : son[0], (son[1] < ay ? Math.min(son[1], p[d[0]!]![1]) - 20 : son[1] + 21), DAL_ADI[d.length]!, "g-kalin g-renk-d");
  }
  if (k.zincir && k.numarali) {
    k.zincir.forEach((i, j) => {
      const [x, y] = bosluk(m, p, i, b * 1.05);
      ust += yazi(x, y, String(j + 1), "g-kalin g-renk-a");
    });
  }
  return alt + ciz(m, ox, oy, b, k.cozum) + ust;
}

interface Hucre extends Katman {
  baslik: string;
  m: Molekul;
  alt: string[];
  // Doğru / yanlış işareti
  iyi?: boolean;
}

// İki sütunlu molekül kutuları; telefonda da yan yana okunur
function izgara(kod: string, baslik: string, aciklama: string, hucreler: Hucre[], molBoy = 86, buyut = 34): Gorsel {
  const sutun = 2;
  const en = 420;
  const ara = 10;
  const w = (en - ara * (sutun + 1)) / sutun;
  const altBoy = 20 * Math.max(...hucreler.map((h) => h.alt.length));
  const h = 40 + molBoy + altBoy + 14;
  const satir = Math.ceil(hucreler.length / sutun);
  return {
    kod, baslik, aciklama, dar: true, en, boy: Math.round(satir * (h + ara) + ara),
    icerik: hucreler.map((c, i) => {
      const x = ara + (i % sutun) * (w + ara);
      const y = ara + Math.floor(i / sutun) * (h + ara);
      const s = sinir(c.m);
      const b = Math.min(buyut, (w - 64) / Math.max(s.x1 - s.x0, 0.1), (molBoy - (c.zincir ? 52 : 30)) / Math.max(s.y1 - s.y0, 0.1));
      const isaret = c.iyi === undefined ? "" : c.iyi ? "✓ " : "✗ ";
      const renk = c.iyi === undefined ? "" : c.iyi ? " g-renk-c" : " g-renk-b";
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" class="g-yonga"/>`
        + yazi(x + w / 2, y + 22, isaret + c.baslik, `g-kalin${renk}`)
        + katmanliCiz(c.m, x + w / 2, y + 40 + molBoy / 2, b, c)
        + satirlar(x + w / 2, y + 40 + molBoy + 14, c.alt, "", "middle", 20);
    }).join(""),
  };
}

// Harfle yazılmış molekül: [x, y, harf, sınıf]
const harfli = (at: [number, number, string, string?][], bag: [number, number, number?][]) =>
  bag.map(([a, b, d = 1]) => {
    const [u, v] = [at[a]!, at[b]!];
    const boy = Math.hypot(v[0] - u[0], v[1] - u[1]);
    const [ex, ey] = [(v[0] - u[0]) / boy, (v[1] - u[1]) / boy];
    return Array.from({ length: d }, (_, i) => {
      const k = (i - (d - 1) / 2) * 6;
      return cizgi([[u[0] + ex * 11 - ey * k, u[1] + ey * 11 + ex * k], [v[0] - ex * 11 - ey * k, v[1] - ey * 11 + ex * k]], d > 1 ? "g-cizgi g-renk-b-cizgi" : "g-cizgi");
    }).join("");
  }).join("") + at.map(([x, y, t, c]) => yazi(x, y, t, c ?? (t === "H" ? "" : "g-kalin"))).join("");

// Yan yana n karbon; uc: iki uçtaki H, ara: her karbonun üstünde ve altında kaç H; bag: C-C derecesi
function acikZincir(x: number, y: number, n: number, uc: boolean, ara: 0 | 1 | 2, bag = 1): string {
  const A = 36;
  const at: [number, number, string, string?][] = Array.from({ length: n }, (_, i) => [x + i * A, y, "C"]);
  const bg: [number, number, number?][] = Array.from({ length: n - 1 }, (_, i) => [i, i + 1, bag]);
  const ekle = (i: number, dx: number, dy: number) => { at.push([x + i * A + dx, y + dy, "H"]); bg.push([i, at.length - 1]); };
  if (uc) { ekle(0, -A, 0); ekle(n - 1, A, 0); }
  for (let i = 0; i < n; i++) { if (ara > 0) ekle(i, 0, -34); if (ara > 1) ekle(i, 0, 34); }
  return harfli(at, bg);
}

const sikloPropan = (x: number, y: number) => {
  const at: [number, number, string][] = [[x, y - 24, "C"], [x + 26, y + 20, "C"], [x - 26, y + 20, "C"], [x - 18, y - 54, "H"], [x + 18, y - 54, "H"], [x + 58, y + 6, "H"], [x + 46, y + 48, "H"], [x - 58, y + 6, "H"], [x - 46, y + 48, "H"]];
  return harfli(at, [[0, 1], [1, 2], [2, 0], [0, 3], [0, 4], [1, 5], [1, 6], [2, 7], [2, 8]]);
};

const hekzin: Molekul = {
  atomlar: [[0, 0], [DX, -0.5], [2 * DX, -1], [3 * DX, -0.5], [4 * DX, -1], [5 * DX, -0.5]].map(([x, y]) => ({ x: x!, y: y! })),
  baglar: [[0, 1, 3], [1, 2], [2, 3], [3, 4], [4, 5]],
};
const hekzen: Molekul = { ...zincir(6), baglar: zincir(6).baglar.map(([a, b], i) => [a, b, i === 0 ? 2 : 1]) };
const hekzatrien: Molekul = { ...zincir(6), baglar: zincir(6).baglar.map(([a, b], i) => [a, b, i % 2 === 0 ? 2 : 1]) };
const metilsiklohekzen = dal(halkali(6, [0]), 0, -1);
const benzen = halkali(6, [0, 2, 4]);

// Fonksiyonel grup örnekleri; grup: boyanan atomlar
const gruplar: Record<string, { m: Molekul; formul: string; grup: number[] }> = {
  etanol: { m: elementi(zincir(3), 2, "O"), formul: "C2H6O", grup: [2] },
  metoksietan: { m: elementi(zincir(4), 1, "O"), formul: "C3H8O", grup: [1] },
  propanal: { m: dal(zincir(3), 2, 1, "O", 2), formul: "C3H6O", grup: [2, 3] },
  propanon: { m: dal(zincir(3), 1, -1, "O", 2), formul: "C3H6O", grup: [1, 3] },
  etanoikAsit: { m: elementi(dal(zincir(3), 1, -1, "O", 2), 2, "O"), formul: "C2H4O2", grup: [1, 2, 3] },
  metilPropanoat: { m: MOLEKULLER.metilPropanoat.m, formul: "C4H8O2", grup: [2, 3, 5] },
  etanamit: { m: elementi(dal(zincir(3), 1, -1, "O", 2), 2, "N"), formul: "C2H5NO", grup: [1, 2, 3] },
  etilamin: { m: elementi(zincir(3), 2, "N"), formul: "C2H7N", grup: [2] },
  propanol: { m: elementi(zincir(4), 3, "O"), formul: "C3H8O", grup: [3] },
  propandiol: { m: dal(elementi(zincir(4, true), 3, "O"), 1, 1, "O"), formul: "C3H8O2", grup: [] },
};

export const DERS_MOLEKULLERI: Record<string, { m: Molekul; formul: string }> = {
  ...gruplar, ...Object.fromEntries(ADLANDIRMALAR.map((a) => [a.ad, a])),
  hekzin: { m: hekzin, formul: "C6H10" }, hekzen: { m: hekzen, formul: "C6H12" }, hekzatrien: { m: hekzatrien, formul: "C6H8" },
  metilsiklohekzen: { m: metilsiklohekzen, formul: "C7H12" }, benzen: { m: benzen, formul: "C6H6" },
  toluen: { m: dal(benzen, 0, -1), formul: "C7H8" }, piridin: { m: elementi(benzen, 3, "N"), formul: "C5H5N" },
  siklooktatetraen: { m: halkali(8, [0, 2, 4, 6]), formul: "C8H8" },
};

// Etkileşimli adlandırma: her adım bir öncekinin üstüne çizilir (ZincirAdimlari.tsx de kullanır)
export const adimCiz = (a: Adlandirma, adim: number) =>
  katmanliCiz(a.m, 190, 120, 50, {
    zincir: adim > 0 ? a.zincir : undefined, numarali: adim > 1, dallar: adim > 2 ? a.dallar : undefined,
  });

const G = gruplar;
const metilhekzan = ADLANDIRMALAR[1]!;
const metilpentanol = ADLANDIRMALAR[2]!;
const diol = ADLANDIRMALAR[5]!;
const ters = (z: number[]) => [...z].reverse();

export const ORGANIK_SEKILLER: Gorsel[] = [
  {
    kod: "G-H18-13", baslik: "Aynı molekülün üç yazılışı: bütan, C₄H₁₀", en: 640, boy: 200,
    aciklama: "Solda bütanın bütün atomları yazılı: dört C ve on H. Ortada kısaltılmış yazım: CH3, CH2, CH2, CH3. Sağda iskelet çizimi: iki ucu ve iki köşesi olan zikzak. Karbonlar üç yazılışta da 1'den 4'e numaralı.",
    icerik: [0, 1, 2].map((i) => `<rect x="${[8, 236, 452][i]}" y="8" width="${[220, 208, 180][i]}" height="184" rx="12" class="g-yonga"/>`).join("")
      + yazi(118, 30, "Bütün atomlar", "g-kalin") + acikZincir(64, 100, 4, true, 2)
      + [0, 1, 2, 3].map((i) => yazi(76 + i * 36, 86, String(i + 1), "g-kucuk g-kalin g-renk-a")).join("")
      + yazi(340, 30, "Kısaltılmış", "g-kalin") + yazi(340, 100, "CH₃–CH₂–CH₂–CH₃", "g-kalin")
      + [0, 1, 2, 3].map((i) => yazi(278 + i * 41, 78, String(i + 1), "g-kucuk g-kalin g-renk-a")).join("")
      + yazi(542, 30, "İskelet", "g-kalin") + katmanliCiz(zincir(4), 542, 100, 44, { zincir: [0, 1, 2, 3], numarali: true })
      + yazi(118, 174, "4 C, 10 H", "g-soluk") + yazi(340, 174, "H'ler C'nin yanında", "g-soluk") + yazi(542, 174, "2 uç + 2 köşe = 4 C", "g-soluk"),
  },
  {
    kod: "G-H18-14", baslik: "Her yeni bağ ve her halka neden 2 H götürür?", en: 640, boy: 370,
    aciklama: "Üst sıra: etan C2H6'da iki karbon tekli bağlı ve altı H var; eten C2H4'te ikili bağ var, dört H kaldı; etin C2H2'de üçlü bağ var, iki H kaldı. Alt sıra: propan C3H8'in iki ucundaki H'ler çıkınca uçlar birleşir, siklopropan C3H6 olur.",
    icerik: `<rect x="8" y="8" width="624" height="170" rx="12" class="g-yonga"/><rect x="8" y="190" width="624" height="172" rx="12" class="g-yonga"/>`
      + acikZincir(88, 78, 2, true, 2) + yazi(106, 140, "Etan, tekli", "g-kalin") + yazi(106, 160, "6 H")
      + ok([[178, 78], [236, 78]]) + yazi(207, 62, "−2 H", "g-kalin g-renk-b")
      + acikZincir(306, 78, 2, true, 1, 2) + yazi(324, 140, "Eten, ikili", "g-kalin") + yazi(324, 160, "4 H")
      + ok([[396, 78], [454, 78]]) + yazi(425, 62, "−2 H", "g-kalin g-renk-b")
      + acikZincir(522, 78, 2, true, 0, 3) + yazi(540, 140, "Etin, üçlü", "g-kalin") + yazi(540, 160, "2 H")
      + acikZincir(130, 262, 3, true, 2) + yazi(166, 326, "Propan, açık zincir", "g-kalin") + yazi(166, 346, "8 H")
      + [94, 238].map((x) => `<circle cx="${x}" cy="262" r="13" class="g-cizgi g-renk-b-cizgi"/>`).join("")
      + ok([[290, 262], [380, 262]]) + yazi(335, 244, "uçtaki 2 H gider", "g-kalin g-renk-b") + yazi(335, 282, "uçlar birleşir", "g-soluk")
      + sikloPropan(478, 254) + yazi(478, 326, "Siklopropan, halka", "g-kalin") + yazi(478, 346, "6 H"),
  },
  izgara("G-H18-15", "Altı karbonlu altı bileşik: addan çizime, çizimden H sayısına",
    "Hekzan açık zikzak, 14 H. Siklohekzan altıgen, 12 H. Hekz-1-en ucunda ikili bağ olan zikzak, 12 H. Siklohekzen bir ikili bağlı altıgen, 10 H. Hekz-1-in ucunda üçlü bağ olan zincir, 10 H. Benzen üç ikili bağlı altıgen, 6 H.", [
      { baslik: "Hekzan", m: zincir(6), alt: ["halka yok, tekli", "14 H"] },
      { baslik: "Hekz-1-en", m: hekzen, alt: ["bir ikili bağ", "14 − 2 = 12 H"] },
      { baslik: "Hekz-1-in", m: hekzin, alt: ["bir üçlü bağ", "14 − 4 = 10 H"] },
      { baslik: "Siklohekzan", m: halkali(6), alt: ["bir halka", "14 − 2 = 12 H"] },
      { baslik: "Siklohekzen", m: halkali(6, [0]), alt: ["bir halka, bir ikili", "14 − 2 − 2 = 10 H"] },
      { baslik: "Benzen", m: benzen, alt: ["bir halka, üç ikili", "14 − 2 − 6 = 6 H"] },
    ]),
  {
    kod: "G-H18-16", baslik: "Çizimden formüle: iki yoldan aynı sonuç", en: 640, boy: 250,
    aciklama: "Bir karbonunda metil dalı ve bir ikili bağı olan altılı halka. Karbonların yanında taşıdıkları H yazılı: dalda CH3, ikili bağın dallı ucunda C, öteki ucunda CH, kalan dört karbonda CH2. Kuralla: 2 çarpı 7 artı 2, 16; halka için 2 ve ikili bağ için 2 çıkar, 12. Tek tek toplayınca 3 artı 0 artı 1 artı 8, yine 12: C7H12.",
    icerik: `<rect x="8" y="8" width="300" height="234" rx="12" class="g-yonga"/>` + katmanliCiz(metilsiklohekzen, 158, 126, 50, { cozum: true })
      + yazi(330, 30, "1. yol: kural", "g-kalin g-renk-a", "start")
      + satirlar(330, 54, ["7 karbon: 2 · 7 + 2 = 16", "1 halka: −2", "1 ikili bağ: −2", "H = 12"], "", "start", 21)
      + yazi(330, 148, "2. yol: H'leri tek tek topla", "g-kalin g-renk-a", "start")
      + satirlar(330, 172, ["CH₃: 3, C: 0, CH: 1", "dört CH₂: 4 · 2 = 8", "3 + 0 + 1 + 8 = 12"], "", "start", 21)
      + yazi(330, 238, "Formül: C₇H₁₂", "g-kalin g-renk-c", "start"),
  },
  {
    kod: "G-H18-17", baslik: "Ortak kenarlı iki halka 10 karbon, köprülü iki halka 13 karbon", en: 640, boy: 400,
    aciklama: "Bir kenarı ortak iki altıgen. Köşeler 1'den 10'a numaralı; ortak kenardaki iki köşe boyalı ve birer numara almış. 6 artı 6 eksi 2, 10 karbon. Altta aralarında bir CH2 köşesi olan iki benzen halkası: 6 artı 1 artı 6, 13 karbon, 12 H.",
    icerik: `<rect x="8" y="8" width="330" height="194" rx="12" class="g-yonga"/>`
      + katmanliCiz(MOLEKULLER.naftalin.m, 173, 105, 54, { grup: [1, 2] })
      + (() => {
        const m = MOLEKULLER.naftalin.m;
        const s = sinir(m);
        const p = m.atomlar.map((a): Nokta => [173 + (a.x - (s.x0 + s.x1) / 2) * 54, 105 + (a.y - (s.y0 + s.y1) / 2) * 54]);
        return [0, 1, 6, 7, 8, 9, 2, 3, 4, 5].map((i, j) => { const [x, y] = bosluk(m, p, i, 44); return yazi(x, y, String(j + 1), "g-kalin g-renk-a"); }).join("");
      })()
      + satirlar(362, 54, ["Sol halka 6 köşe", "Sağ halka 6 köşe", "Boyalı 2 köşe ikisinde de var", "6 + 6 − 2 = 10 karbon"], "", "start", 26)
      + yazi(362, 166, "H: 22 − 2·2 (halka) − 5·2 (ikili) = 8", "g-kalin g-renk-c", "start")
      + `<rect x="8" y="214" width="330" height="178" rx="12" class="g-yonga"/>`
      + katmanliCiz(MOLEKULLER.difenilmetan.m, 173, 297, 48, { grup: [12] }) + yazi(173, 374, "CH₂", "g-kalin g-renk-c")
      + satirlar(362, 252, ["Sol halka 6 köşe", "Sağ halka 6 köşe", "Boyalı köşe ayrı bir karbon", "6 + 1 + 6 = 13 karbon"], "", "start", 26)
      + yazi(362, 364, "H: 28 − 2·2 (halka) − 6·2 (ikili) = 12", "g-kalin g-renk-c", "start"),
  },
  izgara("G-H18-18", "En uzun zinciri seçmek: düz giden değil, uzun giden",
    "Aynı molekül iki kez. Solda düz giden beş karbon boyanmış: yanlış. Sağda köşede yukarı dönen altı karbon boyanmış: doğru. Alt sırada uçtan yukarı dönen tek karbon: dal sanılırsa dört karbon ve 1-metilbütan, zincire katılırsa beş karbon ve pentan.", [
      { baslik: "Düz yol: 5 karbon", iyi: false, m: metilhekzan.m, zincir: [0, 1, 2, 3, 4], numarali: true, alt: ["Daha uzunu var"] },
      { baslik: "Dönen yol: 6 karbon", iyi: true, m: metilhekzan.m, zincir: metilhekzan.zincir, numarali: true, alt: ["Ana zincir bu: hekzan"] },
      { baslik: "\"1-metilbütan\"", iyi: false, m: dal(zincir(4), 0, 1), zincir: [0, 1, 2, 3], numarali: true, dallar: [[4]], alt: ["Uçtaki çizgi dal değildir"] },
      { baslik: "Pentan", iyi: true, m: dal(zincir(4), 0, 1), zincir: [4, 0, 1, 2, 3], numarali: true, alt: ["Zincir uçtan devam eder"] },
    ], 128),
  izgara("G-H18-19", "Hangi uçtan sayılır? İki yönü de dene, küçük olanı al",
    "Üst sıra, OH yok: aynı zincir üst uçtan sayılınca metil 3, sağ uçtan sayılınca 4. karbonda; 3 seçilir. Alt sıra, OH var: soldan sayılınca OH 2 ve metil 4, sağdan sayılınca OH 4 ve metil 2; OH'ye küçük numara veren soldaki seçilir.", [
      { baslik: "OH yok: üst uçtan", iyi: true, m: metilhekzan.m, zincir: metilhekzan.zincir, numarali: true, dallar: metilhekzan.dallar, alt: ["metil 3. karbonda"] },
      { baslik: "OH yok: sağ uçtan", iyi: false, m: metilhekzan.m, zincir: ters(metilhekzan.zincir), numarali: true, dallar: metilhekzan.dallar, alt: ["metil 4. karbonda"] },
      { baslik: "OH var: soldan", iyi: true, m: metilpentanol.m, zincir: metilpentanol.zincir, numarali: true, dallar: metilpentanol.dallar, alt: ["OH 2, metil 4"] },
      { baslik: "OH var: sağdan", iyi: false, m: metilpentanol.m, zincir: ters(metilpentanol.zincir), numarali: true, dallar: metilpentanol.dallar, alt: ["OH 4, metil 2"] },
    ], 128),
  {
    kod: "G-H18-20", baslik: "Adın her parçası molekülün neresi? 3-metilpentan-2,4-diol", en: 640, boy: 300,
    aciklama: "Üstte 3-metilpentan-2,4-diol çizimi: beş karbonlu zincir boyalı ve numaralı, 3. karbondaki metil ayrı renkte, 2 ve 4. karbonlarda OH. Altta adın parçaları: 3 dalın yeri, metil dalın adı, pentan zincir, 2,4 OH'lerin yeri, diol iki OH.",
    icerik: `<rect x="8" y="8" width="624" height="184" rx="12" class="g-yonga"/>`
      + katmanliCiz(diol.m, 320, 98, 42, { zincir: diol.zincir, numarali: true, dallar: diol.dallar })
      + ([[72, "3-", "dalın yeri", "g-renk-d"], [196, "metil", "1 karbonlu dal", "g-renk-d"], [320, "pentan", "5 karbon, tekli bağ", "g-renk-a"], [444, "-2,4-", "OH'lerin yeri", "g-renk-c"], [568, "diol", "iki OH", "g-renk-c"]] as [number, string, string, string][])
        .map(([x, a, b, c]) => kutu(x - 54, 210, 108, 40, "g-anahtar") + yazi(x, 230, a, `g-kalin ${c}`) + yazi(x, 270, b, "g-kucuk")).join(""),
  },
  {
    kod: "G-H18-21", baslik: "Altı molekülü adım adım adlandır", en: 380, boy: 240, dar: true, etkilesim: "adlandirma",
    aciklama: "Seçilen molekülde önce en uzun zincir boyanır, sonra karbonlar numaralanır, dallar işaretlenir ve ad yazılır. Moleküller: " + ADLANDIRMALAR.map((a) => a.ad).join("; ") + ".",
    icerik: adimCiz(ADLANDIRMALAR[0]!, 3),
  },
  izgara("G-H18-22", "Sekiz sınıf, sekiz çizim: boyalı yer fonksiyonel grup",
    "Etanol: zincirin ucunda OH. Metoksietan: iki karbon grubunun arasında O. Propanal: zincirin ucundaki karbonda C=O. Propanon: iki karbonun arasındaki karbonda C=O. Etanoik asit: C=O ve yanında OH. Metil propanoat: C=O ve yanında, öbür tarafı karbona bağlı O. Etanamit: C=O ve yanında NH2. Etilamin: NH2 var, C=O yok.", [
      { baslik: "Alkol", ...G.etanol!, alt: ["Etanol", "–OH"] },
      { baslik: "Eter", ...G.metoksietan!, alt: ["Metoksietan", "C–O–C"] },
      { baslik: "Aldehit", ...G.propanal!, alt: ["Propanal", "C=O uçta"] },
      { baslik: "Keton", ...G.propanon!, alt: ["Propanon", "C=O arada"] },
      { baslik: "Karboksilik asit", ...G.etanoikAsit!, alt: ["Etanoik asit", "C=O + OH"] },
      { baslik: "Ester", ...G.metilPropanoat!, alt: ["Metil propanoat", "C=O + O–C"] },
      { baslik: "Amit", ...G.etanamit!, alt: ["Etanamit", "C=O + N"] },
      { baslik: "Amin", ...G.etilamin!, alt: ["Etilamin", "N var, C=O yok"] },
    ]),
  {
    kod: "G-H18-23", baslik: "Esteri ortadan böl: önce O'nun tarafı, sonra C=O'nun tarafı", en: 640, boy: 250,
    aciklama: "Metil propanoat çizimi iki renge bölünmüş. Oksijene bağlı tek karbon: metil. C=O karbonu dahil üç karbon: propanoat. Adda önce oksijen tarafı söylenir.",
    icerik: (() => {
      const m = MOLEKULLER.metilPropanoat.m;
      const s = sinir(m);
      const [ox, oy] = [320 - ((s.x0 + s.x1) / 2) * 60, 84 - ((s.y0 + s.y1) / 2) * 60];
      const p = m.atomlar.map((a): Nokta => [ox + a.x * 60, oy + a.y * 60]);
      return `<rect x="8" y="8" width="624" height="234" rx="12" class="g-yonga"/>`
        + boya([[p[0]!, p[1]!, p[2]!]], "g-seri-a", 26) + boya([[p[4]!]], "g-seri-d", 26)
        + ciz(m, ox, oy, 60)
        + [0, 1, 2].map((i) => { const [x, y] = bosluk(m, p, i, 58); return yazi(x, y, String(3 - i), "g-kalin g-renk-a"); }).join("")
        + yazi(p[1]![0], 176, "C=O karbonuyla 3 karbon", "g-renk-a") + yazi(p[1]![0], 197, "propanoat", "g-kalin g-renk-a")
        + yazi(p[4]![0] + 34, 176, "O'ya bağlı 1 karbon", "g-renk-d") + yazi(p[4]![0] + 34, 197, "metil", "g-kalin g-renk-d")
        + yazi(320, 226, "Ad: metil propanoat", "g-kalin");
    })(),
  },
  izgara("G-H18-24", "Üç karbonlu üç formül: C=O'ya yer var mı?",
    "C3H8O: propan-1-ol, 8 H, bütün bağlar tekli, C=O olamaz. C3H6O: propanon, 6 H, 2 H eksik, bir C=O var. C3H8O2: propan-1,2-diol, 8 H, C=O olamaz.", [
      { baslik: "C₃H₈O", iyi: false, ...G.propanol!, grup: undefined, alt: ["8 H, eksik yok", "C=O olamaz"] },
      { baslik: "C₃H₆O", iyi: true, ...G.propanon!, alt: ["6 H, 2 H eksik", "bir C=O olabilir"] },
      { baslik: "C₃H₈O₂", iyi: false, ...G.propandiol!, grup: undefined, alt: ["8 H, eksik yok", "C=O olamaz"] },
    ]),
  izgara("G-H18-25", "Dört şartı sırayla sor: hangisi aromatik?",
    "Aromatik olanlar: benzen, toluen ve piridin 6 pi elektronu, naftalin 10 pi elektronu. Olmayanlar: siklooktatetraen 8 pi elektronu, siklohekzan ikili bağ yok, siklohekzadien halkasında iki CH2 var, hekzatrien halka değil.", [
      { baslik: "Benzen", iyi: true, m: benzen, alt: ["3 ikili: 6 π", "4 · 1 + 2 = 6"] },
      { baslik: "Toluen", iyi: true, m: dal(benzen, 0, -1), alt: ["halkada 6 π", "metil sayılmaz"] },
      { baslik: "Piridin", iyi: true, m: elementi(benzen, 3, "N"), alt: ["3 ikili: 6 π", "N halkada"] },
      { baslik: "Naftalin", iyi: true, m: MOLEKULLER.naftalin.m, alt: ["5 ikili: 10 π", "4 · 2 + 2 = 10"] },
      { baslik: "Siklooktatetraen", iyi: false, m: halkali(8, [0, 2, 4, 6]), alt: ["4 ikili: 8 π", "4n + 2 değil"] },
      { baslik: "Siklohekzan", iyi: false, m: halkali(6), alt: ["ikili bağ yok", "π elektronu yok"] },
      { baslik: "Siklohekzadien", iyi: false, m: MOLEKULLER.siklohekzadien.m, alt: ["iki CH₂ var", "π yolu kesilir"] },
      { baslik: "Hekzatrien", iyi: false, m: hekzatrien, alt: ["6 π ama", "halka yok"] },
    ]),
];
