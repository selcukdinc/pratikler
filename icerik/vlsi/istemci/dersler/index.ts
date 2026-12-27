// VLSI ünitelerinin konu anlatımları
import type { Ders } from "../../../../src/dersler/tipler";
import { vlsi } from "../../meta";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_5 } from "./unite-5";
import { UNITE_6 } from "./unite-6";
import { UNITE_7 } from "./unite-7";
import { UNITE_8 } from "./unite-8";

export const DERSLER: Ders[] = [UNITE_1, UNITE_2, UNITE_3, UNITE_4, UNITE_5, UNITE_6, UNITE_7, UNITE_8];

// Ünite -> kavram -> bölüm. Bir ünitenin kavramları meta.ts'te ders bölümleriyle aynı sıradadır
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = Object.fromEntries(
  vlsi.uniteler.map((u) => [u.no, Object.fromEntries(Object.keys(vlsi.kavramlar).filter((k) => k.startsWith(`u${u.no}-`)).map((k, i) => [k, i]))]),
);
