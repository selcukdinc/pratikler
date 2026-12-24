// Rastgele alıştırma üreteci: tondan ve roman rakamından kurallara uygun (ya da
// bilerek tek bir kuralı bozan) dört sesli akorlar. Deneylerdeki sonsuz alıştırmalar
// buradan gelir; üretilen her akor denetim.ts ile sınanır.

import { dizek, midi, nota, perdedenNota, type Nota } from "./nota.ts";
import { akorPerdeleri, romaOku, ton as tonOku, yeden, type Ton } from "./ton.ts";
import { araliktaMi, denetle, melodiDenetle, SESLER, yapi, type Akor, type Ses, type Yapi } from "./denetim.ts";

export type Rastgele = () => number;
export const sec = <T,>(r: Rastgele, l: readonly T[]): T => l[Math.floor(r() * l.length)]!;

// Tohumlu üreteç (testler ve tekrarlanabilir senaryolar için)
export function tohumlu(tohum: number): Rastgele {
  let s = tohum >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 1_000_000) / 1_000_000;
  };
}

export const MAJOR_TONLAR = ["C", "G", "D", "A", "F", "Bb", "Eb"] as const;
export const MINOR_TONLAR = ["a", "e", "d", "g", "c", "b"] as const;
export const MAJOR_AKORLAR = ["I", "ii", "iii", "IV", "V", "vi"] as const;
export const MINOR_AKORLAR = ["i", "iv", "V", "VI", "III"] as const;

// Bir perdenin ses aralığındaki bütün notaları
function araliktakiler(s: Ses, perdeler: { harf: number; degisim: number }[]): Nota[] {
  const out: Nota[] = [];
  for (let o = 1; o <= 6; o++) for (const p of perdeler) {
    const n = perdedenNota(p, o);
    if (araliktaMi(s, n)) out.push(n);
  }
  return out.sort((a, b) => midi(a) - midi(b));
}

export interface AkorKosulu {
  yapi?: Yapi;
  // Bas sesteki üye: 0 kök (varsayılan), 1 üçlü
  cevrim?: number;
  // Katlama: kök durumunda kök katlansın (varsayılan)
  kokKatla?: boolean;
}

// Kurallara uygun bir dört sesli akor; bulunamazsa null
export function akorUret(r: Rastgele, tonYazi: string, roma: string, kosul: AkorKosulu = {}): Akor | null {
  const t: Ton = tonOku(tonYazi);
  const rr = romaOku(roma);
  if (!rr) return null;
  const uyeler = akorPerdeleri(t, rr);
  const basUye = uyeler[kosul.cevrim ?? rr.cevrim]!;
  const basAdaylari = araliktakiler("B", [basUye]).filter((n) => midi(n) <= midi(nota("C4")) - 3);
  for (let deneme = 0; deneme < 400; deneme++) {
    const B = sec(r, basAdaylari.length ? basAdaylari : araliktakiler("B", [basUye]));
    const T = sec(r, araliktakiler("T", uyeler.slice(0, 3)).filter((n) => midi(n) > midi(B)));
    const A = sec(r, araliktakiler("A", uyeler.slice(0, 3)).filter((n) => T && midi(n) > midi(T) && midi(n) - midi(T) <= 12));
    const S = sec(r, araliktakiler("S", uyeler.slice(0, 3)).filter((n) => A && midi(n) > midi(A) && midi(n) - midi(A) <= 12));
    if (!B || !T || !A || !S) continue;
    const a: Akor = { S, A, T, B };
    if (kosul.yapi && yapi(a) !== kosul.yapi) continue;
    const sorunlar = denetle([a], { ton: t, roma: [roma] });
    if (sorunlar.length) continue;
    // kök durumunda kök katlanması (katlama uyarısı yukarıda zaten eleniyor); yeden tek
    const yd = yeden(t);
    if (SESLER.filter((s) => a[s]!.harf === yd.harf && a[s]!.degisim === yd.degisim).length > 1) continue;
    return a;
  }
  return null;
}

export type Bozulma = "aralik-disi" | "gecisme" | "genis-aralik";

// Akoru tek bir kuralı bozacak biçimde değiştirir: seslerden biri, akorun kendi
// perdelerinden başka bir oktava taşınır. Yalnız istenen kural bozulmuşsa kabul edilir.
export function akorBoz(r: Rastgele, a: Akor, tur: Bozulma): { akor: Akor; sesler: Ses[] } | null {
  const perdeler = SESLER.map((s) => a[s]!).map((n) => ({ harf: n.harf, degisim: n.degisim }));
  const sirali = [...SESLER].sort(() => r() - 0.5);
  for (const s of sirali) {
    const adaylar: { akor: Akor; sesler: Ses[] }[] = [];
    for (let o = 1; o <= 6; o++)
      for (const p of perdeler) {
        const b: Akor = { ...a, [s]: perdedenNota(p, o) };
        const sorunlar = denetle([b]);
        if (sorunlar.length && sorunlar.every((x) => x.kural === tur)) adaylar.push({ akor: b, sesler: [...new Set(sorunlar.flatMap((x) => x.sesler))] });
      }
    if (adaylar.length) return sec(r, adaylar);
  }
  return null;
}

// İki sesli hareket alıştırması: verilen türde bir nota çifti (sol anahtarı)
export function hareketUret(r: Rastgele, tur: "duragan" | "egik" | "zit" | "benzer" | "paralel"): [Nota, Nota, Nota, Nota] {
  // alt ses C4-C5, üst ses alt sesin 3-8 dizek üstü; doğal notalar (C majör / F majör donanımı olmadan)
  for (;;) {
    const altD = 28 + Math.floor(r() * 7);
    const ara1 = 2 + Math.floor(r() * 5);
    const alt1 = { harf: altD % 7, degisim: 0, oktav: Math.floor(altD / 7) };
    const ust1D = altD + ara1;
    const ust1 = { harf: ust1D % 7, degisim: 0, oktav: Math.floor(ust1D / 7) };
    let altD2 = altD, ustD2 = ust1D;
    const adim = () => (1 + Math.floor(r() * 3)) * (r() < 0.5 ? 1 : -1);
    if (tur === "egik") (r() < 0.5 ? (altD2 += adim()) : (ustD2 += adim()));
    else if (tur === "zit") {
      const a = adim();
      altD2 -= a;
      ustD2 += a > 0 ? 1 + Math.floor(r() * 3) : -(1 + Math.floor(r() * 3));
    } else if (tur === "paralel") {
      const a = adim();
      altD2 += a;
      ustD2 += a;
    } else if (tur === "benzer") {
      const a = adim();
      altD2 += a;
      ustD2 += a + (a > 0 ? 1 + Math.floor(r() * 2) : -(1 + Math.floor(r() * 2)));
    }
    if (ustD2 - altD2 < 1 || ustD2 - altD2 > 7 || altD2 < 26 || ustD2 > 40) continue;
    const alt2 = { harf: ((altD2 % 7) + 7) % 7, degisim: 0, oktav: Math.floor(altD2 / 7) };
    const ust2 = { harf: ((ustD2 % 7) + 7) % 7, degisim: 0, oktav: Math.floor(ustD2 / 7) };
    return [ust1, alt1, ust2, alt2];
  }
}

// Bir roman rakamının kurallara uygun bütün dört sesli dizilişleri (katlama ve
// yeden kuralları dahil). Örnek çözüm aramak ve öğrencinin çözümünü sınamak için.
export function dizilisler(tonYazi: string, roma: string, kosul: { S?: Nota; B?: Nota; yapi?: Yapi } = {}): Akor[] {
  const t = tonOku(tonYazi);
  const rr = romaOku(roma);
  if (!rr) return [];
  const uyeler = akorPerdeleri(t, rr);
  const out: Akor[] = [];
  const basUye = uyeler[rr.cevrim]!;
  const Bler = kosul.B ? [kosul.B] : araliktakiler("B", [basUye]);
  const Sler = kosul.S ? [kosul.S] : araliktakiler("S", uyeler);
  for (const B of Bler)
    for (const S of Sler)
      for (const A of araliktakiler("A", uyeler))
        for (const T of araliktakiler("T", uyeler)) {
          const a: Akor = { S, A, T, B };
          if (kosul.yapi && yapi(a) !== kosul.yapi) continue;
          if (denetle([a], { ton: t, roma: [roma] }).length) continue;
          out.push(a);
        }
  return out;
}

// Ses yürütmesi en az hareketli olan geçiş: önceki akordan her sesin toplam yarım ses yolu
export const hareketMiktari = (a: Akor, b: Akor) => SESLER.reduce((t, s) => t + (a[s] && b[s] ? Math.abs(midi(a[s]!) - midi(b[s]!)) : 0), 0);

// Akor dizisine uyan, kural uyarısı vermeyen melodiler arasından en akıcısı:
// adımlar çok, sıçramalar küçük, tepe ikinci yarıda, son 2→1 ya da 7→1.
// Bulunamazsa null. Senaryolardaki "örnek çözüm" buradan gelir.
export function melodiOner(tonYazi: string, roma: string[], aralik: [string, string] = ["D4", "F5"]): Nota[] | null {
  const t = tonOku(tonYazi);
  const [alt, ust] = aralik.map((x) => midi(nota(x))) as [number, number];
  const adaylar = roma.map((r) => {
    const rr = romaOku(r);
    if (!rr) return [];
    const uyeler = akorPerdeleri(t, rr);
    const out: Nota[] = [];
    for (let o = 3; o <= 6; o++) for (const p of uyeler) {
      const n = perdedenNota(p, o);
      if (midi(n) >= alt && midi(n) <= ust) out.push(n);
    }
    return out;
  });
  let enIyi: { puan: number; m: Nota[] } | null = null;
  const yol: Nota[] = [];
  const puanla = (m: Nota[]) => {
    let p = 0;
    for (let i = 1; i < m.length; i++) {
      const d = Math.abs(dizek(m[i]!) - dizek(m[i - 1]!));
      p += d === 0 ? 3 : d === 1 ? 0 : d === 2 ? 1.5 : d * 1.2;
    }
    const tepe = m.reduce((a, n, i) => (midi(n) > midi(m[a]!) ? i : a), 0);
    if (tepe < m.length / 3) p += 3;
    return p;
  };
  const ara = (i: number) => {
    if (i === roma.length) {
      if (melodiDenetle(t, yol, roma).length) return;
      const p = puanla(yol);
      if (!enIyi || p < enIyi.puan) enIyi = { puan: p, m: [...yol] };
      return;
    }
    for (const n of adaylar[i]!) {
      if (i > 0 && Math.abs(dizek(n) - dizek(yol[i - 1]!)) > 4) continue;
      yol.push(n);
      ara(i + 1);
      yol.pop();
    }
  };
  ara(0);
  return enIyi ? (enIyi as { m: Nota[] }).m : null;
}

// Bir roman rakamı dizisini dört sese yazar: her geçişte hiçbir kural (uyarılar dahil)
// bozulmaz, toplam hareket en azdır. Verilen soprano ya da bas notaları korunur.
// Bulunamazsa null. Senaryoların örnek çözümleri ve ders koralleri buradan gelir.
export function diziSesle(tonYazi: string, roma: string[], verilen: { S?: (Nota | undefined)[]; B?: (Nota | undefined)[] } = {}, genislik = 300): Akor[] | null {
  const t = tonOku(tonYazi);
  let isin: { yol: Akor[]; maliyet: number }[] = [{ yol: [], maliyet: 0 }];
  for (let i = 0; i < roma.length; i++) {
    const adaylar = dizilisler(tonYazi, roma[i]!, { S: verilen.S?.[i], B: verilen.B?.[i] });
    const yeni: { yol: Akor[]; maliyet: number }[] = [];
    for (const d of isin) {
      const onceki = d.yol[d.yol.length - 1];
      for (const a of adaylar) {
        if (onceki && denetle([onceki, a], { ton: t, roma: [roma[i - 1], roma[i]] }).length) continue;
        // Komşu iki sesin aynı notada buluşması kural dışı değil ama ders örneğinde çirkin
        const birlik = (["S", "A", "T"] as Ses[]).filter((s, k) => midi(a[s]!) === midi(a[(["A", "T", "B"] as Ses[])[k]!]!)).length;
        yeni.push({ yol: [...d.yol, a], maliyet: d.maliyet + (onceki ? hareketMiktari(onceki, a) : 0) + birlik * 8 });
      }
    }
    yeni.sort((x, y) => x.maliyet - y.maliyet);
    isin = yeni.slice(0, genislik);
    if (!isin.length) return null;
  }
  return isin[0]!.yol;
}
