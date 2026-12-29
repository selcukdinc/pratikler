import type { Konu, Soru } from "../../tipler.ts";
import { kalite } from "../meta.ts";
import { hafta8 } from "./hafta-8.ts";
import { hafta9 } from "./hafta-9.ts";
import { hafta10 } from "./hafta-10.ts";
import { hafta11 } from "./hafta-11.ts";
import { hafta12 } from "./hafta-12.ts";

// Her hafta tek konu; konu kimliği kg-h<hafta>
export const konular: Konu[] = kalite.uniteler.map((u) => ({ id: `kg-h${u.no}`, baslik: u.baslik, hafta: u.no, sira: 1 }));

export const sorular: Soru[] = [...hafta8, ...hafta9, ...hafta10, ...hafta11, ...hafta12];
