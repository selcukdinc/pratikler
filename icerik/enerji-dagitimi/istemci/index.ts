// Elektrik Enerjisi Dağıtımı'nın istemcide yüklenen içeriği: ünite anlatımları.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
};

export default icerik;
