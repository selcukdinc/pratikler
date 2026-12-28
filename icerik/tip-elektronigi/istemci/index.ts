// Tıp Elektroniği'nin istemcide yüklenen içeriği (src/lib/icerik.ts): soru ve çözüm şekilleri.
import type { PratikIstemciIcerigi } from "../../../src/lib/icerik";
import { CIZIMLER } from "./gorseller/cizimler";
import { EKG_KAGITLARI } from "./gorseller/ekg-kagidi";

const icerik: PratikIstemciIcerigi = {
  gorseller: [...EKG_KAGITLARI, ...CIZIMLER],
};

export default icerik;
