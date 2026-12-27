import { describe, expect, it } from "vitest";
import { bos, dolu, fifoBos, fifoKenar, fsmIzi, gercekSayi, type Fifo } from "./mantik";

const moore = (d: string, b: string, o = true) => fsmIzi(d, b, o).map((x) => x.mooreCikis).join("");
const mealy = (d: string, b: string, o = true) => fsmIzi(d, b, o).map((x) => x.mealyCikis).join("");

describe("dizi yakalayıcı", () => {
  it("örtüşen ve örtüşmeyen 101 (iverilog ile aynı)", () => {
    expect(moore("101", "1010110101")).toBe("0010100101");
    expect(moore("101", "1010110101", false)).toBe("0010000100");
  });
  it("2023 finalindeki makine: örtüşmeyen 11", () => {
    expect(moore("11", "0111101", false)).toBe("0010100");
    expect(fsmIzi("11", "1111", false).map((x) => x.moore)).toEqual([1, 2, 1, 2]);
  });
  it("Moore ve Mealy aynı bitte bulur; Mealy bir durum eksiktir", () => {
    for (const d of ["11", "101", "110", "1011"])
      for (let n = 0; n < 256; n++)
        for (const o of [true, false]) {
          const b = n.toString(2).padStart(8, "0");
          expect(mealy(d, b, o), `${d} ${b} ${o}`).toBe(moore(d, b, o));
          expect(Math.max(...fsmIzi(d, b, o).map((x) => x.mealy))).toBeLessThan(d.length);
          // Örtüşende çıkış, son bitlerin desene eşit olmasıdır
          if (o) expect(moore(d, b, o)).toBe([...b].map((_, i) => (b.slice(0, i + 1).endsWith(d) ? 1 : 0)).join(""));
        }
  });
});

describe("FIFO", () => {
  const calistir = (adimlar: [boolean, boolean][], hatali = false) => adimlar.reduce<Fifo>((f, [w, r]) => fifoKenar(f, w, r, hatali), fifoBos());
  const Y: [boolean, boolean] = [true, false];
  const O: [boolean, boolean] = [false, true];
  const YO: [boolean, boolean] = [true, true];
  it("dolunca yazmaz, boşken okumaz, sırayı korur", () => {
    const f = calistir([Y, Y, Y, Y, Y]);
    expect([dolu(f), gercekSayi(f), f.bellek]).toEqual([true, 4, [10, 11, 12, 13]]);
    expect(f.not).toContain("full = 1");
    expect(calistir([O]).not).toContain("empty = 1");
    let g = f;
    const cikan = [0, 0, 0, 0].map(() => (g = fifoKenar(g, false, true, false)).cikis);
    expect(cikan).toEqual([10, 11, 12, 13]);
    expect(bos(g)).toBe(true);
  });
  it("aynı kenarda yazma ve okuma sayacı değiştirmez", () => {
    const f = calistir([Y, Y, YO, YO, YO]);
    expect([f.sayac, gercekSayi(f), f.cikis]).toEqual([2, 2, 12]);
  });
  it("hatalı sayaç, içeride veri varken boş der", () => {
    const f = calistir([Y, Y, YO, YO], true);
    expect([bos(f), gercekSayi(f)]).toEqual([true, 2]);
  });
});
