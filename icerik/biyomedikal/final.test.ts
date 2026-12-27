import { describe, expect, it } from "vitest";
import { benzerleriAyikla } from "../../shared/benzerler";
import { DERSLER, KAVRAM_BOLUMU } from "./istemci/dersler/index";
import { FINAL } from "./istemci/final";
import { biyomedikal } from "./meta";
import { FINAL as FINAL_KIMLIKLERI, sorular } from "./sorular";

describe("Final Hazırlık", () => {
  const final = sorular.filter((s) => s.etiketler.includes("final"));

  it("80 soru bütün ünitelere yayılır ve ikiz ayıklamada düşmez", () => {
    expect(FINAL_KIMLIKLERI.size).toBe(80);
    expect(final).toHaveLength(80); // yanlış yazılmış kimlik kalmasın
    expect(new Set(final.map((s) => s.hafta)).size).toBe(8);
    expect(benzerleriAyikla(final, () => false, biyomedikal.benzerler)).toHaveLength(80);
  });

  it.each(FINAL.konular.map((k) => [k.baslik, k] as const))("%s: bölüm ve kavramlar geçerli, sorusu var", (_, k) => {
    expect(DERSLER[k.hafta - 1]!.bolumler[k.bolum]).toBeDefined();
    // Bağlantı, sayılan kavramlardan birinin anlatıldığı bölüme gider
    expect(k.kavramlar.map((id) => KAVRAM_BOLUMU[k.hafta]![id])).toContain(k.bolum);
    for (const id of k.kavramlar) expect(final.some((s) => s.kavram === id), id).toBe(true);
  });
});
