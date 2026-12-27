// Yapay Sinir Ağları: her sayısal sorunun cevabı ve derslerdeki çözümlü örnekler
// hesap.ts ile yeniden hesaplanır; etkileşimli şekillerin adımları sınanır.
import { describe, expect, it } from "vitest";
import { sayiEslesir } from "../../shared/grade";
import { MATEMATIK, matematikHatasi } from "../../src/lib/matematik";
import { artAdimi, artBaslangic, carp, enKucuk, epok, geriYayilim, hopfield, ileri, ogrenmeAdimi, oklid, sigmoid, tasi, type Ag, type Art, type Hucre, type Ornek } from "./hesap";
import { FINAL_SORULARI } from "./sorular/final";
import { sorular } from "./sorular/index";
import { ysa } from "./meta";
import { DERSLER, KAVRAM_BOLUMU } from "./istemci/dersler/index";
import { FINAL } from "./istemci/final";
import { GORSELLER } from "./istemci/gorseller/index";
import { dogruUclari } from "./istemci/gorseller/etkilesimli";
import { LVQ_BAS, PERCEPTRON_BAS, perceptronAdimi, SOM_BAS, yarismaAdimi, type Kapi, type PerceptronDurumu } from "./istemci/etkilesim/mantik";

const buyuk0 = (n: number) => (n > 0 ? 1 : 0);
const iki = (n: number) => (n >= 0 ? 1 : -1);
const wb = (h: Hucre) => [...h.w, h.b];
const tablo = (hedef: number[], g = [[0, 0], [0, 1], [1, 0], [1, 1]]): Ornek[] => g.map((x, i) => [x, hedef[i]!]);
const AND = tablo([0, 0, 0, 1]), OR = tablo([0, 1, 1, 1]);
const duz = (m: number[][]) => m.flat();

const FINAL_2020 = geriYayilim({ A: [[0.5, 0.2], [-0.5, 0.1]], W: [[0.4, 0.7], [0.6, -0.2]] }, [4, 2], [0, 1], 0.9);
const BENZER = geriYayilim({ A: [[0.3, -0.1], [0.2, 0.3]], W: [[0.5, -0.3], [0.2, 0.6]] }, [1, 2], [1, 0], 0.5);
const DERS7 = geriYayilim({ A: [[0.2, 0.4], [0.3, -0.1]], W: [[0.6, 0.1], [-0.2, 0.5]] }, [2, 1], [1, 0], 0.5);
const DERS6 = geriYayilim({ A: [[0.1, 0.4], [0.8, 0.6]], W: [[0.3], [0.9]] }, [0.35, 0.9], [0.5], 1);
const SLAYT: Ag = { A: [[0.2, 0.7], [-0.1, -1.2], [0.4, 1.2]], W: [[1.1, 3.1], [0.1, 1.17]] };
const ORNEK322 = geriYayilim(SLAYT, [10, 30, 20], [1, 0], 0.1);
const XOR: Ag = { A: [[0.129952, 0.570345], [-0.923123, -0.328932]], W: [[0.164732], [0.752621]], bAra: [0.341232, -0.115223], bCikti: [-0.993423] };
const XOR1 = geriYayilim(XOR, [0, 0], [0], 0.5);
const XOR2 = geriYayilim(XOR1.yeni, [0, 1], [1], 0.5);
const zincir = geriYayilim({ A: [[0.4]], W: [[0.6]], bAra: [0.1], bCikti: [-0.2] }, [1.5], [1], 0.5);
const u6 = ileri({ A: [[0.5, -0.4], [0.3, 0.6]], W: [[0.8], [-0.5]] }, [1, 1]);
const dc = (c: number, B: number) => c * (1 - c) * (B - c);

const LVQ = [[0.2, 0.3], [0.7, 0.8], [0.6, 0.2]], LX = [0.5, 0.3];
const lvqKazanan = enKucuk(LVQ.map((w) => oklid(w, LX)));
const SOM3 = [[0.2, 0.8], [0.9, 0.3], [0.5, 0.5]].map((w) => oklid(w, [0.6, 0.4]));

const artSinif = (ro: number, v: number[][]) => {
  let ag = artBaslangic(v[0]!.length);
  for (const x of v) ag = artAdimi(ag, x, ro).yeni;
  return ag;
};
const art5: Art = { T: [[1, 1, 1, 0, 0]], B: [[1, 1, 1, 0, 0].map((t) => t / 3.5)] };
const kabul = artAdimi(art5, [1, 1, 0, 0, 1], 0.6);
const kazanan4 = artAdimi({ T: [[1, 1, 0, 0], [0, 0, 1, 1]], B: [[0.4, 0.4, 0, 0], [0, 0, 0.4, 0.4]] }, [1, 1, 1, 0], 0.6);
const DORT = [[1, 1, 0, 0], [0, 0, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]];
const hop2 = hopfield([[1, 1, -1, -1], [1, -1, 1, -1]]), hop3 = hopfield([[1, 1, -1]]), hop4 = hopfield([[1, -1, 1, -1]]);
const elman = [1, 1].reduce<number[]>((a, x) => [...a, sigmoid(0.6 * x + 0.5 * (a.at(-1) ?? 0))], []);

// Eşiği sabit perceptron (sunumdaki örnek): hatasız epoka kadar w2 ve güncelleme sayısı
const esikSabit = (() => {
  let h: Hucre = { w: [1, 2], b: 0 }, n = 0;
  for (;;) {
    const r = epok(h, [[[1, 0], 1], [[0, 1], 0]], 0.5, (net) => (net > -1 ? 1 : 0), false);
    h = r.h;
    n += r.hata;
    if (!r.hata) return [h.w[1]!, n];
  }
})();
const vize4 = (() => {
  let h: Hucre = { w: [0.5, 0.5], b: -0.5 };
  for (let r = epok(h, OR, 0.5, (n) => (n > 1 ? 1 : 0)); ; r = epok(h, OR, 0.5, (n) => (n > 1 ? 1 : 0))) {
    h = r.h;
    if (!r.hata) return wb(h);
  }
})();
const vize5 = (() => {
  const xor = tablo([-1, 1, 1, -1]), c = (n: number) => (n > 0 ? 1 : -1);
  return epok(epok({ w: [0.2, 0.7], b: 0 }, xor, 0.1, c, false).h, xor, 0.1, c, false).h.w;
})();
const p4 = ogrenmeAdimi({ w: [0.4, -0.2], b: 0.1 }, [1, 2], 0, 0.3, buyuk0);
const a5 = ogrenmeAdimi({ w: [0.4, -0.3], b: 0.2 }, [1, 1], -1, 0.2, iki);
const dogrusal = ogrenmeAdimi({ w: [0.5], b: 0.1 }, [2], 2, 0.1, (n) => n);
const and2 = epok({ w: [0.5, 0.5], b: 0 }, AND, 0.5, buyuk0);
const mad = [iki(1 - 0 - 0.5), iki(-1 + 0 - 0.5)];
const xs = [2, -1, 3].map((x, i) => x * [0.5, 0.4, 0.1][i]!);

// Soru kimliği -> her boşluğun hesaplanan değeri (dizi cevapta sayı dizisi)
const HESAP: Record<string, (number | number[])[]> = {
  "ys-u2-net": [carp([2, -1, 3], [0.5, 0.4, 0.1])],
  "ys-u2-diger-toplama": [Math.max(...xs), Math.min(...xs), xs.reduce((a, b) => a * b)],
  "ys-u2-kumulatif": [0.4 + 0.9],
  "ys-u2-sigmoid": [sigmoid(0.9)],
  "ys-u2-tanh": [Math.tanh(1)],
  "ys-u2-adim-esik": [0.35 > 0.5 ? 1 : 0, Math.max(0, Math.min(1, 0.35))],
  "ys-u2-turev": [0.8 * (1 - 0.8)],
  "ys-u3-baglanti-sayisi": [4 * 3 + 3 * 2, 4 * 3 + 3 * 2 + 3 + 2],
  "ys-v20-4": [vize4],
  "ys-u4-adim": [p4.net, wb(p4.yeni)],
  "ys-u4-esik-sabit": esikSabit,
  "ys-u4-and": [wb(epok({ w: [0.4, 0.3], b: -0.2 }, AND, 0.2, buyuk0).h)],
  "ys-u4-and-iki-hata": [wb(and2.h), and2.hata],
  "ys-u4-kesim": [4 / 2, 4 / 4],
  "ys-v20-5": [vize5],
  "ys-u5-adim": [a5.net, wb(a5.yeni)],
  "ys-u5-dogrusal": [dogrusal.e, dogrusal.yeni.w[0]!, dogrusal.yeni.b],
  "ys-u5-epok": [wb(epok({ w: [0.2, -0.4], b: 0.1 }, tablo([-1, -1, -1, 1], [[-1, -1], [-1, 1], [1, -1], [1, 1]]), 0.2, iki).h)],
  "ys-u5-madaline-xor": [mad[0]!, mad[1]!, Math.max(...mad)],
  "ys-u6-ileri": [u6.netAra, u6.ara, u6.cikti[0]!],
  "ys-u6-th": [((1 - 0.8) ** 2 + (0 - 0.3) ** 2) / 2],
  "ys-u6-delta-cikti": [dc(0.6, 1)],
  "ys-u6-momentum": [0.5 * 0.096 * 0.7 + 0.8 * 0.02, 0.3 + 0.5 * 0.096 * 0.7 + 0.8 * 0.02],
  "ys-u6-delta-ara": [0.7 * 0.3 * carp([0.1, -0.05], [0.5, 0.4])],
  "ys-u6-zincir": [zincir.cikti[0]!, zincir.dCikti[0]!, zincir.yeni.W[0]![0]!, zincir.yeni.A[0]![0]!],
  "ys-u6-ornek-net": ORNEK322.netAra,
  "ys-u6-ornek-delta": [dc(0.75, 1), dc(0.957, 0)],
  "ys-f20-4": [FINAL_2020.TH],
  "ys-f20-5": [duz(FINAL_2020.yeni.W), duz(FINAL_2020.yeni.A)],
  "ys-u7-b-ileri": [BENZER.ara, BENZER.cikti],
  "ys-u7-b-th": [BENZER.TH, BENZER.dCikti],
  "ys-u7-b-cikti-agirlik": [duz(BENZER.yeni.W)],
  "ys-u7-b-ara-agirlik": [BENZER.dAra, duz(BENZER.yeni.A)],
  "ys-u7-xor-ileri": [XOR1.netCikti[0]!, XOR1.cikti[0]!],
  "ys-u7-xor-momentum": (() => {
    const d = 0.5 * XOR2.dCikti[0]! * XOR2.ara[0]! + 0.8 * (XOR1.yeni.W[0]![0]! - XOR.W[0]![0]!);
    return [d, XOR1.yeni.W[0]![0]! + d];
  })(),
  "ys-u7-p": [(42 / 50) * 100],
  "ys-u7-olcek": [(35 - 20) / (70 - 20)],
  "ys-u7-guncelleme-sayisi": [120 * 5, (120 / 30) * 5, 5],
  "ys-u8-uzaklik": [SOM3, enKucuk(SOM3) + 1],
  "ys-u8-ic-carpim": (() => {
    const y = [[0.6, 0.8], [0.8, 0.6], [1, 0]].map((w) => carp(w, [0.28, 0.96]));
    return [y, y.indexOf(Math.max(...y)) + 1];
  })(),
  "ys-u8-guncelle": [tasi([0.5, 0.5], [0.6, 0.4], 0.5)],
  "ys-u8-komsu": [tasi([0.43, 0.21], [0.52, 0.12], 0.1)],
  "ys-u8-lvq-yanlis": [lvqKazanan + 1, tasi(LVQ[lvqKazanan]!, LX, 0.1, -1)],
  "ys-u8-lvq-dogru": [tasi(LVQ[lvqKazanan]!, LX, 0.1)],
  "ys-u8-ceza": [0.4 + 4 * 0.02, enKucuk([0.4 + 4 * 0.02, 0.46]) + 1],
  "ys-u8-lvqx": [1, tasi(LVQ[0]!, LX, 0.1)],
  "ys-u9-baslangic": [artBaslangic(9).T[0]![0]!, artBaslangic(9).B[0]![0]!],
  "ys-u9-kabul": [kabul.denenen[0]!.oran, kabul.yeni.T[0]!, kabul.yeni.B[0]![0]!],
  "ys-u9-kazanan": [kazanan4.y, kazanan4.denenen[0]!.oran, kazanan4.secilen + 1],
  "ys-u9-sinif-sayisi": [artSinif(0.7, DORT).T.length, artSinif(0.3, DORT).T.length],
  "ys-u10-elman-sayi": [5, 3 * 5 + 5 * 5 + 5 * 2, 5],
  "ys-u10-elman-iki-adim": elman,
  "ys-u10-hop-agirlik": [hop3[0]![1]!, hop3[0]![2]!, hop3[1]![1]!],
  "ys-u10-hop-iki": [hop2[0]![1]!, hop2[0]![3]!, hop2[1]![2]!],
  "ys-u10-hop-duzeltme": [carp(hop4[1]!, [1, 1, 1, -1]), Math.sign(carp(hop4[1]!, [1, 1, 1, -1]))],
};

describe("sayısal sorular", () => {
  const num = sorular.filter((s) => s.tip === "num");
  it("hepsinin hesabı burada", () => expect(num.map((s) => s.id).sort()).toEqual(Object.keys(HESAP).sort()));
  it.each(num.map((s) => [s.id, s] as const))("%s", (id, s) => {
    const b = s.tip === "num" ? s.bosluklar : [];
    expect(b).toHaveLength(HESAP[id]!.length);
    b.forEach((c, i) => {
      const v = HESAP[id]![i]!;
      const yazi = Array.isArray(v) ? `[${v.map((x) => x.toFixed(6)).join(" ")}]` : v.toFixed(6);
      expect(sayiEslesir(c[0]!, yazi), `${id} boşluk ${i + 1}: ${c[0]} / ${yazi}`).toBe(true);
    });
  });
  it("şıklı sorulardaki ART reddi ve Kohonen güncellemesi", () => {
    expect(artAdimi(art5, [1, 1, 0, 0, 1], 0.7).yeniSinif).toBe(true);
    expect([0.424, 0.566, 0.707].map((w, i) => (w + 0.3 * ([0.208, 0.59, 0.78][i]! - w)).toFixed(3))).toEqual(["0.359", "0.573", "0.729"]);
  });
});

// Derslerdeki çözümlü örnekler: hesaplanan değer, yazıldığı basamakta metinde geçer
describe("ders örnekleri", () => {
  const metin = (n: number) => DERSLER[n - 1]!.bolumler.map((b) => b.metin).join("\n").replaceAll("−", "-");
  const SOM = [[0.1, 0.9], [0.8, 0.2], [0.4, 0.5]].map((w) => oklid(w, [0.3, 0.7]));
  const L = [[0.2, 0.8], [0.5, 0.4], [0.9, 0.6]], LG = [0.4, 0.7];
  const bes = [[1, 1, 0, 0, 0, 0, 1], [0, 0, 1, 1, 1, 1, 0], [1, 0, 1, 1, 1, 1, 0], [0, 0, 0, 1, 1, 1, 0], [1, 1, 0, 1, 1, 1, 0]];
  let ag = artBaslangic(7);
  const tur = bes.map((x) => {
    const r = artAdimi(ag, x, 0.7);
    ag = r.yeni;
    return r;
  });
  const orn = [0.4 * 1, 0.3 * 2, 0.5 * -1];
  const a5d = ogrenmeAdimi({ w: [0.2, 0.6], b: -0.1 }, [1, -1], 1, 0.1, iki);
  const p4d = ogrenmeAdimi({ w: [0.6, 0.5], b: -0.4 }, [1, 0], 0, 0.5, buyuk0);
  const el = sigmoid(0.5);
  const ORNEKLER: [number, number, number[]][] = [
    [2, 1, [carp(orn, [1, 1, 1]), Math.max(...orn), Math.min(...orn), 0.2 + carp(orn, [1, 1, 1])]],
    [2, 2, [orn.reduce((a, b) => a * b)]],
    [2, 4, [Math.exp(-0.5), sigmoid(0.5), Math.tanh(0.5), Math.exp(0.5)]],
    [2, 2, [0.7 * 0.3]],
    [4, 1, [p4d.net, p4d.yeni.w[0]!, p4d.yeni.b]],
    [5, 1, [a5d.net, ...wb(a5d.yeni)]],
    [6, 4, [...DERS6.ara, DERS6.netCikti[0]!, DERS6.cikti[0]!, DERS6.E[0]!, DERS6.TH, DERS6.dCikti[0]!, ...DERS6.dAra, ...duz(DERS6.yeni.W), ...duz(DERS6.yeni.A), ileri(DERS6.yeni, [0.35, 0.9]).cikti[0]!]],
    [6, 4, [...ORNEK322.ara, ...ORNEK322.netCikti, ...ORNEK322.cikti, ...ORNEK322.dCikti, ...duz(ORNEK322.yeni.W), ...duz(ORNEK322.yeni.A)]],
    [6, 6, ORNEK322.dAra],
    [7, 4, [...XOR1.ara, XOR1.netCikti[0]!, XOR1.cikti[0]!, XOR1.dCikti[0]!, ...XOR1.dAra, ...duz(XOR1.yeni.W), ...XOR1.yeni.bAra!, ...XOR1.yeni.bCikti!, XOR1.yeni.W[0]![0]! - XOR.W[0]![0]!]],
    [7, 4, [DERS7.ara[0]!, ...DERS7.netCikti, ...DERS7.cikti, ...DERS7.E, DERS7.TH, ...DERS7.dCikti, ...DERS7.dAra, ...duz(DERS7.yeni.W), ...duz(DERS7.yeni.A)]],
    [8, 3, [...SOM, ...L.map((w) => oklid(w, LG))]],
    [8, 2, [...tasi([0.4, 0.5], [0.3, 0.7], 0.5), ...tasi(L[0]!, LG, 0.2), ...tasi(L[0]!, LG, 0.2, -1), ...tasi(L[1]!, LG, 0.2)]],
    [9, 3, [tur[0]!.y[0]!, 1 / 3.5, 1 / 4.5, ...tur[2]!.y, ...tur[4]!.y]],
    [9, 2, [tur[2]!.denenen[0]!.oran, ...tur[4]!.denenen.map((d) => d.oran)]],
    [10, 4, [el, 0.4 * el, sigmoid(0.4 * el)]],
  ];
  it.each(ORNEKLER.map((o, i) => [`${o[0]}. ünite, ${i}`, o] as const))("%s", (_, [n, basamak, degerler]) => {
    const m = metin(n);
    for (const v of degerler) {
      const y = v.toFixed(basamak);
      // Sondaki sıfırlar yazılmamış olabilir: 0.60 yerine 0.6
      const secenek = [y, String(Number(y))].map((s) => s.replace(/^-0(\.0+)?$/, "0"));
      expect(secenek.some((s) => m.includes(s)), `${n}. ünitede ${y} yok`).toBe(true);
    }
  });
  it("ART1 örneğinin sonucu: v1 / v2, v4 / v3, v5", () => {
    for (let i = 0; i < 2; i++) for (const x of bes) ag = artAdimi(ag, x, 0.7).yeni;
    expect(bes.map((x) => artAdimi(ag, x, 0.7).secilen)).toEqual([0, 1, 2, 1, 2]);
    expect(ag.T[2]).toEqual([1, 0, 0, 1, 1, 1, 0]);
    const v5 = artAdimi(ag, bes[4]!, 0.7).y;
    expect([v5[1]!.toFixed(3), v5[2]!.toFixed(3)]).toEqual(["0.857", "0.889"]);
    expect(artAdimi(ag, bes[1]!, 0.7).denenen[0]!.oran).toBe(0.75);
  });
  it("perceptron ve ADALINE tabloları", () => {
    const satir = (n: number, on: string, a: ReturnType<typeof ogrenmeAdimi>) => expect(metin(n)).toContain(`${on} | ${a.net} | ${a.c} | ${a.e} | ${wb(a.yeni).join(", ")} |`);
    let h: Hucre = { w: [0, 0], b: 0 };
    const hatalar = [1, 2, 3, 4].map((e) => {
      const r = epok(h, OR, 0.5, buyuk0);
      if (e <= 2) r.adimlar.forEach((a, i) => satir(4, `| ${e} | ${OR[i]![0].join(", ")} | ${OR[i]![1]}`, a));
      h = r.h;
      return r.hata;
    });
    expect(hatalar).toEqual([1, 2, 1, 0]);
    expect(wb(h)).toEqual([0.5, 0.5, 0]);
    const ad: Ornek[] = [[[1, 0], -1], [[0, 1], 1]];
    h = { w: [0.3, 0.2], b: 0.1 };
    for (const e of [1, 2]) {
      const r = epok(h, ad, 0.5, iki);
      r.adimlar.forEach((a, i) => satir(5, `| ${e} | ${ad[i]![0].join(", ")} | ${ad[i]![1]}`, a));
      h = r.h;
    }
  });
});

describe("içerik düzeni", () => {
  // KaTeX matematik kipinde Ç'nin çengelini "\\c" diye yazar; \\text içinde düzgün çizer
  it("bütün formüller dizilir, Ç yalnızca \\text içinde", () => {
    const metinler = [
      ...sorular.flatMap((s) => [s.soru, s.aciklama ?? "", ...(s.tip === "mcq" ? s.secenekler : [])].map((m) => [s.id, m] as const)),
      ...DERSLER.flatMap((d) => d.bolumler.map((b) => [`ders ${d.hafta} ${b.baslik}`, b.metin] as const)),
    ];
    for (const [ad, m] of metinler) {
      expect(matematikHatasi(m), ad).toBeNull();
      expect(m.replace(MATEMATIK, ""), ad).not.toContain("\\text");
      for (const f of m.match(MATEMATIK) ?? []) expect(f.replace(/\\text\{[^}]*\}/g, ""), ad).not.toMatch(/[çÇ]/);
    }
  });
  it("her kavramın bir ders bölümü var", () => {
    for (const d of DERSLER) expect(Object.keys(KAVRAM_BOLUMU[d.hafta]!)).toHaveLength(d.bolumler.length);
  });
  it("metinlerde geçen her şekil var, her şekil kullanılıyor", () => {
    const m = [...DERSLER.flatMap((d) => d.bolumler.map((b) => b.metin)), ...sorular.map((s) => s.soru)].join("\n");
    const gecen = new Set([...m.matchAll(/\[\[(G-[HS]\d+-\d+)\]\]/g)].map((x) => x[1]!));
    expect([...gecen].sort()).toEqual(GORSELLER.map((g) => g.kod).sort());
    for (const g of GORSELLER) expect(g.icerik, g.kod).not.toMatch(/NaN|undefined|Infinity/);
  });
  it("final etiketi 40-80 soruda; final konuları var olan bölüm ve kavramları gösterir", () => {
    const ids = new Set(sorular.map((s) => s.id));
    expect([...FINAL_SORULARI].filter((i) => !ids.has(i))).toEqual([]);
    expect(FINAL_SORULARI.size).toBeGreaterThanOrEqual(40);
    expect(FINAL_SORULARI.size).toBeLessThanOrEqual(80);
    for (const k of FINAL.konular) {
      expect(DERSLER[k.hafta - 1]!.bolumler[k.bolum], k.baslik).toBeDefined();
      expect(k.kavramlar.filter((x) => !ysa.kavramlar[x]), k.baslik).toEqual([]);
      expect(sorular.some((s) => s.etiketler.includes("final") && k.kavramlar.includes(s.kavram)), k.baslik).toBe(true);
    }
  });
});

describe("etkileşimli şekiller", () => {
  const egit = (k: Kapi, eta: number, epokSiniri: number) => {
    let d: PerceptronDurumu = PERCEPTRON_BAS;
    while (!d.bitti && !(d.epok === epokSiniri && d.sira === 4)) d = perceptronAdimi(k, d, eta);
    return d;
  };
  it.each([0.1, 0.5, 1])("AND ve OR öğrenilir, XOR öğrenilmez (η = %s)", (eta) => {
    expect(egit("and", eta, 50).bitti).toBe(true);
    expect(egit("or", eta, 50).bitti).toBe(true);
    const x = egit("xor", eta, 50);
    expect(x.bitti).toBe(false);
    expect(x.hata).toBeGreaterThan(0);
  });
  it("derste anlatılan OR eğitimi 4. epokta biter ve sonra durur", () => {
    const d = egit("or", 0.5, 50);
    expect([d.epok, ...wb(d.h)]).toEqual([4, 0.5, 0.5, 0]);
    expect(perceptronAdimi("or", d, 0.5)).toBe(d);
  });
  it("karar doğrusu çizim alanını iki noktada keser; ağırlık yoksa doğru yok", () => {
    expect(dogruUclari([1, 1], -0.5, -0.5, 1.5)).toEqual([[-0.5, 1], [1, -0.5]]);
    expect(dogruUclari([0, 0.5], -0.5, -0.5, 1.5)).toEqual([[-0.5, 1], [1.5, 1]]);
    expect(dogruUclari([0, 0], 0.5, -0.5, 1.5)).toEqual([]);
  });
  it("SOM: sunumdaki örnekte 5. eleman kazanır ve (0.488, 0.136) olur", () => {
    const k = yarismaAdimi("som", SOM_BAS, 0.2);
    expect(k.kazanan).toBe(4);
    const g = yarismaAdimi("som", k, 0.2);
    expect(g.W[4]!.map((v) => v.toFixed(3))).toEqual(["0.488", "0.136"]);
    expect(g.W.filter((w, i) => w !== SOM_BAS.W[i])).toHaveLength(1);
    expect(yarismaAdimi("som", g, 0.2)).toEqual({ W: g.W, sira: 1 });
  });
  it("LVQ: yanlış sınıf uzaklaşır, doğru sınıf yaklaşır", () => {
    const yanlis = yarismaAdimi("lvq", yarismaAdimi("lvq", LVQ_BAS, 0.2), 0.2);
    expect(yanlis.kazanan).toBe(0);
    expect(yanlis.W[0]!.map((v) => v.toFixed(2))).toEqual(["0.16", "0.82"]);
    const dogru = yarismaAdimi("lvq", yarismaAdimi("lvq", yarismaAdimi("lvq", yanlis, 0.2), 0.2), 0.2);
    expect(oklid(dogru.W[0]!, [0.2, 0.6])).toBeLessThan(oklid(yanlis.W[0]!, [0.2, 0.6]));
  });
});
