// Tonlar, dizi basamakları, roman rakamları ve akor tanıma (Kostka & Payne, 3-4. bölüm).
// Ton "F" (fa majör), "g" (sol minör), "Bb", "f#" diye yazılır: büyük harf majör,
// küçük harf minör.

import { HARFLER, perde, perdeUstu, perdeYazi, aralik, dizek, type Nota, type Perde, type Nitelik } from "./nota.ts";

export interface Ton {
  tonik: Perde;
  minor: boolean;
}

export function ton(yazi: string): Ton {
  const t = yazi.trim();
  const ilk = t[0]!;
  return { tonik: perde(ilk.toUpperCase() + t.slice(1)), minor: ilk === ilk.toLowerCase() };
}

// "F:", "g:" gibi; ekranda bemol ve diyez işaretiyle
export const tonYazi = (t: Ton) => {
  const p = perdeYazi(t.tonik).replace("#", "♯").replace(/b$/, "♭");
  return t.minor ? p.toLowerCase() : p;
};
export const tonAdi = (t: Ton) => `${perdeYazi(t.tonik).replace("#", "♯").replace(/b$/, "♭")} ${t.minor ? "minör" : "majör"}`;

// Beşliler çemberindeki yer: C = 0, G = 1, F = -1, Bb = -2 ...
const BESLI = [0, 2, 4, -1, 1, 3, 5];
const besli = (p: Perde) => BESLI[p.harf]! + 7 * p.degisim;

// Donanım: pozitif diyez, negatif bemol sayısı (g minör: -2)
export const donanim = (t: Ton) => besli(t.tonik) - (t.minor ? 3 : 0);

export const DIYEZ_SIRASI = [3, 0, 4, 1, 5, 2, 6]; // F C G D A E B
export const BEMOL_SIRASI = [6, 2, 5, 1, 4, 0, 3]; // B E A D G C F

// Donanımın bir harfe verdiği değişim
export function donanimDegisimi(sayi: number, harf: number): number {
  if (sayi > 0) return DIYEZ_SIRASI.slice(0, sayi).includes(harf) ? 1 : 0;
  if (sayi < 0) return BEMOL_SIRASI.slice(0, -sayi).includes(harf) ? -1 : 0;
  return 0;
}

// Tonun doğal dizisi (minörde doğal minör): 7 perde, tonikten başlar
export function dizi(t: Ton): Perde[] {
  const d = donanim(t);
  return Array.from({ length: 7 }, (_, i) => {
    const harf = (t.tonik.harf + i) % 7;
    return { harf, degisim: donanimDegisimi(d, harf) };
  });
}

// Minörde yeden (yükseltilmiş 7. basamak); majörde 7. basamak
export function yeden(t: Ton): Perde {
  const p = dizi(t)[6]!;
  return t.minor ? { harf: p.harf, degisim: p.degisim + 1 } : p;
}

// Notanın tondaki basamağı (1-7, harfe göre); minörde yükseltilmiş 7 de 7'dir
export const basamak = (t: Ton, p: Perde) => ((p.harf - t.tonik.harf + 7) % 7) + 1;

export type AkorTuru = "M" | "m" | "d" | "A";
export type YediliTuru = "Mm7" | "MM7" | "mm7" | "dm7" | "dd7";

export interface RomaRakami {
  // 1-7
  derece: number;
  tur: AkorTuru;
  yedili: boolean;
  // Bas sesteki akor üyesi: 0 kök, 1 üçlü, 2 beşli, 3 yedili
  cevrim: number;
  // Kök yükseltilmiş ya da alçaltılmış mı (♭VI gibi; diyatonik dışı)
  kokDegisimi: number;
}

const ROMA = ["i", "ii", "iii", "iv", "v", "vi", "vii"];

// "V", "iv6", "vii°", "viiø7", "V65", "ii°6", "III+", "I64". ° yerine o, ø yerine
// "0" ya da "ø" yazılabilir.
export function romaOku(yazi: string): RomaRakami | null {
  const t = yazi.trim().replace(/\s+/g, "").replace(/⁶/g, "6").replace(/⁴/g, "4").replace(/⁵/g, "5").replace(/³/g, "3").replace(/²/g, "2").replace(/⁷/g, "7");
  const m = /^([b♭#♯])?(VII|VI|V|IV|III|II|I|vii|vi|v|iv|iii|ii|i)(°|o|ø|0|\+)?(7|65|43|42|2|64|6)?$/.exec(t);
  if (!m) return null;
  const rakam = m[2]!;
  const buyuk = rakam === rakam.toUpperCase();
  const derece = ROMA.indexOf(rakam.toLowerCase()) + 1;
  const isaret = m[3];
  const sekil = m[4] ?? "";
  let tur: AkorTuru = buyuk ? "M" : "m";
  if (isaret === "°" || isaret === "o" || isaret === "ø" || isaret === "0") tur = "d";
  if (isaret === "+") tur = "A";
  const yedili = ["7", "65", "43", "42", "2"].includes(sekil);
  const cevrim = { "": 0, "6": 1, "64": 2, "7": 0, "65": 1, "43": 2, "42": 3, "2": 3 }[sekil]!;
  const rr: RomaRakami = { derece, tur, yedili, cevrim, kokDegisimi: m[1] ? (m[1] === "b" || m[1] === "♭" ? -1 : 1) : 0 };
  // Yarım eksik yedili ø, tam eksik yedili ° ile yazılır; üçlüde ø anlamsız
  if ((isaret === "ø" || isaret === "0") && !yedili) return null;
  (rr as RomaRakami & { yariEksik?: boolean }).yariEksik = isaret === "ø" || isaret === "0";
  return rr;
}

const yariEksik = (r: RomaRakami) => (r as RomaRakami & { yariEksik?: boolean }).yariEksik === true;

export function romaYazi(r: RomaRakami): string {
  const rakam = ROMA[r.derece - 1]!;
  const govde = r.tur === "M" || r.tur === "A" ? rakam.toUpperCase() : rakam;
  const isaret = r.tur === "d" ? (yariEksik(r) ? "ø" : "°") : r.tur === "A" ? "+" : "";
  const sekil = r.yedili ? ["7", "65", "43", "42"][r.cevrim] : ["", "6", "64"][r.cevrim];
  return `${r.kokDegisimi < 0 ? "♭" : r.kokDegisimi > 0 ? "♯" : ""}${govde}${isaret}${sekil}`;
}

const UCLU: Record<AkorTuru, [Nitelik, Nitelik]> = { M: ["M", "P"], m: ["m", "P"], d: ["m", "d"], A: ["M", "A"] };

// Roman rakamının akor kökü: minörde vii ve V'nin üçlüsü yedene dayanır; VII ise doğal 7. basamaktır
export function akorKoku(t: Ton, r: RomaRakami): Perde {
  const d = dizi(t);
  let kok = d[r.derece - 1]!;
  // Minörde vii° yükseltilmiş 7. basamağın üstüne kurulur
  if (t.minor && r.derece === 7 && r.tur === "d") kok = yeden(t);
  if (r.kokDegisimi) kok = { harf: kok.harf, degisim: kok.degisim + r.kokDegisimi };
  return kok;
}

// Akorun üyeleri sırasıyla: kök, üçlü, beşli, (yedili)
export function akorPerdeleri(t: Ton, r: RomaRakami): Perde[] {
  const kok = akorKoku(t, r);
  const [u, b] = UCLU[r.tur];
  const uyeler = [kok, perdeUstu(kok, 3, u), perdeUstu(kok, 5, b)];
  if (r.yedili) {
    // Büyük üçlü: V7 ve minörde VII7 küçük yedili (dominant türü); I7, IV7, III7, VI7 büyük yedili
    let y: Nitelik;
    if (r.tur === "d") y = yariEksik(r) ? "m" : "d";
    else if (r.tur === "M") y = r.derece === 5 || (t.minor && r.derece === 7) ? "m" : "M";
    else if (r.tur === "A") y = "M";
    else y = "m";
    uyeler.push(perdeUstu(kok, 7, y));
  }
  return uyeler;
}

// Notanın akordaki görevi: 0 kök, 1 üçlü, 2 beşli, 3 yedili; akorda değilse -1
export function uyeIndeksi(uyeler: Perde[], n: Perde): number {
  return uyeler.findIndex((u) => u.harf === n.harf && u.degisim === n.degisim);
}

export const UYE_ADI = ["kök", "üçlü", "beşli", "yedili"];

// Notalardan akoru tanır: kök, tür ve çevrim. Diyatonik dışı köklerde, tonda olmayan
// akorlarda ya da üçlü yığını oluşmayan seslerde null döner.
export function akorTani(t: Ton, notalar: Nota[]): RomaRakami | null {
  if (notalar.length < 2) return null;
  const pler: Perde[] = [];
  for (const n of notalar) if (!pler.some((p) => p.harf === n.harf && p.degisim === n.degisim)) pler.push({ harf: n.harf, degisim: n.degisim });
  const bas = notalar.reduce((a, b) => (dizek(b) < dizek(a) ? b : a));
  for (const kok of pler) {
    const sayilar: number[] = pler.map((p) => ((p.harf - kok.harf + 7) % 7) + 1);
    if (sayilar.some((s) => s !== 1 && s !== 3 && s !== 5 && s !== 7)) continue;
    if (!sayilar.includes(3)) continue;
    const ust = (s: number) => pler[sayilar.indexOf(s)];
    const ni = (s: number) => {
      const p = ust(s);
      return p ? aralik({ ...kok, oktav: 4 }, { ...p, oktav: p.harf >= kok.harf ? 4 : 5 }).nitelik : null;
    };
    const u = ni(3);
    const b = ni(5) ?? "P";
    let tur: AkorTuru | null = null;
    if (u === "M" && b === "P") tur = "M";
    else if (u === "m" && b === "P") tur = "m";
    else if (u === "m" && b === "d") tur = "d";
    else if (u === "M" && b === "A") tur = "A";
    if (!tur) continue;
    const yediliVar = sayilar.includes(7);
    const y = yediliVar ? ni(7) : null;
    const derece = basamak(t, kok);
    const diyatonik = dizi(t)[derece - 1]!;
    let kokDegisimi = kok.degisim - diyatonik.degisim;
    // Minörde yeden üstüne kurulan akorlar (vii°, vii°7) diyatonik sayılır
    if (t.minor && derece === 7 && kokDegisimi === 1) kokDegisimi = 0;
    if (kokDegisimi !== 0) return null;
    const basSayi = ((bas.harf - kok.harf + 7) % 7) + 1;
    const cevrim = { 1: 0, 3: 1, 5: 2, 7: 3 }[basSayi as 1]!;
    const r: RomaRakami = { derece, tur, yedili: yediliVar, cevrim, kokDegisimi: 0 };
    if (yediliVar && tur === "d" && y === "m") (r as RomaRakami & { yariEksik?: boolean }).yariEksik = true;
    // Akor tonda gerçekten var mı: tanınan akorun perdeleri notalarla aynı olmalı
    const beklenen = akorPerdeleri(t, r);
    if (!pler.every((p) => uyeIndeksi(beklenen, p) >= 0)) return null;
    return r;
  }
  return null;
}

// İki roman rakamı aynı akoru mu anlatıyor (öğrenci cevabını denetlerken).
// sekilSart: çevrim rakamı da tutmalı (yoksa yalnızca derece ve tür)
export function ayniRoma(a: RomaRakami, b: RomaRakami, sekilSart = false) {
  return a.derece === b.derece && a.tur === b.tur && a.yedili === b.yedili && a.kokDegisimi === b.kokDegisimi && yariEksik(a) === yariEksik(b) && (!sekilSart || a.cevrim === b.cevrim);
}

export const harfAdi = (h: number) => HARFLER[h]!;
