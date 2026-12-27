import { describe, expect, it } from "vitest";
import { benzerleriAyikla } from "../../shared/benzerler";
import { girisimcilik } from "./meta";
import { sorular } from "./sorular";

// El kitabındaki "Kendimizi Sınayalım Cevap Anahtarı", ünite ünite 1-10. sorular
const ANAHTAR = ["cdabdecbcd", "abdaeeaada", "eccbdecadd", "bcdcacccea", "edeaeedbbc", "eccbecadce", "abcdeabcde", "beacadcbed"];
describe("Final Hazırlık", () => {
  const final = sorular.filter((s) => s.etiketler.includes("final"));

  it("80 ayrı sorudur, cevapları kitabın anahtarıyla aynıdır", () => {
    ANAHTAR.forEach((anahtar, i) => {
      const unite = final.filter((s) => s.hafta === i + 1);
      expect(unite.map((s) => (s.tip === "mcq" ? "abcde"[s.dogru] : "?")).join(""), `${i + 1}. ünite`).toBe(anahtar);
      unite.forEach((s, n) => expect(s.ref).toMatch(new RegExp(`^Kitap, ${i + 1}\\. ünite, soru ${n + 1}( |$)`)));
    });
    expect(new Set(final.map((s) => s.soru + (s.tip === "mcq" ? s.secenekler.join() : ""))).size).toBe(80);
  });

  it("ikiz ayıklama hiçbir soruyu düşürmez", () => {
    expect(benzerleriAyikla(final, () => false, girisimcilik.benzerler)).toHaveLength(80);
  });
});
