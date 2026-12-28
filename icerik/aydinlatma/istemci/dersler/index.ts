// Aydınlatma ve İç Tesisat ünitelerinin konu anlatımları.
import type { Ders } from "../../../../src/dersler/tipler";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";

export const DERSLER: Ders[] = [UNITE_1, UNITE_2, UNITE_3, UNITE_4];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  1: { "u1-tesis": 0, "u1-giris": 1, "u1-kolon": 2, "u1-linye": 3 },
  2: { "u2-sema": 0, "u2-basit": 1, "u2-komutator": 2, "u2-vaviyen": 3, "u2-deviyator": 4 },
  3: { "u3-ilke": 0, "u3-secim": 1, "u3-sinir": 2 },
  4: { "u4-hesap": 0, "u4-kesit": 1 },
};
