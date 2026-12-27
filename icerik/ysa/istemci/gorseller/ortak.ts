// Ağ şekillerinin ortak parçaları: yuvarlak işlem elemanı ve iki eleman arasındaki ok
import { cizgi, ok, yazi, type Nokta } from "../../../dsp/istemci/gorseller/cizim";

export const R = 18;

export const daire = (x: number, y: number, r = R, cls = "g-kutu") => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;

export const eleman = (x: number, y: number, ad = "", cls = "g-kutu", r = R) => daire(x, y, r, cls) + (ad ? yazi(x, y, ad, "g-kucuk") : "");

// İki elemanın kenarları arasında (merkezden merkeze doğrultuda) ok
export function bag([x1, y1]: Nokta, [x2, y2]: Nokta, cls = "g-bag", uc = "g-uc", r1 = R, r2 = R) {
  const d = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
  return ok([[x1 + ux * r1, y1 + uy * r1], [x2 - ux * (r2 + 1), y2 - uy * (r2 + 1)]], cls, uc);
}

// Oksuz bağ (çift yönlü bağlantılar)
export const hat = (a: Nokta, b: Nokta, cls = "g-bag") => cizgi([a, b], cls);

// Bağın oran kadar ilerisine yazı; zemin rengiyle çevrelenir ki çizginin üstünde okunsun
export const bagYazi = ([x1, y1]: Nokta, [x2, y2]: Nokta, oran: number, s: string, dy = 0) => {
  const [x, y] = [x1 + (x2 - x1) * oran, y1 + (y2 - y1) * oran + dy];
  const en = s.length * 6.6 + 6;
  return `<rect x="${Math.round(x - en / 2)}" y="${Math.round(y - 8)}" width="${Math.round(en)}" height="16" fill="var(--panel)"/>` + yazi(Math.round(x), Math.round(y), s, "g-mini");
};
