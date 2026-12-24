// Nota yazısının SVG çizimi. Kitaptaki görseller kopyalanmaz: her örnek kısa yazımla
// (denetim.ts pasajOku) yazılır ve burada çizilir. Çıktı düz SVG metnidir; ders ve
// soru şekilleri (Gorsel.icerik) doğrudan bunu kullanır, etkileşimli bileşenler aynı
// yerleşimin (porteYerlesimi) koordinatlarıyla üstüne tıklama alanları koyar.
//
// Renkler currentColor ve sitenin şekil sınıflarıyla (g-renk-*) verilir; açık ve koyu
// temada aynı çizim okunur.

import { dizek, type Nota } from "./nota.ts";
import { donanim, donanimDegisimi, tonYazi, ton as tonOku } from "./ton.ts";
import { pasajOku, SESLER, type PasajAkoru, type Ses } from "./denetim.ts";

export const ARA = 10; // porte çizgi aralığı
const UST = 56; // sol anahtarı portesinin üst çizgisi (F5)
const PORTE_ARASI = 100; // iki portenin üst çizgileri arası
const F5 = 38; // dizek(F5)
const A3 = 26; // dizek(A3)

export type Renk = "a" | "b" | "c" | "d" | "soluk";

export interface PorteSecenekleri {
  // Ton: donanımı ve alttaki "g:" etiketini belirler. Verilmezse donanımsız (C).
  ton?: string;
  // Tonun adını alta yazma
  tonEtiketiYok?: boolean;
  // [3, 4] gibi ölçü rakamı
  olcu?: [number, number];
  // Yalnız sol anahtarı portesi (iki sesli ve melodi örnekleri)
  tekPorte?: boolean;
  // Akorların altına yazılan etiketler (roman rakamları); boş dize yazmaz
  alt?: (string | undefined)[];
  // Akorların üstüne yazılan etiketler (a, b, "no" ...)
  ust?: (string | undefined)[];
  // Ses ses renk: "0-S" (1. akorun sopranosu) -> renk
  renk?: Record<string, Renk>;
  // Arkasına açık renkli kutu çizilen akorlar
  kutu?: number[];
  // Paralel hareketi gösteren çizgiler: [akor, ses1, ses2] ilk akordan sonrakine
  cizgi?: [number, Ses, Ses][];
  // Ölçüler arası çift çizgi (alıştırmaların a, b, c bölümleri)
  ciftCizgi?: boolean;
  // Sonda bitiş çizgisi
  bitis?: boolean;
  // Boş bırakılacak sesler ("0-A"): çizilmez (doldurma soruları)
  gizli?: string[];
  // Akor genişliğine eklenecek boşluk (etkileşimde tıklama alanı için)
  ekGenislik?: number;
  // Çizim en az bu genişlikte olur: akorlar arası açılır, notalar sütunlarının ortasına
  // kayar. Tek akorlu şekiller ekrana sığdırılırken dev görünmesin diye.
  minEn?: number;
  // (iç) her akorun soluna eklenen boşluk; minEn hesaplar
  ekSol?: number;
}

export interface NotaYeri {
  akor: number;
  ses: Ses;
  x: number;
  y: number;
}

export interface Yerlesim {
  en: number;
  boy: number;
  // Akorların orta x'i ve kapladığı aralık (tıklama alanları için)
  akorlar: { x: number; sol: number; sag: number }[];
  notalar: NotaYeri[];
  solUst: number; // sol anahtarı portesinin üst çizgisi
  faUst: number; // fa anahtarı portesinin üst çizgisi (tek portede NaN)
  // y koordinatından dizek konumu (en yakın çizgi/aralık), porteye göre
  dizekBul: (y: number, porte: "sol" | "fa") => number;
  // Tıklanan y hangi porteye yakın
  porteBul: (y: number) => "sol" | "fa";
  // Dizek konumunun y'si
  dizekY: (d: number, porte: "sol" | "fa") => number;
}

const SOL_SESLER = new Set<Ses>(["S", "A"]);
const yukariMi = (s: Ses) => s === "S" || s === "T";

export function notaY(n: Nota, porte: "sol" | "fa") {
  return porte === "sol" ? UST + (F5 - dizek(n)) * (ARA / 2) : UST + PORTE_ARASI + (A3 - dizek(n)) * (ARA / 2);
}
const sesPortesi = (s: Ses, tek: boolean): "sol" | "fa" => (tek || SOL_SESLER.has(s) ? "sol" : "fa");

// ---------- glifler ----------

const f = (n: number) => (Math.round(n * 10) / 10).toString();

// Sol anahtarı: 0..40 portesinde, Sol çizgisi (y=30) etrafında döner
function solAnahtari(x: number, y0: number) {
  const p = (px: number, py: number) => `${f(x + px)} ${f(y0 + py)}`;
  const ince = [
    `M ${p(14.5, 31.5)}`,
    `C ${p(10.5, 31.5)} ${p(10.5, 25)} ${p(15, 25)}`,
    `C ${p(21, 25)} ${p(22.5, 33)} ${p(17, 36.2)}`,
    `C ${p(11, 39.5)} ${p(3.5, 36)} ${p(3.5, 29)}`,
    `C ${p(3.5, 21)} ${p(11, 16)} ${p(16.5, 11.5)}`,
    `C ${p(21.5, 7)} ${p(23, -3)} ${p(20, -9.5)}`,
    `C ${p(18.5, -13.5)} ${p(14.8, -13.5)} ${p(13.8, -9)}`,
    `C ${p(12.5, -4)} ${p(12.8, 2)} ${p(13.8, 8)}`,
    `L ${p(17.2, 46)}`,
    `C ${p(17.8, 53)} ${p(11, 55.5)} ${p(8.5, 50.5)}`,
  ].join(" ");
  const kalin = `M ${p(17, 36.2)} C ${p(11, 39.5)} ${p(3.5, 36)} ${p(3.5, 29)} C ${p(3.5, 21)} ${p(11, 16)} ${p(16.5, 11.5)}`;
  return (
    `<path d="${ince}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${kalin}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="${f(x + 10.8)}" cy="${f(y0 + 50.3)}" r="2.9" fill="currentColor"/>`
  );
}

// Fa anahtarı: Fa çizgisi (y=10) iki noktanın arasında
function faAnahtari(x: number, y0: number) {
  const p = (px: number, py: number) => `${f(x + px)} ${f(y0 + py)}`;
  const d = `M ${p(5.5, 10)} C ${p(5, 2)} ${p(13, -0.5)} ${p(18, 1.5)} C ${p(25, 4.5)} ${p(25, 16)} ${p(17, 24)} C ${p(13, 28)} ${p(8, 31)} ${p(4, 33)}`;
  return (
    `<circle cx="${f(x + 6.8)}" cy="${f(y0 + 10)}" r="3.4" fill="currentColor"/>` +
    `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="${f(x + 28)}" cy="${f(y0 + 5)}" r="1.8" fill="currentColor"/><circle cx="${f(x + 28)}" cy="${f(y0 + 15)}" r="1.8" fill="currentColor"/>`
  );
}

function diyez(x: number, y: number) {
  return (
    `<path d="M ${f(x - 2)} ${f(y - 9)} V ${f(y + 10)} M ${f(x + 2)} ${f(y - 10)} V ${f(y + 9)}" stroke="currentColor" stroke-width="1.1"/>` +
    `<path d="M ${f(x - 4.5)} ${f(y - 1.5)} L ${f(x + 4.5)} ${f(y - 4.5)} M ${f(x - 4.5)} ${f(y + 4.5)} L ${f(x + 4.5)} ${f(y + 1.5)}" stroke="currentColor" stroke-width="2.6"/>`
  );
}
function bemol(x: number, y: number) {
  return (
    `<path d="M ${f(x - 3)} ${f(y - 13)} V ${f(y + 4)}" stroke="currentColor" stroke-width="1.3"/>` +
    `<path d="M ${f(x - 3)} ${f(y + 4)} C ${f(x + 6)} ${f(y - 1)} ${f(x + 5)} ${f(y - 6)} ${f(x - 3)} ${f(y - 2)}" fill="none" stroke="currentColor" stroke-width="2"/>`
  );
}
function natural(x: number, y: number) {
  return (
    `<path d="M ${f(x - 2.5)} ${f(y - 10)} V ${f(y + 4)} M ${f(x + 2.5)} ${f(y - 4)} V ${f(y + 10)}" stroke="currentColor" stroke-width="1.2"/>` +
    `<path d="M ${f(x - 2.5)} ${f(y - 2)} L ${f(x + 2.5)} ${f(y - 4)} M ${f(x - 2.5)} ${f(y + 4)} L ${f(x + 2.5)} ${f(y + 2)}" stroke="currentColor" stroke-width="2.6"/>`
  );
}
function degisimGlifi(d: number, x: number, y: number) {
  if (d === 1) return diyez(x, y);
  if (d === -1) return bemol(x, y);
  if (d === 0) return natural(x, y);
  if (d === 2) return `<path d="M ${f(x - 3)} ${f(y - 3)} L ${f(x + 3)} ${f(y + 3)} M ${f(x - 3)} ${f(y + 3)} L ${f(x + 3)} ${f(y - 3)}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;
  return bemol(x - 4, y) + bemol(x + 3, y);
}

// ---------- donanım ----------

// Donanım işaretlerinin sol anahtarındaki dizek konumları (F5 C5 G5 D5 A4 E5 B4 ...)
const DIYEZ_SOL = [38, 35, 39, 36, 33, 37, 34];
const BEMOL_SOL = [34, 37, 33, 36, 32, 35, 31];

function donanimCiz(sayi: number, x: number, tek: boolean, solUst: number): { svg: string; en: number } {
  let svg = "";
  const n = Math.abs(sayi);
  for (let i = 0; i < n; i++) {
    const d = sayi > 0 ? DIYEZ_SOL[i]! : BEMOL_SOL[i]!;
    const xx = x + i * 9 + 4;
    const ys = solUst + (F5 - d) * (ARA / 2);
    svg += sayi > 0 ? diyez(xx, ys) : bemol(xx, ys);
    if (!tek) {
      const yf = ys + PORTE_ARASI + 10; // fa anahtarında iki oktav aşağısı: bir aralık daha aşağı
      svg += sayi > 0 ? diyez(xx, yf) : bemol(xx, yf);
    }
  }
  return { svg, en: n * 9 + (n ? 6 : 0) };
}

// ---------- notalar ----------

const SAP = 32;

interface Kafa {
  ses: Ses;
  n: Nota;
  porte: "sol" | "fa";
  y: number;
  dx: number;
  degisimCiz: number | null;
}

function kafaCiz(x: number, y: number, sure: number) {
  if (sure <= 1) return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="6.6" ry="4.4" fill="none" stroke="currentColor" stroke-width="2.2" transform="rotate(-12 ${f(x)} ${f(y)})"/>`;
  if (sure === 2) return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.4" ry="3.6" fill="none" stroke="currentColor" stroke-width="1.8" transform="rotate(-22 ${f(x)} ${f(y)})"/>`;
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="5.7" ry="4.1" fill="currentColor" transform="rotate(-22 ${f(x)} ${f(y)})"/>`;
}

function ekCizgiler(x: number, y: number, porteUst: number) {
  let s = "";
  const alt = porteUst + 4 * ARA;
  for (let yy = porteUst - ARA; yy >= y - 0.1; yy -= ARA) s += `<line x1="${f(x - 9)}" x2="${f(x + 9)}" y1="${f(yy)}" y2="${f(yy)}" stroke="currentColor" stroke-width="1.2"/>`;
  for (let yy = alt + ARA; yy <= y + 0.1; yy += ARA) s += `<line x1="${f(x - 9)}" x2="${f(x + 9)}" y1="${f(yy)}" y2="${f(yy)}" stroke="currentColor" stroke-width="1.2"/>`;
  return s;
}

const metin = (x: number, y: number, yazi: string, boyut = 14) =>
  `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${boyut}" fill="currentColor" font-family="Georgia, 'Times New Roman', serif">${yazi.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;

// Vurgu renkleri sitenin tema değişkenleridir (iki temada tanımlı)
const RENK_DEGISKENI: Record<Renk, string> = { a: "--link", b: "--error", c: "--green", d: "--warning", soluk: "--muted" };

export interface Cizim {
  svg: string;
  yer: Yerlesim;
}

// Pasajı (kısa yazım ya da okunmuş akorlar) çizer
export function porteCiz(pasaj: string | PasajAkoru[], sec: PorteSecenekleri = {}): Cizim {
  const akorlar = typeof pasaj === "string" ? pasajOku(pasaj) : pasaj;
  if (sec.minEn && akorlar.length) {
    const ilk = porteCiz(akorlar, { ...sec, minEn: undefined });
    if (ilk.yer.en >= sec.minEn) return ilk;
    const ek = (sec.minEn - ilk.yer.en) / akorlar.length;
    return porteCiz(akorlar, { ...sec, minEn: undefined, ekSol: (sec.ekSol ?? 0) + ek / 2, ekGenislik: (sec.ekGenislik ?? 0) + ek / 2 });
  }
  const tek = !!sec.tekPorte;
  const sayi = sec.ton ? donanim(tonOku(sec.ton)) : 0;
  const gizli = new Set(sec.gizli ?? []);
  const altVar = !!sec.alt?.some(Boolean) || (!!sec.ton && !sec.tonEtiketiYok);
  const ustVar = !!sec.ust?.some(Boolean);
  const ustBosluk = ustVar ? 24 : 0;
  const solUst = UST + ustBosluk;
  const faUst = tek ? NaN : solUst + PORTE_ARASI;
  const enAlt = (tek ? solUst + 4 * ARA : faUst + 4 * ARA) + 26;
  const boy = enAlt + (altVar ? 26 : 4);

  const parcalar: string[] = [];
  const arka: string[] = [];
  let x = 8;
  parcalar.push(solAnahtari(x, solUst));
  if (!tek) parcalar.push(faAnahtari(x + 2, faUst));
  x += 34;
  const don = donanimCiz(sayi, x, tek, solUst);
  parcalar.push(don.svg);
  x += don.en;
  if (sec.olcu) {
    const [ust, alt] = sec.olcu;
    const olcuYaz = (y0: number) =>
      `<text x="${f(x + 8)}" y="${f(y0 + 19)}" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor" font-family="Georgia, serif">${ust}</text>` +
      `<text x="${f(x + 8)}" y="${f(y0 + 39)}" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor" font-family="Georgia, serif">${alt}</text>`;
    parcalar.push(olcuYaz(solUst));
    if (!tek) parcalar.push(olcuYaz(faUst));
    x += 22;
  }
  x += 8;

  const yer: Yerlesim = {
    en: 0,
    boy,
    akorlar: [],
    notalar: [],
    solUst,
    faUst,
    dizekBul: (y, porte) => (porte === "sol" ? F5 - Math.round((y - solUst) / (ARA / 2)) : A3 - Math.round((y - faUst) / (ARA / 2))),
    porteBul: (y) => (tek || y < solUst + 4 * ARA + (PORTE_ARASI - 4 * ARA) / 2 ? "sol" : "fa"),
    dizekY: (d, porte) => (porte === "sol" ? solUst + (F5 - d) * (ARA / 2) : faUst + (A3 - d) * (ARA / 2)),
  };

  // Ölçü içindeki değişim işaretleri: porte + dizek -> geçerli değişim
  let gecerli = new Map<string, number>();
  // Porte çizgilerinin bittiği yer (son ölçü çizgisi)
  let cizgiSonu = 0;
  const donDeg = (n: Nota) => donanimDegisimi(sayi, n.harf);

  akorlar.forEach((a, i) => {
    const kafalar: Kafa[] = [];
    for (const s of SESLER) {
      const n = a[s];
      if (!n || gizli.has(`${i}-${s}`)) continue;
      const porte = sesPortesi(s, tek);
      const y = porte === "sol" ? notaY(n, "sol") + ustBosluk : notaY(n, "fa") + ustBosluk;
      const anahtar = `${porte}-${dizek(n)}`;
      const onceki = gecerli.has(anahtar) ? gecerli.get(anahtar)! : donDeg(n);
      const degisimCiz = onceki === n.degisim ? null : n.degisim;
      kafalar.push({ ses: s, n, porte, y, dx: 0, degisimCiz });
    }
    for (const k of kafalar) if (k.degisimCiz !== null) gecerli.set(`${k.porte}-${dizek(k.n)}`, k.n.degisim);
    // Aynı portedeki iki ses 2'li aralıktaysa yukarı saplı nota sağa kayar
    for (const [u, l] of [["S", "A"], ["T", "B"]] as [Ses, Ses][]) {
      const ku = kafalar.find((k) => k.ses === u);
      const kl = kafalar.find((k) => k.ses === l);
      if (!ku || !kl || ku.porte !== kl.porte) continue;
      const fark = dizek(ku.n) - dizek(kl.n);
      if (Math.abs(fark) === 1) (fark > 0 ? ku : kl).dx = 11;
    }
    const degisimli = kafalar.filter((k) => k.degisimCiz !== null);
    const sol = x;
    const solPay = degisimli.length ? 14 + (degisimli.length > 1 ? 8 : 0) : 4;
    const cx = x + solPay + 8 + (sec.ekSol ?? 0);
    const genislik = (a.sure >= 4 ? 40 : a.sure === 2 ? 50 : 58) + (sec.ekGenislik ?? 0);
    // değişim işaretleri: aynı portede yakın iki işaret yan yana
    const sirali = [...degisimli].sort((p, q) => p.y - q.y);
    sirali.forEach((k, j) => {
      const yakin = j > 0 && Math.abs(sirali[j - 1]!.y - k.y) < 30;
      parcalar.push(degisimGlifi(k.degisimCiz!, cx + k.dx - 14 - (yakin && j % 2 ? 9 : 0), k.y));
    });
    for (const k of kafalar) {
      const nx = cx + k.dx;
      const renk = sec.renk?.[`${i}-${k.ses}`];
      parcalar.push(ekCizgiler(nx, k.y, k.porte === "sol" ? solUst : faUst));
      parcalar.push(renk ? `<g style="color:var(${RENK_DEGISKENI[renk]})">` : "<g>");
      parcalar.push(kafaCiz(nx, k.y, a.sure));
      if (a.sure >= 2) {
        const yukari = tek ? (k.ses === "S" || (k.ses === "A" && !a.S)) : yukariMi(k.ses);
        const sx = yukari ? nx + 5.1 : nx - 5.1;
        parcalar.push(`<line x1="${f(sx)}" x2="${f(sx)}" y1="${f(k.y)}" y2="${f(yukari ? k.y - SAP : k.y + SAP)}" stroke="currentColor" stroke-width="1.3"/>`);
        if (a.sure >= 8) {
          const uc = yukari ? k.y - SAP : k.y + SAP;
          parcalar.push(`<path d="M ${f(sx)} ${f(uc)} c 2 ${yukari ? 6 : -6} 9 ${yukari ? 8 : -8} 7 ${yukari ? 18 : -18}" fill="none" stroke="currentColor" stroke-width="1.6"/>`);
        }
      }
      if (a.noktali) {
        const cizgide = (dizek(k.n) - (k.porte === "sol" ? F5 : A3)) % 2 === 0;
        parcalar.push(`<circle cx="${f(nx + 10)}" cy="${f(cizgide ? k.y - 3 : k.y)}" r="1.7" fill="currentColor"/>`);
      }
      parcalar.push(`</g>`);
      yer.notalar.push({ akor: i, ses: k.ses, x: nx, y: k.y });
    }
    // gizlenmiş seslerin de konumu olsun diye boş yer bırakılmaz; tıklama alanı akor sütunudur
    if (sec.kutu?.includes(i)) {
      const ys = kafalar.map((k) => k.y);
      const y1 = ys.length ? Math.min(...ys) - 12 : solUst;
      const y2 = ys.length ? Math.max(...ys) + 12 : solUst + 40;
      arka.push(`<rect x="${f(cx - 15)}" y="${f(y1)}" width="34" height="${f(y2 - y1)}" rx="4" style="fill:var(--tag-cikmis-bg)" stroke="none"/>`);
    }
    if (sec.ust?.[i]) parcalar.push(metin(cx, solUst - 34 + (ustVar ? 8 : 0), sec.ust[i]!));
    if (sec.alt?.[i]) parcalar.push(metin(cx, enAlt + 8, sec.alt[i]!, 15));
    const sag = x + solPay + genislik + (sec.ekSol ?? 0);
    yer.akorlar.push({ x: cx, sol, sag });
    x = sag;
    if (a.olcuSonu) {
      const son = i === akorlar.length - 1;
      const yUst = solUst;
      const yAlt = tek ? solUst + 4 * ARA : faUst + 4 * ARA;
      if (son && sec.bitis !== false) {
        parcalar.push(`<line x1="${f(x)}" x2="${f(x)}" y1="${f(yUst)}" y2="${f(yAlt)}" stroke="currentColor" stroke-width="1.2"/>`);
        parcalar.push(`<line x1="${f(x + 5)}" x2="${f(x + 5)}" y1="${f(yUst)}" y2="${f(yAlt)}" stroke="currentColor" stroke-width="3.6"/>`);
        x += 7;
        cizgiSonu = x - 0.2;
      } else if (sec.ciftCizgi) {
        parcalar.push(`<line x1="${f(x)}" x2="${f(x)}" y1="${f(yUst)}" y2="${f(yAlt)}" stroke="currentColor" stroke-width="1.2"/><line x1="${f(x + 4)}" x2="${f(x + 4)}" y1="${f(yUst)}" y2="${f(yAlt)}" stroke="currentColor" stroke-width="1.2"/>`);
        x += 4;
      } else {
        parcalar.push(`<line x1="${f(x)}" x2="${f(x)}" y1="${f(yUst)}" y2="${f(yAlt)}" stroke="currentColor" stroke-width="1.2"/>`);
      }
      if (!son || sec.bitis === false) cizgiSonu = x;
      x += 8;
      gecerli = new Map();
    }
  });

  // Paralel çizgileri
  for (const [i, s1, s2] of sec.cizgi ?? []) {
    for (const s of [s1, s2]) {
      const p = yer.notalar.find((n) => n.akor === i && n.ses === s);
      const q = yer.notalar.find((n) => n.akor === i + 1 && n.ses === s);
      if (p && q) parcalar.push(`<line x1="${f(p.x + 8)}" y1="${f(p.y)}" x2="${f(q.x - 8)}" y2="${f(q.y)}" style="stroke:var(--error)" stroke-width="1.6"/>`);
    }
  }

  const en = Math.ceil(x + 6);
  yer.en = en;
  // Porte çizgileri
  const cizgiler: string[] = [];
  const porteCizgisi = (y0: number) => {
    for (let k = 0; k < 5; k++) cizgiler.push(`<line x1="4" x2="${f(cizgiSonu || en - 2)}" y1="${f(y0 + k * ARA)}" y2="${f(y0 + k * ARA)}" stroke="currentColor" stroke-width="1"/>`);
  };
  porteCizgisi(solUst);
  if (!tek) {
    porteCizgisi(faUst);
    cizgiler.push(`<line x1="4" x2="4" y1="${f(solUst)}" y2="${f(faUst + 4 * ARA)}" stroke="currentColor" stroke-width="1.4"/>`);
    // akolad
    const y1 = solUst, y2 = faUst + 4 * ARA, ym = (y1 + y2) / 2;
    cizgiler.push(`<path d="M 3 ${f(y1)} C -3 ${f(y1 + 20)} 3 ${f(ym - 20)} -2 ${f(ym)} C 3 ${f(ym + 20)} -3 ${f(y2 - 20)} 3 ${f(y2)}" fill="none" stroke="currentColor" stroke-width="1.6"/>`);
  }
  if (sec.ton && !sec.tonEtiketiYok) parcalar.push(metin(18, enAlt + 8, `${tonYazi(tonOku(sec.ton))}:`, 15));

  const svg = `<g transform="translate(6 0)">${arka.join("")}${cizgiler.join("")}${parcalar.join("")}</g>`;
  // tıklama koordinatları için 6 px sola kaydırma yerleşime de yansır
  yer.akorlar = yer.akorlar.map((a) => ({ x: a.x + 6, sol: a.sol + 6, sag: a.sag + 6 }));
  yer.notalar = yer.notalar.map((n) => ({ ...n, x: n.x + 6 }));
  yer.en = en + 8;
  return { svg, yer };
}

// Ders ve soru şekli: { en, boy, icerik }
export function porteSekli(pasaj: string, sec: PorteSecenekleri = {}) {
  const { svg, yer } = porteCiz(pasaj, { minEn: 480, ...sec });
  return { en: yer.en, boy: yer.boy, icerik: svg };
}
