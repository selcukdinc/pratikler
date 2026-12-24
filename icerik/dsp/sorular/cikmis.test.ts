// Çıkmış sınavların cevap anahtarı yoktu; sonuçlar burada doğrudan hesapla denetlenir.
import { expect, it } from "vitest";
import { sayiEslesir } from "../../../shared/grade";
import { sorular } from "./index";

const konv = (x: number[], h: number[]) => {
  const y = Array<number>(x.length + h.length - 1).fill(0);
  x.forEach((a, i) => h.forEach((b, j) => (y[i + j]! += a * b)));
  return y;
};
const katla = (y: number[], N: number) => y.reduce((c, v, i) => ((c[i % N]! += v), c), Array<number>(N).fill(0));
const dizi = (a: number[]) => `[${a.map((v) => +v.toFixed(6)).join(" ")}]`;
// Pay/payda katsayılarından (e^-jw kuvvetleri) dürtü yanıtının ilk n örneği
const durtu = (pay: number[], payda: number[], n: number) => {
  const y: number[] = [];
  for (let i = 0; i < n; i++) y.push(((pay[i] ?? 0) - payda.slice(1).reduce((t, a, k) => t + a * (y[i - k - 1] ?? 0), 0)) / payda[0]!);
  return y;
};

function denetle(id: string, ...beklenen: string[]) {
  const s = sorular.find((x) => x.id === `ds-c-${id}`)!;
  expect(s.etiketler).toEqual(["cikmis"]);
  if (s.tip !== "num") throw new Error(id);
  s.bosluklar.forEach((b, i) => expect(sayiEslesir(b[0]!, beklenen[i]!), `${id}: ${b[0]} ≠ ${beklenen[i]}`).toBe(true));
}

it("çıkmış DSP sorularının sayısal cevapları", () => {
  denetle("a1", dizi([-6, -4, -2, 0, 2, 4].map((n) => n / 2 + 3)));
  denetle("a3", String(4096 ** 2 * 0.5e-6), String(2048 * 12 * 0.5e-3));
  denetle("a4b", dizi(durtu([1, -0.2], konv([1, 0, 0.5], [1, 0, 0.5]), 5)));
  const a5 = konv([2, 0, -1, 1, 0, -2], [1, 2, 3, 4, 5]);
  denetle("a5a", dizi(a5));
  denetle("a5b", dizi(katla(a5, 5)));
  const b1 = (n: number) => Array.from({ length: -n - 5 }, (_, m) => m / 3 ** m).reduce((a, b) => a + b, 0);
  denetle("b1", String(b1(-6)), b1(-7).toFixed(5), b1(-60).toFixed(5));
  denetle("b2", String(4096 ** 2 * 1e-6), String(2048 * 12 * 1e-3));
  const b3 = durtu([1, 0, -1], [1, -0.25], 6);
  denetle("b3", String(b3[0]), String(b3[1]), String(b3[2]), String(b3[5]! / 0.25 ** 5));
  const b5 = konv([2, 0, -1, 1, -2], [-1, 1, 2, 0, 1]);
  denetle("b5", dizi(b5), dizi(katla(b5, 5)));
  const h = [2, -1, -2];
  denetle("b6", dizi(konv([1, 0, 1, -1], h)), dizi(konv([0, 2, -2, 1], h)), dizi(konv([1, 0, 1, -1, 0, 2, -2, 1], h)));
});
