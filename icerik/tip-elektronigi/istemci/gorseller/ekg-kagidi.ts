// EKG kağıdı şekilleri: 1 mm'lik ızgarada R tepeleri. Aralık ve yükseklik mm cinsindendir,
// 25 mm/s ve 10 mm/mV ölçeğiyle okunur.
import type { Gorsel } from "../../../../src/gorseller/tip";
import { aralikOku, cizgi, tumsek, yazi, type Nokta } from "../../../biyomedikal/istemci/gorseller/ortak";

const MM = 12;
const EN = 40; // mm
const BOY = 20; // mm

function kagit(kod: string, rr: number, r: number): Gorsel {
  const taban = 15;
  let s = "";
  for (let i = 0; i <= EN; i++) s += cizgi([[i * MM, 0], [i * MM, BOY * MM]], i % 5 ? "g-izgara" : "g-bag");
  for (let i = 0; i <= BOY; i++) s += cizgi([[0, i * MM], [EN * MM, i * MM]], i % 5 ? "g-izgara" : "g-bag");
  const ilk = 8;
  const egri: Nokta[] = [];
  for (let x = 0; x <= EN; x += 0.1) {
    const y = [ilk - rr, ilk, ilk + rr, ilk + 2 * rr].reduce(
      (t, m) => t + tumsek(x, 1.2, m - 4, 0.8) + tumsek(x, r, m, 0.35) + tumsek(x, -1, m + 0.9, 0.3) + tumsek(x, 2.2, m + 6, 1.3), 0);
    egri.push([x * MM, (taban - y) * MM]);
  }
  s += cizgi(egri, "g-seri-b");
  s += aralikOku(ilk * MM, (ilk + rr) * MM, (taban + 3) * MM, `${rr} mm`);
  const x = (ilk - 1.6) * MM;
  s += cizgi([[x, taban * MM], [x, (taban - r) * MM]], "g-cizgi g-renk-a-cizgi") + yazi(x - 6, (taban - r / 2) * MM, `${r} mm`, "g-kucuk g-kalin", "end");
  return {
    kod, baslik: "EKG kağıdı: 25 mm/s, 10 mm/mV", en: EN * MM, boy: BOY * MM, icerik: s,
    aciklama: `Milimetrik kağıtta ardışık R tepeleri arası ${rr} mm, R tepesinin tabandan yüksekliği ${r} mm.`,
  };
}

export const EKG_KAGITLARI: Gorsel[] = [kagit("G-S5-1", 20, 8), kagit("G-S5-2", 15, 12)];
