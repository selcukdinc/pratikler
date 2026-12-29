// Tıp Elektroniği'nin istemcide yüklenen içeriği (src/lib/icerik.ts): ünite anlatımları ve görseller.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { FINAL } from "./final";
import { CIZIMLER } from "./gorseller/cizimler";
import { EKG_KAGITLARI } from "./gorseller/ekg-kagidi";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
  gorseller: [...EKG_KAGITLARI, ...CIZIMLER],
  final: FINAL,
};

export default icerik;
