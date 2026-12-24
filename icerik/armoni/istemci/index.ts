// Tonal Armoni pratiğinin istemcide yüklenen içeriği (src/lib/icerik.ts): ders
// anlatımları, porte şekilleri ve Sanal Lab senaryoları.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { UNITE_1 } from "./dersler/unite-1";
import { UNITE_2 } from "./dersler/unite-2";
import { UNITE_3 } from "./dersler/unite-3";
import { UNITE_4 } from "./dersler/unite-4";
import { UNITE_5 } from "./dersler/unite-5";
import { GORSELLER } from "./gorseller";
import { ETKILESIMLER } from "./etkilesim";
import { DENEYLER } from "./lab";

const icerik: PratikIstemciIcerigi = {
  dersler: [UNITE_1, UNITE_2, UNITE_3, UNITE_4, UNITE_5],
  // Soru kartındaki "Derste oku" bağlantısı: kavram -> bölüm (0'dan)
  kavramBolumu: {
    1: { "u1-roma": 0, "u1-minor": 1, "u1-cevrim": 2, "u1-analiz": 3 },
    2: { "u2-adim": 0, "u2-artik": 1, "u2-tepe": 2, "u2-akor": 3 },
    3: { "u3-aralik": 0, "u3-gecisme": 1, "u3-ortusme": 2 },
    4: { "u4-yapi": 0, "u4-mesafe": 1, "u4-doldurma": 2 },
    5: { "u5-hareket": 0, "u5-paralel": 1, "u5-zit-gizli": 2, "u5-kabul": 3 },
  },
  gorseller: GORSELLER,
  etkilesimler: ETKILESIMLER,
  deneyler: DENEYLER,
};

export default icerik;
