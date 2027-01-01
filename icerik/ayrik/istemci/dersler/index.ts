// Ayrık ünitelerinin ders sayfaları ve kavram–bölüm eşlemeleri: 1-11 vize, 13-20 final (sayma).
// 12. ünite bir önceki yılın final konusuydu; dersi var, Final sayfasında yok.
import type { Ders } from "../../../../src/dersler/tipler";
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
import { UNITE_11 } from "./unite-11";
import { UNITE_12 } from "./unite-12";
import { UNITE_13 } from "./unite-13";
import { UNITE_14 } from "./unite-14";
import { UNITE_15 } from "./unite-15";
import { UNITE_16 } from "./unite-16";
import { UNITE_17 } from "./unite-17";
import { UNITE_18 } from "./unite-18";
import { UNITE_19 } from "./unite-19";
import { UNITE_20 } from "./unite-20";
import { VIZE_BOLUMU } from "./vize-bolumleri";

export const DERSLER: Ders[] = [
  UNITE_1, UNITE_2, UNITE_3, UNITE_4, UNITE_5, UNITE_6, UNITE_7, UNITE_8, UNITE_9, UNITE_10, UNITE_11,
  UNITE_12, UNITE_13, UNITE_14, UNITE_15, UNITE_16, UNITE_17, UNITE_18, UNITE_19, UNITE_20,
];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  ...VIZE_BOLUMU,
  12: { "u12-liste": 0, "u12-dil": 1, "u12-tumevarim": 2 },
  13: { "u13-dizi": 0, "u13-kural": 1, "u13-basamak": 2, "u13-fonksiyon": 3, "u13-bolen": 4, "u13-tumleyen": 5 },
  14: { "u14-perm": 0, "u14-yanyana": 1, "u14-daire": 2, "u14-komb": 3, "u14-secim": 4 },
  15: { "u15-ozdes": 0, "u15-kafes": 1, "u15-yildiz": 2, "u15-denklem": 3 },
  16: { "u16-dagitim": 0, "u16-parcalanis": 1 },
  17: { "u17-ilke": 0, "u17-garanti": 1, "u17-uygulama": 2 },
  18: { "u18-binom": 0, "u18-ozdeslik": 1, "u18-multinom": 2 },
  19: { "u19-iki-uc": 0, "u19-orten": 1, "u19-duzensiz": 2, "u19-uygulama": 3 },
  20: { "u20-kurma": 0, "u20-cozme": 1, "u20-dizgi": 2, "u20-geometri": 3 },
};
