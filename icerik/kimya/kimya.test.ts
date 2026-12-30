// Molekül şekilleri sorudaki formülle, Final sayfası soru etiketleriyle tutarlı mı
import { describe, expect, it } from "vitest";
import { BENZER } from "./istemci/benzer";
import { FINAL } from "./istemci/final";
import { halkalar, kapaliFormul } from "./istemci/gorseller/molekul";
import { COZUM_MOLEKULLERI, MOLEKULLER } from "./istemci/gorseller/sorular";
import { ADLANDIRMALAR, DERS_MOLEKULLERI } from "./istemci/gorseller/organik";
import icerik from "./istemci/index";
import { finalKavramlari, sorular } from "./sorular";

it.each(Object.entries({ ...MOLEKULLER, ...DERS_MOLEKULLERI }))("%s şeklinin kapalı formülü", (_, { m, formul }) => {
  expect(kapaliFormul(m)).toBe(formul);
});

// Adlandırma şeklindeki zincir gerçekten en uzunu mu, numaralar ve ad çizimle aynı mı
it.each(ADLANDIRMALAR)("$ad: zincir, numara ve ad çizimle tutarlı", ({ ad, m, zincir, dallar }) => {
  const komsu = (i: number) => m.baglar.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : []));
  const oh = m.atomlar.flatMap((a, i) => (a.el === "O" ? [komsu(i)[0]!] : []));
  const yollar: number[][] = [];
  const gez = (yol: number[]) => {
    yollar.push(yol);
    for (const k of komsu(yol[yol.length - 1]!)) if (!m.atomlar[k]!.el && !yol.includes(k)) gez([...yol, k]);
  };
  m.atomlar.forEach((a, i) => { if (!a.el) gez([i]); });
  const enUzun = Math.max(...yollar.filter((y) => oh.every((i) => y.includes(i))).map((y) => y.length));
  expect(zincir).toHaveLength(enUzun);
  expect(yollar).toContainEqual(zincir);
  expect(zincir.length + dallar.flat().length).toBe(m.atomlar.filter((a) => !a.el).length);

  const yerler = (z: number[]) => {
    const no = (i: number) => z.indexOf(i) + 1;
    return { oh: oh.map(no).sort(), dal: dallar.map((d) => ({ no: no(komsu(d[0]!).find((k) => z.includes(k))!), ad: ["", "metil", "etil"][d.length]! })) };
  };
  const dizi = (z: number[]) => [...yerler(z).oh, ...yerler(z).dal.map((d) => d.no).sort()].join();
  expect(dizi(zincir) <= dizi([...zincir].reverse())).toBe(true);
  const y = yerler(zincir);
  const dalAdi = [...new Set(y.dal.map((d) => d.ad))].sort().map((t) => {
    const n = y.dal.filter((d) => d.ad === t).map((d) => d.no).sort();
    return `${n.join()}-${["", "", "di", "tri"][n.length]}${t}`;
  }).join("-");
  const govde = ["", "met", "et", "prop", "büt", "pent", "hekz"][zincir.length] + "an";
  expect(ad).toBe(dalAdi + govde + (y.oh.length ? `-${y.oh.join()}-${["", "ol", "diol"][y.oh.length]}` : ""));
});

const simge = (f: string) => f.replace(/\d/g, (r) => "₀₁₂₃₄₅₆₇₈₉"[Number(r)]!);

// Çözümün hesapladığı formül, çözüm çiziminin gösterdiği molekülden sayılanla aynı mı
it("adım adım H çözümleri çizimle tutarlı", () => {
  const cozumler = sorular.filter((s) => /G-S18-2\d/.test(s.aciklama));
  expect(cozumler).toHaveLength(Object.keys(COZUM_MOLEKULLERI).length);
  for (const s of cozumler) {
    const m = COZUM_MOLEKULLERI[s.aciklama.match(/G-S18-2\d/)![0]]!;
    expect(s.aciklama, s.id).toContain(`→ **${simge(kapaliFormul(m))}**`);
    expect(s.aciklama, s.id).toContain(`**${halkalar(m).length} halka**`);
    expect(s.aciklama, s.id).toContain(`**${m.baglar.filter(([, , d]) => d === 2).length} ikili bağ**`);
  }
});

it("derslerdeki her Kendini dene sorusunun benzeri var", () => {
  for (const id of icerik.dersler!.flatMap((d) => d.bolumler.flatMap((b) => b.dene ?? []))) expect(BENZER[id], id).toBeDefined();
});

describe("2025 finali", () => {
  it("her şıktan bir soru türetildi", () => {
    expect(sorular.filter((s) => s.id.startsWith("km-f25-"))).toHaveLength(20);
    expect(sorular.filter((s) => s.id.startsWith("km-t25-"))).toHaveLength(100);
  });
  it("Final sayfasındaki kavramlar final etiketi alanlarla aynı", () => {
    expect(new Set(FINAL.konular.flatMap((k) => k.kavramlar))).toEqual(finalKavramlari);
  });
});

it("sorularda ve derslerde geçen her şekil tanımlı, tanımlı her şekil kullanılıyor", () => {
  const metin = [...sorular.map((s) => s.soru + s.aciklama), ...icerik.dersler!.flatMap((d) => d.bolumler.map((b) => b.metin))].join("\n");
  const gecen = new Set([...metin.matchAll(/\[\[(G-[HS]\d+-\d+)\]\]/g)].map((m) => m[1]!));
  expect(new Set(icerik.gorseller!.map((g) => g.kod))).toEqual(gecen);
});
