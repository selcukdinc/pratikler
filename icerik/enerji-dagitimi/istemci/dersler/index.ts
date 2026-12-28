// Elektrik Enerjisi Dağıtımı ünitelerinin konu anlatımları.
import type { Ders } from "../../../../src/dersler/tipler";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_5 } from "./unite-5";
import { UNITE_6 } from "./unite-6";

export const DERSLER: Ders[] = [UNITE_1, UNITE_2, UNITE_3, UNITE_4, UNITE_5, UNITE_6];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  1: { "u1-radyal": 0, "u1-ring": 1 },
  2: { "u2-malzeme": 0, "u2-yapi": 1, "u2-direk": 2, "u2-kablo": 3 },
  3: { "u3-reaktif": 0, "u3-kondansator": 1 },
  4: { "u4-dusum": 0, "u4-kesit": 1, "u4-dalli": 2 },
  5: { "u5-esit": 0, "u5-farkli": 1 },
  6: { "u6-kayip": 0, "u6-yayili": 1 },
};
