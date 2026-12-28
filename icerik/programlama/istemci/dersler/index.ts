// Programlama (C) ünitelerinin ders sayfaları: 8 ünite (1-5 vize, 6-8 final).
import type { Ders } from "../../../../src/dersler/tipler";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_5 } from "./unite-5";
import { UNITE_6 } from "./unite-6";
import { UNITE_7 } from "./unite-7";
import { UNITE_8 } from "./unite-8";

export const DERSLER: Ders[] = [
  UNITE_1,
  UNITE_2,
  UNITE_3,
  UNITE_4,
  UNITE_5,
  UNITE_6,
  UNITE_7,
  UNITE_8,
];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  1: { "u1-algoritma": 0, "u1-akis": 1, "u1-derleme": 2 },
  2: { "u2-isim": 0, "u2-tip": 1, "u2-giris-cikis": 2, "u2-hata": 3 },
  3: { "u3-aritmetik": 0, "u3-tamsayi": 1, "u3-artirma": 2, "u3-mantiksal": 3 },
  4: { "u4-if": 0, "u4-uclu": 1, "u4-switch": 2 },
  5: { "u5-tur": 0, "u5-kontrol": 1, "u5-izleme": 2, "u5-yazma": 3 },
  6: { "u6-dizi": 0, "u6-string": 1, "u6-sirala": 2 },
  7: { "u7-parca": 0, "u7-deger": 1, "u7-yazma": 2, "u7-rastgele": 3 },
  8: { "u8-isaretci": 0, "u8-aritmetik": 1, "u8-bellek": 2, "u8-dosya": 3 },
};
