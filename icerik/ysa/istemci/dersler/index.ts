// Yapay Sinir Ağları ünitelerinin konu anlatımları. İlk beş ünite vize, son beşi final
// dönemidir. Çözümlü örneklerdeki sayılar icerik/ysa/ysa.test.ts'te yeniden hesaplanır.

import type { Ders } from "../../../../src/dersler/tipler";
import { ysa } from "../../meta";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_5 } from "./unite-5";
import { UNITE_6 } from "./unite-6";
import { UNITE_7 } from "./unite-7";
import { UNITE_8 } from "./unite-8";
import { UNITE_9 } from "./unite-9";
import { UNITE_10 } from "./unite-10";

export const DERSLER: Ders[] = [UNITE_1, UNITE_2, UNITE_3, UNITE_4, UNITE_5, UNITE_6, UNITE_7, UNITE_8, UNITE_9, UNITE_10];

// Kavramlar meta.ts'te ders bölümleriyle aynı sırada yazılır: ünitenin n. kavramı n. bölümdedir
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = Object.fromEntries(
  ysa.uniteler.map((u) => [u.no, Object.fromEntries(Object.keys(ysa.kavramlar).filter((k) => k.startsWith(`u${u.no}-`)).map((k, i) => [k, i]))]),
);
