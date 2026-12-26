// Tonal Armoni içeriği: şekillerin gösterdiği kural denetimiyle aynı mı, senaryolar
// çözülebilir mi, şekiller düzgün çiziliyor mu.
import { describe, expect, it } from "vitest";
import { PASAJLAR } from "./pasajlar";
import { ANALIZ_KORALLERI, DOLDURMA_SENARYOLARI, HATALI_KORALLER, MELODI_SENARYOLARI, TANI_MAJOR, TANI_MINOR } from "./istemci/senaryolar";
import { denetle, hareket, hatalar, melodiDenetle, pasajOku, SESLER, yapi, type PasajAkoru } from "../../src/armoni/denetim";
import { akorTani, romaOku, romaYazi, ton } from "../../src/armoni/ton";
import { nota, type Nota } from "../../src/armoni/nota";
import { dizilisler, melodiOner } from "../../src/armoni/uretec";
import { porteSekli } from "../../src/armoni/porteCizim";
import { sorular } from "./sorular/index";

const tani = (t: string, a: PasajAkoru) => {
  const r = akorTani(ton(t), SESLER.map((s) => a[s]).filter((n): n is Nota => !!n));
  return r ? romaYazi(r) : null;
};

describe.each(PASAJLAR.filter((p) => p.beklenen).map((p) => [p.kod, p] as const))("şekil %s", (_, p) => {
  const a = pasajOku(p.pasaj);
  const b = p.beklenen!;
  // Çift çizgiyle ayrılmış bölümler (a, b, c) birbirinden bağımsız denetlenir
  const bolumler: number[][] = [[]];
  a.forEach((x, i) => {
    bolumler[bolumler.length - 1]!.push(i);
    if (p.sec.ciftCizgi && x.olcuSonu) bolumler.push([]);
  });
  if (b.kurallar)
    it("kural denetimi şeklin söylediğini bulur", () => {
      const s = bolumler.filter((x) => x.length).flatMap((ix) => denetle(ix.map((i) => a[i]!), { ton: p.sec.ton ? ton(p.sec.ton) : undefined, roma: b.roma ? ix.map((i) => b.roma![i]) : undefined, katlamaYok: b.katlamaYok }));
      expect([...new Set(s.map((x) => x.kural))].sort()).toEqual([...b.kurallar!].sort());
    });
  if (b.analiz) it("akorlar beklenen roman rakamlarıyla tanınır", () => expect(a.map((x) => tani(p.sec.ton!, x))).toEqual(b.analiz));
  if (b.yapilar) it("yapılar", () => expect(a.map((x) => (denetle([x]).some((s) => s.kural === "genis-aralik") ? "hatali" : yapi(x)))).toEqual(b.yapilar));
  if (b.hareketler)
    it("hareket türleri", () => {
      const h: string[] = [];
      for (let i = 0; i < a.length; i += 2) h.push(hareket(a[i]!.S!, a[i]!.A!, a[i + 1]!.S!, a[i + 1]!.A!));
      expect(h).toEqual(b.hareketler);
    });
  if (b.melodi)
    it("melodi denetimi", () => {
      const m = melodiDenetle(ton(p.sec.ton!), a.map((x) => x.S), b.roma!);
      expect([...new Set(m.map((x) => x.kural))].sort()).toEqual([...b.melodi!].sort());
    });
});

describe("şekiller", () => {
  it("kodlar tekil; ders şekilleri G-H, soru şekilleri G-S", () => {
    const kodlar = PASAJLAR.map((p) => p.kod);
    expect(new Set(kodlar).size).toBe(kodlar.length);
    for (const k of kodlar) expect(k).toMatch(/^G-[HS][1-5]-\d{2}$/);
  });
  it("dengeli SVG çizilir", () => {
    for (const p of PASAJLAR) {
      const { icerik, en, boy } = porteSekli(p.pasaj, p.sec);
      expect(icerik, p.kod).not.toMatch(/NaN|undefined/);
      expect(en > 100 && boy > 80, p.kod).toBe(true);
      const yigin: string[] = [];
      for (const m of icerik.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>/g)) {
        if (m[3]) continue;
        if (m[1]) expect(yigin.pop(), p.kod).toBe(m[2]);
        else yigin.push(m[2]!);
      }
      expect(yigin, p.kod).toEqual([]);
    }
  });
  it("sorulardaki her soru şekli tanımlı ve her soru şekli bir soruda kullanılıyor", () => {
    const kullanilan = new Set(sorular.flatMap((s) => [...s.soru.matchAll(/\[\[(G-S\d-\d{2})\]\]/g)].map((m) => m[1]!)));
    for (const k of kullanilan) expect(PASAJLAR.some((p) => p.kod === k), k).toBe(true);
    for (const p of PASAJLAR.filter((x) => x.kod.startsWith("G-S"))) expect(kullanilan.has(p.kod), p.kod).toBe(true);
  });
});

describe("Sanal Lab senaryoları", () => {
  it("analiz koralleri kurallara uyar ve roman rakamları akorlarla tutar", () => {
    for (const k of ANALIZ_KORALLERI) {
      const a = pasajOku(k.pasaj);
      expect(denetle(a, { ton: ton(k.ton), roma: k.roma }), k.ad).toEqual([]);
      expect(a.map((x) => tani(k.ton, x)), k.ad).toEqual(k.roma);
    }
  });
  it("hızlı tanı roman rakamları okunabilir", () => {
    for (const r of [...TANI_MAJOR, ...TANI_MINOR]) expect(romaOku(r), r).not.toBeNull();
  });
  it("her doldurma senaryosunun en az bir çözümü var", () => {
    for (const d of DOLDURMA_SENARYOLARI) expect(dizilisler(d.ton, d.roma, { S: nota(d.S), B: nota(d.B), yapi: d.yapi }).length, `${d.ton} ${d.roma}`).toBeGreaterThan(0);
  });
  it("hatalı korallerde söylenen sayıda hata var", () => {
    for (const h of HATALI_KORALLER) expect(hatalar(denetle(pasajOku(h.pasaj), { ton: ton(h.ton), roma: h.roma })).length, h.ad).toBe(h.hata);
  });
  it("her melodi senaryosunun örnek çözümü var", () => {
    for (const m of MELODI_SENARYOLARI) expect(melodiOner(m.ton, m.roma), m.ton).not.toBeNull();
  });
});
