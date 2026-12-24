// Tonal Armoni soru yardımcıları. Konu kimliği ta-u<ünite>. Bütün sorular türetilmiştir;
// porte şekli ([[G-S..]]) içeren sorular ayrıca "Notalı" etiketini alır. Şekillerin
// gösterdiği (paralel 5'li var, akor V65...) icerik/armoni/pasajlar.ts'te yazılıdır ve
// testte kural denetimiyle sınanır.
import { armoni } from "../meta.ts";
import { yardimcilar, type Soru, type TuretilmisGovde } from "../../tipler.ts";

export type { Soru };

const y = yardimcilar(armoni.kavramlar);

// ref: kitaptaki yer, ör. "Kostka & Payne, 5. bölüm (Örnek 5-15)"
export const turet = (unite: number, kavram: string, ref: string, liste: TuretilmisGovde[]): Soru[] =>
  y.turet(unite, `ta-u${unite}`, kavram, liste, ref).map((s) => (s.soru.includes("[[G-S") ? { ...s, etiketler: [...s.etiketler, "notali"] } : s));
