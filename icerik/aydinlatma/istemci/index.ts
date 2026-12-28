// Aydınlatma ve İç Tesisat'ın istemcide yüklenen içeriği: ünite anlatımları ve anahtar bağlantı şemaları
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { SEMALAR } from "./gorseller";

const icerik: PratikIstemciIcerigi = {
  dersler: DERSLER,
  kavramBolumu: KAVRAM_BOLUMU,
  gorseller: SEMALAR,
};

export default icerik;
