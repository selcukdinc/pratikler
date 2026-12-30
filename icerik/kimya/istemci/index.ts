// Kimyanın istemcide yüklenen içeriği (src/lib/icerik.ts): ünite anlatımları,
// Sanal Lab deneyleri ve çıkmış sınavlar.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { DENEYLER } from "./lab/index";
import { SINAVLAR } from "./cikmis";
import { BENZER } from "./benzer";
import { FINAL } from "./final";
import { CIZIMLER } from "./gorseller/cizimler";
import { SORU_SEKILLERI } from "./gorseller/sorular";
import { FINAL_CIZIMLERI } from "./gorseller/final-cizimler";
import { ORGANIK_SEKILLER } from "./gorseller/organik";
import { KOMPLEKS_SEKILLERI } from "./gorseller/kompleks";
import { Adlandirma } from "./gorseller/Adlandirma";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
  deneyler: DENEYLER,
  sinavlar: SINAVLAR,
  final: FINAL,
  benzerSorular: BENZER,
  gorseller: [...SORU_SEKILLERI, ...CIZIMLER, ...FINAL_CIZIMLERI, ...ORGANIK_SEKILLER, ...KOMPLEKS_SEKILLERI],
  etkilesimler: { adlandirma: Adlandirma },
};

export default icerik;
