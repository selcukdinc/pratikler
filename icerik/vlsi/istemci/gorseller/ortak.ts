// VLSI şekillerinin ortak yardımcıları. Temel çizim işlevleri FPGA ve DSP ile ortaktır
// (icerik/dsp/istemci/gorseller/cizim.ts); burada durum diyagramı ve blok kutusu eklenir.
import { kutu, yazi, yol, type Nokta } from "../../../dsp/istemci/gorseller/cizim";
export { bitDizisi, cizgi, dalga, kutu, mux, nokta, ok, satirlar, ve, veya, yazi, yol, type Nokta } from "../../../dsp/istemci/gorseller/cizim";

const n = (x: number) => Math.round(x * 10) / 10;

export interface DurumDugumu {
  ad: string;
  alt?: string;
  x: number;
  y: number;
  cls?: string;
}
// egim: yayın orta noktasının doğrudan sapması (pozitif: gidiş yönünün soluna).
// Kaynak ve hedef aynıysa kendi üstüne dönen ok; aci dönüşün yönüdür (derece, 0 = sağ, 90 = aşağı)
export interface DurumGecisi {
  a: string;
  b: string;
  etiket: string;
  egim?: number;
  aci?: number;
  cls?: string;
}

const okUcu = (x: number, y: number, aci: number) => {
  const p = (da: number, u: number) => `${n(x - u * Math.cos(aci + da))},${n(y - u * Math.sin(aci + da))}`;
  return `<polygon points="${n(x)},${n(y)} ${p(0.42, 10)} ${p(-0.42, 10)}" class="g-uc"/>`;
};

export function durumDiyagrami(dugumler: DurumDugumu[], gecisler: DurumGecisi[], r = 30): string {
  const bul = (ad: string) => dugumler.find((d) => d.ad === ad)!;
  let s = "";
  for (const g of gecisler) {
    const a = bul(g.a);
    const b = bul(g.b);
    const cls = g.cls ?? "g-cizgi";
    if (g.a === g.b) {
      const t = ((g.aci ?? -90) * Math.PI) / 180;
      const uc = (d: number, m: number): Nokta => [a.x + m * Math.cos(t + d), a.y + m * Math.sin(t + d)];
      const [x1, y1] = uc(-0.45, r);
      const [x2, y2] = uc(0.45, r);
      const [c1x, c1y] = uc(-0.75, r * 2.5);
      const [c2x, c2y] = uc(0.75, r * 2.5);
      s += yol(`M${n(x1)},${n(y1)} C${n(c1x)},${n(c1y)} ${n(c2x)},${n(c2y)} ${n(x2)},${n(y2)}`, cls);
      s += okUcu(x2, y2, Math.atan2(y2 - c2y, x2 - c2x));
      const [ex, ey] = uc(0, r * 2.35);
      s += yazi(n(ex), n(ey), g.etiket, "g-mini g-kod g-kalin");
      continue;
    }
    const egim = g.egim ?? 0;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const L = Math.hypot(dx, dy);
    // Ekranda y aşağı doğru artar; gidiş yönünün solu (dy, -dx)
    const [ux, uy] = [dy / L, -dx / L];
    const [cx, cy] = [(a.x + b.x) / 2 + ux * egim * 2, (a.y + b.y) / 2 + uy * egim * 2];
    const t1 = Math.atan2(cy - a.y, cx - a.x);
    const t2 = Math.atan2(cy - b.y, cx - b.x);
    const [x1, y1] = [a.x + r * Math.cos(t1), a.y + r * Math.sin(t1)];
    const [x2, y2] = [b.x + r * Math.cos(t2), b.y + r * Math.sin(t2)];
    const [mx, my] = [(x1 + x2) / 4 + cx / 2, (y1 + y2) / 4 + cy / 2];
    s += yol(`M${n(x1)},${n(y1)} Q${n(cx)},${n(cy)} ${n(x2)},${n(y2)}`, cls);
    s += okUcu(x2, y2, t2 + Math.PI);
    // Eğik okta etiketin yarı genişliği de katılır, yazı çizginin üstüne binmez
    const pay = (12 + Math.abs(ux) * g.etiket.length * 3.4) * (egim < 0 ? -1 : 1);
    s += yazi(n(mx + ux * pay), n(my + uy * pay), g.etiket, "g-mini g-kod g-kalin");
  }
  for (const d of dugumler) {
    s += `<circle cx="${d.x}" cy="${d.y}" r="${r}" class="${d.cls ?? "g-kutu"}"/>`;
    s += d.alt ? yazi(d.x, d.y - 8, d.ad, "g-kucuk g-kalin") + yazi(d.x, d.y + 9, d.alt, "g-mini g-kod") : yazi(d.x, d.y, d.ad, "g-kucuk g-kalin");
  }
  return s;
}

// Başlıklı blok
export const blok = (x: number, y: number, w: number, h: number, ad: string, cls = "g-kutu", alt?: string) =>
  kutu(x, y, w, h, cls) + (alt ? yazi(x + w / 2, y + h / 2 - 8, ad, "g-kucuk g-kalin") + yazi(x + w / 2, y + h / 2 + 9, alt, "g-mini") : yazi(x + w / 2, y + h / 2, ad, "g-kucuk g-kalin"));
