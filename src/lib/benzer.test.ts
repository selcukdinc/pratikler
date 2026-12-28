import { expect, it } from "vitest";
import type { Question } from "../../shared/api";
import { benzerleriBul } from "./benzer";

const soru = (id: string, ek: Partial<Question> = {}) => ({ id, week: 1, type: "mcq", difficulty: 1, kavram: "u1-a", ...ek }) as Question;

it("aynı kavramdan, sayfada olmayan en çok üç soru; kolaydan zora", () => {
  const ust = soru("ust");
  const havuz = [ust, soru("zor", { difficulty: 3 }), soru("orta", { difficulty: 2 }), soru("bos", { type: "fill" }), soru("fazla", { difficulty: 3 }), soru("baska", { kavram: "u1-b" }), soru("sayfada"), soru("kod", { type: "code" })];
  const haric = new Set(["sayfada"]);
  const b = benzerleriBul(ust, havuz, haric, []);
  expect(b.map((x) => x.q.id)).toEqual(["bos", "orta", "zor"]);
  expect(b[0]!.fark).toContain("Şık yok");
  // Seçilenler başka yığında bir daha çıkmaz
  expect(benzerleriBul(soru("ust2"), havuz, haric, []).map((x) => x.q.id)).toEqual(["ust", "fazla"]);
});

it("ikiz sorular benzer diye gösterilmez, iki ikiz birlikte seçilmez", () => {
  const havuz = [soru("ikiz"), soru("a"), soru("a2")];
  expect(benzerleriBul(soru("ust"), havuz, new Set(), [["ust", "ikiz"], ["a", "a2"]]).map((x) => x.q.id)).toEqual(["a"]);
});

it("kavramı olmayan ve kod sorularında yığın yok", () => {
  expect(benzerleriBul(soru("x", { kavram: null }), [soru("y", { kavram: null })], new Set(), [])).toEqual([]);
  expect(benzerleriBul(soru("x", { type: "code" }), [soru("y")], new Set(), [])).toEqual([]);
});
