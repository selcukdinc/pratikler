import { describe, expect, it } from "vitest";
import { DERSLER, KAVRAM_BOLUMU } from "./istemci/dersler/index";
import { FINAL } from "./istemci/final";
import { CIZIMLER } from "./istemci/gorseller/cizimler";
import { ayrik } from "./meta";
import { sorular } from "./sorular";

const ders = (hafta: number) => DERSLER.find((d) => d.hafta === hafta)!;

describe("Ayrık finali", () => {
  const final = sorular.filter((s) => s.etiketler.includes("final"));

  it("sayma sorularının hepsi ve vize konularından seçilenler etiketlidir; 12. ünite yoktur", () => {
    expect(final.filter((s) => s.hafta > 12)).toHaveLength(sorular.filter((s) => s.hafta > 12).length);
    expect(final.some((s) => s.hafta === 12)).toBe(false);
    for (const s of sorular) if (s.hafta < 12 && s.etiketler.includes("cikmis")) expect(s.etiketler, s.id).toContain("final");
  });

  it("her final sorusu tam bir konudadır; konular ünitelerin bütün kavramlarını kapsar", () => {
    const kavramlar = FINAL.konular.flatMap((k) => k.kavramlar);
    expect(new Set(kavramlar).size).toBe(kavramlar.length);
    expect(new Set(final.map((s) => s.kavram))).toEqual(new Set(kavramlar));
    expect([...kavramlar].sort()).toEqual(Object.keys(ayrik.kavramlar).filter((k) => !k.startsWith("u12-")).sort());
  });

  it.each(FINAL.konular.map((k) => [k.baslik, k] as const))("%s: ders bölümü konuyu anlatır", (_, k) => {
    expect(ders(k.hafta).bolumler[k.bolum]).toBeDefined();
    expect(k.kavramlar.map((id) => KAVRAM_BOLUMU[k.hafta]![id])).toContain(k.bolum);
  });

  it("derslerdeki sorular kendi ünitesindendir, tekrar etmez; bütün şekiller kullanılır", () => {
    const sekiller = new Set<string>();
    for (const d of DERSLER) {
      const idler = [...d.bolumler.flatMap((b) => b.dene ?? []), ...d.test];
      expect(new Set(idler).size, d.baslik).toBe(idler.length);
      for (const id of idler) expect(sorular.find((s) => s.id === id)?.hafta, id).toBe(d.hafta);
      for (const b of d.bolumler) for (const m of b.metin.matchAll(/\[\[(.+?)\]\]/g)) sekiller.add(m[1]!);
    }
    expect([...sekiller].sort()).toEqual(CIZIMLER.map((c) => c.kod).sort());
  });
});
