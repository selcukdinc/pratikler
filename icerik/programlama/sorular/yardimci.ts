// Programlama soru yardımcıları. Konu kimliği pr-u<ünite>. sinav(): sınavda sorulmuş
// soru; turet(): aynı kavramdan türetilmiş soru. kod(): C kodunu soru metnine kod bloğu
// olarak koyar; String.raw ile yazılır, koddaki \n olduğu gibi görünür.
import { programlama } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const y = yardimcilar(programlama.kavramlar);

const SINAVLAR = {
  vize24: "Vize, 15.11.2024",
  final25: "Final, 10.01.2025",
  but25: "Bütünleme, 31.01.2025",
  vize25: "Vize, 06.11.2025",
  final26: "Final, 09.01.2026",
  but26: "Bütünleme, 2025-2026",
} as const;
export const sinavAdi = (s: keyof typeof SINAVLAR, no: number) => `${SINAVLAR[s]}, soru ${no}`;

export const sinav = (unite: number, liste: SinavGovde[]): Soru[] => y.sinavdan(unite, `pr-u${unite}`, liste);
export const turet = (unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] => y.turet(unite, `pr-u${unite}`, kavram, liste);

export const kod = (c: string) => `\n\n~~~\n${c.trim().replace(/\\n/g, "\\\\n")}\n~~~\n\n`;
