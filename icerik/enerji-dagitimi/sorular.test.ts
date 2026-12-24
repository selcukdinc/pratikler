// Geçmiş sınavlardaki hat hesaplarının cevap anahtarı yok; beklenen cevaplar burada
// hattı küçük parçalara bölen bağımsız bir hesapla denetlenir.
import { describe, expect, it } from "vitest";
import { sayiEslesir } from "../../shared/grade";
import { sorular } from "./sorular/index";

const K3 = Math.sqrt(3);
const KAPPA = 56;
interface Yuk { x: number; p: number; q?: number }
interface Yayili { bas: number; son: number; j: number }

// Hat boyunca akım, gerilim ve kayıp; UB verilirse iki taraftan beslenir
function hat(o: { L: number; kesit: number; yukler: Yuk[]; yayili?: Yayili; UB?: number }) {
  const N = 60_000, dx = o.L / N, r = 1 / (KAPPA * o.kesit), y = o.yayili;
  const topla = (f: (v: Yuk) => number) => o.yukler.reduce((t, v) => t + f(v), 0);
  const jTop = y ? y.j * (y.son - y.bas) : 0;
  const jMom = y ? jTop * (o.L - (y.bas + y.son) / 2) : 0;
  const iki = o.UB !== undefined;
  const ip0 = iki ? (topla((v) => v.p * (o.L - v.x)) + jMom) / o.L + (380 - o.UB!) / (K3 * r * o.L) : topla((v) => v.p) + jTop;
  const iq0 = iki ? topla((v) => (v.q ?? 0) * (o.L - v.x)) / o.L : topla((v) => v.q ?? 0);
  let U = 380, enAz = 380, yer = 0, kayip = 0;
  for (let k = 0; k < N; k++) {
    const x = (k + 0.5) * dx;
    const ip = ip0 - o.yukler.reduce((t, v) => t + (v.x < x ? v.p : 0), 0) - (y ? y.j * Math.min(Math.max(x - y.bas, 0), y.son - y.bas) : 0);
    const iq = iq0 - o.yukler.reduce((t, v) => t + (v.x < x ? (v.q ?? 0) : 0), 0);
    U -= K3 * r * ip * dx;
    kayip += 3 * r * (ip * ip + iq * iq) * dx;
    if (U < enAz) { enAz = U; yer = x; }
  }
  return { ip0, iq0, dusum: 380 - enAz, yer: Math.round(yer), kayip, son: U };
}
const yuk = (x: number, S: number, cos: number): Yuk => {
  const I = S / (K3 * 380);
  return { x, p: I * cos, q: I * Math.sqrt(1 - cos * cos) };
};

function denetle(id: string, ...degerler: number[]) {
  const s = sorular.find((x) => x.id === id);
  expect(s?.tip, id).toBe("num");
  if (s?.tip !== "num") return;
  expect(s.bosluklar.length, id).toBe(degerler.length);
  s.bosluklar.forEach((b, i) => expect(sayiEslesir(b[0]!, degerler[i]!.toFixed(4)), `${id} ${i + 1}. boşluk: ${b[0]} ≠ ${degerler[i]}`).toBe(true));
}

describe("Enerji Dağıtımı: sınav hesapları", () => {
  const uc = [{ x: 100, p: 30 }, { x: 200, p: 20 }, { x: 300, p: 25 }];
  const STANDART = [4, 6, 10, 16, 25, 35, 50, 70, 95];
  const kesitSec = (d1: number, sinir: number) => [d1 / sinir, STANDART.find((q) => q >= d1 / sinir)!];

  it("tek taraftan beslenen hat", () => {
    const d1 = hat({ L: 300, kesit: 1, yukler: uc }).dusum;
    denetle("ed-c-kesit-18", ...kesitSec(d1, 19));
    denetle("ed-c-yuzde-21", d1 / 35, d1 / 35 / 3.8);
    const ana = hat({ L: 550, kesit: 1, yukler: [{ x: 100, p: 10 }, { x: 150, p: 25 }, { x: 550, p: 20 }] }).dusum;
    denetle("ed-c-dalli-21", ...kesitSec(ana, 19));
    denetle("ed-t4-kesit-bul", ...kesitSec(hat({ L: 150, kesit: 1, yukler: [{ x: 50, p: 40 }, { x: 150, p: 20 }] }).dusum, 11.4));
  });

  it("iki taraftan beslenen hat", () => {
    const a = hat({ L: 500, kesit: 35, UB: 386, yukler: [{ x: 150, p: 27 }, { x: 250, p: 20 }, { x: 350, p: 12 }, { x: 450, p: 32 }] });
    expect(a.son).toBeCloseTo(386, 1);
    denetle("ed-c-iki-18", a.ip0, a.yer, a.dusum);
    const b = hat({ L: 500, kesit: 50, UB: 376, yukler: [{ x: 100, p: 30 }, { x: 200, p: 20 }, { x: 300, p: 25 }, { x: 450, p: 30 }] });
    denetle("ed-c-iki-17", b.ip0, b.dusum);
    const c = hat({ L: 400, kesit: 35, UB: 380, yukler: [{ x: 100, p: 40 }, { x: 300, p: 20 }] });
    denetle("ed-t5-iki-yuk", c.ip0, c.yer);
    denetle("ed-t5-sirkulasyon", hat({ L: 500, kesit: 50, UB: 378, yukler: [] }).ip0);
  });

  it("güç kaybı", () => {
    denetle("ed-c-kayip-21", hat({ L: 360, kesit: 50, yukler: [{ x: 100, p: 30, q: 10 }], yayili: { bas: 0, son: 360, j: 0.2 } }).kayip);
    denetle("ed-c-kayip-18", hat({ L: 300, kesit: 50, yukler: [yuk(100, 32000, 0.8), yuk(150, 20000, 0.6)], yayili: { bas: 150, son: 300, j: 0.1 } }).kayip);
    const c = hat({ L: 300, kesit: 50, UB: 380, yukler: [yuk(100, 32000, 0.8), yuk(150, 20000, 0.6)], yayili: { bas: 100, son: 200, j: 0.1 } });
    denetle("ed-c-kayip-17", c.ip0, c.iq0, c.kayip);
    const y = hat({ L: 200, kesit: 35, yukler: [], yayili: { bas: 0, son: 200, j: 0.2 } });
    denetle("ed-t6-yayili-dusum", y.dusum);
    denetle("ed-t6-yayili-kayip", y.kayip);
  });

  it("kompanzasyon", () => {
    const w = 2 * Math.PI * 50, Q = 20 * Math.sqrt(1 - 0.86 ** 2), tan = (c: number) => Math.sqrt(1 - c * c) / c;
    const ucgen = (kvar: number, U: number) => ((kvar * 1e3) / (3 * w * U * U)) * 1e6;
    denetle("ed-c-komp-17", Q, ucgen(Q, 380));
    const Q2 = 17.2 * (tan(0.86) - tan(0.97));
    denetle("ed-c-komp-18", Q2, ucgen(Q2, 380));
    denetle("ed-c-komp-21", ((Q * 1e3) / (w * 220 ** 2)) * 1e6);
    denetle("ed-t3-qc", 50 * (tan(0.8) - tan(0.95)));
    denetle("ed-t3-c-ucgen", ucgen(15, 400));
  });
});
