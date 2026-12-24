// Enerji Dağıtımı soru yardımcıları. Konu kimliği ed-u<ünite>. sinav(): geçmiş sınavın
// sorusu; turet(): aynı kavramdan türetilmiş soru.
import { enerjiDagitimi } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const y = yardimcilar(enerjiDagitimi.kavramlar);

const SINAVLAR = { but17: "Bütünleme, 21.06.2017", final18: "Final, 15.01.2018", but21: "Bütünleme, 11.02.2021" } as const;
export const sinavAdi = (s: keyof typeof SINAVLAR, no: number) => `${SINAVLAR[s]}, soru ${no}`;

export const sinav = (unite: number, liste: SinavGovde[]): Soru[] => y.sinavdan(unite, `ed-u${unite}`, liste);
export const turet = (unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] => y.turet(unite, `ed-u${unite}`, kavram, liste);
