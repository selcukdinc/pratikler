// Tonal Armoni pratiğinin nota çekirdeği: nota yazımı, perde, aralık. Saf TypeScript;
// tarayıcıya, sunucuya ya da bir müzik kütüphanesine bağlı değildir.
//
// Notalar Kostka & Payne'deki gibi harfle ve bilimsel oktavla yazılır: C4 orta do,
// "F#4" fa diyez, "Bb3" si bemol, "C##5" do çift diyez, "Dbb4" re çift bemol.

export const HARFLER = ["C", "D", "E", "F", "G", "A", "B"] as const;
// Türkçe solfej adları (ders metinlerinde parantez içinde)
export const SOLFEJ = ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"] as const;
const YARIM = [0, 2, 4, 5, 7, 9, 11];

export interface Nota {
  // 0 = C ... 6 = B
  harf: number;
  // -2 çift bemol, -1 bemol, 0, 1 diyez, 2 çift diyez
  degisim: number;
  oktav: number;
}

// Oktavsız nota adı (tonik, akor kökü)
export interface Perde {
  harf: number;
  degisim: number;
}

const DESEN = /^([A-Ga-g])(##|bb|#|b|x)?(-?\d)$/;

export function nota(yazi: string): Nota {
  const m = DESEN.exec(yazi.trim());
  if (!m) throw new Error(`nota okunamadı: ${yazi}`);
  const degisim = { "": 0, "#": 1, "##": 2, x: 2, b: -1, bb: -2 }[m[2] ?? ""]!;
  return { harf: HARFLER.indexOf(m[1]!.toUpperCase() as (typeof HARFLER)[number]), degisim, oktav: Number(m[3]) };
}

export function perde(yazi: string): Perde {
  const m = /^([A-Ga-g])(##|bb|#|b)?$/.exec(yazi.trim());
  if (!m) throw new Error(`perde okunamadı: ${yazi}`);
  const degisim = { "": 0, "#": 1, "##": 2, b: -1, bb: -2 }[m[2] ?? ""]!;
  return { harf: HARFLER.indexOf(m[1]!.toUpperCase() as (typeof HARFLER)[number]), degisim };
}

export const degisimYazi = (d: number) => ({ "-2": "bb", "-1": "b", "0": "", "1": "#", "2": "##" })[String(d) as "0"] ?? "";
// Ekranda: ♯ ♭ 𝄪 𝄫 yerine okunaklı olsun diye ♯♯ ve ♭♭
export const degisimIsaret = (d: number) => ({ "-2": "♭♭", "-1": "♭", "0": "", "1": "♯", "2": "♯♯" })[String(d) as "0"] ?? "";

export const notaYazi = (n: Nota) => `${HARFLER[n.harf]}${degisimYazi(n.degisim)}${n.oktav}`;
export const perdeYazi = (p: Perde) => `${HARFLER[p.harf]}${degisimYazi(p.degisim)}`;
// "F♯4" gibi gösterim
export const notaGoster = (n: Nota) => `${HARFLER[n.harf]}${degisimIsaret(n.degisim)}${n.oktav}`;
export const perdeGoster = (p: Perde) => `${HARFLER[p.harf]}${degisimIsaret(p.degisim)}`;

// Dizek konumu: oktav * 7 + harf (C4 = 28). Aralığın sayısını ve notanın porte
// üzerindeki yerini bu belirler.
export const dizek = (n: Nota) => n.oktav * 7 + n.harf;
// MIDI numarası: C4 = 60
export const midi = (n: Nota) => 12 * (n.oktav + 1) + YARIM[n.harf]! + n.degisim;
export const perdeSinifi = (p: Perde) => (((YARIM[p.harf]! + p.degisim) % 12) + 12) % 12;
export const ayniPerde = (a: Perde, b: Perde) => a.harf === b.harf && a.degisim === b.degisim;

export const dizektenNota = (d: number, degisim = 0): Nota => ({ harf: ((d % 7) + 7) % 7, degisim, oktav: Math.floor(d / 7) });

export type Nitelik = "P" | "M" | "m" | "A" | "d" | "AA" | "dd";

export interface Aralik {
  // Aralığın sayısı: 1 aynı ses, 3 üçlü, 8 oktav, 10 onlu (bileşik üçlü)
  sayi: number;
  // Oktavlar atılmış sayı: 1..7 (oktav ve aynı ses 1)
  basit: number;
  nitelik: Nitelik;
  // Yarım ses sayısı (alttan üste)
  yarim: number;
}

const TAM_SINIF = new Set([1, 4, 5]);

// İki nota arasındaki aralık; sıra önemsiz, alttaki nota kök alınır
export function aralik(a: Nota, b: Nota): Aralik {
  let [alt, ust] = dizek(a) <= dizek(b) ? [a, b] : [b, a];
  if (dizek(alt) === dizek(ust) && midi(alt) > midi(ust)) [alt, ust] = [ust, alt];
  const sayi = dizek(ust) - dizek(alt) + 1;
  const basit = ((sayi - 1) % 7) + 1;
  const yarim = midi(ust) - midi(alt);
  const fark = yarim - 12 * Math.floor((sayi - 1) / 7) - YARIM[basit - 1]!;
  let nitelik: Nitelik;
  if (TAM_SINIF.has(basit)) nitelik = fark === 0 ? "P" : fark === 1 ? "A" : fark === -1 ? "d" : fark > 1 ? "AA" : "dd";
  else nitelik = fark === 0 ? "M" : fark === -1 ? "m" : fark === 1 ? "A" : fark === -2 ? "d" : fark > 1 ? "AA" : "dd";
  return { sayi, basit, nitelik, yarim };
}

const NITELIK_ADI: Record<Nitelik, string> = { P: "tam", M: "büyük", m: "küçük", A: "artık", d: "eksik", AA: "çift artık", dd: "çift eksik" };
const SAYI_ADI = ["", "aynı ses", "2'li", "3'lü", "4'lü", "5'li", "6'lı", "7'li", "8'li"];

// "tam 5'li", "küçük 3'lü", "tam 8'li", "büyük 10'lu"
export function aralikAdi(x: Aralik): string {
  if (x.sayi === 1) return x.nitelik === "P" ? "aynı ses" : `${NITELIK_ADI[x.nitelik]} aynı ses`;
  const sayi = x.sayi <= 8 ? SAYI_ADI[x.sayi] : `${x.sayi}'${["", "li", "li", "lü", "lü", "li", "lı", "li", "li", "lu", "lu", "li", "li", "lü", "lü", "li"][x.sayi] ?? "li"}`;
  return `${NITELIK_ADI[x.nitelik]} ${sayi}`;
}

// Kısa simge: P5, m3, A2, d5, P8
export const aralikKisa = (x: Aralik) => `${x.nitelik}${x.sayi}`;

// Bir perdeyi verilen aralık kadar yukarı taşır (harf ve değişim doğru yazılır)
export function perdeUstu(p: Perde, sayi: number, nitelik: Nitelik): Perde {
  const basit = ((sayi - 1) % 7) + 1;
  const harf = (p.harf + basit - 1) % 7;
  const taban = YARIM[basit - 1]!;
  const ek = TAM_SINIF.has(basit)
    ? { P: 0, A: 1, d: -1, AA: 2, dd: -2, M: 0, m: 0 }[nitelik]
    : { M: 0, m: -1, A: 1, d: -2, AA: 2, dd: -3, P: 0 }[nitelik];
  const hedef = (YARIM[p.harf]! + p.degisim + taban + ek + 24) % 12;
  let degisim = hedef - YARIM[harf]!;
  if (degisim > 6) degisim -= 12;
  if (degisim < -6) degisim += 12;
  return { harf, degisim };
}

// Perdeyi verilen oktavdaki notaya çevirir
export const perdedenNota = (p: Perde, oktav: number): Nota => ({ ...p, oktav });

// Melodik hareket: adım (2'li), sıçrama (3'lü ve üstü), tekrar
export function adimMi(a: Nota, b: Nota) {
  return Math.abs(dizek(a) - dizek(b)) === 1;
}
