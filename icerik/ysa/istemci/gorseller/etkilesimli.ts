// Etkileşimli iki şeklin çizimi (durumdan SVG dizgisi)
import { cizgi, ok, yazi, type Nokta } from "../../../dsp/istemci/gorseller/cizim";
import { eksen } from "../../../dsp/istemci/gorseller/grafik";
import { adim01, ornekler, YARISMA, yonBul, type Kapi, type PerceptronDurumu, type Yarisma, type YarismaDurumu } from "../etkilesim/mantik";
import { carp } from "../../hesap";
import { daire } from "./ortak";

const nk = (v: number) => String(Number(v.toFixed(3))).replace("-", "−");

// w1·x + w2·y + b = 0 doğrusunun [a, z] karesi içinde kalan iki ucu
export function dogruUclari([w1, w2]: number[], b: number, a: number, z: number): Nokta[] {
  const n: Nokta[] = [];
  const ekle = (x: number, y: number) => {
    if (x >= a - 1e-9 && x <= z + 1e-9 && y >= a - 1e-9 && y <= z + 1e-9 && !n.some(([p, q]) => Math.hypot(p - x, q - y) < 1e-6)) n.push([x, y]);
  };
  if (w2) for (const x of [a, z]) ekle(x, -(w1! * x + b) / w2);
  if (w1) for (const y of [a, z]) ekle(-(w2! * y + b) / w1, y);
  return n.slice(0, 2);
}

export function perceptronCiz(kapi: Kapi, d: PerceptronDurumu) {
  const e = eksen({ x: 60, y: 30, w: 230, h: 230, x0: -0.5, x1: 1.5, y0: -0.5, y1: 1.5, xTik: [0, 1], yTik: [0, 1], xAd: "x1", yAd: "x2" });
  const uclar = dogruUclari(d.h.w, d.h.b, -0.5, 1.5);
  const p = ornekler(kapi).map(([x, B]) => {
    const [px, py] = [e.X(x[0]!), e.Y(x[1]!)];
    const yanlis = adim01(carp(d.h.w, x) + d.h.b) !== B;
    const sirada = d.son?.x[0] === x[0] && d.son?.x[1] === x[1];
    return (sirada ? daire(px, py, 19, "g-cerceve") : "") + (yanlis ? daire(px, py, 13, "g-hata") : "") + daire(px, py, 7, B ? "g-uc" : "g-kutu");
  });
  return (
    e.s + (uclar.length === 2 ? cizgi(uclar.map(([x, y]) => [e.X(x), e.Y(y)] as Nokta), "g-seri-c") : yazi(90, 18, "bu ağırlıklarla karar doğrusu görünmüyor", "g-mini g-soluk", "start")) + p.join("") +
    daire(325, 80, 7, "g-uc") + yazi(343, 80, "hedef 1", "g-mini", "start") + daire(325, 108, 7, "g-kutu") + yazi(343, 108, "hedef 0", "g-mini", "start") +
    daire(325, 138, 11, "g-hata") + yazi(343, 138, "yanlış biliniyor", "g-mini", "start") + cizgi([[314, 168], [336, 168]], "g-seri-c") + yazi(343, 168, "karar doğrusu", "g-mini", "start") + daire(325, 200, 12, "g-cerceve") + yazi(343, 200, "son gösterilen", "g-mini", "start")
  );
}

export function yarismaCiz(t: Yarisma, d: YarismaDurumu) {
  const e = eksen({ x: 50, y: 30, w: 400, h: 245, x0: 0, x1: 1, y0: 0, y1: 1, xTik: [0, 0.5, 1], yTik: [0, 0.5, 1], xEtiket: nk, yEtiket: nk, xAd: "1. bileşen", yAd: "2. bileşen" });
  const { sinif, girdiler } = YARISMA[t];
  const g = girdiler[d.sira]!;
  const [gx, gy] = [e.X(g.x[0]!), e.Y(g.x[1]!)];
  const P = (w: number[]): Nokta => [e.X(w[0]!), e.Y(w[1]!)];
  const uzak = d.onceki ? "" : (d.uzaklik ?? []).map((_, i) => cizgi([[gx, gy], P(d.W[i]!)], i === d.kazanan ? "g-cizgi g-renk-c-cizgi" : "g-kesik")).join("");
  let hareket = "";
  if (d.onceki) {
    const [a, b] = [P(d.onceki), P(d.W[d.kazanan!]!)];
    const yakin = yonBul(t, d) === 1;
    // Eleman yuvarlağının altında kalmasın diye eski yer kesikli halka olarak kalır
    hareket = daire(...a, 11, "g-cerceve") + (Math.hypot(b[0] - a[0], b[1] - a[1]) > 34 ? ok([a, b], `g-cizgi ${yakin ? "g-renk-c-cizgi" : "g-renk-b-cizgi"}`, yakin ? "g-renk-c" : "g-renk-b") : "");
  }
  const w = d.W.map((v, i) => {
    const [x, y] = P(v);
    return daire(x, y, 11, i === d.kazanan ? "g-dolu g-secili" : "g-kutu") + yazi(x, y, String(i + 1), "g-mini g-kalin") + (sinif ? yazi(x + 16, y - 10, sinif[i]!, "g-mini g-kalin", "start") : "");
  });
  return e.s + uzak + w.join("") + hareket + `<rect x="${Math.round(gx - 7)}" y="${Math.round(gy - 7)}" width="14" height="14" class="g-uyari"/>` + yazi(gx + 13, gy + 13, `X${g.sinif ? ` (${g.sinif})` : ""}`, "g-kucuk g-kalin", "start");
}
