// Programlama (C) pratiğinin istemcide yüklenen içeriği (src/lib/icerik.ts):
// 8 ünitelik konu anlatımları ve kavram-bölüm eşlemesi.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
};

export default icerik;
