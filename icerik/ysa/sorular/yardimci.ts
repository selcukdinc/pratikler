// YSA soru yardımcıları. Konu kimliği ys-u<ünite>. Sayısal sorular "hesap" etiketini
// kendiliğinden alır; final etiketi sorular/index.ts'te eklenir.
import { ysa } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const y = yardimcilar(ysa.kavramlar);

const SUNUM: Record<number, string> = { 1: "1-2", 2: "2", 3: "3", 4: "3-4", 5: "4", 6: "5", 7: "6-7", 8: "8", 9: "9", 10: "10" };

export function sunum(unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] {
  return y
    .turet(unite, `ys-u${unite}`, kavram, liste, `Sunum ${SUNUM[unite]} · ${ysa.kavramlar[kavram]?.ad}`)
    .map((s) => ({ ...s, etiketler: ["sunum"] }));
}

// sinav: "2020 Vize, soru 4" ya da "Soru derlemesi 1, soru 7"
export const cikmis = (unite: number, liste: SinavGovde[]): Soru[] => y.sinavdan(unite, `ys-u${unite}`, liste);
