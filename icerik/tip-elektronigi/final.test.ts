import { describe, expect, it } from "vitest";
import { DERSLER, KAVRAM_BOLUMU } from "./istemci/dersler/index";
import { FINAL } from "./istemci/final";
import { FINAL_SECIMI, sorular } from "./sorular";

describe("Final Hazırlık", () => {
  const final = sorular.filter((s) => s.etiketler.includes("final"));

  it("final notu soruları, çözümlü örnekler ve seçilen soruların hepsi etiketlidir", () => {
    for (const id of FINAL_SECIMI) expect(sorular.some((s) => s.id === id), id).toBe(true); // yanlış yazılmış kimlik kalmasın
    expect(final.filter((s) => s.id.includes("-f-"))).toHaveLength(32);
    expect(final.filter((s) => s.tip === "yaz")).toHaveLength(13);
    expect(final).toHaveLength(32 + 13 + FINAL_SECIMI.size);
  });

  it("her final sorusu tam bir konudadır", () => {
    const kavramlar = FINAL.konular.flatMap((k) => k.kavramlar);
    expect(new Set(kavramlar).size).toBe(kavramlar.length);
    expect(new Set(final.map((s) => s.kavram))).toEqual(new Set(kavramlar));
  });

  it.each(FINAL.konular.map((k) => [k.baslik, k] as const))("%s: ders bölümü konuyu anlatır", (_, k) => {
    expect(DERSLER[k.hafta - 1]!.bolumler[k.bolum]).toBeDefined();
    expect(k.kavramlar.map((id) => KAVRAM_BOLUMU[k.hafta]![id])).toContain(k.bolum);
  });
});
