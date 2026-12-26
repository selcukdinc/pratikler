// Tonal Armoni'nin şekilleri: pasajlar.ts'teki kendi yazdığımız pasajlar porteCizim.ts ile
// çizilir. Ders şekilleri (G-H) dinlenebilir (./etkilesim DinlenirPorte); soru şekilleri
// (G-S) düz çizimdir.
import type { Gorsel } from "../../../src/gorseller/tip";
import { porteSekli } from "../../../src/armoni/porteCizim";
import { PASAJLAR } from "../pasajlar";

export const GORSELLER: Gorsel[] = PASAJLAR.map((p) => {
  const { en, boy, icerik } = porteSekli(p.pasaj, p.sec);
  return { kod: p.kod, baslik: p.baslik, aciklama: p.aciklama, en, boy, icerik, ...(p.kod.startsWith("G-H") ? { etkilesim: "dinlenirPorte" } : {}) };
});
