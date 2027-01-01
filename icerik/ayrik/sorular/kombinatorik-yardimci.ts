// Sayma ünitelerinin (13-20) soru yardımcıları: hepsi türetilmiştir ve Final Hazırlık testindedir.
// s(): çoktan seçmeli, ilk şık doğrudur (site şıkları karıştırır). n(): tam sayı cevap. y(): yazma.
import { ayrik } from "../meta.ts";
import { yardimcilar, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const { turet } = yardimcilar(ayrik.kavramlar);
type Z = 1 | 2 | 3;
// Kimliğe ünite öneki b()'de eklenir
type Taslak = TuretilmisGovde;

export const s = (id: string, zorluk: Z, soru: string, secenekler: string[], aciklama: string): Taslak =>
  ({ id, tip: "mcq", zorluk, soru, secenekler, dogru: 0, aciklama });
// Sayma sorusunda yaklaşık cevap olmaz: tolerans bir tam sayıdan küçük
export const n = (id: string, zorluk: Z, soru: string, cevap: number, aciklama: string): Taslak =>
  ({ id, tip: "num", zorluk, soru, bosluklar: [[`${cevap}±0.4`]], aciklama });
export const y = (id: string, zorluk: Z, soru: string, aciklama: string): Taslak =>
  ({ id, tip: "yaz", zorluk, soru, aciklama });

export function b(unite: number, kavram: string, liste: Taslak[]): Soru[] {
  const onek = `ay-u${unite}-`;
  return turet(unite, `ay-u${unite}`, kavram, liste.map((t) => ({ ...t, id: t.id.startsWith(onek) ? t.id : onek + t.id })), `Kombinatorik, ${unite - 12}. bölüm · ${ayrik.kavramlar[kavram]!.ad}`)
    .map((q) => ({ ...q, etiketler: ["turetilmis", "final"] }));
}
