// Yapay Sinir Ağları'nın istemcide yüklenen içeriği (src/lib/icerik.ts): şekilli konu
// anlatımları, şekiller ve iki etkileşimli şekil.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { DERSLER, KAVRAM_BOLUMU } from "./dersler/index";
import { ETKILESIMLER } from "./etkilesim";
import { GORSELLER } from "./gorseller";

const icerik: PratikIstemciIcerigi = { dersler: DERSLER, kavramBolumu: KAVRAM_BOLUMU, gorseller: GORSELLER, etkilesimler: ETKILESIMLER };

export default icerik;
