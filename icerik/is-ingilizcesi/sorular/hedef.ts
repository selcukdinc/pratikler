// 6-14. ünitelerin ortak kalıbı: haftanın her hedef kelimesinden iki soru (anlamını seç,
// boşluğu doldur), ayrıca paragraf ve çeviri soruları. Çeldiriciler aynı haftanın diğer
// kelimelerinden gelir.
import { k, turet, type Soru } from "./yardimci.ts";

export interface Hedef {
  kavram: string;
  en: string;
  tr: string;
  // İngilizce tanım
  anlam: string;
  // Boşluğu _____ olan cümle ve Türkçesi
  cumle: string;
  cumleTr: string;
  // Boşluğa bu cümlede de uyabilecek kelimeler; çeldirici olmaz
  yakin?: string[];
}

export interface Paragraf {
  kavram: string;
  // Beş cümle ve konu dışı olanın sırası (0'dan)
  cumleler: [string, string, string, string, string];
  disi: number;
  neden: string;
}

// sik[0] doğru çeviridir
export interface Ceviri {
  kavram: string;
  metin: string;
  sik: [string, string, string, string, string];
  aciklama: string;
}

const kisalt = (en: string) => en.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function haftalik(unite: number, h: { kelimeler: Hedef[]; paragraflar: Paragraf[]; tr: Ceviri[]; en: Ceviri[] }): Soru[] {
  const on = `ie-t${unite}`;
  const n = h.kelimeler.length;
  // i. kelimeden sonraki dört uygun kelime
  const digerleri = (i: number, haric: string[] = []) =>
    Array.from({ length: n - 1 }, (_, j) => h.kelimeler[(i + 1 + j) % n]!).filter((x) => !haric.includes(x.en)).slice(0, 4);
  const ceviri = (tur: "tr" | "en") => (c: Ceviri, i: number) =>
    turet(unite, c.kavram, [{ id: `${on}-${tur}${i + 1}`, tip: "mcq", zorluk: 2, soru: k(tur, `“${c.metin}”`), secenekler: [...c.sik], dogru: 0, aciklama: c.aciklama }]);

  return [
    ...h.kelimeler.flatMap((w, i) =>
      turet(unite, w.kavram, [
        {
          id: `${on}-${kisalt(w.en)}-anlam`, tip: "mcq", zorluk: 1,
          soru: k("anlam", `${w.en}`),
          secenekler: [w.anlam, ...digerleri(i).map((x) => x.anlam)], dogru: 0,
          aciklama: `*${w.en}* = ${w.tr}.`,
        },
        {
          id: `${on}-${kisalt(w.en)}-kelime`, tip: "mcq", zorluk: 1,
          soru: k("kelime", w.cumle),
          secenekler: [w.en, ...digerleri(i, w.yakin).map((x) => x.en)], dogru: 0,
          aciklama: `*${w.en}* = ${w.tr}. Cümle: “${w.cumleTr}”`,
        },
      ]),
    ),
    ...h.paragraflar.flatMap((p, i) =>
      turet(unite, p.kavram, [
        {
          id: `${on}-paragraf${i + 1}`, tip: "mcq", zorluk: 2,
          soru: k("paragraf", p.cumleler.map((c, j) => `(${j + 1}) ${c}`).join(" ")),
          secenekler: ["(1)", "(2)", "(3)", "(4)", "(5)"], dogru: p.disi,
          aciklama: `${p.neden} Uymayan **${p.disi + 1}. cümle**dir.`,
        },
      ]),
    ),
    ...h.tr.flatMap(ceviri("tr")),
    ...h.en.flatMap(ceviri("en")),
  ];
}
