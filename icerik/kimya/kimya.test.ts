// Molekül şekilleri sorudaki formülle, Final sayfası soru etiketleriyle tutarlı mı
import { describe, expect, it } from "vitest";
import { BENZER } from "./istemci/benzer";
import { FINAL } from "./istemci/final";
import { halkalar, kapaliFormul } from "./istemci/gorseller/molekul";
import { COZUM_MOLEKULLERI, MOLEKULLER } from "./istemci/gorseller/sorular";
import icerik from "./istemci/index";
import { finalKavramlari, sorular } from "./sorular";

it.each(Object.entries(MOLEKULLER))("%s şeklinin kapalı formülü", (_, { m, formul }) => {
  expect(kapaliFormul(m)).toBe(formul);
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
