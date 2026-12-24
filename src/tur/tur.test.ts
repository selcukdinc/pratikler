import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Me } from "../../shared/api";
import { ILK_TUR, KATALOG, TUM_ADIMLAR, TUM_EKRANLAR, ekranTuru, katalogMu } from "./adimlar";
import { ilkZiyaretMi, kendiligindenAcilir } from "./kural";

const SRC = new URL("..", import.meta.url);
const kaynak = readdirSync(SRC, { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => readFileSync(new URL(f, SRC), "utf8"))
  .join("\n");
const isaretler = new Set([...kaynak.matchAll(/data-tur="([^"]+)"/g)].map((m) => m[1]!));

describe("ilk ziyaret kuralı", () => {
  it("siteyi daha önce kullanmış tarayıcıyı tanır", () => {
    expect(ilkZiyaretMi([], "")).toBe(true);
    expect(ilkZiyaretMi(["tema"], "tema=kahve")).toBe(true);
    expect(ilkZiyaretMi(["tema", "pratik:yenilik-goruldu"], "")).toBe(false);
    expect(ilkZiyaretMi(["pratik:tur-goruldu"], "")).toBe(false);
    expect(ilkZiyaretMi([], "tema=kahve; pratikler_yenilik=78")).toBe(false);
  });

  it("bir kez, yalnızca misafire ve uygun ekranda açılır", () => {
    const d = { ilkZiyaret: true, goruldu: false, me: null, page: "pratik" as const, havuzda: false };
    expect(kendiligindenAcilir(d)).toBe(true);
    expect(kendiligindenAcilir({ ...d, ilkZiyaret: false })).toBe(false);
    expect(kendiligindenAcilir({ ...d, goruldu: true })).toBe(false);
    expect(kendiligindenAcilir({ ...d, me: { id: "x" } as Me })).toBe(false);
    expect(kendiligindenAcilir({ ...d, havuzda: true })).toBe(false);
    for (const page of ["giris", "kayit", "sifre-sifirla", "havuz"] as const) expect(kendiligindenAcilir({ ...d, page }), page).toBe(false);
  });
});

describe("tur adımları", () => {
  it("hedefi görünmeyen adım atlanır", () => {
    const tur = ekranTuru("sorular", false, (h) => h !== "soru-suzgec");
    expect(tur.map((x) => x.hedef)).toEqual(["baslik", "konu-secici", "soru-durum", "soru-ust"]);
    expect(ekranTuru("sorular", false, () => false)).toEqual([]);
  });

  it("her ekranda, kendi hedefleri yokken bile anlatacak bir şey vardır", () => {
    const pratikKabugu = (h: string | string[]) => ["baslik", "menu", "yardim"].some((x) => [h].flat().includes(x));
    for (const page of TUM_EKRANLAR) expect(ekranTuru(page, false, pratikKabugu).length, page).toBe(2);
    const catiKabugu = (h: string | string[]) => ["marka", "hesap", "yardim"].includes(String(h));
    for (const page of TUM_EKRANLAR) expect(ekranTuru(page, true, catiKabugu).length, page).toBe(katalogMu(page) ? 2 : 1);
  });

  it("hedeflerin hepsi bileşenlerde işaretli, işaretlerin hepsi kullanılıyor", () => {
    const hedefler = new Set(TUM_ADIMLAR.flatMap((x) => x.hedef));
    // Panel işaretleri DuzenAlani'nda panelin kimliğinden kurulur
    for (const h of hedefler) if (!h.startsWith("panel-")) expect(isaretler.has(h), h).toBe(true);
    for (const i of isaretler) expect(hedefler.has(i) || i === "baslik", i).toBe(true);
  });

  it("ilk ziyaret turu kısadır", () => {
    for (const tur of [KATALOG, ILK_TUR]) expect(tur.length).toBeLessThanOrEqual(4);
  });
});
