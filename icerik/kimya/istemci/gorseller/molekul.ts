// Molekül iskelet çizimi (çizgi-bağ gösterimi). Molekül bir çizge olarak verilir;
// aynı çizgeden kapalı formül de hesaplanır, böylece şekil ile sorudaki formül
// birbirini tutar (kimya.test.ts).
import { cizgi, yazi, type Nokta } from "../../../dsp/istemci/gorseller/cizim";

export interface Molekul {
  // Koordinatlar bağ uzunluğu cinsinden (y aşağı); el: karbon dışındaki atom
  atomlar: { x: number; y: number; el?: "O" | "N" }[];
  // [atom, atom, bağ derecesi]
  baglar: [number, number, (1 | 2 | 3)?][];
}

const DEGERLIK = { C: 4, N: 3, O: 2 } as const;

// Yazılmayan hidrojenler değerlikten bulunur
const hidrojen = (m: Molekul, i: number) =>
  DEGERLIK[m.atomlar[i]!.el ?? "C"] - m.baglar.reduce((t, [a, b, d = 1]) => t + (a === i || b === i ? d : 0), 0);

export function kapaliFormul(m: Molekul): string {
  const say: Record<string, number> = { C: 0, H: 0, N: 0, O: 0 };
  m.atomlar.forEach((a, i) => {
    say[a.el ?? "C"]!++;
    say.H! += hidrojen(m, i);
  });
  return Object.entries(say).filter(([, n]) => n > 0).map(([e, n]) => e + (n > 1 ? n : "")).join("");
}

const B = 38; // bağ uzunluğu, px

// (ox, oy): molekülün (0, 0) noktasının tuvaldeki yeri. cozum: çözüm çizimi; ikili bağlar
// renklenir, halkalar numaralanır, her karbonun yanına taşıdığı H yazılır
export function ciz(m: Molekul, ox: number, oy: number, b = B, cozum = false): string {
  const p = m.atomlar.map((a): Nokta => [ox + a.x * b, oy + a.y * b]);
  const orta: Nokta = [p.reduce((t, q) => t + q[0], 0) / p.length, p.reduce((t, q) => t + q[1], 0) / p.length];
  let s = "";
  for (const [a, b, d = 1] of m.baglar) {
    const [u, v] = [p[a]!, p[b]!];
    const boy = Math.hypot(v[0] - u[0], v[1] - u[1]);
    const [ex, ey] = [(v[0] - u[0]) / boy, (v[1] - u[1]) / boy];
    // Harfle yazılan atomun çevresinde boşluk
    const bas = m.atomlar[a]!.el ? 11 : 0;
    const son = m.atomlar[b]!.el ? 11 : 0;
    const cls = cozum && d > 1 ? "g-cizgi g-renk-b-cizgi" : undefined;
    const hat = (kay: number, kisalt: number) =>
      cizgi([
        [u[0] + ex * (bas + kisalt) - ey * kay, u[1] + ey * (bas + kisalt) + ex * kay],
        [v[0] - ex * (son + kisalt) - ey * kay, v[1] - ey * (son + kisalt) + ex * kay],
      ], cls);
    s += hat(0, 0);
    if (d === 2) {
      // İkinci çizgi bağın halkanın (yoksa molekülün) merkezine bakan yanında
      const h = halka(m, a, b)?.map((i) => p[i]!);
      const [cx, cy] = h ? [h.reduce((t, q) => t + q[0], 0) / h.length, h.reduce((t, q) => t + q[1], 0) / h.length] : orta;
      const yan = (cx - u[0]) * -ey + (cy - u[1]) * ex >= 0 ? 1 : -1;
      s += hat(yan * 5.5, h ? 5 : 0);
    }
    if (d === 3) s += hat(5, 0) + hat(-5, 0);
  }
  m.atomlar.forEach((a, i) => {
    if (!a.el) return;
    const h = hidrojen(m, i);
    const solda = m.baglar.some(([x, y]) => (x === i && m.atomlar[y]!.x > a.x) || (y === i && m.atomlar[x]!.x > a.x));
    s += yazi(p[i]![0], p[i]![1], a.el, "g-kalin");
    if (h > 0) s += yazi(p[i]![0] + (solda ? -1 : 1) * (h > 1 ? 15 : 12), p[i]![1], h > 1 ? "H₂" : "H", "g-kalin");
  });
  return cozum ? s + etiketler(m, p, b) : s;
}

const ort = (q: Nokta[]): Nokta => [q.reduce((t, k) => t + k[0], 0) / q.length, q.reduce((t, k) => t + k[1], 0) / q.length];

// Bağların içinde kaldığı ayrı halkalar
export function halkalar(m: Molekul): number[][] {
  const bulunan = new Map<string, number[]>();
  for (const [a, b] of m.baglar) {
    const h = halka(m, a, b);
    if (h) bulunan.set([...h].sort((x, y) => x - y).join(), h);
  }
  return [...bulunan.values()];
}

function etiketler(m: Molekul, p: Nokta[], b: number): string {
  const merkez = halkalar(m).map((h) => ort(h.map((i) => p[i]!)));
  const engel = [...p, ...merkez];
  let s = merkez.map(([x, y], i) => yazi(x, y, `${i + 1}. halka`, "g-kucuk g-renk-a")).join("");
  m.atomlar.forEach((a, i) => {
    if (a.el) return;
    const [ex, ey] = bosluk(m, p, i, b, engel);
    const h = hidrojen(m, i);
    s += yazi(ex, ey, h === 0 ? "C" : `CH${h > 1 ? "₀₁₂₃₄"[h] : ""}`, "g-kucuk g-kalin");
  });
  return s;
}

// Atomun yanındaki etiket yeri: komşu bağların arasındaki boşluklardan atomlara ve halka ortasına en uzak olanı
export function bosluk(m: Molekul, p: Nokta[], i: number, b: number, engel: Nokta[] = p): Nokta {
  const [x, y] = p[i]!;
  const aci = m.baglar.filter(([u, v]) => u === i || v === i)
    .map(([u, v]) => { const k = p[u === i ? v : u]!; return Math.atan2(k[1] - y, k[0] - x); })
    .sort((u, v) => u - v);
  const adaylar = aci.map((u, k) => {
    const sonraki = k + 1 < aci.length ? aci[k + 1]! : aci[0]! + 2 * Math.PI;
    const orta = (u + sonraki) / 2;
    return [x + Math.cos(orta) * b * 0.46, y + Math.sin(orta) * b * 0.4] as Nokta;
  });
  const uzaklik = (q: Nokta) => Math.min(...engel.filter((e) => e !== p[i]).map((e) => Math.hypot(e[0] - q[0], e[1] - q[1])));
  return adaylar.reduce((en, q) => (uzaklik(q) > uzaklik(en) + 0.01 ? q : en));
}

// a-b bağını içeren en küçük halka (genişlik öncelikli arama)
function halka(m: Molekul, a: number, b: number): number[] | undefined {
  const kuyruk = [[a]];
  const gezilen = new Set([a]);
  while (kuyruk.length) {
    const yol = kuyruk.shift()!;
    const u = yol[yol.length - 1]!;
    for (const [x, y] of m.baglar) {
      if ((x === a && y === b) || (x === b && y === a)) continue;
      const v = x === u ? y : y === u ? x : -1;
      if (v === b) return [...yol, b];
      if (v >= 0 && !gezilen.has(v)) {
        gezilen.add(v);
        kuyruk.push([...yol, v]);
      }
    }
  }
  return undefined;
}

// ---- Kurucular ----
const DX = Math.cos(Math.PI / 6);

// Zikzak zincir: tek numaralı atomlar yukarıda (üst: true ise ilk atom yukarıda)
export const zincir = (n: number, ust = false): Molekul => ({
  atomlar: Array.from({ length: n }, (_, i) => ({ x: i * DX, y: (i % 2 === 1) !== ust ? -0.5 : 0 })),
  baglar: Array.from({ length: n - 1 }, (_, i) => [i, i + 1]),
});

// Düzgün n-gen halka; ilk atom tepede, sıra saat yönünde. ikili: ikili bağların ilk atomu
export function halkali(n: number, ikili: number[] = [], cx = 0, cy = 0): Molekul {
  const r = 0.5 / Math.sin(Math.PI / n);
  return {
    atomlar: Array.from({ length: n }, (_, i) => ({ x: cx + r * Math.sin((2 * Math.PI * i) / n), y: cy - r * Math.cos((2 * Math.PI * i) / n) })),
    baglar: Array.from({ length: n }, (_, i) => [i, (i + 1) % n, ikili.includes(i) ? 2 : 1]),
  };
}

// i. atoma düşey bir dal: yon -1 yukarı, 1 aşağı
export function dal(m: Molekul, i: number, yon: 1 | -1, el?: "O" | "N", derece: 1 | 2 = 1): Molekul {
  const a = m.atomlar[i]!;
  return { atomlar: [...m.atomlar, { x: a.x, y: a.y + yon, el }], baglar: [...m.baglar, [i, m.atomlar.length, derece]] };
}

export const elementi = (m: Molekul, i: number, el: "O" | "N"): Molekul => ({ ...m, atomlar: m.atomlar.map((a, j) => (j === i ? { ...a, el } : a)) });
