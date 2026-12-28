// Soru şekilleri (G-S<ünite>-<sıra>): 2025 finalindeki molekül iskeletleri ve
// türetilmiş soruların molekülleri. Hepsi molekul.ts ile çizgeden çizilir.
import type { Gorsel } from "../../../../src/gorseller/tip";
import { yazi } from "../../../dsp/istemci/gorseller/cizim";
import { ciz, dal, elementi, halkali, zincir, type Molekul } from "./molekul";

const fenil = (cx: number, cy: number) => halkali(6, [0, 2, 4], cx, cy);

// İki halkayı bir CH₂ köprüsüyle bağlar (halka-CH₂-fenil)
function kopru(sol: number[]): Molekul {
  const a = halkali(6, sol);
  const W = Math.sqrt(3) / 2;
  const b = fenil(4 * W, 0);
  const n = a.atomlar.length;
  return {
    atomlar: [...a.atomlar, ...b.atomlar, { x: 2 * W, y: 1 }],
    baglar: [...a.baglar, ...b.baglar.map(([x, y, d]): [number, number, 1 | 2 | 3] => [x + n, y + n, d ?? 1]), [2, 12], [12, 4 + n]],
  };
}

// Ortak kenarlı iki altılı halka. ikili: [atom, atom] çiftleri; 0-5 sol halka
// (tepeden saat yönünde), 6-9 sağ halkanın kalan atomları
function ikizHalka(ikili: [number, number][]): Molekul {
  const W = Math.sqrt(3);
  const a = halkali(6);
  const b = halkali(6, [], W, 0);
  const ciftler: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [6, 7], [7, 8], [8, 9], [9, 2]];
  return {
    atomlar: [...a.atomlar, b.atomlar[0]!, b.atomlar[1]!, b.atomlar[2]!, b.atomlar[3]!],
    baglar: ciftler.map(([x, y]) => [x, y, ikili.some(([p, q]) => p === x && q === y) ? 2 : 1]),
  };
}

// c. atomda (zikzağın tepesinde) yukarı bakan C=O; sonraki atom O ya da N (ester, amit)
const karbonilli = (n: number, c: number, el: "O" | "N") => elementi(dal(zincir(n, c % 2 === 0), c, -1, "O", 2), c + 1, el);

export const MOLEKULLER = {
  metilPropanoat: { m: karbonilli(5, 2, "O"), formul: "C4H8O2" },
  diol: { m: [1, 2, 3, 4, 5].reduce((m, i) => dal(m, i, i % 2 === 1 ? -1 : 1), uclariOH(7)), formul: "C10H22O2" },
  metilpentan: { m: dal(zincir(5), 2, 1), formul: "C6H14" },
  siklohekzen: { m: halkali(6, [5]), formul: "C6H10" },
  metilsiklopentan: { m: dal(halkali(5), 0, -1), formul: "C6H12" },
  hekzahidro: { m: ikizHalka([[4, 5], [1, 2], [7, 8]]), formul: "C10H12" },
  siklohekzilmetilbenzen: { m: kopru([]), formul: "C13H18" },
  etilEtanoat: { m: karbonilli(5, 1, "O"), formul: "C4H8O2" },
  metilpropanamid: { m: karbonilli(5, 2, "N"), formul: "C4H9NO" },
  metilhekzanol: { m: dal(dal(zincir(6), 1, -1, "O"), 2, 1), formul: "C7H16O" },
  dimetilbutan: { m: dal(dal(zincir(4), 1, -1), 2, 1), formul: "C6H14" },
  siklohekzadien: { m: halkali(6, [5, 1]), formul: "C6H8" },
  metilsiklohekzan: { m: dal(halkali(6), 0, -1), formul: "C7H14" },
  naftalin: { m: ikizHalka([[5, 0], [1, 2], [3, 4], [6, 7], [8, 9]]), formul: "C10H8" },
  difenilmetan: { m: kopru([0, 2, 4]), formul: "C13H12" },
} satisfies Record<string, { m: Molekul; formul: string }>;

// Uçları OH olan zincir: sınavdaki diol (HO ve OH zincirin iki ucunda çizilir)
function uclariOH(n: number): Molekul {
  return elementi(elementi(zincir(n), 0, "O"), n - 1, "O");
}

const tek = (kod: string, baslik: string, aciklama: string, m: Molekul): Gorsel => {
  const xs = m.atomlar.map((a) => a.x);
  const ys = m.atomlar.map((a) => a.y);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const en = Math.max(260, Math.round((Math.max(...xs) - x0) * 38 + 80));
  const boy = Math.round((Math.max(...ys) - y0) * 38 + 50);
  const sol = (en - (Math.max(...xs) - x0) * 38) / 2;
  return { kod, baslik, aciklama, en, boy, icerik: ciz(m, sol - x0 * 38, 25 - y0 * 38) };
};

const M = MOLEKULLER;
const BES = [M.metilpentan, M.siklohekzen, M.metilsiklopentan, M.hekzahidro, M.siklohekzilmetilbenzen];
const BES_FORMUL = ["C₆H₁₄", "C₆H₁₀", "C₆H₁₂", "C₁₀H₁₂", "C₁₃H₂₀"];

export const SORU_SEKILLERI: Gorsel[] = [
  tek("G-S18-1", "Molekülün iskelet gösterimi", "Zikzak zincir: iki karbon, ikili bağlı oksijen taşıyan üçüncü karbon, zincirde bir oksijen ve en sonda bir karbon.", M.metilPropanoat.m),
  tek("G-S18-2", "Molekülün iskelet gösterimi", "İki ucunda OH yazan zikzak zincir; aradaki beş karbonun her birinde birer metil dalı var.", M.diol.m),
  {
    kod: "G-S18-3", baslik: "Beş bileşik ve karşılarına yazılan kapalı formüller",
    aciklama: "I: ortasında metil dalı olan beş karbonlu zincir, C6H14. II: bir ikili bağlı altılı halka, C6H10. III: metil dallı beşli halka, C6H12. IV: ortak kenarlı iki altılı halka, üç ikili bağ, C10H12. V: CH2 köprüsüyle bağlı bir siklohekzan ve bir benzen halkası, C13H20.",
    en: 420, boy: 560,
    icerik: BES.map(({ m }, i) => {
      const y = 55 + i * 110;
      const orta = (m.atomlar.reduce((t, a) => Math.max(t, a.x), -9) + m.atomlar.reduce((t, a) => Math.min(t, a.x), 9)) / 2;
      const dikey = (m.atomlar.reduce((t, a) => Math.max(t, a.y), -9) + m.atomlar.reduce((t, a) => Math.min(t, a.y), 9)) / 2;
      return yazi(28, y, ["I", "II", "III", "IV", "V"][i]!, "g-kalin") + ciz(m, 180 - orta * 38, y - dikey * 38) + yazi(360, y, BES_FORMUL[i]!);
    }).join(""),
  },
  tek("G-S18-4", "Molekülün iskelet gösterimi", "Zikzak zincir: bir karbon, ikili bağlı oksijen taşıyan karbon, zincirde bir oksijen ve iki karbon.", M.etilEtanoat.m),
  tek("G-S18-5", "Molekülün iskelet gösterimi", "Zikzak zincir: iki karbon, ikili bağlı oksijen taşıyan karbon, NH ve bir karbon.", M.metilpropanamid.m),
  tek("G-S18-6", "Molekülün iskelet gösterimi", "Altı karbonlu zincir; soldan ikinci karbonda OH, üçüncü karbonda metil dalı.", M.metilhekzanol.m),
  tek("G-S18-7", "Molekülün iskelet gösterimi", "Dört karbonlu zincir; ortadaki iki karbonun her birinde bir metil dalı.", M.dimetilbutan.m),
  tek("G-S18-8", "Molekülün iskelet gösterimi", "Altı karbonlu halka; aralarında bir tekli bağ bulunan iki ikili bağ.", M.siklohekzadien.m),
  tek("G-S18-9", "Molekülün iskelet gösterimi", "Bir karbonunda metil dalı olan altı karbonlu halka; ikili bağ yok.", M.metilsiklohekzan.m),
  tek("G-S18-10", "Molekülün iskelet gösterimi", "Ortak kenarlı iki altılı halka; tekli ve ikili bağlar sırayla, toplam beş ikili bağ.", M.naftalin.m),
  tek("G-S18-11", "Molekülün iskelet gösterimi", "Bir CH2 köprüsünün iki yanında birer benzen halkası.", M.difenilmetan.m),
];
