import { describe, expect, it } from "vitest";
import { favoriDuzelt, yerlestir } from "./favori";

describe("favoriler", () => {
  it("ders istenen sıraya gelir, listede yoksa eklenir", () => {
    expect(yerlestir(["a", "b", "c"], "a", 2)).toEqual(["b", "c", "a"]);
    expect(yerlestir(["a", "b", "c"], "c", 0)).toEqual(["c", "a", "b"]);
    expect(yerlestir(["a", "b"], "x", 1)).toEqual(["a", "x", "b"]);
    expect(yerlestir([], "x", 0)).toEqual(["x"]);
  });
  it("bozuk kayıt düzeltilir", () => {
    const gecerli = (id: string) => id !== "yok";
    expect(favoriDuzelt({ sabit: ["a", "yok", "a", 3, "b"], gizli: 1 }, gecerli)).toEqual({ sabit: ["a", "b"], gizli: false });
    for (const v of [null, 5, "x", [], { sabit: "a" }]) expect(favoriDuzelt(v, gecerli)).toEqual({ sabit: [], gizli: false });
  });
});
