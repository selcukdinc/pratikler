// VLSI'ın istemcide yüklenen içeriği (src/lib/icerik.ts): şekilli konu anlatımları
// ve iki etkileşimli şekil (durum makinesi, FIFO).
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { Fifo } from "./etkilesim/Fifo";
import { Fsm } from "./etkilesim/Fsm";
import { FINAL } from "./final";
import { ILERI_GORSELLER } from "./gorseller/ileri";
import { TEMEL_GORSELLER } from "./gorseller/temel";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  final: FINAL,
  kavramBolumu: KAVRAM_BOLUMU,
  gorseller: [...TEMEL_GORSELLER, ...ILERI_GORSELLER],
  etkilesimler: { fsm: Fsm, fifo: Fifo },
};

export default icerik;
