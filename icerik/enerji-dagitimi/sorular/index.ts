import type { Konu, Soru } from "../../tipler.ts";
import { enerjiDagitimi } from "../meta.ts";
import { kavramUniteleri } from "./unite-1-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";
import { unite5 } from "./unite-5.ts";
import { unite6 } from "./unite-6.ts";

// Her ünite tek konu; konu kimliği ed-u<ünite>
export const konular: Konu[] = enerjiDagitimi.uniteler.map((u) => ({ id: `ed-u${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 }));

export const sorular: Soru[] = [...kavramUniteleri, ...unite3, ...unite4, ...unite5, ...unite6];
