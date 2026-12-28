import { expect, it } from "vitest";
import { sikIzgarasi } from "./Questions";

it("yalnız bütün şıkları kısa olan soru ızgaraya geçer; formül işaretleri sayılmaz", () => {
  expect(sikIzgarasi(["C₆H₈", "C₆H₁₀"])).toBe("calc(4.5ch + 76px)");
  expect(sikIzgarasi(["1/8", "Kompleks iyon eksi yüklüyse olur"])).toBeUndefined();
  expect(sikIzgarasi(["$\\frac{1}{8}$"])).toBe("calc(1.8ch + 76px)");
});
