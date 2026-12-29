// Tıp Elektroniği ünitelerinin ders sayfaları ve kavram–bölüm eşlemeleri.
import type { Ders } from "../../../../src/dersler/tipler";
import { UNITE_1 } from "./unite-1";
import { UNITE_2 } from "./unite-2";
import { UNITE_3 } from "./unite-3";
import { UNITE_4 } from "./unite-4";
import { UNITE_5 } from "./unite-5";

export const DERSLER: Ders[] = [
  UNITE_1,
  UNITE_2,
  UNITE_3,
  UNITE_4,
  UNITE_5,
];

// Ünite -> kavram -> soru kartındaki "Derste oku" bağlantısının bölümü (0'dan)
export const KAVRAM_BOLUMU: Record<number, Record<string, number>> = {
  1: {
    "u1-tanim": 0,
    "u1-sinyal": 0,
    "u1-sinif": 0,
    "u1-genlik": 0,
    "u1-measurand": 1,
    "u1-sistem": 1,
    "u1-zincir": 1,
    "u1-kosullama": 1,
    "u1-adc": 2,
    "u1-ornek": 2,
    "u1-gurultu": 3,
    "u1-guvenlik": 3,
  },
  2: {
    "u2-ekg-temel": 0,
    "u2-ekg-tur": 0,
    "u2-ekg-kullanim": 0,
    "u2-ekg-dalga": 0,
    "u2-ekg-isleme": 1,
    "u2-veritabani": 1,
    "u2-eeg-temel": 2,
    "u2-eeg-yerlesim": 2,
    "u2-eeg-dalga": 2,
    "u2-emg": 3,
  },
  3: {
    "u3-donusum": 0,
    "u3-statik": 0,
    "u3-hata": 1,
    "u3-kalibrasyon": 1,
    "u3-dinamik": 1,
    "u3-rezistif": 2,
    "u3-sicaklik": 2,
    "u3-piezo": 2,
    "u3-kapasitif": 2,
    "u3-kimyasal": 2,
    "u3-optik": 3,
    "u3-secim": 3,
  },
  4: {
    "u4-yukleme": 0,
    "u4-dengesizlik": 0,
    "u4-cmrr": 1,
    "u4-ina": 2,
    "u4-ofset": 2,
    "u4-gurultu": 3,
    "u4-filtre": 3,
    "u4-ornekleme": 4,
    "u4-adc": 4,
    "u4-izolasyon": 4,
  },
  5: {
    "u5-hucre": 0,
    "u5-dalga": 0,
    "u5-kalibrasyon": 1,
    "u5-derivasyon": 2,
    "u5-vektor": 2,
    "u5-ornekleme": 3,
    "u5-adc": 3,
    "u5-onuc": 3,
    "u5-isleme": 4,
    "u5-sistem": 4,
  },
};
