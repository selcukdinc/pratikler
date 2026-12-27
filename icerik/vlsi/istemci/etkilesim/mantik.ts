// Etkileşimli şekillerin mantığı: dizi yakalayıcı durum makinesi ve FIFO.
// Çizim ve düğmeler Fsm.tsx ile Fifo.tsx'tedir; burası saf işlevlerdir (mantik.test.ts).

// ---- Dizi yakalayıcı ----
// Durum k, desenin o ana kadar tutan ilk k bitidir. Yeni bitten sonraki durum,
// okunanların sonuyla desenin başının en uzun ortak parçasıdır.
export function gecis(desen: string, k: number, bit: string): number {
  const s = desen.slice(0, k) + bit;
  for (let n = Math.min(s.length, desen.length); n > 0; n--) if (s.endsWith(desen.slice(0, n))) return n;
  return 0;
}

// Moore: son durum (k = desen boyu) da vardır, çıkış yalnızca duruma bakar
export const mooreAdim = (desen: string, k: number, bit: string, ortusen: boolean) => gecis(desen, k === desen.length && !ortusen ? 0 : k, bit);

// Mealy: bir durum eksiktir; çıkış son bit gelirken, kenardan önce 1 olur
export function mealyAdim(desen: string, k: number, bit: string, ortusen: boolean): { durum: number; cikis: 0 | 1 } {
  const n = gecis(desen, k, bit);
  if (n < desen.length) return { durum: n, cikis: 0 };
  return { durum: ortusen ? ortakParca(desen) : 0, cikis: 1 };
}

// Desen tamamlandıktan sonra yeni denemede işe yarayan parça: başı sonuna eşit en uzun kısa parça
function ortakParca(desen: string): number {
  for (let n = desen.length - 1; n > 0; n--) if (desen.endsWith(desen.slice(0, n))) return n;
  return 0;
}

export interface FsmAdimi {
  bit: string;
  moore: number;
  mooreCikis: 0 | 1;
  mealy: number;
  mealyCikis: 0 | 1;
}

// Her bit için: kenardan önceki Mealy çıkışı, kenardan sonraki durumlar ve Moore çıkışı
export function fsmIzi(desen: string, bitler: string, ortusen: boolean): FsmAdimi[] {
  let moore = 0;
  let mealy = 0;
  return [...bitler].map((bit) => {
    moore = mooreAdim(desen, moore, bit, ortusen);
    const m = mealyAdim(desen, mealy, bit, ortusen);
    mealy = m.durum;
    return { bit, moore, mooreCikis: moore === desen.length ? 1 : 0, mealy, mealyCikis: m.cikis };
  });
}

// ---- FIFO ----
export const DERINLIK = 4;

export interface Fifo {
  bellek: (number | null)[];
  // İşaretçiler bir bit fazladır (0..7): alt iki bit adres, üst bit tur
  yaz: number;
  oku: number;
  // Doluluk sayacı; hatalı kipte aynı anda yazma ve okumada yalnızca azalır
  sayac: number;
  cikis: number | null;
  // Sıradaki yazılacak değer
  siradaki: number;
  not: string;
}

export const fifoBos = (): Fifo => ({ bellek: Array(DERINLIK).fill(null), yaz: 0, oku: 0, sayac: 0, cikis: null, siradaki: 10, not: "FIFO boş. Bir değer yaz." });

export const dolu = (f: Fifo) => f.sayac === DERINLIK;
export const bos = (f: Fifo) => f.sayac === 0;
// İşaretçilerin söylediği gerçek eleman sayısı
export const gercekSayi = (f: Fifo) => (f.yaz - f.oku + 2 * DERINLIK) % (2 * DERINLIK);

// Bir saat kenarı. Bayraklar kenardan önceki sayaca bakar.
export function fifoKenar(f: Fifo, wr: boolean, rd: boolean, hatali: boolean): Fifo {
  const yazar = wr && !dolu(f);
  const okur = rd && !bos(f);
  const bellek = [...f.bellek];
  const notlar: string[] = [];
  let { yaz, oku, cikis, siradaki, sayac } = f;
  if (okur) {
    cikis = bellek[oku % DERINLIK]!;
    notlar.push(`${cikis} okundu (adres ${oku % DERINLIK}).`);
    oku = (oku + 1) % (2 * DERINLIK);
  } else if (rd) notlar.push("Okuma yok sayıldı: empty = 1.");
  if (yazar) {
    bellek[yaz % DERINLIK] = siradaki;
    notlar.push(`${siradaki} yazıldı (adres ${yaz % DERINLIK}).`);
    yaz = (yaz + 1) % (2 * DERINLIK);
    siradaki++;
  } else if (wr) notlar.push("Yazma yok sayıldı: full = 1.");
  // Hatalı kip: iki ayrı if'te count'a atama yapılır, son atama kazanır
  if (hatali) sayac = okur ? sayac - 1 : yazar ? sayac + 1 : sayac;
  else sayac += (yazar ? 1 : 0) - (okur ? 1 : 0);
  return { bellek, yaz, oku, sayac, cikis, siradaki, not: notlar.join(" ") };
}
