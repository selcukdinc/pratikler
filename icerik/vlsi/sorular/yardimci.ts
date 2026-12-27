// VLSI soru yardımcıları. Konu kimliği vl-u<ünite>. cikmis(): sınavda sorulmuş soru,
// metni aynen; cevap anahtarı yoktur, çözümler bizimdir ve iverilog ile sınanmıştır.
// calisma(): vize çalışma notlarındaki soru. turet(): kaynaklardan türetilmiş soru.
import { vlsi } from "../meta.ts";
import { yardimcilar, type SinavGovde, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };
export { kod } from "../kod.ts";

const y = yardimcilar(vlsi.kavramlar);

export const FINAL23 = "Final, 10.01.2023";
export const VIZE24 = "Vize, Kasım 2024";
export const ESKI_VIZE = "Eski vize (öğrenci notundan, tarihi bilinmiyor)";

export const cikmis = (unite: number, liste: SinavGovde[]): Soru[] => y.sinavdan(unite, `vl-u${unite}`, liste);
export const turet = (unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] => y.turet(unite, `vl-u${unite}`, kavram, liste);
export const calisma = (unite: number, kavram: string, liste: TuretilmisGovde[]): Soru[] =>
  y.turet(unite, `vl-u${unite}`, kavram, liste, `Vize çalışma notları · ${vlsi.kavramlar[kavram]!.ad}`).map((s) => ({ ...s, etiketler: ["calisma"] }));
