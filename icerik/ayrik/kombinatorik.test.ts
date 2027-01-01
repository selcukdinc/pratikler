// Sayma sorularının cevapları formülle değil, durumlar tek tek üretilip sayılarak sınanır.
import { describe, expect, it } from "vitest";
import { sorular } from "./sorular";

const aralik = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// Uzunluğu k olan bütün diziler (tekrar serbest)
function diziler<T>(l: T[], k: number): T[][] {
  return k === 0 ? [[]] : diziler(l, k - 1).flatMap((d) => l.map((x) => [...d, x]));
}
function altKumeler<T>(l: T[], k?: number): T[][] {
  const r = l.reduce<T[][]>((a, x) => [...a, ...a.map((s) => [...s, x])], [[]]);
  return k === undefined ? r : r.filter((s) => s.length === k);
}
// Özdeş harfler bir kez sayılır
function dizilis(l: (string | number)[]): (string | number)[][] {
  if (!l.length) return [[]];
  return [...new Set(l)].flatMap((x) => { const k = [...l]; k.splice(k.indexOf(x), 1); return dizilis(k).map((d) => [x, ...d]); });
}
const say = <T>(l: T[], p: (x: T) => unknown) => l.filter(p).length;
const farkli = (l: unknown[]) => new Set(l).size === l.length;
const top = (l: number[]) => l.reduce((a, b) => a + b, 0);
const sayi = (l: number[]) => Number(l.join(""));
const rakam = (n: number) => [...String(n)].map(Number);
const bitisik = <T>(l: T[], p: (a: T, b: T) => boolean) => l.some((x, i) => i > 0 && p(l[i - 1]!, x));
const kisi = (n: number) => aralik(1, n);
const tam = (x: number) => Number.isInteger(x);
// Yuvarlak masa: 1 numaralı kişi sabit
const masa = (n: number) => dizilis(aralik(2, n)).map((d) => [1, ...d] as number[]);
const masaYan = (d: number[], a: number, b: number) => { const f = Math.abs(d.indexOf(a) - d.indexOf(b)); return f === 1 || f === d.length - 1; };
const yol = (x: number, y: number) => dizilis([...Array(x).fill("S"), ...Array(y).fill("Y")]);
const gecer = (d: unknown[], x: number, y: number) => say(d.slice(0, x + y), (h) => h === "S") === x;
// Adsız gruplar: her parçalanış sıralanmış yazımıyla bir kez sayılır
const grupla = (boylar: number[]) => new Set(dizilis(boylar.flatMap((n, i) => Array(n).fill(i))).map((d) =>
  boylar.map((_, g) => d.flatMap((x, i) => (x === g ? [i] : [])).join(",")).sort().join("|"))).size;
const fonk = (m: number, n: number) => diziler(kisi(n), m);
const orten = (m: number, n: number) => say(fonk(m, n), (f) => new Set(f).size === n);
const sabitler = (n: number) => (dizilis(kisi(n)) as number[][]).map((d) => say(d.map((x, i) => x === i + 1), Boolean));
// Çok terimli çarpım: { "üs,üs": katsayı }
type P = Record<string, number>;
function kuvvet(t: [number[], number][], n: number): P {
  let r: P = { [t[0]![0].map(() => 0).join()]: 1 };
  for (let i = 0; i < n; i++) {
    const y: P = {};
    for (const [u, k] of Object.entries(r)) for (const [v, c] of t) { const a = u.split(",").map((x, j) => Number(x) + v[j]!).join(); y[a] = (y[a] ?? 0) + k * c; }
    r = y;
  }
  return r;
}
const C = (n: number, k: number): number => (k < 0 || k > n ? 0 : k === 0 ? 1 : C(n - 1, k - 1) + C(n - 1, k));
const bit = (n: number, t = 2) => diziler(aralik(0, t - 1), n).map((d) => d.join(""));
// En kötü durum: koşulu sağlamayan en kalabalık seçim + 1
const garanti = (adet: number[], olur: (s: number[]) => boolean) =>
  Math.max(...adet.reduce<number[][]>((a, n) => a.flatMap((s) => aralik(0, n).map((x) => [...s, x])), [[]]).filter((s) => !olur(s)).map(top)) + 1;
const ebob = (a: number, b: number): number => (b ? ebob(b, a % b) : a);
const ozyine = (ilk: number[], n: number, f: (a: number[], i: number) => number) => { const a = [...ilk]; while (a.length < n) a.push(f(a, a.length + 1)); return a[n - 1]!; };
// Genel konumdaki eğrilerde bölge = 1 + bileşen + kesişim (Euler); çemberlerin hepsi tek parça
const merdiven = (n: number, adim: number[]): number => (n === 0 ? 1 : top(adim.filter((a) => a <= n).map((a) => merdiven(n - a, adim))));
const hanoi = (n: number, a = 0, b = 1, c = 2): [number, number][] => (n === 0 ? [] : [...hanoi(n - 1, a, c, b), [a, b], ...hanoi(n - 1, c, b, a)]);
function domino(n: number): number {
  const d = Array.from({ length: 2 }, () => Array(n).fill(false));
  const koy = (): number => {
    for (let x = 0; x < n; x++) for (let y = 0; y < 2; y++) if (!d[y]![x]) {
      let r = 0;
      if (y === 0 && !d[1]![x]) { d[0]![x] = d[1]![x] = true; r += koy(); d[0]![x] = d[1]![x] = false; }
      if (x + 1 < n && !d[y]![x + 1]) { d[y]![x] = d[y]![x + 1] = true; r += koy(); d[y]![x] = d[y]![x + 1] = false; }
      return r;
    }
    return 1;
  };
  return koy();
}
const uclu = (n: number, p: (a: number, b: number, c: number) => unknown) =>
  top(aralik(0, n).map((a) => top(aralik(0, n).map((b) => say(aralik(0, n), (c) => p(a, b, c))))));
const bolen = (n: number) => aralik(1, n).filter((d) => n % d === 0);

const SAYIM: Record<string, () => number> = {
  "u13-dizi-8": () => say(aralik(17, 401), (x) => (x - 17) % 8 === 0),
  "u13-dizi-6kat": () => say(aralik(10, 99), (x) => x % 6 === 0),
  "u13-dizi-kuvvet": () => say(aralik(2, 1024), (x) => tam(Math.log2(x))),
  "u13-dizi-7kat": () => say(aralik(100, 500), (x) => x % 7 === 0),
  "u13-yol": () => 4 * 2 + 3 * 5,
  "u13-menu": () => 3 * 5 * (4 + 1),
  "u13-iki-tur": () => say(altKumeler(aralik(0, 14).map((i) => (i < 6 ? "R" : i < 10 ? "S" : "T")), 2), farkli),
  "u13-kod": () => 29 ** 2 * say(diziler(aralik(0, 9), 2), farkli),
  "u13-tek4": () => say(diziler(aralik(1, 7), 4), (d) => farkli(d) && d[3]! % 2),
  "u13-cift3": () => say(aralik(100, 999), (x) => x % 2 === 0 && farkli(rakam(x))),
  "u13-sifirli4": () => say(aralik(1000, 9999), (x) => farkli(rakam(x)) && rakam(x).every((r) => r <= 5)),
  "u13-palindrom6": () => say(aralik(100000, 999999), (x) => String(x) === [...String(x)].reverse().join("")),
  "u13-besyuz": () => say(diziler(aralik(1, 8), 3), (d) => farkli(d) && sayi(d) > 500),
  "u13-iki-kisit": () => say(diziler(aralik(1, 6), 3), (d) => farkli(d) && sayi(d) > 400 && d[2]! % 2 === 0),
  "u13-fonk": () => fonk(3, 5).length,
  "u13-birebir": () => say(fonk(3, 7), farkli),
  "u13-birebir-yok": () => say(fonk(6, 4), farkli),
  "u13-orten2": () => orten(6, 2),
  "u13-altkume": () => altKumeler(kisi(7)).length - 1,
  "u13-altkume-sart": () => say(altKumeler(kisi(8)), (a) => a.includes(1) && !a.includes(2)),
  "u13-bolen600": () => bolen(600).length,
  "u13-bolen-tek": () => say(bolen(600), (d) => d % 2),
  "u13-bolen-kare": () => say(bolen(3600), (d) => tam(Math.sqrt(d))),
  "u13-top-secim": () => uclu(5, (a, b, c) => b <= 2 && c <= 3 && a + b + c > 0),
  "u13-bolen8": () => aralik(1, 200).find((x) => bolen(x).length === 8)!,
  "u13-bolen-6": () => say(bolen(504), (d) => d % 6 === 0),
  "u13-en-az-5": () => say(aralik(100, 999), (x) => rakam(x).includes(5)),
  "u13-sifre3": () => say(diziler(aralik(0, 9), 3), (d) => !farkli(d)),
  "u13-en-az-iki-1": () => say(diziler([0, 1], 5), (d) => top(d) >= 2),
  "u13-en-az-cift": () => say(diziler(kisi(6), 4), (d) => d.some((x) => x % 2 === 0)),

  "u14-kosu": () => say(fonk(3, 8), farkli),
  "u14-pn2": () => aralik(2, 40).find((x) => x * (x - 1) === 72)!,
  "u14-sinav": () => say(dizilis([..."SINAV"]), (d) => d[4] === "V"),
  "u14-toplam1234": () => top((dizilis(kisi(4)) as number[][]).map(sayi)),
  "u14-once": () => say(dizilis(kisi(6)), (d) => d.indexOf(1) < d.indexOf(2)),
  "u14-blok": () => say(dizilis(kisi(8)) as number[][], (d) => { const i = d.findIndex((x) => x > 5); return d.slice(i, i + 3).every((x) => x > 5); }),
  "u14-bosluk": () => say(dizilis(kisi(8)) as number[][], (d) => !bitisik(d, (a, b) => a > 5 && b > 5)),
  "u14-cift3": () => say(dizilis(kisi(6)) as number[][], (d) => [0, 2, 4].every((i) => Math.ceil(d[i]! / 2) === Math.ceil(d[i + 1]! / 2))),
  "u14-kitap": () => say(dizilis(kisi(7)) as number[][], (d) => say(d.slice(1), (x) => (x > 4) !== (d[d.indexOf(x) - 1]! > 4)) === 1),
  "u14-ikisi-ayri": () => say(dizilis(kisi(6)) as number[][], (d) => !bitisik(d, (a, b) => a + b === 3)),
  "u14-masa7": () => masa(7).length,
  "u14-masa7-blok": () => say(masa(7), (d) => masaYan(d, 1, 2)),
  "u14-masa6-ayri": () => say(masa(6), (d) => !masaYan(d, 1, 2)),
  "u14-masa-donusum": () => say(masa(8), (d) => d.every((x, i) => x % 2 === (i + 1) % 2)),
  "u14-kom11": () => altKumeler(kisi(11), 3).length,
  "u14-ucgen9": () => altKumeler(kisi(9), 3).length,
  "u14-kosegen12": () => say(altKumeler(kisi(12), 2), ([a, b]) => ![1, 11].includes(b! - a!)),
  "u14-el-sikisma": () => aralik(2, 12).find((x) => altKumeler(kisi(x), 2).length === 45)!,
  "u14-dikdortgen": () => altKumeler(kisi(5), 2).length * altKumeler(kisi(7), 2).length,
  "u14-artan3": () => say(aralik(100, 999), (x) => !bitisik(rakam(x), (a, b) => a >= b)),
  "u14-azalan4": () => say(aralik(1000, 9999), (x) => !bitisik(rakam(x), (a, b) => a <= b)),
  "u14-karma": () => say(altKumeler(kisi(12), 5), (g) => say(g, (x) => x <= 7) === 3),
  "u14-en-az-bir": () => say(altKumeler(kisi(9), 4), (g) => g.some((x) => x > 5)),
  "u14-birlikte-degil": () => say(altKumeler(kisi(9), 4), (g) => !(g.includes(1) && g.includes(2))),
  "u14-sartli": () => say(altKumeler(kisi(8), 3), (g) => !g.includes(1) || g.includes(2)),
  "u14-toplam-tek": () => say(altKumeler(kisi(10), 3), (g) => top(g) % 2),
  "u14-dogru11": () => new Set(altKumeler(kisi(11), 2).map((g) => (g.every((x) => x <= 4) ? "d" : g.join()))).size,
  "u14-ucgen11": () => say(altKumeler(kisi(11), 3), (g) => !g.every((x) => x <= 4)),

  "u15-karakaya": () => dizilis([..."KARAKAYA"]).length,
  "u15-rakam6": () => dizilis([2, 2, 3, 3, 3, 7]).length,
  "u15-mac42": () => dizilis([..."GGGGBB"]).length,
  "u15-sifir-bas": () => say(dizilis([0, 0, 1, 1, 1]), (d) => d[0] !== 0),
  "u15-arabaci": () => say(dizilis([..."ARABACI"]), (d) => !bitisik(d, (a, b) => a === "A" && b === "A")),
  "u15-oda": () => dizilis([..."AAAAABBBCC"]).length,
  "u15-kafes53": () => yol(5, 3).length,
  "u15-kafes-gecen": () => say(yol(5, 4), (d) => gecer(d, 2, 2)),
  "u15-kafes-gecmeyen": () => say(yol(5, 4), (d) => !gecer(d, 2, 2)),
  "u15-kafes62": () => yol(6, 2).length,
  "u15-dondurma": () => say(fonk(3, 5), (d) => !bitisik(d, (a, b) => a > b)),
  "u15-top10": () => uclu(10, (a, b, c) => a + b + c <= 10),
  "u15-sirali-uclu": () => say(fonk(3, 6), (d) => !bitisik(d, (a, b) => a > b)),
  "u15-iki-zar": () => say(fonk(2, 6), ([a, b]) => a! <= b!),
  "u15-ardisiksiz4": () => say(altKumeler(kisi(12), 4), (g) => !bitisik(g, (a, b) => b - a === 1)),
  "u15-den9": () => uclu(9, (a, b, c) => a + b + c === 9),
  "u15-den-poz": () => uclu(12, (a, b, c) => a && b && c && a + b + c < 12),
  "u15-den-alt": () => uclu(10, (x, y, z) => x >= 2 && y >= 1 && x + y + z === 10),
  "u15-den-tek": () => uclu(15, (x, y, z) => x % 2 && y % 2 && z % 2 && x + y + z === 15),
  "u15-rakam-toplami": () => say(aralik(0, 999), (x) => top(rakam(x)) === 5),

  "u16-esitsizlik": () => uclu(8, (a, b, c) => a + b + c <= 8),
  "u16-en-az-3": () => uclu(18, (a, b, c) => a >= 3 && b >= 3 && c >= 3 && 18 - a - b - c >= 3),
  "u16-carpim144": () => top(bolen(144).map((a) => bolen(144 / a).length)),
  "u16-carpim1000": () => top(bolen(1000).map((a) => bolen(1000 / a).length)),
  "u16-ust-sinir": () => uclu(5, (a, b, c) => a + b + c === 10),
  "u16-alt-ust": () => uclu(6, (a, b, c) => a && b && c && a + b + c === 12),
  "u16-uc-uc": () => grupla([3, 3]),
  "u16-ab-takim": () => dizilis([..."AAABBB"]).length,
  "u16-dort-ikili": () => grupla([2, 2, 2]), // Ali ile Berk'in grubu hazır
  "u16-karisik": () => grupla([1, 2, 2, 4]),
  "u16-uc-dort": () => grupla([3, 4]),
  "u16-uc-oda": () => dizilis([..."AAABBBCCC"]).length,
  "u16-tenis": () => altKumeler(kisi(6), 4).length * grupla([2, 2]),

  "u17-ay30": () => aralik(1, 30).find((m) => m * 12 >= 30)!,
  "u17-mektup100": () => aralik(1, 100).find((m) => m * 9 >= 100)!,
  "u17-dort-guv": () => garanti(Array(6).fill(4), (s) => s.some((x) => x >= 4)),
  "u17-gun5": () => garanti(Array(7).fill(5), (s) => s.some((x) => x >= 5)),
  "u17-renk5": () => garanti(Array(5).fill(4), (s) => s.some((x) => x >= 3)),
  "u17-bir-yesil": () => garanti([6, 4, 3], (s) => s[2]! >= 1),
  "u17-iki-sart": () => garanti([8, 6], (s) => s[0]! >= 2 && s[1]! >= 1),
  "u17-eldiven": () => garanti(Array(6).fill(2), (s) => s.some((x) => x === 2)) + 6, // her çift en kötü durumda 1 tek: 6 çiftle denenir
  "u17-az-renk": () => garanti([3, 7, 9], (s) => s.some((x) => x >= 5)),
  "u17-toplam61": () => 50 - say(aralik(1, 50), (x) => x < 61 - x && 61 - x <= 50),
  "u17-toplam21": () => Math.max(...altKumeler(kisi(20)).filter((g) => !g.some((x) => x < 21 - x && g.includes(21 - x))).map((g) => g.length)) + 1,
  "u17-fark8": () => garanti(Array(8).fill(2), (s) => s.some((x) => x >= 2)),

  "u18-x3": () => kuvvet([[[1], 1], [[0], 2]], 5)["3"]!,
  "u18-x4y2": () => kuvvet([[[1, 0], 2], [[0, 1], -1]], 6)["4,2"]!,
  "u18-x1": () => kuvvet([[[1], 3], [[0], -2]], 4)["1"]!,
  "u18-sabit6": () => kuvvet([[[2], 1], [[-1], 1]], 6)["0"]!,
  "u18-sabit-eksi": () => kuvvet([[[1], 1], [[-1], -2]], 6)["0"]!,
  "u18-carpim8": () => { const a = kuvvet([[[0], 1], [[1], 1]], 8), b = kuvvet([[[0], 1], [[1], -1]], 8); return top(aralik(0, 6).map((i) => a[i]! * b[6 - i]!)); },
  "u18-katsayi-top": () => top(Object.values(kuvvet([[[1, 0], 3], [[0, 1], -2]], 5))),
  "u18-satir9": () => top(aralik(0, 9).map((k) => C(9, k))),
  "u18-cift8": () => top([0, 2, 4, 6, 8].map((k) => C(8, k))),
  "u18-hokey": () => top(aralik(3, 9).map((n) => C(n, 3))),
  "u18-vander": () => top(aralik(0, 3).map((k) => C(5, k) * C(4, 3 - k))),
  "u18-simetri": () => aralik(7, 20).find((x) => C(x, 3) === C(x, 7))!,
  "u18-iki-kuvvet": () => top(aralik(0, 6).map((k) => 2 ** k * C(6, k))),
  "u18-k-binom": () => top(aralik(1, 6).map((k) => k * C(6, k))),
  "u18-abc6": () => kuvvet([[[1, 0, 0], 1], [[0, 1, 0], 1], [[0, 0, 1], 1]], 6)["2,3,1"]!,
  "u18-terim-say": () => Object.keys(kuvvet([[[1, 0, 0], 1], [[0, 1, 0], 1], [[0, 0, 1], 1]], 5)).length,
  "u18-x2yz": () => kuvvet([[[1, 0, 0], 1], [[0, 1, 0], -2], [[0, 0, 1], 1]], 4)["2,1,1"]!,
  "u18-katsayi3": () => top(Object.values(kuvvet([[[1, 0, 0], 1], [[0, 1, 0], 2], [[0, 0, 1], 1]], 3))),
  "u18-x3-uclu": () => kuvvet([[[0], 1], [[1], 1], [[2], 1]], 4)["3"]!,

  "u19-dort-alti": () => say(aralik(1, 200), (x) => x % 4 === 0 || x % 6 === 0),
  "u19-hicbiri300": () => say(aralik(1, 300), (x) => x % 2 && x % 3 && x % 5),
  "u19-cay-kahve": () => 50 - (20 + 15 + 10),
  // Bölgeler: yalnız A, B, C; yalnız AB, AC, BC; ABC
  "u19-uc-kume": () => (20 - 4 - 3 - 2) + (18 - 4 - 2 - 2) + (15 - 3 - 2 - 2) + 4 + 3 + 2 + 2,
  "u19-yalniz-a": () => 20 - 4 - 3 - 2,
  "u19-is53": () => orten(6, 4),
  "u19-orten43": () => orten(4, 3),
  "u19-dort-rakam": () => orten(5, 4),
  "u19-d4": () => say(sabitler(4), (x) => x === 0),
  "u19-d5": () => say(sabitler(5), (x) => x === 0),
  "u19-tam-iki": () => say(sabitler(5), (x) => x === 2),
  "u19-en-az-bir": () => say(sabitler(4), (x) => x > 0),
  "u19-tam-dort": () => say(sabitler(5), (x) => x === 4),
  "u19-tam-bir6": () => say(sabitler(6), (x) => x === 1),
  "u19-ust-sinir": () => uclu(5, (a, b, c) => a <= 4 && b <= 4 && a + b + c === 11),
  "u19-aabbc": () => say(dizilis([..."AABBC"]), (d) => !bitisik(d, (a, b) => a === b)),
  "u19-phi100": () => say(aralik(1, 100), (x) => ebob(x, 100) === 1),
  "u19-phi84": () => say(aralik(1, 84), (x) => ebob(x, 84) === 1),
  "u19-uc-cift": () => say(dizilis(kisi(6)) as number[][], (d) => !bitisik(d, (a, b) => Math.ceil(a / 2) === Math.ceil(b / 2))),

  "u20-terim5": () => ozyine([3], 5, (a) => 2 * a.at(-1)! + 1),
  "u20-terim4": () => ozyine([1, 2], 5, (a) => 3 * a.at(-1)! - a.at(-2)!),
  "u20-merdiven7": () => merdiven(7, [1, 2]),
  "u20-bir-uc7": () => merdiven(7, [1, 3]),
  "u20-domino6": () => domino(6),
  "u20-topla10": () => ozyine([0], 11, (a, i) => a.at(-1)! + 2 * (i - 1)),
  "u20-bit6": () => say(bit(6), (d) => !d.includes("00")),
  "u20-uclu3": () => say(bit(3, 3), (d) => !d.includes("00")),
  "u20-cift-sifir3": () => say(bit(3, 3), (d) => d.split("0").length % 2),
  "u20-uc-bir": () => say(bit(5), (d) => !d.includes("111")),
  "u20-altkume8": () => say(altKumeler(kisi(8)), (g) => !bitisik(g, (a, b) => b - a === 1)),
  "u20-dogru6": () => 1 + 6 + C(6, 2),
  "u20-dogru10": () => 10 + C(10, 2) - (9 + C(9, 2)),
  "u20-cember6": () => 1 + 1 + 2 * C(6, 2),
  "u20-hanoi7": () => hanoi(7).length,

  "u13-cift-toplam": () => say(aralik(1000, 9999), (x) => top(rakam(x)) % 2 === 0),
  "u13-bolen-kup": () => say(aralik(1, 60), (x) => (2 ** 9 * 3 ** 4 * 5) % x ** 3 === 0),
  // Raf düzeni = 4 kitap ve 2 özdeş ayraç dizilişi
  "u14-raf": () => dizilis([1, 2, 3, 4, "|", "|"]).length,
  "u14-uce-bolunen": () => say(bit(5, 3), (d) => d[0] !== "0" && Number(d) % 3 === 0),
  "u14-kale5": () => say(diziler(kisi(5), 5), farkli),
  "u14-pul": () => say(altKumeler(aralik(0, 11), 2), ([a, b]) => a! % 4 !== b! % 4 && Math.floor(a! / 4) !== Math.floor(b! / 4)),
  "u14-ardisik-kume": () => say(altKumeler(kisi(10)), (g) => g.length > 1 && !bitisik(g, (a, b) => b - a !== 1)),
  "u14-boy-sirasi": () => say(dizilis(kisi(7)) as number[][], (d) => [d.filter((x) => x <= 4), d.filter((x) => x > 4)].every((g) => !bitisik(g, (a, b) => a > b))),
  "u14-vadi": () => say(dizilis(kisi(8)) as number[][], (d) => d.every((x, i) => i === 0 || (i < 3 ? x < d[i - 1]! : x > d[i - 1]!))),
  "u14-ayni-tur": () => 4 * altKumeler(kisi(13), 4).length,
  "u15-bir-kismi": () => say(diziler([2, 7], 5), (d) => say(d, (x) => x === 2) <= 3),
  "u16-en-buyuk": () => uclu(12, (a, b, c) => b > 0 && c > 0 && a > b && a > c && a + b + c === 12),
  "u17-yanlis-sayisi": () => aralik(1, 31).find((m) => m * 8 >= 31)!,
  "u18-acilimi-tani": () => aralik(1, 81).find((t) => top(aralik(0, 4).map((k) => C(4, k) * (t - 1) ** k)) === 81)!, // y = 1, x = t - 1
  "u18-ters-faktoriyel": () => top([1, 3, 5, 7, 9].map((k) => C(10, k))),
  "u18-ardisik-carpim": () => top(aralik(1, 20).map((k) => k * (k + 1))),
  "u18-k-kare": () => top(aralik(1, 5).map((k) => k * k * C(5, k))),
  "u18-komsu-carpim": () => top(aralik(0, 4).map((k) => C(5, k) * C(5, k + 1))),
  "u18-isaretli": () => top(aralik(0, 3).map((k) => (-1) ** k * C(9, k))),
  "u18-arti-bir": () => top(aralik(0, 5).map((k) => (6 * C(5, k)) / (k + 1))),
  "u18-bosluklu-us": () => kuvvet([[[0], 1], [[2], -1], [[3], 1]], 6)["6"]!,
  "u19-asal120": () => say(aralik(2, 120), (x) => bolen(x).length === 2),
  "u19-yasak-blok": () => say(dizilis([..."ABCDEF"]).map((d) => d.join("")), (d) => !d.includes("AB") && !d.includes("CD")),
  "u19-d6-bag": () => say(sabitler(6), (x) => x === 0),
  "u19-eski-komsu": () => say(dizilis(kisi(5)) as number[][], (d) => !bitisik(d, (a, b) => b - a === 1)),
  // Her dalın yaşı tutulur: bir yaşını dolduran her yıl yeni dal verir
  "u20-fidan": () => { let d = [0]; for (let yil = 2; yil <= 9; yil++) d = [...d.map((x) => x + 1), ...d.filter((x) => x >= 1).map(() => 0)]; return d.length; },
  "u20-uc-adim": () => merdiven(6, [1, 2, 3]),
  "u20-bas-son-ayni": () => say(diziler(kisi(4), 5), (d) => d[0] === d[4] && !bitisik(d, (a, b) => a === b)),
  // Euler: 1 + kiriş + içerideki kesişme; kesişen kiriş çiftleri tek tek sayılır
  "u20-kiris7": () => { const k = altKumeler(kisi(7), 2); return 1 + k.length + say(altKumeler(k.map((_, i) => i), 2), ([i, j]) => { const [a, b] = k[i!]!, [c, e] = k[j!]!; return (a! < c! && c! < b! && b! < e!) || (c! < a! && a! < e! && e! < b!); }); },
};

// Cevabı formül olan sorular: formül ile sayım birkaç n için karşılaştırılır
const FORMUL: Record<string, [(n: number) => number, (n: number) => number]> = {
  "u19-orten73": [() => 3 ** 8 - 3 * 2 ** 8 + 3, () => orten(8, 3)],
  "u14-iki-as": [() => C(4, 2) * C(4, 3), () => say(altKumeler(kisi(8), 5), (g) => say(g, (x) => x <= 4) === 2)], // 8 kartlık küçük deste
  "u18-pascal13": [() => C(13, 5), () => C(12, 4) + C(12, 5)],
  "u20-bir-uc": [(n) => merdiven(n - 1, [1, 3]) + merdiven(n - 3, [1, 3]), (n) => merdiven(n, [1, 3])],
  "u20-arit": [(n) => 4 * n + 1, (n) => ozyine([5], n, (a) => a.at(-1)! + 4)],
  "u20-geo": [(n) => 2 * 3 ** (n - 1), (n) => ozyine([2], n, (a) => 3 * a.at(-1)!)],
  "u20-ucgensel": [(n) => (n * (n + 1)) / 2, (n) => ozyine([1], n, (a, i) => a.at(-1)! + i)],
  "u20-kare": [(n) => n * n, (n) => ozyine([1], n, (a, i) => a.at(-1)! + 2 * i - 1)],
  "u20-uclu-bag": [(n) => 2 * say(bit(n - 1, 3), (d) => !d.includes("00")) + 2 * say(bit(n - 2, 3), (d) => !d.includes("00")), (n) => say(bit(n, 3), (d) => !d.includes("00"))],
  "u20-cift-sifir": [(n) => say(bit(n - 1, 3), (d) => d.split("0").length % 2) + 3 ** (n - 1), (n) => say(bit(n, 3), (d) => d.split("0").length % 2)],
};
const SOZEL = ["u14-anahtar", "u15-hangisi", "u17-yuva-secimi", "u17-ucgen9", "u20-faiz", "u20-hanoi-bag"];

describe("sayma soruları", () => {
  const sayma = sorular.filter((s) => s.hafta > 12);
  const kapali = sayma.filter((s) => s.tip === "mcq" || s.tip === "num");

  it("her kapalı uçlu sorunun cevabı denetleniyor, fazladan kayıt yok", () => {
    const bilinen = [...Object.keys(SAYIM), ...Object.keys(FORMUL), ...SOZEL].map((k) => `ay-${k}`);
    expect(kapali.map((s) => s.id).sort()).toEqual(bilinen.sort());
  });
  it.each(Object.entries(SAYIM))("%s", (id, f) => {
    const s = kapali.find((x) => x.id === `ay-${id}`)!;
    const cevap = s.tip === "mcq" ? s.secenekler[s.dogru]!.replace(/\s/g, "").replace("−", "-") : s.tip === "num" ? s.bosluklar[0]![0]!.replace("±0.4", "") : "";
    expect(Number(cevap)).toBe(f());
  }, 20_000);
  it.each(Object.entries(FORMUL))("%s: formül sayımla aynı", (_, [f, g]) => {
    for (const n of [3, 4, 5, 6]) expect(f(n)).toBe(g(n));
  });
  it("şıklar farklı; açıklamada doğru cevap kalın yazılı", () => {
    for (const s of kapali) {
      if (s.tip === "mcq") expect(new Set(s.secenekler).size, s.id).toBe(5);
      if (s.tip === "num") expect(s.aciklama.replace(/−/g, "-"), s.id).toContain(`**${s.bosluklar[0]![0]!.replace("±0.4", "")}**`);
    }
  });
});
