// YSA hesaplarının tek kaynağı: etkileşimli şekiller bunlarla çalışır, ysa.test.ts
// soruların ve derslerdeki çözümlü örneklerin sayılarını bunlarla yeniden hesaplar.
// Gösterim sunumlardaki gibidir: NET ağırlıklı toplam, B beklenen, Ç ağın çıktısı, E = B − Ç.

export const carp = (a: number[], b: number[]) => a.reduce((t, v, i) => t + v * b[i]!, 0);
export const sigmoid = (net: number) => 1 / (1 + Math.exp(-net));

// 0.1 gibi adımlarda biriken kayan nokta hatası eşik karşılaştırmasını bozmasın
export const yuvarla = (v: number, b = 9) => Number(v.toFixed(b)) + 0;

export interface Hucre {
  w: number[];
  b: number;
}

// Eşikli tek hücrede bir öğrenme adımı: w += η·E·x, b += η·E. Çıkış {0, 1} ise perceptron,
// {−1, 1} ise sunumlardaki ADALINE kuralıdır.
export function ogrenmeAdimi(h: Hucre, x: number[], B: number, eta: number, cikis: (net: number) => number, biasli = true) {
  const net = yuvarla(carp(h.w, x) + h.b);
  const c = cikis(net);
  const e = B - c;
  const yeni: Hucre = { w: h.w.map((w, i) => yuvarla(w + eta * e * x[i]!)), b: biasli ? yuvarla(h.b + eta * e) : h.b };
  return { net, c, e, yeni };
}

export type Ornek = [x: number[], B: number];

export function epok(h: Hucre, ornekler: Ornek[], eta: number, cikis: (net: number) => number, biasli = true) {
  let hata = 0;
  const adimlar = ornekler.map(([x, B]) => {
    const a = ogrenmeAdimi(h, x, B, eta, cikis, biasli);
    if (a.e) hata++;
    h = a.yeni;
    return a;
  });
  return { h, hata, adimlar };
}

// Tek ara katmanlı ÇKA. A[k][j]: girdi k -> ara j, W[j][m]: ara j -> çıktı m
export interface Ag {
  A: number[][];
  W: number[][];
  bAra?: number[];
  bCikti?: number[];
}

export function ileri(ag: Ag, x: number[]) {
  const katman = (g: number[], w: number[][], b?: number[]) => w[0]!.map((_, j) => carp(g, w.map((s) => s[j]!)) + (b?.[j] ?? 0));
  const netAra = katman(x, ag.A, ag.bAra);
  const ara = netAra.map(sigmoid);
  const netCikti = katman(ara, ag.W, ag.bCikti);
  return { netAra, ara, netCikti, cikti: netCikti.map(sigmoid) };
}

// Bir geri yayılım adımı (momentumsuz; momentum terimi α·ΔA(t−1) ayrıca eklenir)
export function geriYayilim(ag: Ag, x: number[], B: number[], eta: number) {
  const f = ileri(ag, x);
  const E = B.map((b, m) => b - f.cikti[m]!);
  const TH = E.reduce((t, e) => t + e * e, 0) / 2;
  const dCikti = f.cikti.map((c, m) => c * (1 - c) * E[m]!);
  const dAra = f.ara.map((c, j) => c * (1 - c) * carp(dCikti, ag.W[j]!));
  const yeni: Ag = {
    A: ag.A.map((s, k) => s.map((a, j) => a + eta * dAra[j]! * x[k]!)),
    W: ag.W.map((s, j) => s.map((w, m) => w + eta * dCikti[m]! * f.ara[j]!)),
    ...(ag.bAra && { bAra: ag.bAra.map((b, j) => b + eta * dAra[j]!) }),
    ...(ag.bCikti && { bCikti: ag.bCikti.map((b, m) => b + eta * dCikti[m]!) }),
  };
  return { ...f, E, TH, dCikti, dAra, yeni };
}

// SOM ve LVQ
export const oklid = (a: number[], b: number[]) => Math.hypot(...a.map((v, i) => v - b[i]!));
export const enKucuk = (d: number[]) => d.indexOf(Math.min(...d));
// yon 1: girdiye yaklaştır (SOM, LVQ'da doğru sınıf), −1: uzaklaştır (LVQ'da yanlış sınıf)
export const tasi = (w: number[], x: number[], alfa: number, yon: 1 | -1 = 1) => w.map((v, i) => v + yon * alfa * (x[i]! - v));

// ART1: B aşağıdan yukarı, T yukarıdan aşağı ağırlıklar (satır = F2 elemanı)
export interface Art {
  B: number[][];
  T: number[][];
}

export function artAdimi(ag: Art, x: number[], ro: number) {
  const y = ag.B.map((b) => carp(b, x));
  const sira = y.map((_, j) => j).sort((a, b) => y[b]! - y[a]!);
  const denenen: { j: number; oran: number }[] = [];
  let secilen = ag.B.length;
  for (const j of sira) {
    const oran = carp(ag.T[j]!, x) / x.reduce((t, v) => t + v, 0);
    denenen.push({ j, oran });
    if (oran > ro) {
      secilen = j;
      break;
    }
  }
  const t = (ag.T[secilen] ?? x).map((v, i) => v * x[i]!);
  const b = t.map((v) => v / (0.5 + t.reduce((a, c) => a + c, 0)));
  const degis = (m: number[][], s: number[]) => (secilen < m.length ? m.map((e, j) => (j === secilen ? s : e)) : [...m, s]);
  return { y, denenen, secilen, yeniSinif: secilen === ag.B.length, yeni: { B: degis(ag.B, b), T: degis(ag.T, t) } };
}

export const artBaslangic = (n: number): Art => ({ B: [Array<number>(n).fill(1 / (n + 1))], T: [Array<number>(n).fill(1)] });

// Kesikli Hopfield: örüntülerden ağırlık matrisi ve bir hücrenin net girdisi (eşik 0)
export const hopfield = (p: number[][]) => p[0]!.map((_, i) => p[0]!.map((_, j) => (i === j ? 0 : p.reduce((t, s) => t + s[i]! * s[j]!, 0))));
