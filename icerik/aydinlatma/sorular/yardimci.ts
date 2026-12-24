// Aydınlatma ve İç Tesisat soru yardımcıları. Konu kimliği at-u<ünite>.
import { aydinlatma } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const y = yardimcilar(aydinlatma.kavramlar);

type Cikar<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export const sinav = (unite: number, liste: Cikar<SinavGovde, "sinav">[]): Soru[] =>
  y.sinavdan(unite, `at-u${unite}`, liste.map((s) => ({ ...s, sinav: "2025 finalinde çıkan yerler" }) as SinavGovde));
export const turet = (unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] => y.turet(unite, `at-u${unite}`, kavram, liste);
