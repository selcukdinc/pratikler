import { describe, expect, it } from "vitest";
import { DERSLER } from "./istemci/dersler/index";
import { FINAL } from "./istemci/final";
import { finalKavramlari, sorular } from "./sorular/index";

describe("VLSI final hazırlığı", () => {
  it("etiketlenen kavramlar final sayfasındaki konularla aynıdır, bölümler vardır", () => {
    expect([...finalKavramlari].sort()).toEqual(FINAL.konular.flatMap((k) => k.kavramlar).sort());
    for (const k of FINAL.konular) expect(DERSLER[k.hafta - 1]!.bolumler[k.bolum], k.baslik).toBeDefined();
  });
  it("40-80 soru final etiketi taşır", () => {
    const n = sorular.filter((s) => s.etiketler.includes("final")).length;
    expect(n).toBeGreaterThanOrEqual(40);
    expect(n).toBeLessThanOrEqual(80);
  });
});
