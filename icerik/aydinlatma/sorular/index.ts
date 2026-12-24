import type { Konu, Soru } from "../../tipler.ts";
import { aydinlatma } from "../meta.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { hesapUniteleri } from "./unite-3-4.ts";

// Her ünite tek konu; konu kimliği at-u<ünite>
export const konular: Konu[] = aydinlatma.uniteler.map((u) => ({ id: `at-u${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 }));

export const sorular: Soru[] = [...unite1, ...unite2, ...hesapUniteleri];
