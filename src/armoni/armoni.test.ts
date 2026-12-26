// Tonal Armoni çekirdeği: nota, ton, kural denetimi, üreteç ve porte çizimi
import { describe, expect, it } from "vitest";
import { aralik, aralikAdi, nota, perdeUstu, perdeYazi } from "./nota";
import { akorPerdeleri, akorTani, donanim, romaOku, romaYazi, ton } from "./ton";
import { denetle, hareket, melodiDenetle, pasajOku, yapi, type KuralId } from "./denetim";
import { akorBoz, akorUret, diziSesle, dizilisler, hareketUret, melodiOner, tohumlu } from "./uretec";
import { porteCiz } from "./porteCizim";

const kurallar = (p: string, t?: string, roma?: string[]) => [...new Set(denetle(pasajOku(p), { ton: t ? ton(t) : undefined, roma }).map((s) => s.kural))].sort();

describe("nota ve aralık", () => {
  it("aralıkları adlandırır", () => {
    expect(aralikAdi(aralik(nota("F4"), nota("C5")))).toBe("tam 5'li");
    expect(aralikAdi(aralik(nota("F4"), nota("G#4")))).toBe("artık 2'li");
    expect(aralikAdi(aralik(nota("B3"), nota("F4")))).toBe("eksik 5'li");
    expect(aralikAdi(aralik(nota("C3"), nota("E4")))).toBe("büyük 10'lu");
    expect(aralik(nota("E4"), nota("E5")).sayi).toBe(8);
  });
  it("perdeyi doğru yazımla taşır", () => {
    expect(perdeYazi(perdeUstu({ harf: 6, degisim: 0 }, 3, "M"))).toBe("D#");
    expect(perdeYazi(perdeUstu({ harf: 1, degisim: 0 }, 5, "d"))).toBe("Ab");
  });
});

describe("ton ve roman rakamı", () => {
  it("donanım", () => {
    expect(donanim(ton("g"))).toBe(-2);
    expect(donanim(ton("A"))).toBe(3);
    expect(donanim(ton("f#"))).toBe(3);
    expect(donanim(ton("Eb"))).toBe(-3);
  });
  it("minörde V ve vii° yedene, III ve VI doğal minöre dayanır", () => {
    const g = ton("g");
    const yaz = (r: string) => akorPerdeleri(g, romaOku(r)!).map(perdeYazi).join(" ");
    expect(yaz("V")).toBe("D F# A");
    expect(yaz("vii°")).toBe("F# A C");
    expect(yaz("III")).toBe("Bb D F");
    expect(yaz("VI")).toBe("Eb G Bb");
    expect(yaz("vii°7")).toBe("F# A C Eb");
    expect(akorPerdeleri(ton("C"), romaOku("V7")!).map(perdeYazi).join(" ")).toBe("G B D F");
  });
  it("yazımı okur ve geri yazar", () => {
    for (const r of ["I", "ii6", "V65", "vii°", "viiø7", "IV64", "V42", "III+"]) expect(romaYazi(romaOku(r)!)).toBe(r);
    expect(romaOku("viio6")).toEqual(romaOku("vii°6"));
    expect(romaOku("Vx")).toBeNull();
  });
  it("akoru notalarından tanır", () => {
    const tani = (t: string, p: string) => {
      const a = pasajOku(p)[0]!;
      return romaYazi(akorTani(ton(t), [a.B!, a.T!, a.A!, a.S!])!);
    };
    expect(tani("D", "E3 B3 G4 E5")).toBe("ii");
    expect(tani("G", "F#3 A3 D4 C5")).toBe("V65");
    expect(tani("g", "C3 A3 C4 Eb4")).toBe("ii°6");
    expect(akorTani(ton("C"), [nota("C4"), nota("D4"), nota("G4")])).toBeNull();
  });
});

describe("kural denetimi", () => {
  it("tek akor kuralları", () => {
    expect(kurallar("D2 A3 F#4 D5")).toEqual(["aralik-disi"]);
    expect(kurallar("C3 E4 C4 G4")).toEqual(["gecisme"]);
    expect(kurallar("C3 C4 E4 G5")).toEqual(["genis-aralik"]);
    expect(kurallar("C3 G3 E4 C5")).toEqual([]);
  });
  it("akor üyeleri ve katlama", () => {
    expect(kurallar("G2 G3 D4 D5", "Bb", ["vi"])).toEqual(["eksik-ucu"]);
    expect(kurallar("F#2 A#3 A#4 F#5", "b", ["V"])).toEqual(["eksik-besli", "yeden-katlama"]);
    expect(kurallar("C3 C4 F4 G4", "C", ["I"])).toEqual(["akor-disi"]);
    expect(kurallar("E3 G3 C4 G4", "C", ["I"])).toEqual(["yanlis-bas"]);
    expect(kurallar("C3 E4 G4 E5", "C", ["I"])).toEqual(["katlama"]);
  });
  it("paralel, zıt ve gizli 5'li/8'liler", () => {
    expect(kurallar("C3 G3 E4 C5:2, D3 A3 F4 D5:2")).toEqual(["paralel-5", "paralel-8"]);
    expect(kurallar("C3 G3 E4 C5:2, G2 D4 G4 B4:2")).toEqual(["zit-5"]);
    expect(kurallar("F3 A3 C4 F4:2, G2 G3 B3 D4:2")).toEqual(["gizli-5"]);
    // durağan 8'li ve tam 5'liden eksik 5'liye geçiş kusur değil
    expect(kurallar("C3 G3 E4 C5:2, C3 G3 E4 C5:2")).toEqual([]);
    expect(kurallar("C3 E3 C4 G4:2, G2 D3 B3 F4:2")).toEqual([]);
  });
  it("örtüşme ve melodik aralıklar", () => {
    expect(kurallar("C3 G3 E4 C5:2, G2 G4 B4 D5:2")).toEqual(["ortusme"]);
    expect(kurallar("D3 F3 Bb3 D4:2, E3 G3 C#4 E4:2")).toContain("artik-aralik");
  });
  it("hareket türleri ve yapı", () => {
    const h = (u1: string, l1: string, u2: string, l2: string) => hareket(nota(u1), nota(l1), nota(u2), nota(l2));
    expect(h("B4", "G4", "B4", "G4")).toBe("duragan");
    expect(h("B4", "G4", "D5", "G4")).toBe("egik");
    expect(h("B4", "G4", "C5", "F#4")).toBe("zit");
    expect(h("B4", "G4", "D5", "A4")).toBe("benzer");
    expect(h("B4", "G4", "C5", "A4")).toBe("paralel");
    expect(yapi(pasajOku("C3 C4 E4 G4")[0]!)).toBe("yakin");
    expect(yapi(pasajOku("C3 G3 E4 G4")[0]!)).toBe("acik");
  });
  it("melodi kuralları", () => {
    const m = (p: string) => pasajOku(p).map((a) => a.S);
    const k = (t: string, p: string, r: string[]) => [...new Set(melodiDenetle(ton(t), m(p), r).map((s) => s.kural))].sort();
    expect(k("G", "D4:4, E4:4, F#4:4, G4:4, B4:4, A4:4, F#4:4, G4:4", ["I", "IV", "V", "I", "vi", "ii", "V", "I"])).toEqual([]);
    expect(k("d", "Bb4:4, C#5:4", ["VI", "V"])).toContain("artik-aralik");
    expect(k("C", "E4:4, D4:4", ["I", "V"])).toEqual(["son-nota"]);
  });
});

describe("üreteç", () => {
  const r = tohumlu(42);
  it("akorUret kurallara uyan ve istenen yapıda akor verir", () => {
    for (const [t, rr] of [["F", "vi"], ["e", "iv"], ["A", "ii"], ["g", "VI"], ["c", "V"], ["D", "I6"]] as const)
      for (const y of ["yakin", "acik"] as const) {
        const a = akorUret(r, t, rr, { yapi: y });
        if (!a) continue;
        expect(denetle([a], { ton: ton(t), roma: [rr] })).toEqual([]);
        expect(yapi(a)).toBe(y);
      }
    expect(akorUret(r, "C", "I")).not.toBeNull();
  });
  it("akorBoz yalnız istenen kuralı bozar", () => {
    // Her akor her türlü bozulmaya uygun değildir (deneyler bulamayınca yeni akor ister)
    for (const b of ["aralik-disi", "gecisme", "genis-aralik"] as KuralId[]) {
      let bulundu = 0;
      for (let i = 0; i < 20; i++) {
        const x = akorBoz(r, akorUret(r, "G", "I")!, b as "gecisme");
        if (!x) continue;
        bulundu++;
        expect(new Set(denetle([x.akor]).map((s) => s.kural))).toEqual(new Set([b]));
      }
      expect(bulundu, b).toBeGreaterThan(5);
    }
  });
  it("hareketUret istenen türü üretir", () => {
    for (const t of ["duragan", "egik", "zit", "benzer", "paralel"] as const)
      for (let i = 0; i < 50; i++) {
        const [u1, l1, u2, l2] = hareketUret(r, t);
        expect(hareket(u1, l1, u2, l2)).toBe(t);
      }
  });
  it("dizilisler, diziSesle ve melodiOner kurallara uyar", () => {
    expect(dizilisler("C", "I").every((a) => !denetle([a], { ton: ton("C"), roma: ["I"] }).length)).toBe(true);
    const k = diziSesle("D", ["I", "IV", "V", "I"])!;
    expect(denetle(k, { ton: ton("D"), roma: ["I", "IV", "V", "I"] })).toEqual([]);
    const m = melodiOner("a", ["i", "iv", "V", "i"])!;
    expect(melodiDenetle(ton("a"), m, ["i", "iv", "V", "i"])).toEqual([]);
  });
});

describe("porte çizimi", () => {
  it("dengeli SVG ve sayısal koordinatlar üretir", () => {
    const { svg, yer } = porteCiz("G2 B3 D4 G4:4, F#2 Eb3 Ab4 D5:2, C#3 B3 Fb4 Bbb4:8 | E2 C4 C5 G5:1", { ton: "D", olcu: [4, 4], alt: ["I", "V", "", "I"], ust: ["a"], kutu: [1], cizgi: [[0, "T", "B"]] });
    expect(svg).not.toMatch(/NaN|undefined/);
    const yigin: string[] = [];
    for (const m of svg.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>/g)) {
      if (m[3]) continue;
      if (m[1]) expect(yigin.pop()).toBe(m[2]);
      else yigin.push(m[2]!);
    }
    expect(yigin).toEqual([]);
    expect(yer.notalar).toHaveLength(16);
    expect(yer.akorlar).toHaveLength(4);
  });
  it("tıklanan yerden dizek konumunu geri bulur", () => {
    const { yer } = porteCiz("C3 G3 E4 C5", {});
    for (const d of [20, 26, 28, 33, 38]) {
      expect(yer.dizekBul(yer.dizekY(d, "sol"), "sol")).toBe(d);
      expect(yer.dizekBul(yer.dizekY(d, "fa"), "fa")).toBe(d);
    }
  });
});
