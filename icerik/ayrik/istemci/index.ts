// Ayrık'ın istemcide yüklenen içeriği (src/lib/icerik.ts): ünite anlatımları, şekiller ve final sayfası.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { FINAL } from "./final";
import { CIZIMLER } from "./gorseller/cizimler";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
  gorseller: CIZIMLER,
  final: FINAL,
};

export default icerik;
