// Etkileşimli iki şeklin durumu ve adımları (saf işlevler; mantik.test.ts sınar)
import { enKucuk, ogrenmeAdimi, oklid, tasi, type Hucre, type Ornek } from "../../hesap";

export type Kapi = "and" | "or" | "xor";
const GIRISLER = [[0, 0], [0, 1], [1, 0], [1, 1]];
const HEDEF: Record<Kapi, number[]> = { and: [0, 0, 0, 1], or: [0, 1, 1, 1], xor: [0, 1, 1, 0] };
export const ornekler = (k: Kapi): Ornek[] => GIRISLER.map((x, i) => [x, HEDEF[k][i]!]);
export const adim01 = (net: number) => (net > 0 ? 1 : 0);

export interface PerceptronDurumu {
  h: Hucre;
  // Sıradaki örnek (0-3) ve bitmiş epoktaki hata sayısı
  sira: number;
  epok: number;
  hata: number;
  bitti: boolean;
  son?: { x: number[]; B: number; net: number; c: number; e: number };
}
export const PERCEPTRON_BAS: PerceptronDurumu = { h: { w: [0, 0], b: 0 }, sira: 0, epok: 1, hata: 0, bitti: false };

export function perceptronAdimi(kapi: Kapi, d: PerceptronDurumu, eta: number): PerceptronDurumu {
  if (d.bitti) return d;
  // Dört örnek bittiyse yeni epok bu adımla başlar; hata sayısı epok bitene dek ekranda kalır
  const yeniEpok = d.sira === 4;
  const sira = yeniEpok ? 0 : d.sira;
  const [x, B] = ornekler(kapi)[sira]!;
  const a = ogrenmeAdimi(d.h, x, B, eta, adim01);
  const hata = (yeniEpok ? 0 : d.hata) + (a.e ? 1 : 0);
  return { h: a.yeni, sira: sira + 1, epok: d.epok + (yeniEpok ? 1 : 0), hata, bitti: sira === 3 && hata === 0, son: { x, B, net: a.net, c: a.c, e: a.e } };
}

export type Yarisma = "som" | "lvq";
export interface YarismaVerisi {
  W: number[][];
  sinif?: string[];
  girdiler: { x: number[]; sinif?: string }[];
}
export const YARISMA: Record<Yarisma, YarismaVerisi> = {
  // Sunumdaki altı elemanlı örnek; ilk girdi oradaki (0.52, 0.12)
  som: { W: [[0.27, 0.81], [0.42, 0.7], [0.43, 0.21], [0.55, 0.72], [0.48, 0.14], [0.69, 0.31]], girdiler: [{ x: [0.52, 0.12] }, { x: [0.2, 0.6] }, { x: [0.8, 0.4] }, { x: [0.6, 0.85] }] },
  lvq: {
    W: [[0.2, 0.8], [0.5, 0.4], [0.9, 0.6]],
    sinif: ["A", "B", "B"],
    girdiler: [{ x: [0.4, 0.7], sinif: "B" }, { x: [0.2, 0.6], sinif: "A" }, { x: [0.8, 0.4], sinif: "B" }, { x: [0.35, 0.9], sinif: "A" }],
  },
};

export interface YarismaDurumu {
  W: number[][];
  sira: number;
  // Kazanan bulunduktan sonra uzaklıklar görünür, sonraki basış ağırlığı taşır
  uzaklik?: number[];
  kazanan?: number;
  onceki?: number[];
}
const yarismaBas = (t: Yarisma): YarismaDurumu => ({ W: YARISMA[t].W, sira: 0 });
export const SOM_BAS = yarismaBas("som");
export const LVQ_BAS = yarismaBas("lvq");

export const yonBul = (t: Yarisma, d: YarismaDurumu): 1 | -1 => (t === "som" || YARISMA.lvq.sinif![d.kazanan!] === YARISMA.lvq.girdiler[d.sira]!.sinif ? 1 : -1);

// Üç basış bir turdur: kazananı bul, ağırlığı taşı, sonraki girdiye geç
export function yarismaAdimi(t: Yarisma, d: YarismaDurumu, alfa: number): YarismaDurumu {
  const x = YARISMA[t].girdiler[d.sira]!.x;
  if (d.onceki) return { W: d.W, sira: (d.sira + 1) % YARISMA[t].girdiler.length };
  if (d.kazanan === undefined) {
    const uzaklik = d.W.map((w) => oklid(w, x));
    return { ...d, uzaklik, kazanan: enKucuk(uzaklik) };
  }
  const k = d.kazanan;
  return { ...d, onceki: d.W[k], W: d.W.map((w, i) => (i === k ? tasi(w, x, alfa, yonBul(t, d)) : w)) };
}
