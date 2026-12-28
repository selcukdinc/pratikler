// Molekül şekilleri sorudaki formülle, Final sayfası soru etiketleriyle tutarlı mı
import { describe, expect, it } from "vitest";
import { FINAL } from "./istemci/final";
import { kapaliFormul } from "./istemci/gorseller/molekul";
import { MOLEKULLER } from "./istemci/gorseller/sorular";
import icerik from "./istemci/index";
import { finalKavramlari, sorular } from "./sorular";

it.each(Object.entries(MOLEKULLER))("%s şeklinin kapalı formülü", (_, { m, formul }) => {
  expect(kapaliFormul(m)).toBe(formul);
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
