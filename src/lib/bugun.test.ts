import { expect, it } from "vitest";
import { bugunSay, bugunSuz } from "./bugun";

const liste = ["a", "a2", "b", "c"].map((id) => ({ id }));
const suz = (secim: Parameters<typeof bugunSuz>[1], bugun: Parameters<typeof bugunSuz>[2]) =>
  bugunSuz(liste, secim, bugun, (id) => id === "a", [["a", "a2"]]).map((q) => q.id);

it("bugünkü duruma göre süzer, ikizleri teke indirir", () => {
  expect(suz("", {})).toEqual(["a", "b", "c"]);
  expect(suz("bugun-yok", { b: "dogru" })).toEqual(["a", "c"]);
  expect(suz("bugun-dogru", { b: "dogru", c: "yanlis" })).toEqual(["b"]);
  // a daha önce denendi ama bugün yanlış yapılan ikizi a2: listede kalmalı
  expect(suz("bugun-yanlis", { a2: "yanlis" })).toEqual(["a2"]);
});

it("doğru ve yanlışları sayar", () => {
  expect(bugunSay({ a: "dogru", b: "yanlis", c: "yanlis" })).toEqual({ dogru: 1, yanlis: 2, toplam: 3 });
});
