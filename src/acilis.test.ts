import { describe, expect, it } from "vitest";
import { adim, daireleriKur, gosterilsinMi, type Daire } from "./acilis";
import { ilkZiyaretMi } from "./tur/kural";

const SAAT = 3600 * 1000;

function sinirDenetle(daireler: Daire[], W: number, H: number) {
  for (const o of daireler) {
    expect(Number.isNaN(o.x)).toBe(false);
    expect(Number.isNaN(o.y)).toBe(false);
    expect(Number.isNaN(o.px)).toBe(false);
    expect(Number.isNaN(o.py)).toBe(false);
    expect(o.x).toBeGreaterThanOrEqual(o.r - 1e-6);
    expect(o.x).toBeLessThanOrEqual(W - o.r + 1e-6);
    expect(o.y).toBeLessThanOrEqual(H - o.r + 1e-6);
  }
}

describe("acilis fizik çekirdeği (adim)", () => {
  it("1280x800 ekranda 28 daire 180 kare sonunda sınır içinde kalır ve NaN üretmez", () => {
    const W = 1280;
    const H = 800;
    const daireler = daireleriKur(W, { pratikId: "fpga", pratikAd: "FPGA", logo: "/logolar/fpga.svg" });
    expect(daireler.length).toBe(28);
    for (let f = 0; f < 180; f++) adim(daireler, W, H);
    sinirDenetle(daireler, W, H);
  });

  it("390x844 ekranda 16 daire 180 kare sonunda sınır içinde kalır ve NaN üretmez", () => {
    const W = 390;
    const H = 844;
    const daireler = daireleriKur(W, { pratikId: null, pratikAd: null, logo: "/logolar/pratikler.svg" });
    expect(daireler.length).toBe(16);
    for (let f = 0; f < 180; f++) adim(daireler, W, H);
    sinirDenetle(daireler, W, H);
  });

  it("tutulan daire imlece çekilir ve 2 alt adımla da kararlı kalır", () => {
    const W = 800;
    const H = 600;
    const daireler = daireleriKur(W, { pratikId: "vlsi", pratikAd: "VLSI", logo: "/logolar/vlsi.svg" });
    for (let f = 0; f < 60; f++) adim(daireler, W, H, { i: 0, x: 400, y: 200 }, 2);
    expect(Math.abs(daireler[0]!.x - 400)).toBeLessThan(1);
    expect(Math.abs(daireler[0]!.y - 200)).toBeLessThan(1);
    sinirDenetle(daireler, W, H);
  });
});

describe("gosterilsinMi", () => {
  const simdi = 1_700_000_000_000;

  it("daha önce hiç gösterilmediyse true döner", () => {
    expect(gosterilsinMi(null, simdi, "pratik", false)).toBe(true);
    expect(gosterilsinMi(null, simdi, "ders", false)).toBe(true);
  });

  it("8 saat dolmadıysa false, dolduysa true döner", () => {
    expect(gosterilsinMi(String(simdi - 7 * SAAT), simdi, "pratik", false)).toBe(false);
    expect(gosterilsinMi(String(simdi - (8 * SAAT - 1)), simdi, "pratik", false)).toBe(false);
    expect(gosterilsinMi(String(simdi - 8 * SAAT), simdi, "pratik", false)).toBe(true);
    expect(gosterilsinMi(String(simdi - 9 * SAAT), simdi, "pratik", false)).toBe(true);
  });

  it("hareket azaltma açıksa false döner", () => {
    expect(gosterilsinMi(null, simdi, "pratik", true)).toBe(false);
  });

  it("hariç tutulan sayfalarda false döner", () => {
    for (const sayfa of ["giris", "kayit", "sifre-sifirla", "havuz", "yonetim", "sinavlar"]) {
      expect(gosterilsinMi(null, simdi, sayfa, false), sayfa).toBe(false);
    }
  });

  it("# ya da ? ile özel adrese gelindiyse false döner", () => {
    expect(gosterilsinMi(null, simdi, "sorular", false, true)).toBe(false);
    expect(gosterilsinMi(null, simdi, "sorular", false, false)).toBe(true);
  });

  it("pratik:acilis anahtarı ilk ziyaret turunu bozmaz", () => {
    expect(ilkZiyaretMi(["pratik:acilis"], "")).toBe(true);
    expect(ilkZiyaretMi(["tema", "pratik:acilis", "pratik:duyuru-dur"], "")).toBe(true);
  });
});
